# 00bb6efc

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `00bb6c78`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md) · 移動量 `+0x284`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/inspection-0040.md#compare-a7b6f00d813af2726a3ed3b132308db9)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "00bb6efc",
  "name": "_ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4syncEv",
  "size": 496,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "eff1c9a910dbc03e3a3d04115517fb1a0ac47cca95021915f695780ac053593d",
  "source_text_sha256": "eff1c9a910dbc03e3a3d04115517fb1a0ac47cca95021915f695780ac053593d",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "00bb6efc",
        "00bb70eb"
      ]
    ],
    "bytes_sha256": "737af66e2dd232f8e3df85d124ad2996015adf45a7ba96b3b36040203b75a4d7",
    "instruction_count": 124,
    "instruction_bytes": 496,
    "body_bytes": 496,
    "indirect": 4,
    "unresolved": 4
  }
}
~~~

## 呼び出し元

- [00c5e4c0](../00c5e/00c5e4c0.md)

## 呼び出し先

- [00bb7600](../00bb7/00bb7600.md)
- [00c59210](../00c59/00c59210.md)
- [00c5b4e0](../00c5b/00c5b4e0.md)
- [00c5b550](../00c5b/00c5b550.md)
- [00c5e510](../00c5e/00c5e510.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 3365 bytes

~~~c

undefined4 _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4syncEv(long *param_1)

{
  long lVar1;
  bool bVar2;
  int iVar3;
  size_t sVar4;
  undefined4 uVar5;
  long lVar6;
  size_t __n;
  long local_50;
  long local_48;
  
                    /* try { // try from 00bb6f14 to 00cb6f23 has its CatchHandler @ 00bb7904 */
  lVar1 = tpidr_el0;
  local_48 = *(long *)(lVar1 + 0x28);
  if (param_1[0xf] != 0) {
    if ((long *)param_1[0x10] == (long *)0x0) {
                    /* WARNING: Subroutine does not return */
      FUN_00bb7600();
    }
                    /* try { // try from 00bb6f38 to 00cb6f47 has its CatchHandler @ 00bb78dc */
    if ((*(uint *)((long)param_1 + 0x9c) >> 4 & 1) == 0) {
      if ((*(uint *)((long)param_1 + 0x9c) >> 3 & 1) != 0) {
        local_50 = param_1[0x12];
        if (*(char *)((long)param_1 + 0xa2) == '\0') {
          iVar3 = (**(code **)(*(long *)param_1[0x10] + 0x30))();
          lVar6 = param_1[10] - param_1[9];
          if (iVar3 < 1) {
            if (param_1[3] == param_1[4]) {
                    /* try { // try from 00bb7074 to 00cb708f has its CatchHandler @ 00bb7948 */
              bVar2 = false;
            }
            else {
              iVar3 = (**(code **)(*(long *)param_1[0x10] + 0x40))
                                ((long *)param_1[0x10],&local_50,param_1[8],param_1[9],
                                 param_1[3] - param_1[2]);
              bVar2 = true;
              lVar6 = ((param_1[9] + lVar6) - (long)iVar3) - param_1[8];
            }
          }
          else {
            bVar2 = false;
            lVar6 = lVar6 + (param_1[4] - param_1[3]) * (long)iVar3;
          }
        }
        else {
          bVar2 = false;
          lVar6 = param_1[4] - param_1[3];
        }
        iVar3 = fseeko((FILE *)param_1[0xf],-lVar6,1);
        if (iVar3 != 0) goto LAB_00bb708c;
        if (bVar2) {
          param_1[0x11] = local_50;
        }
        *(undefined4 *)((long)param_1 + 0x9c) = 0;
        param_1[3] = 0;
        param_1[4] = 0;
        param_1[2] = 0;
        param_1[9] = param_1[8];
        param_1[10] = param_1[8];
      }
    }
    else {
                    /* try { // try from 00bb6f64 to 00cb6fa7 has its CatchHandler @ 00bb796c */
      if (param_1[6] != param_1[5]) {
        uVar5 = 0xffffffff;
        iVar3 = (**(code **)(*param_1 + 0x68))(param_1,0xffffffff);
        if (iVar3 == -1) goto LAB_00bb70b8;
      }
      do {
                    /* try { // try from 00bb6fa8 to 00cb6fbb has its CatchHandler @ 00bb7910 */
        iVar3 = (**(code **)(*(long *)param_1[0x10] + 0x28))
                          ((long *)param_1[0x10],param_1 + 0x11,param_1[8],param_1[8] + param_1[0xc]
                           ,&local_50);
                    /* try { // try from 00bb6fbc to 00cb6fcb has its CatchHandler @ 00bb78e8 */
        __n = local_50 - param_1[8];
        sVar4 = fwrite((void *)param_1[8],1,__n,(FILE *)param_1[0xf]);
        if (sVar4 != __n) goto LAB_00bb708c;
      } while (iVar3 == 1);
      if ((iVar3 == 2) || (iVar3 = fflush((FILE *)param_1[0xf]), iVar3 != 0)) {
LAB_00bb708c:
        uVar5 = 0xffffffff;
        goto LAB_00bb70b8;
      }
    }
  }
  uVar5 = 0;
LAB_00bb70b8:
  if (*(long *)(lVar1 + 0x28) != local_48) {
                    /* WARNING: Subroutine does not return */
    __stack_chk_fail();
  }
  return uVar5;
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-00bb6efc"></a> `00bb6efc` | `ff 43 01 d1` | sub sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bb6f00"></a> `00bb6f00` | `f7 0b 00 f9` | str x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb6f04"></a> `00bb6f04` | `f6 57 02 a9` | stp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb6f08"></a> `00bb6f08` | `f4 4f 03 a9` | stp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb6f0c"></a> `00bb6f0c` | `fd 7b 04 a9` | stp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb6f10"></a> `00bb6f10` | `fd 03 01 91` | add x29,sp,#0x40 | `FALL_THROUGH`
<a id="insn-00bb6f14"></a> `00bb6f14` | `57 d0 3b d5` | mrs x23,tpidr_el0 | `FALL_THROUGH`
<a id="insn-00bb6f18"></a> `00bb6f18` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bb6f1c"></a> `00bb6f1c` | `e8 07 00 f9` | str x8,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb6f20"></a> `00bb6f20` | `08 3c 40 f9` | ldr x8,[x0, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6f24"></a> `00bb6f24` | `88 0c 00 b4` | cbz x8,0x00bb70b4 | `CONDITIONAL_JUMP`
<a id="insn-00bb6f28"></a> `00bb6f28` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-00bb6f2c"></a> `00bb6f2c` | `00 40 40 f9` | ldr x0,[x0, #0x80] | `FALL_THROUGH`
<a id="insn-00bb6f30"></a> `00bb6f30` | `c0 0d 00 b4` | cbz x0,0x00bb70e8 | `CONDITIONAL_JUMP`
<a id="insn-00bb6f34"></a> `00bb6f34` | `68 9e 40 b9` | ldr w8,[x19, #0x9c] | `FALL_THROUGH`
<a id="insn-00bb6f38"></a> `00bb6f38` | `48 01 20 37` | tbnz w8,#0x4,0x00bb6f60 | `CONDITIONAL_JUMP`
<a id="insn-00bb6f3c"></a> `00bb6f3c` | `c8 0b 18 36` | tbz w8,#0x3,0x00bb70b4 | `CONDITIONAL_JUMP`
<a id="insn-00bb6f40"></a> `00bb6f40` | `68 4a 40 f9` | ldr x8,[x19, #0x90] | `FALL_THROUGH`
<a id="insn-00bb6f44"></a> `00bb6f44` | `e8 03 00 f9` | str x8,[sp] | `FALL_THROUGH`
<a id="insn-00bb6f48"></a> `00bb6f48` | `68 8a 42 39` | ldrb w8,[x19, #0xa2] | `FALL_THROUGH`
<a id="insn-00bb6f4c"></a> `00bb6f4c` | `88 05 00 34` | cbz w8,0x00bb6ffc | `CONDITIONAL_JUMP`
<a id="insn-00bb6f50"></a> `00bb6f50` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bb6f54"></a> `00bb6f54` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bb6f58"></a> `00bb6f58` | `34 01 08 cb` | sub x20,x9,x8 | `FALL_THROUGH`
<a id="insn-00bb6f5c"></a> `00bb6f5c` | `47 00 00 14` | b 0x00bb7078 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb6f60"></a> `00bb6f60` | `68 a6 42 a9` | ldp x8,x9,[x19, #0x28] | `FALL_THROUGH`
<a id="insn-00bb6f64"></a> `00bb6f64` | `3f 01 08 eb` | cmp x9,x8 | `FALL_THROUGH`
<a id="insn-00bb6f68"></a> `00bb6f68` | `20 01 00 54` | b.eq 0x00bb6f8c | `CONDITIONAL_JUMP`
<a id="insn-00bb6f6c"></a> `00bb6f6c` | `68 02 40 f9` | ldr x8,[x19] | `FALL_THROUGH`
<a id="insn-00bb6f70"></a> `00bb6f70` | `01 00 80 12` | mov w1,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bb6f74"></a> `00bb6f74` | `e0 03 13 aa` | mov x0,x19 | `FALL_THROUGH`
<a id="insn-00bb6f78"></a> `00bb6f78` | `14 00 80 12` | mov w20,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bb6f7c"></a> `00bb6f7c` | `08 35 40 f9` | ldr x8,[x8, #0x68] | `FALL_THROUGH`
<a id="insn-00bb6f80"></a> `00bb6f80` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb6f84"></a> `00bb6f84` | `1f 04 00 31` | cmn w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bb6f88"></a> `00bb6f88` | `80 09 00 54` | b.eq 0x00bb70b8 | `CONDITIONAL_JUMP`
<a id="insn-00bb6f8c"></a> `00bb6f8c` | `74 22 02 91` | add x20,x19,#0x88 | `FALL_THROUGH`
<a id="insn-00bb6f90"></a> `00bb6f90` | `60 42 40 f9` | ldr x0,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb6f94"></a> `00bb6f94` | `62 22 40 f9` | ldr x2,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bb6f98"></a> `00bb6f98` | `69 32 40 f9` | ldr x9,[x19, #0x60] | `FALL_THROUGH`
<a id="insn-00bb6f9c"></a> `00bb6f9c` | `e4 03 00 91` | mov x4,sp | `FALL_THROUGH`
<a id="insn-00bb6fa0"></a> `00bb6fa0` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bb6fa4"></a> `00bb6fa4` | `e1 03 14 aa` | mov x1,x20 | `FALL_THROUGH`
<a id="insn-00bb6fa8"></a> `00bb6fa8` | `43 00 09 8b` | add x3,x2,x9 | `FALL_THROUGH`
<a id="insn-00bb6fac"></a> `00bb6fac` | `08 15 40 f9` | ldr x8,[x8, #0x28] | `FALL_THROUGH`
<a id="insn-00bb6fb0"></a> `00bb6fb0` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb6fb4"></a> `00bb6fb4` | `f5 03 00 2a` | mov w21,w0 | `FALL_THROUGH`
<a id="insn-00bb6fb8"></a> `00bb6fb8` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bb6fbc"></a> `00bb6fbc` | `60 22 40 f9` | ldr x0,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bb6fc0"></a> `00bb6fc0` | `63 3e 40 f9` | ldr x3,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6fc4"></a> `00bb6fc4` | `21 00 80 52` | mov w1,#0x1 | `FALL_THROUGH`
<a id="insn-00bb6fc8"></a> `00bb6fc8` | `16 01 00 cb` | sub x22,x8,x0 | `FALL_THROUGH`
<a id="insn-00bb6fcc"></a> `00bb6fcc` | `e2 03 16 aa` | mov x2,x22 | `FALL_THROUGH`
<a id="insn-00bb6fd0"></a> `00bb6fd0` | `60 91 02 94` | bl 0x00c5b550 | `UNCONDITIONAL_CALL`
<a id="insn-00bb6fd4"></a> `00bb6fd4` | `1f 00 16 eb` | cmp x0,x22 | `FALL_THROUGH`
<a id="insn-00bb6fd8"></a> `00bb6fd8` | `a1 05 00 54` | b.ne 0x00bb708c | `CONDITIONAL_JUMP`
<a id="insn-00bb6fdc"></a> `00bb6fdc` | `bf 06 00 71` | cmp w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb6fe0"></a> `00bb6fe0` | `80 fd ff 54` | b.eq 0x00bb6f90 | `CONDITIONAL_JUMP`
<a id="insn-00bb6fe4"></a> `00bb6fe4` | `bf 0a 00 71` | cmp w21,#0x2 | `FALL_THROUGH`
<a id="insn-00bb6fe8"></a> `00bb6fe8` | `20 05 00 54` | b.eq 0x00bb708c | `CONDITIONAL_JUMP`
<a id="insn-00bb6fec"></a> `00bb6fec` | `60 3e 40 f9` | ldr x0,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb6ff0"></a> `00bb6ff0` | `3c 91 02 94` | bl 0x00c5b4e0 | `UNCONDITIONAL_CALL`
<a id="insn-00bb6ff4"></a> `00bb6ff4` | `c0 04 00 35` | cbnz w0,0x00bb708c | `CONDITIONAL_JUMP`
<a id="insn-00bb6ff8"></a> `00bb6ff8` | `2f 00 00 14` | b 0x00bb70b4 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb6ffc"></a> `00bb6ffc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-00bb7000"></a> `00bb7000` | `08 19 40 f9` | ldr x8,[x8, #0x30] | `FALL_THROUGH`
<a id="insn-00bb7004"></a> `00bb7004` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-00bb7008"></a> `00bb7008` | `63 a2 44 a9` | ldp x3,x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00bb700c"></a> `00bb700c` | `1f 04 00 71` | cmp w0,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7010"></a> `00bb7010` | `14 01 03 cb` | sub x20,x8,x3 | `FALL_THROUGH`
<a id="insn-00bb7014"></a> `00bb7014` | `eb 00 00 54` | b.lt 0x00bb7030 | `CONDITIONAL_JUMP`
<a id="insn-00bb7018"></a> `00bb7018` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bb701c"></a> `00bb701c` | `0a 7c 40 93` | sxtw x10,w0 | `FALL_THROUGH`
<a id="insn-00bb7020"></a> `00bb7020` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bb7024"></a> `00bb7024` | `28 01 08 cb` | sub x8,x9,x8 | `FALL_THROUGH`
<a id="insn-00bb7028"></a> `00bb7028` | `14 51 0a 9b` | madd x20,x8,x10,x20 | `FALL_THROUGH`
<a id="insn-00bb702c"></a> `00bb702c` | `13 00 00 14` | b 0x00bb7078 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7030"></a> `00bb7030` | `68 a6 41 a9` | ldp x8,x9,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bb7034"></a> `00bb7034` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb7038"></a> `00bb7038` | `e0 01 00 54` | b.eq 0x00bb7074 | `CONDITIONAL_JUMP`
<a id="insn-00bb703c"></a> `00bb703c` | `60 42 40 f9` | ldr x0,[x19, #0x80] | `FALL_THROUGH`
<a id="insn-00bb7040"></a> `00bb7040` | `6a 0a 40 f9` | ldr x10,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb7044"></a> `00bb7044` | `62 22 40 f9` | ldr x2,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bb7048"></a> `00bb7048` | `e1 03 00 91` | mov x1,sp | `FALL_THROUGH`
<a id="insn-00bb704c"></a> `00bb704c` | `09 00 40 f9` | ldr x9,[x0] | `FALL_THROUGH`
<a id="insn-00bb7050"></a> `00bb7050` | `04 01 0a cb` | sub x4,x8,x10 | `FALL_THROUGH`
<a id="insn-00bb7054"></a> `00bb7054` | `29 21 40 f9` | ldr x9,[x9, #0x40] | `FALL_THROUGH`
<a id="insn-00bb7058"></a> `00bb7058` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-00bb705c"></a> `00bb705c` | `69 22 44 a9` | ldp x9,x8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bb7060"></a> `00bb7060` | `35 00 80 52` | mov w21,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7064"></a> `00bb7064` | `08 01 14 8b` | add x8,x8,x20 | `FALL_THROUGH`
<a id="insn-00bb7068"></a> `00bb7068` | `08 c1 20 cb` | sub x8,x8,w0, SXTW  | `FALL_THROUGH`
<a id="insn-00bb706c"></a> `00bb706c` | `14 01 09 cb` | sub x20,x8,x9 | `FALL_THROUGH`
<a id="insn-00bb7070"></a> `00bb7070` | `02 00 00 14` | b 0x00bb7078 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7074"></a> `00bb7074` | `f5 03 1f 2a` | mov w21,wzr | `FALL_THROUGH`
<a id="insn-00bb7078"></a> `00bb7078` | `60 3e 40 f9` | ldr x0,[x19, #0x78] | `FALL_THROUGH`
<a id="insn-00bb707c"></a> `00bb707c` | `e1 03 14 cb` | neg x1,x20 | `FALL_THROUGH`
<a id="insn-00bb7080"></a> `00bb7080` | `22 00 80 52` | mov w2,#0x1 | `FALL_THROUGH`
<a id="insn-00bb7084"></a> `00bb7084` | `23 9d 02 94` | bl 0x00c5e510 | `UNCONDITIONAL_CALL`
<a id="insn-00bb7088"></a> `00bb7088` | `60 00 00 34` | cbz w0,0x00bb7094 | `CONDITIONAL_JUMP`
<a id="insn-00bb708c"></a> `00bb708c` | `14 00 80 12` | mov w20,#0xffffffff | `FALL_THROUGH`
<a id="insn-00bb7090"></a> `00bb7090` | `0a 00 00 14` | b 0x00bb70b8 | `UNCONDITIONAL_JUMP`
<a id="insn-00bb7094"></a> `00bb7094` | `75 00 00 34` | cbz w21,0x00bb70a0 | `CONDITIONAL_JUMP`
<a id="insn-00bb7098"></a> `00bb7098` | `e8 03 40 f9` | ldr x8,[sp] | `FALL_THROUGH`
<a id="insn-00bb709c"></a> `00bb709c` | `68 46 00 f9` | str x8,[x19, #0x88] | `FALL_THROUGH`
<a id="insn-00bb70a0"></a> `00bb70a0` | `68 22 40 f9` | ldr x8,[x19, #0x40] | `FALL_THROUGH`
<a id="insn-00bb70a4"></a> `00bb70a4` | `7f 9e 00 b9` | str wzr,[x19, #0x9c] | `FALL_THROUGH`
<a id="insn-00bb70a8"></a> `00bb70a8` | `7f fe 01 a9` | stp xzr,xzr,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-00bb70ac"></a> `00bb70ac` | `7f 0a 00 f9` | str xzr,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-00bb70b0"></a> `00bb70b0` | `68 a2 04 a9` | stp x8,x8,[x19, #0x48] | `FALL_THROUGH`
<a id="insn-00bb70b4"></a> `00bb70b4` | `f4 03 1f 2a` | mov w20,wzr | `FALL_THROUGH`
<a id="insn-00bb70b8"></a> `00bb70b8` | `e8 16 40 f9` | ldr x8,[x23, #0x28] | `FALL_THROUGH`
<a id="insn-00bb70bc"></a> `00bb70bc` | `e9 07 40 f9` | ldr x9,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-00bb70c0"></a> `00bb70c0` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-00bb70c4"></a> `00bb70c4` | `01 01 00 54` | b.ne 0x00bb70e4 | `CONDITIONAL_JUMP`
<a id="insn-00bb70c8"></a> `00bb70c8` | `e0 03 14 2a` | mov w0,w20 | `FALL_THROUGH`
<a id="insn-00bb70cc"></a> `00bb70cc` | `fd 7b 44 a9` | ldp x29,x30,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-00bb70d0"></a> `00bb70d0` | `f4 4f 43 a9` | ldp x20,x19,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-00bb70d4"></a> `00bb70d4` | `f6 57 42 a9` | ldp x22,x21,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-00bb70d8"></a> `00bb70d8` | `f7 0b 40 f9` | ldr x23,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-00bb70dc"></a> `00bb70dc` | `ff 43 01 91` | add sp,sp,#0x50 | `FALL_THROUGH`
<a id="insn-00bb70e0"></a> `00bb70e0` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-00bb70e4"></a> `00bb70e4` | `4b 88 02 94` | bl 0x00c59210 | `CALL_TERMINATOR`
<a id="insn-00bb70e8"></a> `00bb70e8` | `46 01 00 94` | bl 0x00bb7600 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`00bb6efc`](#insn-00bb6efc) 範囲 `[['00bb6efc', '00bb6f13']]`
  - `FALL_THROUGH` [`00bb6f10`](#insn-00bb6f10) → [`00bb6f14`](#insn-00bb6f14)
- ブロック [`00bb6f14`](#insn-00bb6f14) 範囲 `[['00bb6f14', '00bb6f27']]`
  - `CONDITIONAL_JUMP` [`00bb6f24`](#insn-00bb6f24) → [`00bb70b4`](#insn-00bb70b4)
  - `FALL_THROUGH` [`00bb6f24`](#insn-00bb6f24) → [`00bb6f28`](#insn-00bb6f28)
- ブロック [`00bb6f28`](#insn-00bb6f28) 範囲 `[['00bb6f28', '00bb6f33']]`
  - `CONDITIONAL_JUMP` [`00bb6f30`](#insn-00bb6f30) → [`00bb70e8`](#insn-00bb70e8)
  - `FALL_THROUGH` [`00bb6f30`](#insn-00bb6f30) → [`00bb6f34`](#insn-00bb6f34)
- ブロック [`00bb6f34`](#insn-00bb6f34) 範囲 `[['00bb6f34', '00bb6f37']]`
  - `FALL_THROUGH` [`00bb6f34`](#insn-00bb6f34) → [`00bb6f38`](#insn-00bb6f38)
- ブロック [`00bb6f38`](#insn-00bb6f38) 範囲 `[['00bb6f38', '00bb6f3b']]`
  - `CONDITIONAL_JUMP` [`00bb6f38`](#insn-00bb6f38) → [`00bb6f60`](#insn-00bb6f60)
  - `FALL_THROUGH` [`00bb6f38`](#insn-00bb6f38) → [`00bb6f3c`](#insn-00bb6f3c)
- ブロック [`00bb6f3c`](#insn-00bb6f3c) 範囲 `[['00bb6f3c', '00bb6f3f']]`
  - `CONDITIONAL_JUMP` [`00bb6f3c`](#insn-00bb6f3c) → [`00bb70b4`](#insn-00bb70b4)
  - `FALL_THROUGH` [`00bb6f3c`](#insn-00bb6f3c) → [`00bb6f40`](#insn-00bb6f40)
- ブロック [`00bb6f40`](#insn-00bb6f40) 範囲 `[['00bb6f40', '00bb6f4f']]`
  - `CONDITIONAL_JUMP` [`00bb6f4c`](#insn-00bb6f4c) → [`00bb6ffc`](#insn-00bb6ffc)
  - `FALL_THROUGH` [`00bb6f4c`](#insn-00bb6f4c) → [`00bb6f50`](#insn-00bb6f50)
- ブロック [`00bb6f50`](#insn-00bb6f50) 範囲 `[['00bb6f50', '00bb6f5f']]`
  - `UNCONDITIONAL_JUMP` [`00bb6f5c`](#insn-00bb6f5c) → [`00bb7078`](#insn-00bb7078)
- ブロック [`00bb6f60`](#insn-00bb6f60) 範囲 `[['00bb6f60', '00bb6f63']]`
  - `FALL_THROUGH` [`00bb6f60`](#insn-00bb6f60) → [`00bb6f64`](#insn-00bb6f64)
- ブロック [`00bb6f64`](#insn-00bb6f64) 範囲 `[['00bb6f64', '00bb6f6b']]`
  - `CONDITIONAL_JUMP` [`00bb6f68`](#insn-00bb6f68) → [`00bb6f8c`](#insn-00bb6f8c)
  - `FALL_THROUGH` [`00bb6f68`](#insn-00bb6f68) → [`00bb6f6c`](#insn-00bb6f6c)
- ブロック [`00bb6f6c`](#insn-00bb6f6c) 範囲 `[['00bb6f6c', '00bb6f8b']]`
  - `CONDITIONAL_JUMP` [`00bb6f88`](#insn-00bb6f88) → [`00bb70b8`](#insn-00bb70b8)
  - `FALL_THROUGH` [`00bb6f88`](#insn-00bb6f88) → [`00bb6f8c`](#insn-00bb6f8c)
- ブロック [`00bb6f8c`](#insn-00bb6f8c) 範囲 `[['00bb6f8c', '00bb6f8f']]`
  - `FALL_THROUGH` [`00bb6f8c`](#insn-00bb6f8c) → [`00bb6f90`](#insn-00bb6f90)
- ブロック [`00bb6f90`](#insn-00bb6f90) 範囲 `[['00bb6f90', '00bb6fa7']]`
  - `FALL_THROUGH` [`00bb6fa4`](#insn-00bb6fa4) → [`00bb6fa8`](#insn-00bb6fa8)
- ブロック [`00bb6fa8`](#insn-00bb6fa8) 範囲 `[['00bb6fa8', '00bb6fbb']]`
  - `FALL_THROUGH` [`00bb6fb8`](#insn-00bb6fb8) → [`00bb6fbc`](#insn-00bb6fbc)
- ブロック [`00bb6fbc`](#insn-00bb6fbc) 範囲 `[['00bb6fbc', '00bb6fdb']]`
  - `CONDITIONAL_JUMP` [`00bb6fd8`](#insn-00bb6fd8) → [`00bb708c`](#insn-00bb708c)
  - `FALL_THROUGH` [`00bb6fd8`](#insn-00bb6fd8) → [`00bb6fdc`](#insn-00bb6fdc)
- ブロック [`00bb6fdc`](#insn-00bb6fdc) 範囲 `[['00bb6fdc', '00bb6fe3']]`
  - `CONDITIONAL_JUMP` [`00bb6fe0`](#insn-00bb6fe0) → [`00bb6f90`](#insn-00bb6f90)
  - `FALL_THROUGH` [`00bb6fe0`](#insn-00bb6fe0) → [`00bb6fe4`](#insn-00bb6fe4)
- ブロック [`00bb6fe4`](#insn-00bb6fe4) 範囲 `[['00bb6fe4', '00bb6feb']]`
  - `CONDITIONAL_JUMP` [`00bb6fe8`](#insn-00bb6fe8) → [`00bb708c`](#insn-00bb708c)
  - `FALL_THROUGH` [`00bb6fe8`](#insn-00bb6fe8) → [`00bb6fec`](#insn-00bb6fec)
- ブロック [`00bb6fec`](#insn-00bb6fec) 範囲 `[['00bb6fec', '00bb6ff7']]`
  - `CONDITIONAL_JUMP` [`00bb6ff4`](#insn-00bb6ff4) → [`00bb708c`](#insn-00bb708c)
  - `FALL_THROUGH` [`00bb6ff4`](#insn-00bb6ff4) → [`00bb6ff8`](#insn-00bb6ff8)
- ブロック [`00bb6ff8`](#insn-00bb6ff8) 範囲 `[['00bb6ff8', '00bb6ffb']]`
  - `UNCONDITIONAL_JUMP` [`00bb6ff8`](#insn-00bb6ff8) → [`00bb70b4`](#insn-00bb70b4)
- ブロック [`00bb6ffc`](#insn-00bb6ffc) 範囲 `[['00bb6ffc', '00bb7017']]`
  - `CONDITIONAL_JUMP` [`00bb7014`](#insn-00bb7014) → [`00bb7030`](#insn-00bb7030)
  - `FALL_THROUGH` [`00bb7014`](#insn-00bb7014) → [`00bb7018`](#insn-00bb7018)
- ブロック [`00bb7018`](#insn-00bb7018) 範囲 `[['00bb7018', '00bb702f']]`
  - `UNCONDITIONAL_JUMP` [`00bb702c`](#insn-00bb702c) → [`00bb7078`](#insn-00bb7078)
- ブロック [`00bb7030`](#insn-00bb7030) 範囲 `[['00bb7030', '00bb703b']]`
  - `CONDITIONAL_JUMP` [`00bb7038`](#insn-00bb7038) → [`00bb7074`](#insn-00bb7074)
  - `FALL_THROUGH` [`00bb7038`](#insn-00bb7038) → [`00bb703c`](#insn-00bb703c)
- ブロック [`00bb703c`](#insn-00bb703c) 範囲 `[['00bb703c', '00bb7073']]`
  - `UNCONDITIONAL_JUMP` [`00bb7070`](#insn-00bb7070) → [`00bb7078`](#insn-00bb7078)
- ブロック [`00bb7074`](#insn-00bb7074) 範囲 `[['00bb7074', '00bb7077']]`
  - `FALL_THROUGH` [`00bb7074`](#insn-00bb7074) → [`00bb7078`](#insn-00bb7078)
- ブロック [`00bb7078`](#insn-00bb7078) 範囲 `[['00bb7078', '00bb708b']]`
  - `CONDITIONAL_JUMP` [`00bb7088`](#insn-00bb7088) → [`00bb7094`](#insn-00bb7094)
  - `FALL_THROUGH` [`00bb7088`](#insn-00bb7088) → [`00bb708c`](#insn-00bb708c)
- ブロック [`00bb708c`](#insn-00bb708c) 範囲 `[['00bb708c', '00bb7093']]`
  - `UNCONDITIONAL_JUMP` [`00bb7090`](#insn-00bb7090) → [`00bb70b8`](#insn-00bb70b8)
- ブロック [`00bb7094`](#insn-00bb7094) 範囲 `[['00bb7094', '00bb7097']]`
  - `CONDITIONAL_JUMP` [`00bb7094`](#insn-00bb7094) → [`00bb70a0`](#insn-00bb70a0)
  - `FALL_THROUGH` [`00bb7094`](#insn-00bb7094) → [`00bb7098`](#insn-00bb7098)
- ブロック [`00bb7098`](#insn-00bb7098) 範囲 `[['00bb7098', '00bb709f']]`
  - `FALL_THROUGH` [`00bb709c`](#insn-00bb709c) → [`00bb70a0`](#insn-00bb70a0)
- ブロック [`00bb70a0`](#insn-00bb70a0) 範囲 `[['00bb70a0', '00bb70b3']]`
  - `FALL_THROUGH` [`00bb70b0`](#insn-00bb70b0) → [`00bb70b4`](#insn-00bb70b4)
- ブロック [`00bb70b4`](#insn-00bb70b4) 範囲 `[['00bb70b4', '00bb70b7']]`
  - `FALL_THROUGH` [`00bb70b4`](#insn-00bb70b4) → [`00bb70b8`](#insn-00bb70b8)
- ブロック [`00bb70b8`](#insn-00bb70b8) 範囲 `[['00bb70b8', '00bb70c7']]`
  - `CONDITIONAL_JUMP` [`00bb70c4`](#insn-00bb70c4) → [`00bb70e4`](#insn-00bb70e4)
  - `FALL_THROUGH` [`00bb70c4`](#insn-00bb70c4) → [`00bb70c8`](#insn-00bb70c8)
- ブロック [`00bb70c8`](#insn-00bb70c8) 範囲 `[['00bb70c8', '00bb70e3']]`
- ブロック [`00bb70e4`](#insn-00bb70e4) 範囲 `[['00bb70e4', '00bb70e7']]`
- ブロック [`00bb70e8`](#insn-00bb70e8) 範囲 `[['00bb70e8', '00bb70eb']]`

## 命令位置別の参照

- [`00bb6f00`](#insn-00bb6f00) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f04`](#insn-00bb6f04) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f08`](#insn-00bb6f08) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f0c`](#insn-00bb6f0c) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f1c`](#insn-00bb6f1c) → `Stack[-0x48]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f24`](#insn-00bb6f24) → [`00bb70b4`](#insn-00bb70b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f30`](#insn-00bb6f30) → [`00bb70e8`](#insn-00bb70e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f38`](#insn-00bb6f38) → [`00bb6f60`](#insn-00bb6f60) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f3c`](#insn-00bb6f3c) → [`00bb70b4`](#insn-00bb70b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f44`](#insn-00bb6f44) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f4c`](#insn-00bb6f4c) → [`00bb6ffc`](#insn-00bb6ffc) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f5c`](#insn-00bb6f5c) → [`00bb7078`](#insn-00bb7078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f68`](#insn-00bb6f68) → [`00bb6f8c`](#insn-00bb6f8c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6f88`](#insn-00bb6f88) → [`00bb70b8`](#insn-00bb70b8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6fb8`](#insn-00bb6fb8) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6fd0`](#insn-00bb6fd0) → [`00c5b550`](../00c5b/00c5b550.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b550` · 推定シンボル `None` · 推定型 `None`
- [`00bb6fd8`](#insn-00bb6fd8) → [`00bb708c`](#insn-00bb708c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6fe0`](#insn-00bb6fe0) → [`00bb6f90`](#insn-00bb6f90) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6fe8`](#insn-00bb6fe8) → [`00bb708c`](#insn-00bb708c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6ff0`](#insn-00bb6ff0) → [`00c5b4e0`](../00c5b/00c5b4e0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5b4e0` · 推定シンボル `None` · 推定型 `None`
- [`00bb6ff4`](#insn-00bb6ff4) → [`00bb708c`](#insn-00bb708c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb6ff8`](#insn-00bb6ff8) → [`00bb70b4`](#insn-00bb70b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7014`](#insn-00bb7014) → [`00bb7030`](#insn-00bb7030) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb702c`](#insn-00bb702c) → [`00bb7078`](#insn-00bb7078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7038`](#insn-00bb7038) → [`00bb7074`](#insn-00bb7074) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7070`](#insn-00bb7070) → [`00bb7078`](#insn-00bb7078) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7084`](#insn-00bb7084) → [`00c5e510`](../00c5e/00c5e510.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c5e510` · 推定シンボル `None` · 推定型 `None`
- [`00bb7088`](#insn-00bb7088) → [`00bb7094`](#insn-00bb7094) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7090`](#insn-00bb7090) → [`00bb70b8`](#insn-00bb70b8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7094`](#insn-00bb7094) → [`00bb70a0`](#insn-00bb70a0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb7098`](#insn-00bb7098) → `Stack[-0x50]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70bc`](#insn-00bb70bc) → `Stack[-0x48]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70c4`](#insn-00bb70c4) → [`00bb70e4`](#insn-00bb70e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70cc`](#insn-00bb70cc) → `Stack[-0x10]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70d0`](#insn-00bb70d0) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70d4`](#insn-00bb70d4) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70d8`](#insn-00bb70d8) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`00bb70e4`](#insn-00bb70e4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`
- [`00bb70e8`](#insn-00bb70e8) → [`00bb7600`](../00bb7/00bb7600.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00bb7600` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`00bb6f00`](#insn-00bb6f00)

~~~json
{
  "source": "00bb6f00",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f04`](#insn-00bb6f04)

~~~json
{
  "source": "00bb6f04",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f08`](#insn-00bb6f08)

~~~json
{
  "source": "00bb6f08",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f0c`](#insn-00bb6f0c)

~~~json
{
  "source": "00bb6f0c",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f1c`](#insn-00bb6f1c)

~~~json
{
  "source": "00bb6f1c",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f24`](#insn-00bb6f24)

~~~json
{
  "source": "00bb6f24",
  "target": "00bb70b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f30`](#insn-00bb6f30)

~~~json
{
  "source": "00bb6f30",
  "target": "00bb70e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f38`](#insn-00bb6f38)

~~~json
{
  "source": "00bb6f38",
  "target": "00bb6f60",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f3c`](#insn-00bb6f3c)

~~~json
{
  "source": "00bb6f3c",
  "target": "00bb70b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f44`](#insn-00bb6f44)

~~~json
{
  "source": "00bb6f44",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f4c`](#insn-00bb6f4c)

~~~json
{
  "source": "00bb6f4c",
  "target": "00bb6ffc",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f5c`](#insn-00bb6f5c)

~~~json
{
  "source": "00bb6f5c",
  "target": "00bb7078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f68`](#insn-00bb6f68)

~~~json
{
  "source": "00bb6f68",
  "target": "00bb6f8c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6f88`](#insn-00bb6f88)

~~~json
{
  "source": "00bb6f88",
  "target": "00bb70b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6fb8`](#insn-00bb6fb8)

~~~json
{
  "source": "00bb6fb8",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6fd0`](#insn-00bb6fd0)

~~~json
{
  "source": "00bb6fd0",
  "target": "00c5b550",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb6fd8`](#insn-00bb6fd8)

~~~json
{
  "source": "00bb6fd8",
  "target": "00bb708c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6fe0`](#insn-00bb6fe0)

~~~json
{
  "source": "00bb6fe0",
  "target": "00bb6f90",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6fe8`](#insn-00bb6fe8)

~~~json
{
  "source": "00bb6fe8",
  "target": "00bb708c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6ff0`](#insn-00bb6ff0)

~~~json
{
  "source": "00bb6ff0",
  "target": "00c5b4e0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb6ff4`](#insn-00bb6ff4)

~~~json
{
  "source": "00bb6ff4",
  "target": "00bb708c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb6ff8`](#insn-00bb6ff8)

~~~json
{
  "source": "00bb6ff8",
  "target": "00bb70b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7014`](#insn-00bb7014)

~~~json
{
  "source": "00bb7014",
  "target": "00bb7030",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb702c`](#insn-00bb702c)

~~~json
{
  "source": "00bb702c",
  "target": "00bb7078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7038`](#insn-00bb7038)

~~~json
{
  "source": "00bb7038",
  "target": "00bb7074",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7070`](#insn-00bb7070)

~~~json
{
  "source": "00bb7070",
  "target": "00bb7078",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7084`](#insn-00bb7084)

~~~json
{
  "source": "00bb7084",
  "target": "00c5e510",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb7088`](#insn-00bb7088)

~~~json
{
  "source": "00bb7088",
  "target": "00bb7094",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7090`](#insn-00bb7090)

~~~json
{
  "source": "00bb7090",
  "target": "00bb70b8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7094`](#insn-00bb7094)

~~~json
{
  "source": "00bb7094",
  "target": "00bb70a0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb7098`](#insn-00bb7098)

~~~json
{
  "source": "00bb7098",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70bc`](#insn-00bb70bc)

~~~json
{
  "source": "00bb70bc",
  "target": "Stack[-0x48]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70c4`](#insn-00bb70c4)

~~~json
{
  "source": "00bb70c4",
  "target": "00bb70e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70cc`](#insn-00bb70cc)

~~~json
{
  "source": "00bb70cc",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70d0`](#insn-00bb70d0)

~~~json
{
  "source": "00bb70d0",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70d4`](#insn-00bb70d4)

~~~json
{
  "source": "00bb70d4",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70d8`](#insn-00bb70d8)

~~~json
{
  "source": "00bb70d8",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`00bb70e4`](#insn-00bb70e4)

~~~json
{
  "source": "00bb70e4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`00bb70e8`](#insn-00bb70e8)

~~~json
{
  "source": "00bb70e8",
  "target": "00bb7600",
  "target_space": "ram",
  "resolution": "function"
}
~~~
