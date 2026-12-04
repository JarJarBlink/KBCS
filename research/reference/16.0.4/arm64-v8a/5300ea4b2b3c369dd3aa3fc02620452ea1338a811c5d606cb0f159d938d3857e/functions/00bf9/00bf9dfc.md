# 00bf9dfc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bf9b78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf9b78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0011.md#compare-07e503085805bf35ee57ca631b159025)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bf9dfc",
  "name": "_ZNSt6__ndk112system_errorC2ENS_10error_codeEPKc",
  "size": 280,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "c78f5f8cd74ec8cd85b3d28b6273b652aca6c1c48bcbe055e0b06ad9fe6795df",
  "source_text_sha256": "c78f5f8cd74ec8cd85b3d28b6273b652aca6c1c48bcbe055e0b06ad9fe6795df",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bf9dfc",
        "00bf9f13"
      ]
    ],
    "bytes_sha256": "fdd442c44a840913572cf35b7de8dae7c3c7589d1e3de2cd6f09f30741001870",
    "instruction_count": 70,
    "instruction_bytes": 280,
    "body_bytes": 280,
    "indirect": 0,
    "unresolved": 0
  }
}
~~~

## 呼び出し元

- [00c5f490](../00c5f/00c5f490.md)
- [00c5f4e0](../00c5f/00c5f4e0.md)

## 呼び出し先

