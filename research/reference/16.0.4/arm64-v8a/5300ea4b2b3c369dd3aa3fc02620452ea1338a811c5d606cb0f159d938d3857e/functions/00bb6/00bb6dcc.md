# 00bb6dcc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb6b48`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-8bb31318ce9f92c471647cc4111aa90d)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb6dcc",
  "name": "_ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE7seekoffExNS_8ios_base7seekdirEj",
  "size": 192,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "d692fc666ec02c3d68afead0adfeb9d558dc6913309604502cf2da150e372c2b",
  "source_text_sha256": "d692fc666ec02c3d68afead0adfeb9d558dc6913309604502cf2da150e372c2b",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb6dcc",
        "00bb6e8b"
      ]
    ],
    "bytes_sha256": "85b24469648e1e0bb020462018129c847a797794e89ecacd48410eaf3142984f",
    "instruction_count": 48,
    "instruction_bytes": 192,
    "body_bytes": 192,
    "indirect": 2,
    "unresolved": 2
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00bb7600](../00bb7/00bb7600.md)
- [00c5e510](../00c5e/00c5e510.md)
- [00c5e520](../00c5e/00c5e520.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1491 bytes

~~~c

undefined1  [16]
_ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE7seekoffExNS_8ios_base7seekdirEj
          (long *param_1,long param_2,uint param_3)

{
  int iVar1;
  int iVar2;
  __off_t _Var3;
  long lVar4;
  undefined1 auVar5 [16];
  
                    /* try { // try from 00bb6de4 to 00cb6de7 has its CatchHandler @ 00bb78a4 */
  if ((long *)param_1[0x10] == (long *)0x0) {
                    /* WARNING: Subroutine does not return */
    FUN_00bb7600();
  }
  iVar1 = (**(code **)(*(long *)param_1[0x10] + 0x30))();
  if ((param_1[0xf] != 0) && ((param_2 == 0 || (0 < iVar1)))) {
                    /* try { // try from 00bb6e1c to 00cb6e23 has its CatchHandler @ 00bb7964 */
    iVar2 = (**(code **)(*param_1 + 0x30))(param_1);
                    /* try { // try from 00bb6e24 to 00cb6e2f has its CatchHandler @ 00bb795c */
    lVar4 = 0;
    _Var3 = -1;
                    /* try { // try from 00bb6e30 to 00cb6e4b has its CatchHandler @ 00bb78fc */
    if ((iVar2 != 0) || (2 < param_3)) goto LAB_00bb6e60;
    _Var3 = iVar1 * param_2;
    if (iVar1 < 1) {
      _Var3 = 0;
    }
    iVar1 = fseeko((FILE *)param_1[0xf],_Var3,param_3);
    if (iVar1 == 0) {
      _Var3 = ftello((FILE *)param_1[0xf]);
      lVar4 = param_1[0x11];
                    /* try { // try from 00bb6e84 to 00cb6e8b has its CatchHandler @ 00bb78bc */
      goto LAB_00bb6e60;
    }
  }
  lVar4 = 0;
  _Var3 = -1;
LAB_00bb6e60:
  auVar5._8_8_ = _Var3;
  auVar5._0_8_ = lVar4;
  return auVar5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb6dcc"></a> `00bb6dcc` | `f6 57 bd a9` | stp x22,x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bb6dd0"></a> `00bb6dd0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb6dd4"></a> `00bb6dd4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb6dd8"></a> `00bb6dd8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bb6ddc"></a> `00bb6ddc` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bb6de0"></a> `00bb6de0` | `00 40 40 f9` | ldr x0,[x0, #0x80] | `FALL_THROUGH`
<a id="insn-00bb6de4"></a> `00bb6de4` | `20 05 00 b4` | cbz x0,0x00bb6e88 | `CONDITIONAL_JUMP`
<a id="insn-00bb6de8"></a> `00bb6de8` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bb6dec"></a> `00bb6dec` | `f4 03 02 2a` | mov w20,w2 | `FALL_THROUGH`
<a id="insn-00bb6df0"></a> `00bb6df0` | `f5 03 01 aa` | mov x21,x1 | `FALL_THROUGH`
<a id="insn-00bb6df4"></a> `00bb6df4` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bb6df8"></a> `00bb6df8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb6dfc"></a> `00bb6dfc` | `68 3e 40 f9` | ldr x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6e00"></a> `00bb6e00` | `e8 02 00 b4` | cbz x8,0x00bb6e5c | `CONDITIONAL_JUMP`
<a id="insn-00bb6e04"></a> `00bb6e04` | `f6 03 00 2a` | mov w22,w0 | `FALL_THROUGH`
<a id="insn-00bb6e08"></a> `00bb6e08` | `75 00 00 b4` | cbz x21,0x00bb6e14 | `CONDITIONAL_JUMP`
<a id="insn-00bb6e0c"></a> `00bb6e0c` | `df 06 00 71` | cmp w22,#0x1 | `FALL_THROUGH`
<a id="insn-00bb6e10"></a> `00bb6e10` | `4b 02 00 54` | b.lt 0x00bb6e58 | `CONDITIONAL_JUMP`
<a id="insn-00bb6e14"></a> `00bb6e14` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bb6e18"></a> `00bb6e18` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb6e1c"></a> `00bb6e1c` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bb6e20"></a> `00bb6e20` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb6e24"></a> `00bb6e24` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00bb6e28"></a> `00bb6e28` | `01 00 80 92` | mov x1,#-0x1 | `FALL_THROUGH`
<a id="insn-00bb6e2c"></a> `00bb6e2c` | `a0 01 00 35` | cbnz w0,0x00bb6e60 | `CONDITIONAL_JUMP`
<a id="insn-00bb6e30"></a> `00bb6e30` | `9f 0a 00 71` | cmp w20,#0x2 | `FALL_THROUGH`
<a id="insn-00bb6e34"></a> `00bb6e34` | `68 01 00 54` | b.hi 0x00bb6e60 | `CONDITIONAL_JUMP`
<a id="insn-00bb6e38"></a> `00bb6e38` | `60 3e 40 f9` | ldr x0,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6e3c"></a> `00bb6e3c` | `c8 7e 40 93` | sxtw x8,w22 | `FALL_THROUGH`
<a id="insn-00bb6e40"></a> `00bb6e40` | `08 7d 15 9b` | mul x8,x8,x21 | `FALL_THROUGH`
<a id="insn-00bb6e44"></a> `00bb6e44` | `df 02 00 71` | cmp w22,#0x0 | `FALL_THROUGH`
<a id="insn-00bb6e48"></a> `00bb6e48` | `01 c1 9f 9a` | csel x1,x8,xzr,gt | `FALL_THROUGH`
<a id="insn-00bb6e4c"></a> `00bb6e4c` | `e2 03 14 2a` | mov w2,w20 | `FALL_THROUGH`
<a id="insn-00bb6e50"></a> `00bb6e50` | `b0 9d 02 94` | bl 0x00c5e510 | `UNCONDITIONAL_CALL`
<a id="insn-00bb6e54"></a> `00bb6e54` | `00 01 00 34` | cbz w0,0x00bb6e74 | `CONDITIONAL_JUMP`
<a id="insn-00bb6e58"></a> `00bb6e58` | `e8 03 1f aa` | mov x8,xzr | `FALL_THROUGH`
<a id="insn-00bb6e5c"></a> `00bb6e5c` | `01 00 80 92` | mov x1,#-0x1 | `FALL_THROUGH`
<a id="insn-00bb6e60"></a> `00bb6e60` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb6e64"></a> `00bb6e64` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb6e68"></a> `00bb6e68` | `e0 03 08 aa` | mov x0,x8 | `FALL_THROUGH`
<a id="insn-00bb6e6c"></a> `00bb6e6c` | `f6 57 c3 a8` | ldp x22,x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bb6e70"></a> `00bb6e70` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bb6e74"></a> `00bb6e74` | `60 3e 40 f9` | ldr x0,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6e78"></a> `00bb6e78` | `aa 9d 02 94` | bl 0x00c5e520 | `UNCONDITIONAL_CALL`
<a id="insn-00bb6e7c"></a> `00bb6e7c` | `68 46 40 f9` | ldr x8,[x19, #0x88] | `FALL_THROUGH`
<a id="insn-00bb6e80"></a> `00bb6e80` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-00bb6e84"></a> `00bb6e84` | `f7 ff ff 17` | b 0x00bb6e60 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb6e88"></a> `00bb6e88` | `de 01 00 94` | bl 0x00bb7600 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb6dcc`](#insn-00bb6dcc) 範囲 `[['00bb6dcc', '00bb6de3']]`
  - `FALL_THROUGH` [`00bb6de0`](#insn-00bb6de0) → [`00bb6de4`](#insn-00bb6de4)
- ブロック [`00bb6de4`](#insn-00bb6de4) 範囲 `[['00bb6de4', '00bb6de7']]`
  - `CONDITIONAL_JUMP` [`00bb6de4`](#insn-00bb6de4) → [`00bb6e88`](#insn-00bb6e88)
  - `FALL_THROUGH` [`00bb6de4`](#insn-00bb6de4) → [`00bb6de8`](#insn-00bb6de8)
- ブロック [`00bb6de8`](#insn-00bb6de8) 範囲 `[['00bb6de8', '00bb6e03']]`
  - `CONDITIONAL_JUMP` [`00bb6e00`](#insn-00bb6e00) → [`00bb6e5c`](#insn-00bb6e5c)
  - `FALL_THROUGH` [`00bb6e00`](#insn-00bb6e00) → [`00bb6e04`](#insn-00bb6e04)
- ブロック [`00bb6e04`](#insn-00bb6e04) 範囲 `[['00bb6e04', '00bb6e0b']]`
  - `CONDITIONAL_JUMP` [`00bb6e08`](#insn-00bb6e08) → [`00bb6e14`](#insn-00bb6e14)
  - `FALL_THROUGH` [`00bb6e08`](#insn-00bb6e08) → [`00bb6e0c`](#insn-00bb6e0c)
- ブロック [`00bb6e0c`](#insn-00bb6e0c) 範囲 `[['00bb6e0c', '00bb6e13']]`
  - `CONDITIONAL_JUMP` [`00bb6e10`](#insn-00bb6e10) → [`00bb6e58`](#insn-00bb6e58)
  - `FALL_THROUGH` [`00bb6e10`](#insn-00bb6e10) → [`00bb6e14`](#insn-00bb6e14)
- ブロック [`00bb6e14`](#insn-00bb6e14) 範囲 `[['00bb6e14', '00bb6e1b']]`
  - `FALL_THROUGH` [`00bb6e18`](#insn-00bb6e18) → [`00bb6e1c`](#insn-00bb6e1c)
- ブロック [`00bb6e1c`](#insn-00bb6e1c) 範囲 `[['00bb6e1c', '00bb6e23']]`
  - `FALL_THROUGH` [`00bb6e20`](#insn-00bb6e20) → [`00bb6e24`](#insn-00bb6e24)
- ブロック [`00bb6e24`](#insn-00bb6e24) 範囲 `[['00bb6e24', '00bb6e2f']]`
  - `CONDITIONAL_JUMP` [`00bb6e2c`](#insn-00bb6e2c) → [`00bb6e60`](#insn-00bb6e60)
  - `FALL_THROUGH` [`00bb6e2c`](#insn-00bb6e2c) → [`00bb6e30`](#insn-00bb6e30)
- ブロック [`00bb6e30`](#insn-00bb6e30) 範囲 `[['00bb6e30', '00bb6e37']]`
  - `CONDITIONAL_JUMP` [`00bb6e34`](#insn-00bb6e34) → [`00bb6e60`](#insn-00bb6e60)
  - `FALL_THROUGH` [`00bb6e34`](#insn-00bb6e34) → [`00bb6e38`](#insn-00bb6e38)
- ブロック [`00bb6e38`](#insn-00bb6e38) 範囲 `[['00bb6e38', '00bb6e57']]`
  - `CONDITIONAL_JUMP` [`00bb6e54`](#insn-00bb6e54) → [`00bb6e74`](#insn-00bb6e74)
  - `FALL_THROUGH` [`00bb6e54`](#insn-00bb6e54) → [`00bb6e58`](#insn-00bb6e58)
- ブロック [`00bb6e58`](#insn-00bb6e58) 範囲 `[['00bb6e58', '00bb6e5b']]`
  - `FALL_THROUGH` [`00bb6e58`](#insn-00bb6e58) → [`00bb6e5c`](#insn-00bb6e5c)
- ブロック [`00bb6e5c`](#insn-00bb6e5c) 範囲 `[['00bb6e5c', '00bb6e5f']]`
  - `FALL_THROUGH` [`00bb6e5c`](#insn-00bb6e5c) → [`00bb6e60`](#insn-00bb6e60)
- ブロック [`00bb6e60`](#insn-00bb6e60) 範囲 `[['00bb6e60', '00bb6e73']]`
- ブロック [`00bb6e74`](#insn-00bb6e74) 範囲 `[['00bb6e74', '00bb6e83']]`
  - `FALL_THROUGH` [`00bb6e80`](#insn-00bb6e80) → [`00bb6e84`](#insn-00bb6e84)
- ブロック [`00bb6e84`](#insn-00bb6e84) 範囲 `[['00bb6e84', '00bb6e87']]`
  - `UNCONDITIONAL_JUMP` [`00bb6e84`](#insn-00bb6e84) → [`00bb6e60`](#insn-00bb6e60)
- ブロック [`00bb6e88`](#insn-00bb6e88) 範囲 `[['00bb6e88', '00bb6e8b']]`

## 命令位置別の参照

- [`00bb6dcc`](#insn-00bb6dcc) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6dd0`](#insn-00bb6dd0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6dd4`](#insn-00bb6dd4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6de4`](#insn-00bb6de4) → [`00bb6e88`](#insn-00bb6e88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e00`](#insn-00bb6e00) → [`00bb6e5c`](#insn-00bb6e5c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e08`](#insn-00bb6e08) → [`00bb6e14`](#insn-00bb6e14) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e10`](#insn-00bb6e10) → [`00bb6e58`](#insn-00bb6e58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e2c`](#insn-00bb6e2c) → [`00bb6e60`](#insn-00bb6e60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e34`](#insn-00bb6e34) → [`00bb6e60`](#insn-00bb6e60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e50`](#insn-00bb6e50) → [`00c5e510`](../00c5e/00c5e510.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e510` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e54`](#insn-00bb6e54) → [`00bb6e74`](#insn-00bb6e74) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e60`](#insn-00bb6e60) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e64`](#insn-00bb6e64) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e78`](#insn-00bb6e78) → [`00c5e520`](../00c5e/00c5e520.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e520` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e84`](#insn-00bb6e84) → [`00bb6e60`](#insn-00bb6e60) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6e88`](#insn-00bb6e88) → [`00bb7600`](../00bb7/00bb7600.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb7600` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb6dcc`](#insn-00bb6dcc)

~~~json
{
  "source": "00bb6dcc",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6dd0`](#insn-00bb6dd0)

~~~json
{
  "source": "00bb6dd0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6dd4`](#insn-00bb6dd4)

~~~json
{
  "source": "00bb6dd4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6de4`](#insn-00bb6de4)

~~~json
{
  "source": "00bb6de4",
  "target": "00bb6e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e00`](#insn-00bb6e00)

~~~json
{
  "source": "00bb6e00",
  "target": "00bb6e5c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e08`](#insn-00bb6e08)

~~~json
{
  "source": "00bb6e08",
  "target": "00bb6e14",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e10`](#insn-00bb6e10)

~~~json
{
  "source": "00bb6e10",
  "target": "00bb6e58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e2c`](#insn-00bb6e2c)

~~~json
{
  "source": "00bb6e2c",
  "target": "00bb6e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e34`](#insn-00bb6e34)

~~~json
{
  "source": "00bb6e34",
  "target": "00bb6e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e50`](#insn-00bb6e50)

~~~json
{
  "source": "00bb6e50",
  "target": "00c5e510",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb6e54`](#insn-00bb6e54)

~~~json
{
  "source": "00bb6e54",
  "target": "00bb6e74",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e60`](#insn-00bb6e60)

~~~json
{
  "source": "00bb6e60",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e64`](#insn-00bb6e64)

~~~json
{
  "source": "00bb6e64",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e78`](#insn-00bb6e78)

~~~json
{
  "source": "00bb6e78",
  "target": "00c5e520",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb6e84`](#insn-00bb6e84)

~~~json
{
  "source": "00bb6e84",
  "target": "00bb6e60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6e88`](#insn-00bb6e88)

~~~json
{
  "source": "00bb6e88",
  "target": "00bb7600",
  "target_space": "ram",
  "resolution": "function"
}
~~~
