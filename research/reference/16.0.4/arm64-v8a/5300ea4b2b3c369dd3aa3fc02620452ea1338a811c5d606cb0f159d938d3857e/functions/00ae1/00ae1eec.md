# 00ae1eec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00ae1c68`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ae1/00ae1c68.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/alignment_unresolved-0008.md#compare-52cbb0eb3cec0bfa8b1e73bad519c62a)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00ae1eec",
  "name": "FUN_00ae1eec",
  "size": 100,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ce7ae96647c7c32272141634e9eabae2cd8dd6c908b46d9d85fabe88aeda9ffa",
  "source_text_sha256": "ce7ae96647c7c32272141634e9eabae2cd8dd6c908b46d9d85fabe88aeda9ffa",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00ae1eec",
        "00ae1f4f"
      ]
    ],
    "bytes_sha256": "364c5d243335ca0c36a683e0820fe734554fa59cad846231d516ff01f5cdf39a",
    "instruction_count": 25,
    "instruction_bytes": 100,
    "body_bytes": 100,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00ad8234](../00ad8/00ad8234.md)

## 呼び出し先

- [009e2328](../009e2/009e2328.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 534 bytes

~~~c

undefined8 FUN_00ae1eec(long param_1)

{
  undefined8 uVar1;
  
  if (0x2f < (int)((uint)(*(byte *)(param_1 + 0xcc1e) ^ *(byte *)(param_1 + 0xcbf6)) << 0x10 |
                   (uint)(*(byte *)(param_1 + 0xcc1f) ^ *(byte *)(param_1 + 0xcbf7)) << 0x18 |
                   (uint)(*(byte *)(param_1 + 0xcc1d) ^ *(byte *)(param_1 + 0xcbf5)) << 8 |
                  (uint)(*(byte *)(param_1 + 0xcc1c) ^ *(byte *)(param_1 + 0xcbf4)))) {
    return 1;
  }
  uVar1 = FUN_009e2328(param_1 + 0x50,0xffffffff,0xffffffff);
  return uVar1;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00ae1eec"></a> `00ae1eec` | `08 30 40 91` | add x8,x0,#0xc, LSL #12 | `FALL_THROUGH`
<a id="insn-00ae1ef0"></a> `00ae1ef0` | `09 d9 6f 39` | ldrb w9,[x8, #0xbf6] | `FALL_THROUGH`
<a id="insn-00ae1ef4"></a> `00ae1ef4` | `0a 79 70 39` | ldrb w10,[x8, #0xc1e] | `FALL_THROUGH`
<a id="insn-00ae1ef8"></a> `00ae1ef8` | `0b 7d 70 39` | ldrb w11,[x8, #0xc1f] | `FALL_THROUGH`
<a id="insn-00ae1efc"></a> `00ae1efc` | `0c d5 6f 39` | ldrb w12,[x8, #0xbf5] | `FALL_THROUGH`
<a id="insn-00ae1f00"></a> `00ae1f00` | `49 01 09 4a` | eor w9,w10,w9 | `FALL_THROUGH`
<a id="insn-00ae1f04"></a> `00ae1f04` | `0a dd 6f 39` | ldrb w10,[x8, #0xbf7] | `FALL_THROUGH`
<a id="insn-00ae1f08"></a> `00ae1f08` | `29 3d 10 53` | lsl w9,w9,#0x10 | `FALL_THROUGH`
<a id="insn-00ae1f0c"></a> `00ae1f0c` | `6a 01 0a 4a` | eor w10,w11,w10 | `FALL_THROUGH`
<a id="insn-00ae1f10"></a> `00ae1f10` | `0b 75 70 39` | ldrb w11,[x8, #0xc1d] | `FALL_THROUGH`
<a id="insn-00ae1f14"></a> `00ae1f14` | `29 61 0a 2a` | orr w9,w9,w10, LSL #0x18 | `FALL_THROUGH`
<a id="insn-00ae1f18"></a> `00ae1f18` | `0a d1 6f 39` | ldrb w10,[x8, #0xbf4] | `FALL_THROUGH`
<a id="insn-00ae1f1c"></a> `00ae1f1c` | `08 71 70 39` | ldrb w8,[x8, #0xc1c] | `FALL_THROUGH`
<a id="insn-00ae1f20"></a> `00ae1f20` | `6b 01 0c 4a` | eor w11,w11,w12 | `FALL_THROUGH`
<a id="insn-00ae1f24"></a> `00ae1f24` | `29 21 0b 2a` | orr w9,w9,w11, LSL #0x8 | `FALL_THROUGH`
<a id="insn-00ae1f28"></a> `00ae1f28` | `08 01 0a 4a` | eor w8,w8,w10 | `FALL_THROUGH`
<a id="insn-00ae1f2c"></a> `00ae1f2c` | `28 01 08 2a` | orr w8,w9,w8 | `FALL_THROUGH`
<a id="insn-00ae1f30"></a> `00ae1f30` | `1f bd 00 71` | cmp w8,#0x2f | `FALL_THROUGH`
<a id="insn-00ae1f34"></a> `00ae1f34` | `6d 00 00 54` | b.le 0x00ae1f40 | `CONDITIONAL_JUMP`
<a id="insn-00ae1f38"></a> `00ae1f38` | `20 00 80 52` | mov w0,#0x1 | `FALL_THROUGH`
<a id="insn-00ae1f3c"></a> `00ae1f3c` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00ae1f40"></a> `00ae1f40` | `00 40 01 91` | add x0,x0,#0x50 | `FALL_THROUGH`
<a id="insn-00ae1f44"></a> `00ae1f44` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00ae1f48"></a> `00ae1f48` | `02 00 80 12` | mov w2,#0xffffffff | `FALL_THROUGH`
<a id="insn-00ae1f4c"></a> `00ae1f4c` | `f7 00 fc 17` | b 0x009e2328 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00ae1eec`](#insn-00ae1eec) 範囲 `[['00ae1eec', '00ae1f37']]`
  - `CONDITIONAL_JUMP` [`00ae1f34`](#insn-00ae1f34) → [`00ae1f40`](#insn-00ae1f40)
  - `FALL_THROUGH` [`00ae1f34`](#insn-00ae1f34) → [`00ae1f38`](#insn-00ae1f38)
- ブロック [`00ae1f38`](#insn-00ae1f38) 範囲 `[['00ae1f38', '00ae1f3f']]`
- ブロック [`00ae1f40`](#insn-00ae1f40) 範囲 `[['00ae1f40', '00ae1f4f']]`

## 命令位置別の参照

- [`00ae1f34`](#insn-00ae1f34) → [`00ae1f40`](#insn-00ae1f40) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00ae1f4c`](#insn-00ae1f4c) → [`009e2328`](../009e2/009e2328.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `009e2328` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00ae1f34`](#insn-00ae1f34)

~~~json
{
  "source": "00ae1f34",
  "target": "00ae1f40",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00ae1f4c`](#insn-00ae1f4c)

~~~json
{
  "source": "00ae1f4c",
  "target": "009e2328",
  "target_space": "ram",
  "resolution": "function"
}
~~~
