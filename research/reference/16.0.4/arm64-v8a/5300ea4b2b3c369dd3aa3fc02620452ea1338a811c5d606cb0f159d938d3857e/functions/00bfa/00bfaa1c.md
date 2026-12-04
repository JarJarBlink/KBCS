# 00bfaa1c

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bfa798`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa798.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0043.md#compare-1064684c9543c0a00afedad25cc231c7)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bfaa1c",
  "name": "_ZNSt6__ndk117__assoc_sub_state24set_value_at_thread_exitEv",
  "size": 128,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "981218aa8948b0b94b21b3b8f24e7ad3a5f6fb548b3f5a8347a1e7f3e8f28502",
  "source_text_sha256": "981218aa8948b0b94b21b3b8f24e7ad3a5f6fb548b3f5a8347a1e7f3e8f28502",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bfaa1c",
        "00bfaa9b"
      ]
    ],
    "bytes_sha256": "831991384dc1da8ed08ccd3d38e9a5b8943bb22114fdd79c4f18f40a9922e12c",
    "instruction_count": 32,
    "instruction_bytes": 128,
    "body_bytes": 128,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f550](../00c5f/00c5f550.md)

## 呼び出し先

- [0045aa44](../0045a/0045aa44.md)
- [00c59410](../00c59/00c59410.md)
- [00c59420](../00c59/00c59420.md)
- [00c59460](../00c59/00c59460.md)
- [00c59620](../00c59/00c59620.md)
- [00c5f520](../00c5f/00c5f520.md)
- [00c5f560](../00c5f/00c5f560.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 839 bytes

~~~c

void _ZNSt6__ndk117__assoc_sub_state24set_value_at_thread_exitEv(long param_1)

{
  pthread_key_t *ppVar1;
  void *pvVar2;
  long lVar3;
  undefined8 local_28;
  
  _ZNSt6__ndk15mutex4lockEv(param_1 + 0x18);
  if ((*(byte *)(param_1 + 0x70) & 1) == 0) {
    lVar3 = *(long *)(param_1 + 0x10);
    local_28 = 0;
    _ZNSt13exception_ptrD1Ev(&local_28);
    if (lVar3 == 0) {
      *(uint *)(param_1 + 0x70) = *(uint *)(param_1 + 0x70) | 1;
      ppVar1 = (pthread_key_t *)_ZNSt6__ndk119__thread_local_dataEv();
      pvVar2 = pthread_getspecific(*ppVar1);
      _ZNSt6__ndk115__thread_struct27__make_ready_at_thread_exitEPNS_17__assoc_sub_stateE
                (pvVar2,param_1);
      _ZNSt6__ndk15mutex6unlockEv(param_1 + 0x18);
      return;
    }
  }
                    /* WARNING: Subroutine does not return */
  FUN_0045aa44(2);
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bfaa1c"></a> `00bfaa1c` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bfaa20"></a> `00bfaa20` | `ff c3 00 d1` | sub sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfaa24"></a> `00bfaa24` | `fd 7b 01 a9` | stp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaa28"></a> `00bfaa28` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfaa2c"></a> `00bfaa2c` | `fd 43 00 91` | add x29,sp,#0x10 | `FALL_THROUGH`
<a id="insn-00bfaa30"></a> `00bfaa30` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bfaa34"></a> `00bfaa34` | `00 60 00 91` | add x0,x0,#0x18 | `FALL_THROUGH`
<a id="insn-00bfaa38"></a> `00bfaa38` | `76 7a 01 94` | bl 0x00c59410 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa3c"></a> `00bfaa3c` | `68 c2 41 39` | ldrb w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfaa40"></a> `00bfaa40` | `a8 02 00 37` | tbnz w8,#0x0,0x00bfaa94 | `CONDITIONAL_JUMP`
<a id="insn-00bfaa44"></a> `00bfaa44` | `74 0a 40 f9` | ldr x20,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaa48"></a> `00bfaa48` | `e0 23 00 91` | add x0,sp,#0x8 | `FALL_THROUGH`
<a id="insn-00bfaa4c"></a> `00bfaa4c` | `ff 07 00 f9` | str xzr,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bfaa50"></a> `00bfaa50` | `f4 7a 01 94` | bl 0x00c59620 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa54"></a> `00bfaa54` | `14 02 00 b5` | cbnz x20,0x00bfaa94 | `CONDITIONAL_JUMP`
<a id="insn-00bfaa58"></a> `00bfaa58` | `68 72 40 b9` | ldr w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfaa5c"></a> `00bfaa5c` | `08 01 00 32` | orr w8,w8,#0x1 | `FALL_THROUGH`
<a id="insn-00bfaa60"></a> `00bfaa60` | `68 72 00 b9` | str w8,[x19, #0x70] | `FALL_THROUGH`
<a id="insn-00bfaa64"></a> `00bfaa64` | `7f 7a 01 94` | bl 0x00c59460 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa68"></a> `00bfaa68` | `00 00 40 b9` | ldr w0,[x0] | `FALL_THROUGH`
<a id="insn-00bfaa6c"></a> `00bfaa6c` | `ad 92 01 94` | bl 0x00c5f520 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa70"></a> `00bfaa70` | `e1 03 13 aa` | mov x1,x19 | `FALL_THROUGH`
<a id="insn-00bfaa74"></a> `00bfaa74` | `bb 92 01 94` | bl 0x00c5f560 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa78"></a> `00bfaa78` | `60 62 00 91` | add x0,x19,#0x18 | `FALL_THROUGH`
<a id="insn-00bfaa7c"></a> `00bfaa7c` | `69 7a 01 94` | bl 0x00c59420 | `UNCONDITIONAL_CALL`
<a id="insn-00bfaa80"></a> `00bfaa80` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bfaa84"></a> `00bfaa84` | `fd 7b 41 a9` | ldp x29,x30,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bfaa88"></a> `00bfaa88` | `ff c3 00 91` | add sp,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bfaa8c"></a> `00bfaa8c` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bfaa90"></a> `00bfaa90` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bfaa94"></a> `00bfaa94` | `40 00 80 52` | mov w0,#0x2 | `FALL_THROUGH`
<a id="insn-00bfaa98"></a> `00bfaa98` | `eb 7f e1 97` | bl 0x0045aa44 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bfaa1c`](#insn-00bfaa1c) 範囲 `[['00bfaa1c', '00bfaa43']]`
  - `CONDITIONAL_JUMP` [`00bfaa40`](#insn-00bfaa40) → [`00bfaa94`](#insn-00bfaa94)
  - `FALL_THROUGH` [`00bfaa40`](#insn-00bfaa40) → [`00bfaa44`](#insn-00bfaa44)
- ブロック [`00bfaa44`](#insn-00bfaa44) 範囲 `[['00bfaa44', '00bfaa57']]`
  - `CONDITIONAL_JUMP` [`00bfaa54`](#insn-00bfaa54) → [`00bfaa94`](#insn-00bfaa94)
  - `FALL_THROUGH` [`00bfaa54`](#insn-00bfaa54) → [`00bfaa58`](#insn-00bfaa58)
- ブロック [`00bfaa58`](#insn-00bfaa58) 範囲 `[['00bfaa58', '00bfaa93']]`
- ブロック [`00bfaa94`](#insn-00bfaa94) 範囲 `[['00bfaa94', '00bfaa9b']]`

## 命令位置別の参照

- [`00bfaa24`](#insn-00bfaa24) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa28`](#insn-00bfaa28) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa38`](#insn-00bfaa38) → [`00c59410`](../00c59/00c59410.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59410` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa40`](#insn-00bfaa40) → [`00bfaa94`](#insn-00bfaa94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa4c`](#insn-00bfaa4c) → `Stack[-0x28]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa50`](#insn-00bfaa50) → [`00c59620`](../00c59/00c59620.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59620` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa54`](#insn-00bfaa54) → [`00bfaa94`](#insn-00bfaa94) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa64`](#insn-00bfaa64) → [`00c59460`](../00c59/00c59460.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59460` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa6c`](#insn-00bfaa6c) → [`00c5f520`](../00c5f/00c5f520.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f520` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa74`](#insn-00bfaa74) → [`00c5f560`](../00c5f/00c5f560.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f560` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa7c`](#insn-00bfaa7c) → [`00c59420`](../00c59/00c59420.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59420` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa80`](#insn-00bfaa80) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa84`](#insn-00bfaa84) → `Stack[-0x20]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bfaa98`](#insn-00bfaa98) → [`0045aa44`](../0045a/0045aa44.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0045aa44` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bfaa24`](#insn-00bfaa24)

~~~json
{
  "source": "00bfaa24",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa28`](#insn-00bfaa28)

~~~json
{
  "source": "00bfaa28",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa38`](#insn-00bfaa38)

~~~json
{
  "source": "00bfaa38",
  "target": "00c59410",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa40`](#insn-00bfaa40)

~~~json
{
  "source": "00bfaa40",
  "target": "00bfaa94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa4c`](#insn-00bfaa4c)

~~~json
{
  "source": "00bfaa4c",
  "target": "Stack[-0x28]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa50`](#insn-00bfaa50)

~~~json
{
  "source": "00bfaa50",
  "target": "00c59620",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa54`](#insn-00bfaa54)

~~~json
{
  "source": "00bfaa54",
  "target": "00bfaa94",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa64`](#insn-00bfaa64)

~~~json
{
  "source": "00bfaa64",
  "target": "00c59460",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa6c`](#insn-00bfaa6c)

~~~json
{
  "source": "00bfaa6c",
  "target": "00c5f520",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa74`](#insn-00bfaa74)

~~~json
{
  "source": "00bfaa74",
  "target": "00c5f560",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa7c`](#insn-00bfaa7c)

~~~json
{
  "source": "00bfaa7c",
  "target": "00c59420",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bfaa80`](#insn-00bfaa80)

~~~json
{
  "source": "00bfaa80",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa84`](#insn-00bfaa84)

~~~json
{
  "source": "00bfaa84",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bfaa98`](#insn-00bfaa98)

~~~json
{
  "source": "00bfaa98",
  "target": "0045aa44",
  "target_space": "ram",
  "resolution": "function"
}
~~~