- [0043bad4](../0043b/0043bad4.md)
- [00bf9d28](../00bf9/00bf9d28.md)
- [00c591c0](../00c59/00c591c0.md)
- [00c591e0](../00c59/00c591e0.md)
- [00c59310](../00c59/00c59310.md)
- [00c59330](../00c59/00c59330.md)
- [00c5f2d0](../00c5f/00c5f2d0.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1411 bytes

~~~c

void _ZNSt6__ndk112system_errorC2ENS_10error_codeEPKc
               (long *param_1,long param_2,long param_3,char *param_4)

{
  ulong uVar1;
  size_t __n;
  void *__dest;
  ulong local_80;
  size_t local_78;
  void *local_70;
  byte local_68 [16];
  void *local_58;
  long local_50;
  long lStack_48;
  
  local_50 = param_2;
  lStack_48 = param_3;
  __n = strlen(param_4);
  if (0xfffffffffffffff7 < __n) {
                    /* WARNING: Subroutine does not return */
    FUN_0043bad4(&local_80);
  }
  if (__n < 0x17) {
    __dest = (void *)((ulong)&local_80 | 1);
    local_80 = CONCAT71(local_80._1_7_,(char)((int)__n << 1));
    if (__n == 0) goto LAB_00bf9e98;
  }
  else {
    uVar1 = (__n & 0xfffffffffffffff8) + 8;
    if ((__n | 7) != 0x17) {
      uVar1 = __n | 7;
    }
    __dest = (void *)_Znwm(uVar1 + 1);
    local_80 = uVar1 + 1 | 1;
    local_78 = __n;
    local_70 = __dest;
  }
  memcpy(__dest,param_4,__n);
LAB_00bf9e98:
  *(undefined1 *)((long)__dest + __n) = 0;
  FUN_00bf9d28(local_68,&local_50,&local_80);
  _ZNSt13runtime_errorC1ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
            (param_1,local_68);
  if ((local_68[0] & 1) != 0) {
    _ZdlPv(local_58);
  }
  if ((local_80 & 1) != 0) {
    _ZdlPv(local_70);
  }
  *param_1 = (long)(PTR__ZTVNSt6__ndk112system_errorE_00c9ce00 + 0x10);
  param_1[3] = lStack_48;
  param_1[2] = local_50;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bf9dfc"></a> `00bf9dfc` | `3f 23 03 d5` | paciasp | `FALL_THROUGH`
<a id="insn-00bf9e00"></a> `00bf9e00` | `ff 03 02 d1` | sub sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bf9e04"></a> `00bf9e04` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bf9e08"></a> `00bf9e08` | `f7 2b 00 f9` | str x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bf9e0c"></a> `00bf9e0c` | `f6 57 06 a9` | stp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bf9e10"></a> `00bf9e10` | `f4 4f 07 a9` | stp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bf9e14"></a> `00bf9e14` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bf9e18"></a> `00bf9e18` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bf9e1c"></a> `00bf9e1c` | `e0 03 03 aa` | mov x0,x3 | `FALL_THROUGH`
<a id="insn-00bf9e20"></a> `00bf9e20` | `f4 03 03 aa` | mov x20,x3 | `FALL_THROUGH`
<a id="insn-00bf9e24"></a> `00bf9e24` | `a1 0b 3f a9` | stp x1,x2,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00bf9e28"></a> `00bf9e28` | `3a 7d 01 94` | bl 0x00c59310 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9e2c"></a> `00bf9e2c` | `1f 20 00 b1` | cmn x0,#0x8 | `FALL_THROUGH`
<a id="insn-00bf9e30"></a> `00bf9e30` | `e2 06 00 54` | b.cs 0x00bf9f0c | `CONDITIONAL_JUMP`
<a id="insn-00bf9e34"></a> `00bf9e34` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bf9e38"></a> `00bf9e38` | `1f 5c 00 f1` | cmp x0,#0x17 | `FALL_THROUGH`
<a id="insn-00bf9e3c"></a> `00bf9e3c` | `e2 00 00 54` | b.cs 0x00bf9e58 | `CONDITIONAL_JUMP`
<a id="insn-00bf9e40"></a> `00bf9e40` | `a8 7a 1f 53` | lsl w8,w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9e44"></a> `00bf9e44` | `e9 03 00 91` | mov x9,sp | `FALL_THROUGH`
<a id="insn-00bf9e48"></a> `00bf9e48` | `36 01 40 b2` | orr x22,x9,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9e4c"></a> `00bf9e4c` | `e8 03 00 39` | strb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bf9e50"></a> `00bf9e50` | `d5 01 00 b5` | cbnz x21,0x00bf9e88 | `CONDITIONAL_JUMP`
<a id="insn-00bf9e54"></a> `00bf9e54` | `11 00 00 14` | b 0x00bf9e98 | `UNCONDITIONAL_JUMP`
<a id="insn-00bf9e58"></a> `00bf9e58` | `a8 f2 7d 92` | and x8,x21,#-0x8 | `FALL_THROUGH`
<a id="insn-00bf9e5c"></a> `00bf9e5c` | `a9 0a 40 b2` | orr x9,x21,#0x7 | `FALL_THROUGH`
<a id="insn-00bf9e60"></a> `00bf9e60` | `08 21 00 91` | add x8,x8,#0x8 | `FALL_THROUGH`
<a id="insn-00bf9e64"></a> `00bf9e64` | `3f 5d 00 f1` | cmp x9,#0x17 | `FALL_THROUGH`
<a id="insn-00bf9e68"></a> `00bf9e68` | `08 01 89 9a` | csel x8,x8,x9,eq | `FALL_THROUGH`
<a id="insn-00bf9e6c"></a> `00bf9e6c` | `17 05 00 91` | add x23,x8,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9e70"></a> `00bf9e70` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-00bf9e74"></a> `00bf9e74` | `d3 7c 01 94` | bl 0x00c591c0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9e78"></a> `00bf9e78` | `e8 02 40 b2` | orr x8,x23,#0x1 | `FALL_THROUGH`
<a id="insn-00bf9e7c"></a> `00bf9e7c` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bf9e80"></a> `00bf9e80` | `f5 83 00 a9` | stp x21,x0,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bf9e84"></a> `00bf9e84` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00bf9e88"></a> `00bf9e88` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bf9e8c"></a> `00bf9e8c` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bf9e90"></a> `00bf9e90` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-00bf9e94"></a> `00bf9e94` | `27 7d 01 94` | bl 0x00c59330 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9e98"></a> `00bf9e98` | `df 6a 35 38` | strb wzr,[x22, x21, LSL ] | `FALL_THROUGH`
<a id="insn-00bf9e9c"></a> `00bf9e9c` | `e8 63 00 91` | add x8,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bf9ea0"></a> `00bf9ea0` | `a0 43 00 d1` | sub x0,x29,#0x10 | `FALL_THROUGH`
<a id="insn-00bf9ea4"></a> `00bf9ea4` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bf9ea8"></a> `00bf9ea8` | `a0 ff ff 97` | bl 0x00bf9d28 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9eac"></a> `00bf9eac` | `e1 63 00 91` | add x1,sp,#0x18 | `FALL_THROUGH`
<a id="insn-00bf9eb0"></a> `00bf9eb0` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bf9eb4"></a> `00bf9eb4` | `07 95 01 94` | bl 0x00c5f2d0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9eb8"></a> `00bf9eb8` | `e8 63 40 39` | ldrb w8,[sp, #0x18] | `FALL_THROUGH`
<a id="insn-00bf9ebc"></a> `00bf9ebc` | `68 00 00 36` | tbz w8,#0x0,0x00bf9ec8 | `CONDITIONAL_JUMP`
<a id="insn-00bf9ec0"></a> `00bf9ec0` | `e0 17 40 f9` | ldr x0,[sp, #0x28] | `FALL_THROUGH`
<a id="insn-00bf9ec4"></a> `00bf9ec4` | `c7 7c 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9ec8"></a> `00bf9ec8` | `e8 03 40 39` | ldrb w8,[sp] | `FALL_THROUGH`
<a id="insn-00bf9ecc"></a> `00bf9ecc` | `68 00 00 36` | tbz w8,#0x0,0x00bf9ed8 | `CONDITIONAL_JUMP`
<a id="insn-00bf9ed0"></a> `00bf9ed0` | `e0 0b 40 f9` | ldr x0,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bf9ed4"></a> `00bf9ed4` | `c3 7c 01 94` | bl 0x00c591e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bf9ed8"></a> `00bf9ed8` | `08 05 00 f0` | adrp x8,0xc9c000 | `FALL_THROUGH`
<a id="insn-00bf9edc"></a> `00bf9edc` | `08 01 47 f9` | ldr x8,[x8, #0xe00] | `FALL_THROUGH`
<a id="insn-00bf9ee0"></a> `00bf9ee0` | `a0 03 df 3c` | ldur q0,[x29, #-0x10] | `FALL_THROUGH`
<a id="insn-00bf9ee4"></a> `00bf9ee4` | `08 41 00 91` | add x8,x8,#0x10 | `FALL_THROUGH`
<a id="insn-00bf9ee8"></a> `00bf9ee8` | `68 02 00 f9` | str x8,[x19] | `FALL_THROUGH`
<a id="insn-00bf9eec"></a> `00bf9eec` | `60 06 80 3d` | str q0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bf9ef0"></a> `00bf9ef0` | `f4 4f 47 a9` | ldp x20,x19,[sp, #0x70] | `FALL_THROUGH`
<a id="insn-00bf9ef4"></a> `00bf9ef4` | `f7 2b 40 f9` | ldr x23,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-00bf9ef8"></a> `00bf9ef8` | `f6 57 46 a9` | ldp x22,x21,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-00bf9efc"></a> `00bf9efc` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bf9f00"></a> `00bf9f00` | `ff 03 02 91` | add sp,sp,#0x80 | `FALL_THROUGH`
<a id="insn-00bf9f04"></a> `00bf9f04` | `bf 23 03 d5` | autiasp | `FALL_THROUGH`
<a id="insn-00bf9f08"></a> `00bf9f08` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bf9f0c"></a> `00bf9f0c` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-00bf9f10"></a> `00bf9f10` | `f1 06 e1 97` | bl 0x0043bad4 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bf9dfc`](#insn-00bf9dfc) 範囲 `[['00bf9dfc', '00bf9e33']]`
  - `CONDITIONAL_JUMP` [`00bf9e30`](#insn-00bf9e30) → [`00bf9f0c`](#insn-00bf9f0c)
  - `FALL_THROUGH` [`00bf9e30`](#insn-00bf9e30) → [`00bf9e34`](#insn-00bf9e34)
- ブロック [`00bf9e34`](#insn-00bf9e34) 範囲 `[['00bf9e34', '00bf9e3f']]`
  - `CONDITIONAL_JUMP` [`00bf9e3c`](#insn-00bf9e3c) → [`00bf9e58`](#insn-00bf9e58)
  - `FALL_THROUGH` [`00bf9e3c`](#insn-00bf9e3c) → [`00bf9e40`](#insn-00bf9e40)
- ブロック [`00bf9e40`](#insn-00bf9e40) 範囲 `[['00bf9e40', '00bf9e53']]`
  - `CONDITIONAL_JUMP` [`00bf9e50`](#insn-00bf9e50) → [`00bf9e88`](#insn-00bf9e88)
  - `FALL_THROUGH` [`00bf9e50`](#insn-00bf9e50) → [`00bf9e54`](#insn-00bf9e54)
- ブロック [`00bf9e54`](#insn-00bf9e54) 範囲 `[['00bf9e54', '00bf9e57']]`
  - `UNCONDITIONAL_JUMP` [`00bf9e54`](#insn-00bf9e54) → [`00bf9e98`](#insn-00bf9e98)
- ブロック [`00bf9e58`](#insn-00bf9e58) 範囲 `[['00bf9e58', '00bf9e87']]`
  - `FALL_THROUGH` [`00bf9e84`](#insn-00bf9e84) → [`00bf9e88`](#insn-00bf9e88)
- ブロック [`00bf9e88`](#insn-00bf9e88) 範囲 `[['00bf9e88', '00bf9e97']]`
  - `FALL_THROUGH` [`00bf9e94`](#insn-00bf9e94) → [`00bf9e98`](#insn-00bf9e98)
- ブロック [`00bf9e98`](#insn-00bf9e98) 範囲 `[['00bf9e98', '00bf9ebf']]`
  - `CONDITIONAL_JUMP` [`00bf9ebc`](#insn-00bf9ebc) → [`00bf9ec8`](#insn-00bf9ec8)
  - `FALL_THROUGH` [`00bf9ebc`](#insn-00bf9ebc) → [`00bf9ec0`](#insn-00bf9ec0)
- ブロック [`00bf9ec0`](#insn-00bf9ec0) 範囲 `[['00bf9ec0', '00bf9ec7']]`
  - `FALL_THROUGH` [`00bf9ec4`](#insn-00bf9ec4) → [`00bf9ec8`](#insn-00bf9ec8)
- ブロック [`00bf9ec8`](#insn-00bf9ec8) 範囲 `[['00bf9ec8', '00bf9ecf']]`
  - `CONDITIONAL_JUMP` [`00bf9ecc`](#insn-00bf9ecc) → [`00bf9ed8`](#insn-00bf9ed8)
  - `FALL_THROUGH` [`00bf9ecc`](#insn-00bf9ecc) → [`00bf9ed0`](#insn-00bf9ed0)
- ブロック [`00bf9ed0`](#insn-00bf9ed0) 範囲 `[['00bf9ed0', '00bf9ed7']]`
  - `FALL_THROUGH` [`00bf9ed4`](#insn-00bf9ed4) → [`00bf9ed8`](#insn-00bf9ed8)
- ブロック [`00bf9ed8`](#insn-00bf9ed8) 範囲 `[['00bf9ed8', '00bf9f0b']]`
- ブロック [`00bf9f0c`](#insn-00bf9f0c) 範囲 `[['00bf9f0c', '00bf9f13']]`

## 命令位置別の参照

- [`00bf9e04`](#insn-00bf9e04) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e08`](#insn-00bf9e08) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e0c`](#insn-00bf9e0c) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e10`](#insn-00bf9e10) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e24`](#insn-00bf9e24) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e28`](#insn-00bf9e28) → [`00c59310`](../00c59/00c59310.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59310` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e30`](#insn-00bf9e30) → [`00bf9f0c`](#insn-00bf9f0c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e3c`](#insn-00bf9e3c) → [`00bf9e58`](#insn-00bf9e58) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e4c`](#insn-00bf9e4c) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e50`](#insn-00bf9e50) → [`00bf9e88`](#insn-00bf9e88) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e54`](#insn-00bf9e54) → [`00bf9e98`](#insn-00bf9e98) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e74`](#insn-00bf9e74) → [`00c591c0`](../00c59/00c591c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591c0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e80`](#insn-00bf9e80) → `Stack[-0x78]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e84`](#insn-00bf9e84) → `Stack[-0x80]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9e94`](#insn-00bf9e94) → [`00c59330`](../00c59/00c59330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59330` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ea8`](#insn-00bf9ea8) → [`00bf9d28`](00bf9d28.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bf9d28` · 推定シンボル `None` · 推定型 `None`
- [`00bf9eb4`](#insn-00bf9eb4) → [`00c5f2d0`](../00c5f/00c5f2d0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5f2d0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9eb8`](#insn-00bf9eb8) → `Stack[-0x68]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ebc`](#insn-00bf9ebc) → [`00bf9ec8`](#insn-00bf9ec8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ec0`](#insn-00bf9ec0) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ec4`](#insn-00bf9ec4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ec8`](#insn-00bf9ec8) → `Stack[-0x80]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ecc`](#insn-00bf9ecc) → [`00bf9ed8`](#insn-00bf9ed8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ed0`](#insn-00bf9ed0) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ed4`](#insn-00bf9ed4) → [`00c591e0`](../00c59/00c591e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c591e0` · 推定シンボル `None` · 推定型 `None`
- [`00bf9edc`](#insn-00bf9edc) → `00c9ce00`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`00bf9ee0`](#insn-00bf9ee0) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ee8`](#insn-00bf9ee8) → `00c93ea0`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1[40]`
- [`00bf9ef0`](#insn-00bf9ef0) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ef4`](#insn-00bf9ef4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9ef8`](#insn-00bf9ef8) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9efc`](#insn-00bf9efc) → `Stack[-0x40]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bf9f10`](#insn-00bf9f10) → [`0043bad4`](../0043b/0043bad4.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0043bad4` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bf9e04`](#insn-00bf9e04)

~~~json
{
  "source": "00bf9e04",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e08`](#insn-00bf9e08)

~~~json
{
  "source": "00bf9e08",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e0c`](#insn-00bf9e0c)

~~~json
{
  "source": "00bf9e0c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e10`](#insn-00bf9e10)

~~~json
{
  "source": "00bf9e10",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e24`](#insn-00bf9e24)

~~~json
{
  "source": "00bf9e24",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e28`](#insn-00bf9e28)

~~~json
{
  "source": "00bf9e28",
  "target": "00c59310",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9e30`](#insn-00bf9e30)

~~~json
{
  "source": "00bf9e30",
  "target": "00bf9f0c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e3c`](#insn-00bf9e3c)

~~~json
{
  "source": "00bf9e3c",
  "target": "00bf9e58",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e4c`](#insn-00bf9e4c)

~~~json
{
  "source": "00bf9e4c",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e50`](#insn-00bf9e50)

~~~json
{
  "source": "00bf9e50",
  "target": "00bf9e88",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e54`](#insn-00bf9e54)

~~~json
{
  "source": "00bf9e54",
  "target": "00bf9e98",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e74`](#insn-00bf9e74)

~~~json
{
  "source": "00bf9e74",
  "target": "00c591c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9e80`](#insn-00bf9e80)

~~~json
{
  "source": "00bf9e80",
  "target": "Stack[-0x78]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e84`](#insn-00bf9e84)

~~~json
{
  "source": "00bf9e84",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9e94`](#insn-00bf9e94)

~~~json
{
  "source": "00bf9e94",
  "target": "00c59330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9ea8`](#insn-00bf9ea8)

~~~json
{
  "source": "00bf9ea8",
  "target": "00bf9d28",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9eb4`](#insn-00bf9eb4)

~~~json
{
  "source": "00bf9eb4",
  "target": "00c5f2d0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9eb8`](#insn-00bf9eb8)

~~~json
{
  "source": "00bf9eb8",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ebc`](#insn-00bf9ebc)

~~~json
{
  "source": "00bf9ebc",
  "target": "00bf9ec8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ec0`](#insn-00bf9ec0)

~~~json
{
  "source": "00bf9ec0",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ec4`](#insn-00bf9ec4)

~~~json
{
  "source": "00bf9ec4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9ec8`](#insn-00bf9ec8)

~~~json
{
  "source": "00bf9ec8",
  "target": "Stack[-0x80]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ecc`](#insn-00bf9ecc)

~~~json
{
  "source": "00bf9ecc",
  "target": "00bf9ed8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ed0`](#insn-00bf9ed0)

~~~json
{
  "source": "00bf9ed0",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ed4`](#insn-00bf9ed4)

~~~json
{
  "source": "00bf9ed4",
  "target": "00c591e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bf9edc`](#insn-00bf9edc)

~~~json
{
  "source": "00bf9edc",
  "target": "00c9ce00",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c9ce00",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`00bf9ee0`](#insn-00bf9ee0)

~~~json
{
  "source": "00bf9ee0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ee8`](#insn-00bf9ee8)

~~~json
{
  "source": "00bf9ee8",
  "target": "00c93ea0",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c93e90",
  "offset": 16,
  "size": 40,
  "datatype": "undefined1[40]",
  "capture_state": "contains_relocation"
}
~~~
- 参照命令 [`00bf9ef0`](#insn-00bf9ef0)

~~~json
{
  "source": "00bf9ef0",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ef4`](#insn-00bf9ef4)

~~~json
{
  "source": "00bf9ef4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9ef8`](#insn-00bf9ef8)

~~~json
{
  "source": "00bf9ef8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9efc`](#insn-00bf9efc)

~~~json
{
  "source": "00bf9efc",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bf9f10`](#insn-00bf9f10)

~~~json
{
  "source": "00bf9f10",
  "target": "0043bad4",
  "target_space": "ram",
  "resolution": "function"
}
~~~
