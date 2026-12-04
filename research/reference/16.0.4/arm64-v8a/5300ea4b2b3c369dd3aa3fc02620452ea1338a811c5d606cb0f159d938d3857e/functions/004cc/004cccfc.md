# 004cccfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004cccec`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cccec.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/machine_only_observed-0002.md#compare-c854694c4c44d92ea54eac073bd419eb)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004cccfc",
  "name": "_ZN5Botan10hex_decodeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb",
  "size": 32,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "75107ca700aab970a10909437c44114c49ab45289eaeca65a478c736c759cd3e",
  "source_text_sha256": "75107ca700aab970a10909437c44114c49ab45289eaeca65a478c736c759cd3e",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004cccfc",
        "004ccd1b"
      ]
    ],
    "bytes_sha256": "94c1d6a3a6eb32626e04805e0e2b131c050e0da7f34b150213e599a37597c72e",
    "instruction_count": 8,
    "instruction_bytes": 32,
    "body_bytes": 32,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5a490](../00c5a/00c5a490.md)

## 呼び出し先

- [00c5a480](../00c5a/00c5a480.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 421 bytes

~~~c

void _ZN5Botan10hex_decodeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
               (byte *param_1,undefined4 param_2)

{
  ulong uVar1;
  byte *pbVar2;
  
  uVar1 = *(ulong *)(param_1 + 8);
  pbVar2 = *(byte **)(param_1 + 0x10);
  if ((*param_1 & 1) == 0) {
    pbVar2 = param_1 + 1;
    uVar1 = (ulong)(*param_1 >> 1);
  }
  _ZN5Botan10hex_decodeEPKcmb(pbVar2,uVar1,param_2);
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004cccfc"></a> `004cccfc` | `09 00 40 39` | ldrb w9,[x0] | `FALL_THROUGH`
<a id="insn-004ccd00"></a> `004ccd00` | `0b a8 40 a9` | ldp x11,x10,[x0, #0x8] | `FALL_THROUGH`
<a id="insn-004ccd04"></a> `004ccd04` | `e2 03 01 2a` | mov w2,w1 | `FALL_THROUGH`
<a id="insn-004ccd08"></a> `004ccd08` | `2c fd 41 d3` | lsr x12,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004ccd0c"></a> `004ccd0c` | `3f 01 00 72` | tst w9,#0x1 | `FALL_THROUGH`
<a id="insn-004ccd10"></a> `004ccd10` | `40 15 80 9a` | csinc x0,x10,x0,ne | `FALL_THROUGH`
<a id="insn-004ccd14"></a> `004ccd14` | `81 01 8b 9a` | csel x1,x12,x11,eq | `FALL_THROUGH`
<a id="insn-004ccd18"></a> `004ccd18` | `da 35 1e 14` | b 0x00c5a480 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004cccfc`](#insn-004cccfc) 範囲 `[['004cccfc', '004ccd1b']]`

## 命令位置別の参照

- [`004ccd18`](#insn-004ccd18) → [`00c5a480`](../00c5a/00c5a480.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5a480` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ccd18`](#insn-004ccd18)

~~~json
{
  "source": "004ccd18",
  "target": "00c5a480",
  "target_space": "ram",
  "resolution": "function"
}
~~~
