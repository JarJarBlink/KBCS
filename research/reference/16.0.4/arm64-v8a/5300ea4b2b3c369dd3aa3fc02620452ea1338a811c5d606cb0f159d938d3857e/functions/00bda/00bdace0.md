# 00bdace0

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bdaa5c`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bdaa5c.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/priority-0083.md#compare-2b93915add6fae4bf9e7b931ac7b14b2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bdace0",
  "name": "_ZN8firebase4auth18GitHubAuthProvider13GetCredentialEPKc",
  "size": 332,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "9ea9d75671542227d181fa39419d88a1875ce912a26ab874ff63cc99db2fd962",
  "source_text_sha256": "9ea9d75671542227d181fa39419d88a1875ce912a26ab874ff63cc99db2fd962",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bdace0",
        "00bdae2b"
      ]
    ],
    "bytes_sha256": "daae713678e4255c8391b487d0ff368fa2f2300dd3716b35ccad97f2b7f97e4d",
    "instruction_count": 83,
    "instruction_bytes": 332,
    "body_bytes": 332,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

解決済みの記録なし。

## 呼び出し先

- [00c5bed0](../00c5b/00c5bed0.md)
- [00c5bfd0](../00c5b/00c5bfd0.md)
- [00c5c290](../00c5c/00c5c290.md)
- [00c5c330](../00c5c/00c5c330.md)
- [00c5c3b0](../00c5c/00c5c3b0.md)
- [00c5c590](../00c5c/00c5c590.md)

## 関連文字列（未確認候補）

~~~text
"Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
"app != nullptr"
"g_methods_cached"
"token"
~~~

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 1619 bytes

~~~c

void _ZN8firebase4auth18GitHubAuthProvider13GetCredentialEPKc(undefined8 *param_1,long param_2)

{
  long lVar1;
  long *plVar2;
  undefined8 uVar3;
  ulong uVar4;
  long lVar5;
  char *pcVar6;
  
  if (param_2 == 0) {
    pcVar6 = "token";
  }
  else {
    if (DAT_01128038 != '\0') {
      lVar1 = _ZN8firebase10app_common9GetAnyAppEv();
      if (lVar1 == 0) {
        _ZN8firebase9LogAssertEPKcz("app != nullptr");
      }
      plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar1);
      uVar3 = (**(code **)(*plVar2 + 0x538))(plVar2,param_2);
      lVar1 = _ZN7_JNIEnv22CallStaticObjectMethodEP7_jclassP10_jmethodIDz
                        (plVar2,DAT_01127de8,DAT_01127df8,uVar3);
      uVar4 = _ZN8firebase4util26CheckAndClearJniExceptionsEP7_JNIEnv(plVar2);
      (**(code **)(*plVar2 + 0xb8))(plVar2,uVar3);
      uVar3 = 0;
      if (((uVar4 & 1) == 0) && (lVar1 != 0)) {
        lVar5 = _ZN8firebase10app_common9GetAnyAppEv();
        if (lVar5 == 0) {
          _ZN8firebase9LogAssertEPKcz("app != nullptr");
        }
        plVar2 = (long *)_ZNK8firebase3App9GetJNIEnvEv(lVar5);
        uVar3 = (**(code **)(*plVar2 + 0xa8))(plVar2,lVar1);
        (**(code **)(*plVar2 + 0xb8))(plVar2,lVar1);
      }
      goto LAB_00bdae08;
    }
    _ZN8firebase8LogErrorEPKcz("g_methods_cached");
    pcVar6 = 
    "Firebase Auth was not initialized, unable to create a Credential. Create an Auth instance first."
    ;
  }
  _ZN8firebase9LogAssertEPKcz(pcVar6);
  uVar3 = 0;
LAB_00bdae08:
  *param_1 = uVar3;
  *(undefined4 *)(param_1 + 1) = 0;
  param_1[3] = 0;
  param_1[4] = 0;
  param_1[2] = 0;
  return;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bdace0"></a> `00bdace0` | `f7 0f 1c f8` | str x23,[sp, #-0x40]! | `FALL_THROUGH`
<a id="insn-00bdace4"></a> `00bdace4` | `f6 57 01 a9` | stp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdace8"></a> `00bdace8` | `f4 4f 02 a9` | stp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdacec"></a> `00bdacec` | `fd 7b 03 a9` | stp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdacf0"></a> `00bdacf0` | `fd c3 00 91` | add x29,sp,#0x30 | `FALL_THROUGH`
<a id="insn-00bdacf4"></a> `00bdacf4` | `f3 03 08 aa` | mov x19,x8 | `FALL_THROUGH`
<a id="insn-00bdacf8"></a> `00bdacf8` | `40 07 00 b4` | cbz x0,0x00bdade0 | `CONDITIONAL_JUMP`
<a id="insn-00bdacfc"></a> `00bdacfc` | `68 2a 00 d0` | adrp x8,0x1128000 | `FALL_THROUGH`
<a id="insn-00bdad00"></a> `00bdad00` | `08 e1 40 39` | ldrb w8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-00bdad04"></a> `00bdad04` | `48 07 00 34` | cbz w8,0x00bdadec | `CONDITIONAL_JUMP`
<a id="insn-00bdad08"></a> `00bdad08` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdad0c"></a> `00bdad0c` | `21 06 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad10"></a> `00bdad10` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdad14"></a> `00bdad14` | `80 00 00 b5` | cbnz x0,0x00bdad24 | `CONDITIONAL_JUMP`
<a id="insn-00bdad18"></a> `00bdad18` | `c0 b6 ff 90` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdad1c"></a> `00bdad1c` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdad20"></a> `00bdad20` | `84 05 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad24"></a> `00bdad24` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdad28"></a> `00bdad28` | `a2 05 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad2c"></a> `00bdad2c` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdad30"></a> `00bdad30` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdad34"></a> `00bdad34` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdad38"></a> `00bdad38` | `08 9d 42 f9` | ldr x8,[x8, #0x538] | `FALL_THROUGH`
<a id="insn-00bdad3c"></a> `00bdad3c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdad40"></a> `00bdad40` | `68 2a 00 b0` | adrp x8,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdad44"></a> `00bdad44` | `69 2a 00 b0` | adrp x9,0x1127000 | `FALL_THROUGH`
<a id="insn-00bdad48"></a> `00bdad48` | `01 f5 46 f9` | ldr x1,[x8, #0xde8] | `FALL_THROUGH`
<a id="insn-00bdad4c"></a> `00bdad4c` | `22 fd 46 f9` | ldr x2,[x9, #0xdf8] | `FALL_THROUGH`
<a id="insn-00bdad50"></a> `00bdad50` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdad54"></a> `00bdad54` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdad58"></a> `00bdad58` | `e3 03 16 aa` | mov x3,x22 | `FALL_THROUGH`
<a id="insn-00bdad5c"></a> `00bdad5c` | `5d 04 02 94` | bl 0x00c5bed0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad60"></a> `00bdad60` | `f4 03 00 aa` | mov x20,x0 | `FALL_THROUGH`
<a id="insn-00bdad64"></a> `00bdad64` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdad68"></a> `00bdad68` | `4a 05 02 94` | bl 0x00c5c290 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad6c"></a> `00bdad6c` | `a8 02 40 f9` | ldr x8,[x21] | `FALL_THROUGH`
<a id="insn-00bdad70"></a> `00bdad70` | `f7 03 00 2a` | mov w23,w0 | `FALL_THROUGH`
<a id="insn-00bdad74"></a> `00bdad74` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdad78"></a> `00bdad78` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-00bdad7c"></a> `00bdad7c` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdad80"></a> `00bdad80` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdad84"></a> `00bdad84` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdad88"></a> `00bdad88` | `17 04 00 37` | tbnz w23,#0x0,0x00bdae08 | `CONDITIONAL_JUMP`
<a id="insn-00bdad8c"></a> `00bdad8c` | `f4 03 00 b4` | cbz x20,0x00bdae08 | `CONDITIONAL_JUMP`
<a id="insn-00bdad90"></a> `00bdad90` | `00 06 02 94` | bl 0x00c5c590 | `UNCONDITIONAL_CALL`
<a id="insn-00bdad94"></a> `00bdad94` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdad98"></a> `00bdad98` | `80 00 00 b5` | cbnz x0,0x00bdada8 | `CONDITIONAL_JUMP`
<a id="insn-00bdad9c"></a> `00bdad9c` | `c0 b6 ff 90` | adrp x0,0x2b2000 | `FALL_THROUGH`
<a id="insn-00bdada0"></a> `00bdada0` | `00 20 17 91` | add x0,x0,#0x5c8 | `FALL_THROUGH`
<a id="insn-00bdada4"></a> `00bdada4` | `63 05 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdada8"></a> `00bdada8` | `e0 03 15 aa` | mov x0,x21 | `FALL_THROUGH`
<a id="insn-00bdadac"></a> `00bdadac` | `81 05 02 94` | bl 0x00c5c3b0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdadb0"></a> `00bdadb0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bdadb4"></a> `00bdadb4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdadb8"></a> `00bdadb8` | `f6 03 00 aa` | mov x22,x0 | `FALL_THROUGH`
<a id="insn-00bdadbc"></a> `00bdadbc` | `08 55 40 f9` | ldr x8,[x8, #0xa8] | `FALL_THROUGH`
<a id="insn-00bdadc0"></a> `00bdadc0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdadc4"></a> `00bdadc4` | `c8 02 40 f9` | ldr x8,[x22] | `FALL_THROUGH`
<a id="insn-00bdadc8"></a> `00bdadc8` | `f5 03 00 aa` | mov x21,x0 | `FALL_THROUGH`
<a id="insn-00bdadcc"></a> `00bdadcc` | `e0 03 16 aa` | mov x0,x22 | `FALL_THROUGH`
<a id="insn-00bdadd0"></a> `00bdadd0` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bdadd4"></a> `00bdadd4` | `08 5d 40 f9` | ldr x8,[x8, #0xb8] | `FALL_THROUGH`
<a id="insn-00bdadd8"></a> `00bdadd8` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bdaddc"></a> `00bdaddc` | `0b 00 00 14` | b 0x00bdae08 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdade0"></a> `00bdade0` | `40 b6 ff 90` | adrp x0,0x2a2000 | `FALL_THROUGH`
<a id="insn-00bdade4"></a> `00bdade4` | `00 08 38 91` | add x0,x0,#0xe02 | `FALL_THROUGH`
<a id="insn-00bdade8"></a> `00bdade8` | `06 00 00 14` | b 0x00bdae00 | `UNCONDITIONAL_JUMP`
<a id="insn-00bdadec"></a> `00bdadec` | `e0 b6 ff b0` | adrp x0,0x2b7000 | `FALL_THROUGH`
<a id="insn-00bdadf0"></a> `00bdadf0` | `00 2c 3a 91` | add x0,x0,#0xe8b | `FALL_THROUGH`
<a id="insn-00bdadf4"></a> `00bdadf4` | `77 04 02 94` | bl 0x00c5bfd0 | `UNCONDITIONAL_CALL`
<a id="insn-00bdadf8"></a> `00bdadf8` | `a0 b9 ff d0` | adrp x0,0x310000 | `FALL_THROUGH`
<a id="insn-00bdadfc"></a> `00bdadfc` | `00 c0 05 91` | add x0,x0,#0x170 | `FALL_THROUGH`
<a id="insn-00bdae00"></a> `00bdae00` | `4c 05 02 94` | bl 0x00c5c330 | `UNCONDITIONAL_CALL`
<a id="insn-00bdae04"></a> `00bdae04` | `f5 03 1f aa` | mov x21,xzr | `FALL_THROUGH`
<a id="insn-00bdae08"></a> `00bdae08` | `75 02 00 f9` | str x21,[x19] | `FALL_THROUGH`
<a id="insn-00bdae0c"></a> `00bdae0c` | `7f 0a 00 b9` | str wzr,[x19, #0x8] | `FALL_THROUGH`
<a id="insn-00bdae10"></a> `00bdae10` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bdae14"></a> `00bdae14` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bdae18"></a> `00bdae18` | `fd 7b 43 a9` | ldp x29,x30,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bdae1c"></a> `00bdae1c` | `f4 4f 42 a9` | ldp x20,x19,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bdae20"></a> `00bdae20` | `f6 57 41 a9` | ldp x22,x21,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bdae24"></a> `00bdae24` | `f7 07 44 f8` | ldr x23,[sp], #0x40 | `FALL_THROUGH`
<a id="insn-00bdae28"></a> `00bdae28` | `c0 03 5f d6` | ret | `TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bdace0`](#insn-00bdace0) 範囲 `[['00bdace0', '00bdacfb']]`
  - `CONDITIONAL_JUMP` [`00bdacf8`](#insn-00bdacf8) → [`00bdade0`](#insn-00bdade0)
  - `FALL_THROUGH` [`00bdacf8`](#insn-00bdacf8) → [`00bdacfc`](#insn-00bdacfc)
- ブロック [`00bdacfc`](#insn-00bdacfc) 範囲 `[['00bdacfc', '00bdad07']]`
  - `CONDITIONAL_JUMP` [`00bdad04`](#insn-00bdad04) → [`00bdadec`](#insn-00bdadec)
  - `FALL_THROUGH` [`00bdad04`](#insn-00bdad04) → [`00bdad08`](#insn-00bdad08)
- ブロック [`00bdad08`](#insn-00bdad08) 範囲 `[['00bdad08', '00bdad17']]`
  - `CONDITIONAL_JUMP` [`00bdad14`](#insn-00bdad14) → [`00bdad24`](#insn-00bdad24)
  - `FALL_THROUGH` [`00bdad14`](#insn-00bdad14) → [`00bdad18`](#insn-00bdad18)
- ブロック [`00bdad18`](#insn-00bdad18) 範囲 `[['00bdad18', '00bdad23']]`
  - `FALL_THROUGH` [`00bdad20`](#insn-00bdad20) → [`00bdad24`](#insn-00bdad24)
- ブロック [`00bdad24`](#insn-00bdad24) 範囲 `[['00bdad24', '00bdad8b']]`
  - `CONDITIONAL_JUMP` [`00bdad88`](#insn-00bdad88) → [`00bdae08`](#insn-00bdae08)
  - `FALL_THROUGH` [`00bdad88`](#insn-00bdad88) → [`00bdad8c`](#insn-00bdad8c)
- ブロック [`00bdad8c`](#insn-00bdad8c) 範囲 `[['00bdad8c', '00bdad8f']]`
  - `CONDITIONAL_JUMP` [`00bdad8c`](#insn-00bdad8c) → [`00bdae08`](#insn-00bdae08)
  - `FALL_THROUGH` [`00bdad8c`](#insn-00bdad8c) → [`00bdad90`](#insn-00bdad90)
- ブロック [`00bdad90`](#insn-00bdad90) 範囲 `[['00bdad90', '00bdad9b']]`
  - `CONDITIONAL_JUMP` [`00bdad98`](#insn-00bdad98) → [`00bdada8`](#insn-00bdada8)
  - `FALL_THROUGH` [`00bdad98`](#insn-00bdad98) → [`00bdad9c`](#insn-00bdad9c)
- ブロック [`00bdad9c`](#insn-00bdad9c) 範囲 `[['00bdad9c', '00bdada7']]`
  - `FALL_THROUGH` [`00bdada4`](#insn-00bdada4) → [`00bdada8`](#insn-00bdada8)
- ブロック [`00bdada8`](#insn-00bdada8) 範囲 `[['00bdada8', '00bdaddf']]`
  - `UNCONDITIONAL_JUMP` [`00bdaddc`](#insn-00bdaddc) → [`00bdae08`](#insn-00bdae08)
- ブロック [`00bdade0`](#insn-00bdade0) 範囲 `[['00bdade0', '00bdadeb']]`
  - `UNCONDITIONAL_JUMP` [`00bdade8`](#insn-00bdade8) → [`00bdae00`](#insn-00bdae00)
- ブロック [`00bdadec`](#insn-00bdadec) 範囲 `[['00bdadec', '00bdadff']]`
  - `FALL_THROUGH` [`00bdadfc`](#insn-00bdadfc) → [`00bdae00`](#insn-00bdae00)
- ブロック [`00bdae00`](#insn-00bdae00) 範囲 `[['00bdae00', '00bdae07']]`
  - `FALL_THROUGH` [`00bdae04`](#insn-00bdae04) → [`00bdae08`](#insn-00bdae08)
- ブロック [`00bdae08`](#insn-00bdae08) 範囲 `[['00bdae08', '00bdae2b']]`

## 命令位置別の参照

- [`00bdace0`](#insn-00bdace0) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdace4`](#insn-00bdace4) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdace8`](#insn-00bdace8) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacec`](#insn-00bdacec) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdacf8`](#insn-00bdacf8) → [`00bdade0`](#insn-00bdade0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad00`](#insn-00bdad00) → `01128038`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined1`
- [`00bdad04`](#insn-00bdad04) → [`00bdadec`](#insn-00bdadec) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad0c`](#insn-00bdad0c) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdad14`](#insn-00bdad14) → [`00bdad24`](#insn-00bdad24) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad1c`](#insn-00bdad1c) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdad20`](#insn-00bdad20) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdad28`](#insn-00bdad28) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdad48`](#insn-00bdad48) → `01127de8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdad4c`](#insn-00bdad4c) → `01127df8`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `undefined8`
- [`00bdad5c`](#insn-00bdad5c) → [`00c5bed0`](../00c5b/00c5bed0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bed0` · 推定シンボル `None` · 推定型 `None`
- [`00bdad68`](#insn-00bdad68) → [`00c5c290`](../00c5c/00c5c290.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c290` · 推定シンボル `None` · 推定型 `None`
- [`00bdad88`](#insn-00bdad88) → [`00bdae08`](#insn-00bdae08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad8c`](#insn-00bdad8c) → [`00bdae08`](#insn-00bdae08) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdad90`](#insn-00bdad90) → [`00c5c590`](../00c5c/00c5c590.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c590` · 推定シンボル `None` · 推定型 `None`
- [`00bdad98`](#insn-00bdad98) → [`00bdada8`](#insn-00bdada8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdada0`](#insn-00bdada0) → `002b25c8`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdada4`](#insn-00bdada4) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdadac`](#insn-00bdadac) → [`00c5c3b0`](../00c5c/00c5c3b0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c3b0` · 推定シンボル `None` · 推定型 `None`
- [`00bdaddc`](#insn-00bdaddc) → [`00bdae08`](#insn-00bdae08) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdade4`](#insn-00bdade4) → `002a2e02`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdade8`](#insn-00bdade8) → [`00bdae00`](#insn-00bdae00) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdadf0`](#insn-00bdadf0) → `002b7e8b`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdadf4`](#insn-00bdadf4) → [`00c5bfd0`](../00c5b/00c5bfd0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5bfd0` · 推定シンボル `None` · 推定型 `None`
- [`00bdadfc`](#insn-00bdadfc) → `00310170`（関数外または未収録） · `PARAM` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `string`
- [`00bdae00`](#insn-00bdae00) → [`00c5c330`](../00c5c/00c5c330.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5c330` · 推定シンボル `None` · 推定型 `None`
- [`00bdae18`](#insn-00bdae18) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae1c`](#insn-00bdae1c) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bdae20`](#insn-00bdae20) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bdace0`](#insn-00bdace0)

~~~json
{
  "source": "00bdace0",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdace4`](#insn-00bdace4)

~~~json
{
  "source": "00bdace4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdace8`](#insn-00bdace8)

~~~json
{
  "source": "00bdace8",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacec`](#insn-00bdacec)

~~~json
{
  "source": "00bdacec",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdacf8`](#insn-00bdacf8)

~~~json
{
  "source": "00bdacf8",
  "target": "00bdade0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad00`](#insn-00bdad00)

~~~json
{
  "source": "00bdad00",
  "target": "01128038",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01128038",
  "offset": 0,
  "size": 1,
  "datatype": "undefined1",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdad04`](#insn-00bdad04)

~~~json
{
  "source": "00bdad04",
  "target": "00bdadec",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad0c`](#insn-00bdad0c)

~~~json
{
  "source": "00bdad0c",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad14`](#insn-00bdad14)

~~~json
{
  "source": "00bdad14",
  "target": "00bdad24",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad1c`](#insn-00bdad1c)

~~~json
{
  "source": "00bdad1c",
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
- 参照命令 [`00bdad20`](#insn-00bdad20)

~~~json
{
  "source": "00bdad20",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad28`](#insn-00bdad28)

~~~json
{
  "source": "00bdad28",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad48`](#insn-00bdad48)

~~~json
{
  "source": "00bdad48",
  "target": "01127de8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127de8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdad4c`](#insn-00bdad4c)

~~~json
{
  "source": "00bdad4c",
  "target": "01127df8",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "01127df8",
  "offset": 0,
  "size": 8,
  "datatype": "undefined8",
  "capture_state": "not_readonly_initialized_data"
}
~~~
- 参照命令 [`00bdad5c`](#insn-00bdad5c)

~~~json
{
  "source": "00bdad5c",
  "target": "00c5bed0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad68`](#insn-00bdad68)

~~~json
{
  "source": "00bdad68",
  "target": "00c5c290",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad88`](#insn-00bdad88)

~~~json
{
  "source": "00bdad88",
  "target": "00bdae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad8c`](#insn-00bdad8c)

~~~json
{
  "source": "00bdad8c",
  "target": "00bdae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdad90`](#insn-00bdad90)

~~~json
{
  "source": "00bdad90",
  "target": "00c5c590",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdad98`](#insn-00bdad98)

~~~json
{
  "source": "00bdad98",
  "target": "00bdada8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdada0`](#insn-00bdada0)

~~~json
{
  "source": "00bdada0",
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
- 参照命令 [`00bdada4`](#insn-00bdada4)

~~~json
{
  "source": "00bdada4",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdadac`](#insn-00bdadac)

~~~json
{
  "source": "00bdadac",
  "target": "00c5c3b0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdaddc`](#insn-00bdaddc)

~~~json
{
  "source": "00bdaddc",
  "target": "00bdae08",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdade4`](#insn-00bdade4)

~~~json
{
  "source": "00bdade4",
  "target": "002a2e02",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002a2e02",
  "offset": 0,
  "size": 6,
  "datatype": "string",
  "bytes": "746f6b656e00",
  "capture_start": "002a2e02",
  "capture_bytes": 6,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdade8`](#insn-00bdade8)

~~~json
{
  "source": "00bdade8",
  "target": "00bdae00",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdadf0`](#insn-00bdadf0)

~~~json
{
  "source": "00bdadf0",
  "target": "002b7e8b",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "002b7e8b",
  "offset": 0,
  "size": 17,
  "datatype": "string",
  "bytes": "675f6d6574686f64735f63616368656400",
  "capture_start": "002b7e8b",
  "capture_bytes": 17,
  "capture_state": "complete_static_bytes"
}
~~~
- 参照命令 [`00bdadf4`](#insn-00bdadf4)

~~~json
{
  "source": "00bdadf4",
  "target": "00c5bfd0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdadfc`](#insn-00bdadfc)

~~~json
{
  "source": "00bdadfc",
  "target": "00310170",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00310170",
  "offset": 0,
  "size": 97,
  "datatype": "string",
  "bytes": "4669726562617365204175746820776173206e6f7420696e697469616c697a65",
  "capture_start": "00310170",
  "capture_bytes": 32,
  "capture_state": "bounded_prefix"
}
~~~
- 参照命令 [`00bdae00`](#insn-00bdae00)

~~~json
{
  "source": "00bdae00",
  "target": "00c5c330",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bdae18`](#insn-00bdae18)

~~~json
{
  "source": "00bdae18",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae1c`](#insn-00bdae1c)

~~~json
{
  "source": "00bdae1c",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bdae20`](#insn-00bdae20)

~~~json
{
  "source": "00bdae20",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
