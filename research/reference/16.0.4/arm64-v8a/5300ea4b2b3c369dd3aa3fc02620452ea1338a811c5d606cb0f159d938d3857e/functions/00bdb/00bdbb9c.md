# 00bdbb9c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdb918`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb918.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-746d5f1fe26b057650a8e7d1853acd0c)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdbb9c",
  "name": "_ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokenneERKS2_",
  "size": 108,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "704dafa0d2e5a3b89fe2c6b7ac7fc2e193815de6e3da522e9ebf53c254f810a0",
  "source_text_sha256": "704dafa0d2e5a3b89fe2c6b7ac7fc2e193815de6e3da522e9ebf53c254f810a0",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdbb9c",
        "00bdbc07"
      ]
    ],
    "bytes_sha256": "3be6f6f610e03aa9560ca4ec7e3e9358cbb9e2454340fd6a49f50e64a1f0a98d",
    "instruction_count": 27,
    "instruction_bytes": 108,
    "body_bytes": 108,
    "indirect": 1,
    "unresolved": 1
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c590](../00c5c/00c5c590.md)

## 関連文字列（未確認候補）

~~~text
"app != nullptr"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 486 bytes

~~~c

bool _ZNK8firebase4auth17PhoneAuthProvider19ForceResendingTokenneERKS2_
               (undefined8 *param_1,undefined8 *param_2)

{
  char cVar1;
  long lVar2;
  long *plVar3;
  
  lVar2 = _ZN8firebase10app_common9GetAnyAppEv();
  if (lVar2 == 0) {
    _ZN8firebase9LogAssertEPKcz("app != nullptr");
  }
  plVar3 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar2);
  cVar1 = (**(code **)(*plVar3 + 0xc0))(plVar3,*(undefined8 *)*param_1,*(undefined8 *)*param_2);
  return cVar1 == '\0';
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdbb9c"></a> `00bdbb9c` | `f5 0f 1d f8` | str x21,[sp, #-0x30]! | `FALL_THROUGH`
<a id="insn-00bdbba0"></a> `00bdbba0` | `f4 4f 01 a9` | stp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbba4"></a> `00bdbba4` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbba8"></a> `00bdbba8` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-00bdbbac"></a> `00bdbbac` | `f3 03 01 aa` | mov x19,x1 | `FALL_THROUGH`
<a id="insn-00bdbbb0"></a> `00bdbbb0` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdbbb4"></a> `00bdbbb4` | `77 02 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbbb8"></a> `00bdbbb8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdbbbc"></a> `00bdbbbc` | `80 00 00 b5` | cbnz x0,0x00bdbbcc | `CONDITIONAL_JUMP`
<a id="insn-00bdbbc0"></a> `00bdbbc0` | `a0 b6 ff f0` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdbbc4"></a> `00bdbbc4` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdbbc8"></a> `00bdbbc8` | `da 01 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbbcc"></a> `00bdbbcc` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdbbd0"></a> `00bdbbd0` | `f8 01 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdbbd4"></a> `00bdbbd4` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-00bdbbd8"></a> `00bdbbd8` | `69 02 40 f9` | ldr x9,[x19] | `FALL_THROUGH`
<a id="insn-00bdbbdc"></a> `00bdbbdc` | `0a 00 40 f9` | ldr x10,[x0] | `FALL_THROUGH`
<a id="insn-00bdbbe0"></a> `00bdbbe0` | `01 01 40 f9` | ldr x1,[x8] | `FALL_THROUGH`
<a id="insn-00bdbbe4"></a> `00bdbbe4` | `22 01 40 f9` | ldr x2,[x9] | `FALL_THROUGH`
<a id="insn-00bdbbe8"></a> `00bdbbe8` | `48 61 40 f9` | ldr x8,[x10, #0xc0] | `FALL_THROUGH`
<a id="insn-00bdbbec"></a> `00bdbbec` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdbbf0"></a> `00bdbbf0` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdbbf4"></a> `00bdbbf4` | `f4 4f 41 a9` | ldp x20,x19,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdbbf8"></a> `00bdbbf8` | `1f 1c 00 72` | tst w0,#0xff | `FALL_THROUGH`
<a id="insn-00bdbbfc"></a> `00bdbbfc` | `e0 17 9f 1a` | cset w0,eq | `FALL_THROUGH`
<a id="insn-00bdbc00"></a> `00bdbc00` | `f5 07 43 f8` | ldr x21,[sp], #0x30 | `FALL_THROUGH`
<a id="insn-00bdbc04"></a> `00bdbc04` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdbb9c`](#insn-00bdbb9c) 範囲 `[['00bdbb9c', '00bdbbbf']]`
  - `CONDITIONAL_JUMP` [`00bdbbbc`](#insn-00bdbbbc) → [`00bdbbcc`](#insn-00bdbbcc)
  - `FALL_THROUGH` [`00bdbbbc`](#insn-00bdbbbc) → [`00bdbbc0`](#insn-00bdbbc0)
- ブロック [`00bdbbc0`](#insn-00bdbbc0) 範囲 `[['00bdbbc0', '00bdbbcb']]`
  - `FALL_THROUGH` [`00bdbbc8`](#insn-00bdbbc8) → [`00bdbbcc`](#insn-00bdbbcc)
- ブロック [`00bdbbcc`](#insn-00bdbbcc) 範囲 `[['00bdbbcc', '00bdbc07']]`

## 命令位置別の参照

- [`00bdbb9c`](#insn-00bdbb9c) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbba0`](#insn-00bdbba0) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbba4`](#insn-00bdbba4) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbb4`](#insn-00bdbbb4) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbbc`](#insn-00bdbbbc) → [`00bdbbcc`](#insn-00bdbbcc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbc4`](#insn-00bdbbc4) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdbbc8`](#insn-00bdbbc8) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbd0`](#insn-00bdbbd0) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbf0`](#insn-00bdbbf0) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdbbf4`](#insn-00bdbbf4) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdbb9c`](#insn-00bdbb9c)

~~~json
{
  "source": "00bdbb9c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbba0`](#insn-00bdbba0)

~~~json
{
  "source": "00bdbba0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbba4`](#insn-00bdbba4)

~~~json
{
  "source": "00bdbba4",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbb4`](#insn-00bdbbb4)

~~~json
{
  "source": "00bdbbb4",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbbbc`](#insn-00bdbbbc)

~~~json
{
  "source": "00bdbbbc",
  "target": "00bdbbcc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbc4`](#insn-00bdbbc4)

~~~json
{
  "source": "00bdbbc4",
  "target": "002b25c8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b25c8",
  "offset": 0,
  "size": 15,
  "datatype": "string",
  "bytes": "61707020213d206e756c6c70747200",
  "capture_start": "002b25c8",
  "capture_bytes": 15,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdbbc8`](#insn-00bdbbc8)

~~~json
{
  "source": "00bdbbc8",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbbd0`](#insn-00bdbbd0)

~~~json
{
  "source": "00bdbbd0",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdbbf0`](#insn-00bdbbf0)

~~~json
{
  "source": "00bdbbf0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdbbf4`](#insn-00bdbbf4)

~~~json
{
  "source": "00bdbbf4",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
