# 00bfcca0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfca1c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfca1c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-8114fd86c96fa20e64599fb2faf652a7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfcca0",
  "name": "_ZNSt6__ndk18ios_base4swapERS0_",
  "size": 284,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "7a46d2dd185159a3a076b8f579a6b9ffac1cf7de6ece5ee974fae821654f89d8",
  "source_text_sha256": "7a46d2dd185159a3a076b8f579a6b9ffac1cf7de6ece5ee974fae821654f89d8",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfcca0",
        "00bfcdbb"
      ]
    ],
    "bytes_sha256": "82823561fa307bd066af3dfcc17a114ff38852c56b3386d0c9456897b825e5f2",
    "instruction_count": 71,
    "instruction_bytes": 284,
    "body_bytes": 284,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f650](../00c5f/00c5f650.md)

## 呼び出し先

- [00c595c0](../00c59/00c595c0.md)
- [00c5bb00](../00c5b/00c5bb00.md)
- [00c5f610](../00c5f/00c5f610.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 2828 bytes

~~~c

void _ZNSt6__ndk18ios_base4swapERS0_(long param_1,long param_2)

{
  undefined8 uVar1;
  undefined4 uVar2;
  undefined4 uVar3;
  undefined8 uVar4;
  undefined8 uVar5;
  undefined1 auStack_28 [8];
  
  uVar5 = *(undefined8 *)(param_2 + 0x10);
  uVar2 = *(undefined4 *)(param_1 + 8);
  *(undefined4 *)(param_1 + 8) = *(undefined4 *)(param_2 + 8);
  uVar4 = *(undefined8 *)(param_1 + 0x10);
  *(undefined8 *)(param_1 + 0x10) = uVar5;
  *(undefined4 *)(param_2 + 8) = uVar2;
  *(undefined8 *)(param_2 + 0x10) = uVar4;
  uVar2 = *(undefined4 *)(param_2 + 0x20);
  uVar4 = *(undefined8 *)(param_1 + 0x18);
  *(undefined8 *)(param_1 + 0x18) = *(undefined8 *)(param_2 + 0x18);
  uVar3 = *(undefined4 *)(param_1 + 0x20);
  *(undefined4 *)(param_1 + 0x20) = uVar2;
  *(undefined4 *)(param_2 + 0x20) = uVar3;
  uVar2 = *(undefined4 *)(param_1 + 0x24);
  *(undefined8 *)(param_2 + 0x18) = uVar4;
  *(undefined4 *)(param_1 + 0x24) = *(undefined4 *)(param_2 + 0x24);
  *(undefined4 *)(param_2 + 0x24) = uVar2;
  _ZNSt6__ndk16localeC1ERKS0_(auStack_28,param_1 + 0x30);
  _ZNSt6__ndk16localeaSERKS0_(param_1 + 0x30,param_2 + 0x30);
  _ZNSt6__ndk16localeaSERKS0_(param_2 + 0x30,auStack_28);
  _ZNSt6__ndk16localeD1Ev(auStack_28);
  uVar4 = *(undefined8 *)(param_1 + 0x38);
  *(undefined8 *)(param_1 + 0x38) = *(undefined8 *)(param_2 + 0x38);
  *(undefined8 *)(param_2 + 0x38) = uVar4;
  uVar5 = *(undefined8 *)(param_2 + 0x48);
  uVar4 = *(undefined8 *)(param_1 + 0x40);
  uVar1 = *(undefined8 *)(param_1 + 0x48);
  *(undefined8 *)(param_1 + 0x40) = *(undefined8 *)(param_2 + 0x40);
  *(undefined8 *)(param_1 + 0x48) = uVar5;
  *(undefined8 *)(param_2 + 0x40) = uVar4;
  *(undefined8 *)(param_2 + 0x48) = uVar1;
  uVar5 = *(undefined8 *)(param_2 + 0x58);
  uVar4 = *(undefined8 *)(param_1 + 0x50);
  uVar1 = *(undefined8 *)(param_1 + 0x58);
  *(undefined8 *)(param_1 + 0x50) = *(undefined8 *)(param_2 + 0x50);
  *(undefined8 *)(param_1 + 0x58) = uVar5;
  *(undefined8 *)(param_2 + 0x50) = uVar4;
  uVar4 = *(undefined8 *)(param_1 + 0x60);
  *(undefined8 *)(param_1 + 0x60) = *(undefined8 *)(param_2 + 0x60);
  *(undefined8 *)(param_2 + 0x58) = uVar1;
  *(undefined8 *)(param_2 + 0x60) = uVar4;
  uVar5 = *(undefined8 *)(param_2 + 0x70);
  uVar4 = *(undefined8 *)(param_1 + 0x68);
  uVar1 = *(undefined8 *)(param_1 + 0x70);
  *(undefined8 *)(param_1 + 0x68) = *(undefined8 *)(param_2 + 0x68);
  *(undefined8 *)(param_1 + 0x70) = uVar5;
  *(undefined8 *)(param_2 + 0x68) = uVar4;
  uVar4 = *(undefined8 *)(param_1 + 0x78);
  *(undefined8 *)(param_1 + 0x78) = *(undefined8 *)(param_2 + 0x78);
  *(undefined8 *)(param_2 + 0x70) = uVar1;
  *(undefined8 *)(param_2 + 0x78) = uVar4;
  uVar4 = *(undefined8 *)(param_1 + 0x80);
  *(undefined8 *)(param_1 + 0x80) = *(undefined8 *)(param_2 + 0x80);
  *(undefined8 *)(param_2 + 0x80) = uVar4;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfcca0"></a> `00bfcca0` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfcca4"></a> `00bfcca4` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcca8"></a> `00bfcca8` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfccac"></a> `00bfccac` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfccb0"></a> `00bfccb0` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfccb4"></a> `00bfccb4` | `28 08 40 b9` | ldr w8,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bfccb8"></a> `00bfccb8` | `29 08 40 f9` | ldr x9,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00bfccbc"></a> `00bfccbc` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bfccc0"></a> `00bfccc0` | `0a 08 40 b9` | ldr w10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfccc4"></a> `00bfccc4` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bfccc8"></a> `00bfccc8` | `08 08 00 b9` | str w8,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-00bfcccc"></a> `00bfcccc` | `08 08 40 f9` | ldr x8,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfccd0"></a> `00bfccd0` | `09 08 00 f9` | str x9,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-00bfccd4"></a> `00bfccd4` | `29 0c 40 f9` | ldr x9,[x1, #0x18] | `FALL_THROUGH`
<a id="insn-00bfccd8"></a> `00bfccd8` | `2a 08 00 b9` | str w10,[x1, #0x8] | `FALL_THROUGH`
<a id="insn-00bfccdc"></a> `00bfccdc` | `28 08 00 f9` | str x8,[x1, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcce0"></a> `00bfcce0` | `28 20 40 b9` | ldr w8,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcce4"></a> `00bfcce4` | `0a 0c 40 f9` | ldr x10,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfcce8"></a> `00bfcce8` | `09 0c 00 f9` | str x9,[x0, #0x18] | `FALL_THROUGH`
<a id="insn-00bfccec"></a> `00bfccec` | `09 20 40 b9` | ldr w9,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfccf0"></a> `00bfccf0` | `08 20 00 b9` | str w8,[x0, #0x20] | `FALL_THROUGH`
<a id="insn-00bfccf4"></a> `00bfccf4` | `29 20 00 b9` | str w9,[x1, #0x20] | `FALL_THROUGH`
<a id="insn-00bfccf8"></a> `00bfccf8` | `28 24 40 b9` | ldr w8,[x1, #0x24] | `FALL_THROUGH`
<a id="insn-00bfccfc"></a> `00bfccfc` | `09 24 40 b9` | ldr w9,[x0, #0x24] | `FALL_THROUGH`
<a id="insn-00bfcd00"></a> `00bfcd00` | `2a 0c 00 f9` | str x10,[x1, #0x18] | `FALL_THROUGH`
<a id="insn-00bfcd04"></a> `00bfcd04` | `08 24 00 b9` | str w8,[x0, #0x24] | `FALL_THROUGH`
<a id="insn-00bfcd08"></a> `00bfcd08` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfcd0c"></a> `00bfcd0c` | `29 24 00 b9` | str w9,[x1, #0x24] | `FALL_THROUGH`
<a id="insn-00bfcd10"></a> `00bfcd10` | `81 c2 00 91` | add x1,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcd14"></a> `00bfcd14` | `7b 7b 01 94` | bl 0x00c5bb00 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcd18"></a> `00bfcd18` | `80 c2 00 91` | add x0,x20,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcd1c"></a> `00bfcd1c` | `61 c2 00 91` | add x1,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcd20"></a> `00bfcd20` | `3c 8a 01 94` | bl 0x00c5f610 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcd24"></a> `00bfcd24` | `60 c2 00 91` | add x0,x19,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcd28"></a> `00bfcd28` | `e1 23 00 91` | add x1,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfcd2c"></a> `00bfcd2c` | `39 8a 01 94` | bl 0x00c5f610 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcd30"></a> `00bfcd30` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfcd34"></a> `00bfcd34` | `23 72 01 94` | bl 0x00c595c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bfcd38"></a> `00bfcd38` | `68 1e 40 f9` | ldr x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcd3c"></a> `00bfcd3c` | `89 1e 40 f9` | ldr x9,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcd40"></a> `00bfcd40` | `88 1e 00 f9` | str x8,[x20, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcd44"></a> `00bfcd44` | `69 1e 00 f9` | str x9,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-00bfcd48"></a> `00bfcd48` | `68 26 44 a9` | ldp x8,x9,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcd4c"></a> `00bfcd4c` | `8a 2e 44 a9` | ldp x10,x11,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcd50"></a> `00bfcd50` | `88 26 04 a9` | stp x8,x9,[x20, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcd54"></a> `00bfcd54` | `6a 2e 04 a9` | stp x10,x11,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bfcd58"></a> `00bfcd58` | `68 26 45 a9` | ldp x8,x9,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcd5c"></a> `00bfcd5c` | `8a 2e 45 a9` | ldp x10,x11,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcd60"></a> `00bfcd60` | `88 26 05 a9` | stp x8,x9,[x20, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcd64"></a> `00bfcd64` | `6a 2a 00 f9` | str x10,[x19, #0x50] | `FALL_THROUGH`
<a id="insn-00bfcd68"></a> `00bfcd68` | `68 32 40 f9` | ldr x8,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00bfcd6c"></a> `00bfcd6c` | `89 32 40 f9` | ldr x9,[x20, #0x60] | `FALL_THROUGH`
<a id="insn-00bfcd70"></a> `00bfcd70` | `88 32 00 f9` | str x8,[x20, #0x60] | `FALL_THROUGH`
<a id="insn-00bfcd74"></a> `00bfcd74` | `6b a6 05 a9` | stp x11,x9,[x19, #0x58] | `FALL_THROUGH`
<a id="insn-00bfcd78"></a> `00bfcd78` | `68 a6 46 a9` | ldp x8,x9,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00bfcd7c"></a> `00bfcd7c` | `8a ae 46 a9` | ldp x10,x11,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00bfcd80"></a> `00bfcd80` | `88 a6 06 a9` | stp x8,x9,[x20, #0x68] | `FALL_THROUGH`
<a id="insn-00bfcd84"></a> `00bfcd84` | `6a 36 00 f9` | str x10,[x19, #0x68] | `FALL_THROUGH`
<a id="insn-00bfcd88"></a> `00bfcd88` | `68 3e 40 f9` | ldr x8,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bfcd8c"></a> `00bfcd8c` | `89 3e 40 f9` | ldr x9,[x20, #0x78] | `FALL_THROUGH`
<a id="insn-00bfcd90"></a> `00bfcd90` | `88 3e 00 f9` | str x8,[x20, #0x78] | `FALL_THROUGH`
<a id="insn-00bfcd94"></a> `00bfcd94` | `6b 26 07 a9` | stp x11,x9,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfcd98"></a> `00bfcd98` | `68 42 40 f9` | ldr x8,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bfcd9c"></a> `00bfcd9c` | `89 42 40 f9` | ldr x9,[x20, #0x80] | `FALL_THROUGH`
<a id="insn-00bfcda0"></a> `00bfcda0` | `88 42 00 f9` | str x8,[x20, #0x80] | `FALL_THROUGH`
<a id="insn-00bfcda4"></a> `00bfcda4` | `69 42 00 f9` | str x9,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bfcda8"></a> `00bfcda8` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfcdac"></a> `00bfcdac` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfcdb0"></a> `00bfcdb0` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfcdb4"></a> `00bfcdb4` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfcdb8"></a> `00bfcdb8` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfcca0`](#insn-00bfcca0) 範囲 `[['00bfcca0', '00bfcdbb']]`

## 命令位置別の参照

- [`00bfcca8`](#insn-00bfcca8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfccac`](#insn-00bfccac) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcd14`](#insn-00bfcd14) → [`00c5bb00`](../00c5b/00c5bb00.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bb00` · 推定シンボル `None` · 推定型 `None`
- [`00bfcd20`](#insn-00bfcd20) → [`00c5f610`](../00c5f/00c5f610.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f610` · 推定シンボル `None` · 推定型 `None`
- [`00bfcd2c`](#insn-00bfcd2c) → [`00c5f610`](../00c5f/00c5f610.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f610` · 推定シンボル `None` · 推定型 `None`
- [`00bfcd34`](#insn-00bfcd34) → [`00c595c0`](../00c59/00c595c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c595c0` · 推定シンボル `None` · 推定型 `None`
- [`00bfcda8`](#insn-00bfcda8) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfcdac`](#insn-00bfcdac) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfcca8`](#insn-00bfcca8)

~~~json
{
  "source": "00bfcca8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfccac`](#insn-00bfccac)

~~~json
{
  "source": "00bfccac",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcd14`](#insn-00bfcd14)

~~~json
{
  "source": "00bfcd14",
  "target": "00c5bb00",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcd20`](#insn-00bfcd20)

~~~json
{
  "source": "00bfcd20",
  "target": "00c5f610",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcd2c`](#insn-00bfcd2c)

~~~json
{
  "source": "00bfcd2c",
  "target": "00c5f610",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcd34`](#insn-00bfcd34)

~~~json
{
  "source": "00bfcd34",
  "target": "00c595c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfcda8`](#insn-00bfcda8)

~~~json
{
  "source": "00bfcda8",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfcdac`](#insn-00bfcdac)

~~~json
{
  "source": "00bfcdac",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
