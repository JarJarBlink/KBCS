# 004ccfec

版: 16.0.4 / arm64-v8a / libnative-lib.so

SO SHA-256: `5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e`

解析リビジョン `4354c9d872fdec97` · Ghidra `12.1.2`

<a id="comparisons"></a>

[擬似コード](#pseudocode) · [逆アセンブリ](#逆アセンブリ) · [分岐](#基本ブロックと分岐先) · [参照](#命令位置別の参照) · [比較](#comparisons)

<!-- kbcs-version-function-tracking -->
## バージョン間の関数追跡

- **前の公開版 v16.0.3**
  - 採用 · [関数詳細 `004ccfdc`](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004ccfdc.md) · 移動量 `+0x10`
  - [v16.0.3 → v16.0.4 当該関数比較](../../../../../../comparisons/arm64-v8a/8636df4233c553c18a0c51ca/1-2/high-0001.md#compare-598e27efb2aaed6e12be0c9635afcaf2)
  - [v16.0.3の関数一覧](../../../../../16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/README.md)

- **次の公開版** 公開版なし

[版の関数一覧](../../README.md) · [全バージョン一覧](../../../../../README.md)
<!-- /kbcs-version-function-tracking -->

## 関数情報

~~~json
{
  "address": "004ccfec",
  "name": "_ZN5Botan4HMAC12key_scheduleEPKhm",
  "size": 1172,
  "external": 0,
  "thunk": 0,
  "status": "cached",
  "confidence": "unreviewed",
  "error": "",
  "source_sha256": "ea139d085e8b7bf98eefb0fe947d84ec7d28858d12aaaba37d6dac4c7711396f",
  "source_text_sha256": "ea139d085e8b7bf98eefb0fe947d84ec7d28858d12aaaba37d6dac4c7711396f",
  "structure_status": "available",
  "structure_provenance": "receipt_verified",
  "index_boundary_verification": "ranges_match",
  "index_program_id": "3447e4a443ea119c",
  "structure_program_id": "3447e4a443ea119c",
  "analysis_link": "same_program",
  "structure": {
    "ranges": [
      [
        "004ccfec",
        "004cd47b"
      ],
      [
        "004cd4a4",
        "004cd4a7"
      ]
    ],
    "bytes_sha256": "f6e999057619c4e4cb2fd83b0d4bf4e5d39183b02a41997ab9b762c216c2c66d",
    "instruction_count": 293,
    "instruction_bytes": 1172,
    "body_bytes": 1172,
    "indirect": 9,
    "unresolved": 8
  }
}
~~~

## 呼び出し元

- [00c5a4a0](../00c5a/00c5a4a0.md)

## 呼び出し先

- [004b3878](../004b3/004b3878.md)
- [0054085c](../00540/0054085c.md)
- [00c59210](../00c59/00c59210.md)
- [00c593c0](../00c59/00c593c0.md)
- [00c59990](../00c59/00c59990.md)
- [0112b058](../0112b/0112b058.md)

<a id="pseudocode"></a>

Ghidraによる復元。型・変数名・制御構造は推定です。

## 疑似コード / UTF-8 22492 bytes

~~~c

void _ZN5Botan4HMAC12key_scheduleEPKhm(long param_1,byte *param_2,ulong param_3)

{
  long lVar1;
  bool bVar2;
  ulong uVar3;
  undefined8 uVar4;
  size_t sVar5;
  byte *pbVar6;
  byte *pbVar7;
  ulong uVar8;
  byte *pbVar9;
  byte *pbVar10;
  ulong uVar11;
  long *plVar12;
  long *plVar13;
  long *plVar14;
  undefined8 uVar15;
  undefined8 uVar16;
  undefined8 uVar17;
  byte *local_70;
  byte *local_68;
  long local_60;
  long local_58;
  
  lVar1 = tpidr_el0;
  local_58 = *(long *)(lVar1 + 0x28);
  (**(code **)(**(long **)(param_1 + 0x10) + 0x38))();
  uVar3 = (**(code **)(**(long **)(param_1 + 0x10) + 0x48))();
  plVar13 = (long *)(param_1 + 0x18);
  uVar8 = *(long *)(param_1 + 0x20) - *plVar13;
  if (uVar3 < uVar8 || uVar3 - uVar8 == 0) {
    if (uVar3 < uVar8) {
      *(ulong *)(param_1 + 0x20) = *plVar13 + uVar3;
    }
  }
  else {
    FUN_0054085c(plVar13,uVar3 - uVar8);
  }
  uVar3 = (**(code **)(**(long **)(param_1 + 0x10) + 0x48))();
  plVar12 = (long *)(param_1 + 0x30);
  uVar8 = *(long *)(param_1 + 0x38) - *plVar12;
  if (uVar3 < uVar8 || uVar3 - uVar8 == 0) {
    if (uVar3 < uVar8) {
      *(ulong *)(param_1 + 0x38) = *plVar12 + uVar3;
    }
  }
  else {
    FUN_0054085c(plVar12,uVar3 - uVar8);
  }
  sVar5 = *(long *)(param_1 + 0x20) - (long)*(void **)(param_1 + 0x18);
  if (0 < (long)sVar5) {
    memset(*(void **)(param_1 + 0x18),0x36,sVar5);
  }
  sVar5 = *(long *)(param_1 + 0x38) - (long)*(void **)(param_1 + 0x30);
  if (0 < (long)sVar5) {
    memset(*(void **)(param_1 + 0x30),0x5c,sVar5);
  }
  uVar3 = (**(code **)(**(long **)(param_1 + 0x10) + 0x48))();
  if (uVar3 < param_3) {
    plVar14 = *(long **)(param_1 + 0x10);
    (**(code **)(*plVar14 + 0x18))(plVar14,param_2,param_3);
    uVar4 = (**(code **)*plVar14)(plVar14);
    FUN_004b3878(&local_70,uVar4);
    (**(code **)(*plVar14 + 0x20))(plVar14,local_70);
    pbVar10 = (byte *)*plVar13;
    pbVar6 = local_70;
    for (uVar3 = (long)local_68 - (long)local_70; 0xf < uVar3; uVar3 = uVar3 - 0x10) {
      uVar16 = *(undefined8 *)(pbVar6 + 8);
      uVar4 = *(undefined8 *)pbVar6;
      uVar17 = *(undefined8 *)(pbVar10 + 8);
      uVar15 = *(undefined8 *)pbVar10;
      *(ulong *)(pbVar10 + 8) =
           CONCAT17((byte)((ulong)uVar17 >> 0x38) ^ (byte)((ulong)uVar16 >> 0x38),
                    CONCAT16((byte)((ulong)uVar17 >> 0x30) ^ (byte)((ulong)uVar16 >> 0x30),
                             CONCAT15((byte)((ulong)uVar17 >> 0x28) ^ (byte)((ulong)uVar16 >> 0x28),
                                      CONCAT14((byte)((ulong)uVar17 >> 0x20) ^
                                               (byte)((ulong)uVar16 >> 0x20),
                                               CONCAT13((byte)((ulong)uVar17 >> 0x18) ^
                                                        (byte)((ulong)uVar16 >> 0x18),
                                                        CONCAT12((byte)((ulong)uVar17 >> 0x10) ^
                                                                 (byte)((ulong)uVar16 >> 0x10),
                                                                 CONCAT11((byte)((ulong)uVar17 >> 8)
                                                                          ^ (byte)((ulong)uVar16 >>
                                                                                  8),
                                                                          (byte)uVar17 ^
                                                                          (byte)uVar16)))))));
      *(ulong *)pbVar10 =
           CONCAT17((byte)((ulong)uVar15 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                    CONCAT16((byte)((ulong)uVar15 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                             CONCAT15((byte)((ulong)uVar15 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28),
                                      CONCAT14((byte)((ulong)uVar15 >> 0x20) ^
                                               (byte)((ulong)uVar4 >> 0x20),
                                               CONCAT13((byte)((ulong)uVar15 >> 0x18) ^
                                                        (byte)((ulong)uVar4 >> 0x18),
                                                        CONCAT12((byte)((ulong)uVar15 >> 0x10) ^
                                                                 (byte)((ulong)uVar4 >> 0x10),
                                                                 CONCAT11((byte)((ulong)uVar15 >> 8)
                                                                          ^ (byte)((ulong)uVar4 >> 8
                                                                                  ),
                                                                          (byte)uVar15 ^ (byte)uVar4
                                                                         )))))));
      pbVar10 = pbVar10 + 0x10;
      pbVar6 = pbVar6 + 0x10;
    }
    if (uVar3 != 0) {
      if ((7 < uVar3) && ((pbVar6 + uVar3 <= pbVar10 || (pbVar10 + uVar3 <= pbVar6)))) {
        uVar11 = uVar3 & 8;
        pbVar7 = pbVar6;
        pbVar9 = pbVar10;
        uVar8 = uVar11;
        do {
          uVar4 = *(undefined8 *)pbVar7;
          uVar16 = *(undefined8 *)pbVar9;
          uVar8 = uVar8 - 8;
          *(ulong *)pbVar9 =
               CONCAT17((byte)((ulong)uVar16 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                        CONCAT16((byte)((ulong)uVar16 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                                 CONCAT15((byte)((ulong)uVar16 >> 0x28) ^
                                          (byte)((ulong)uVar4 >> 0x28),
                                          CONCAT14((byte)((ulong)uVar16 >> 0x20) ^
                                                   (byte)((ulong)uVar4 >> 0x20),
                                                   CONCAT13((byte)((ulong)uVar16 >> 0x18) ^
                                                            (byte)((ulong)uVar4 >> 0x18),
                                                            CONCAT12((byte)((ulong)uVar16 >> 0x10) ^
                                                                     (byte)((ulong)uVar4 >> 0x10),
                                                                     CONCAT11((byte)((ulong)uVar16
                                                                                    >> 8) ^
                                                                              (byte)((ulong)uVar4 >>
                                                                                    8),(byte)uVar16
                                                                                       ^ (byte)uVar4
                                                                             )))))));
          pbVar7 = pbVar7 + 8;
          pbVar9 = pbVar9 + 8;
        } while (uVar8 != 0);
        bVar2 = uVar3 == uVar11;
        uVar3 = uVar3 & 7;
        pbVar6 = pbVar6 + uVar11;
        pbVar10 = pbVar10 + uVar11;
        if (bVar2) goto LAB_004cd1b4;
      }
      do {
        uVar3 = uVar3 - 1;
        *pbVar10 = *pbVar10 ^ *pbVar6;
        pbVar6 = pbVar6 + 1;
        pbVar10 = pbVar10 + 1;
      } while (uVar3 != 0);
    }
LAB_004cd1b4:
    pbVar10 = (byte *)*plVar12;
    pbVar6 = local_70;
    for (uVar3 = (long)local_68 - (long)local_70; 0xf < uVar3; uVar3 = uVar3 - 0x10) {
      uVar16 = *(undefined8 *)(pbVar6 + 8);
      uVar4 = *(undefined8 *)pbVar6;
      uVar17 = *(undefined8 *)(pbVar10 + 8);
      uVar15 = *(undefined8 *)pbVar10;
      *(ulong *)(pbVar10 + 8) =
           CONCAT17((byte)((ulong)uVar17 >> 0x38) ^ (byte)((ulong)uVar16 >> 0x38),
                    CONCAT16((byte)((ulong)uVar17 >> 0x30) ^ (byte)((ulong)uVar16 >> 0x30),
                             CONCAT15((byte)((ulong)uVar17 >> 0x28) ^ (byte)((ulong)uVar16 >> 0x28),
                                      CONCAT14((byte)((ulong)uVar17 >> 0x20) ^
                                               (byte)((ulong)uVar16 >> 0x20),
                                               CONCAT13((byte)((ulong)uVar17 >> 0x18) ^
                                                        (byte)((ulong)uVar16 >> 0x18),
                                                        CONCAT12((byte)((ulong)uVar17 >> 0x10) ^
                                                                 (byte)((ulong)uVar16 >> 0x10),
                                                                 CONCAT11((byte)((ulong)uVar17 >> 8)
                                                                          ^ (byte)((ulong)uVar16 >>
                                                                                  8),
                                                                          (byte)uVar17 ^
                                                                          (byte)uVar16)))))));
      *(ulong *)pbVar10 =
           CONCAT17((byte)((ulong)uVar15 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                    CONCAT16((byte)((ulong)uVar15 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                             CONCAT15((byte)((ulong)uVar15 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28),
                                      CONCAT14((byte)((ulong)uVar15 >> 0x20) ^
                                               (byte)((ulong)uVar4 >> 0x20),
                                               CONCAT13((byte)((ulong)uVar15 >> 0x18) ^
                                                        (byte)((ulong)uVar4 >> 0x18),
                                                        CONCAT12((byte)((ulong)uVar15 >> 0x10) ^
                                                                 (byte)((ulong)uVar4 >> 0x10),
                                                                 CONCAT11((byte)((ulong)uVar15 >> 8)
                                                                          ^ (byte)((ulong)uVar4 >> 8
                                                                                  ),
                                                                          (byte)uVar15 ^ (byte)uVar4
                                                                         )))))));
      pbVar10 = pbVar10 + 0x10;
      pbVar6 = pbVar6 + 0x10;
    }
    if (uVar3 != 0) {
      if ((7 < uVar3) && ((pbVar6 + uVar3 <= pbVar10 || (pbVar10 + uVar3 <= pbVar6)))) {
        uVar11 = uVar3 & 8;
        pbVar7 = pbVar6;
        pbVar9 = pbVar10;
        uVar8 = uVar11;
        do {
          uVar4 = *(undefined8 *)pbVar7;
          uVar16 = *(undefined8 *)pbVar9;
          uVar8 = uVar8 - 8;
          *(ulong *)pbVar9 =
               CONCAT17((byte)((ulong)uVar16 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                        CONCAT16((byte)((ulong)uVar16 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                                 CONCAT15((byte)((ulong)uVar16 >> 0x28) ^
                                          (byte)((ulong)uVar4 >> 0x28),
                                          CONCAT14((byte)((ulong)uVar16 >> 0x20) ^
                                                   (byte)((ulong)uVar4 >> 0x20),
                                                   CONCAT13((byte)((ulong)uVar16 >> 0x18) ^
                                                            (byte)((ulong)uVar4 >> 0x18),
                                                            CONCAT12((byte)((ulong)uVar16 >> 0x10) ^
                                                                     (byte)((ulong)uVar4 >> 0x10),
                                                                     CONCAT11((byte)((ulong)uVar16
                                                                                    >> 8) ^
                                                                              (byte)((ulong)uVar4 >>
                                                                                    8),(byte)uVar16
                                                                                       ^ (byte)uVar4
                                                                             )))))));
          pbVar7 = pbVar7 + 8;
          pbVar9 = pbVar9 + 8;
        } while (uVar8 != 0);
        bVar2 = uVar3 == uVar11;
        uVar3 = uVar3 & 7;
        pbVar6 = pbVar6 + uVar11;
        pbVar10 = pbVar10 + uVar11;
        if (bVar2) goto LAB_004cd22c;
      }
      do {
        uVar3 = uVar3 - 1;
        *pbVar10 = *pbVar10 ^ *pbVar6;
        pbVar6 = pbVar6 + 1;
        pbVar10 = pbVar10 + 1;
      } while (uVar3 != 0);
    }
LAB_004cd22c:
    if (local_70 != (byte *)0x0) {
      local_68 = local_70;
      (*(code *)PTR_memset_00c68a68)(local_70,0,local_60 - (long)local_70);
      free(local_70);
    }
    goto LAB_004cd358;
  }
  pbVar10 = (byte *)*plVar13;
  pbVar6 = param_2;
  for (uVar3 = param_3; 0xf < uVar3; uVar3 = uVar3 - 0x10) {
    uVar16 = *(undefined8 *)(pbVar6 + 8);
    uVar4 = *(undefined8 *)pbVar6;
    uVar17 = *(undefined8 *)(pbVar10 + 8);
    uVar15 = *(undefined8 *)pbVar10;
    *(ulong *)(pbVar10 + 8) =
         CONCAT17((byte)((ulong)uVar17 >> 0x38) ^ (byte)((ulong)uVar16 >> 0x38),
                  CONCAT16((byte)((ulong)uVar17 >> 0x30) ^ (byte)((ulong)uVar16 >> 0x30),
                           CONCAT15((byte)((ulong)uVar17 >> 0x28) ^ (byte)((ulong)uVar16 >> 0x28),
                                    CONCAT14((byte)((ulong)uVar17 >> 0x20) ^
                                             (byte)((ulong)uVar16 >> 0x20),
                                             CONCAT13((byte)((ulong)uVar17 >> 0x18) ^
                                                      (byte)((ulong)uVar16 >> 0x18),
                                                      CONCAT12((byte)((ulong)uVar17 >> 0x10) ^
                                                               (byte)((ulong)uVar16 >> 0x10),
                                                               CONCAT11((byte)((ulong)uVar17 >> 8) ^
                                                                        (byte)((ulong)uVar16 >> 8),
                                                                        (byte)uVar17 ^ (byte)uVar16)
                                                              ))))));
    *(ulong *)pbVar10 =
         CONCAT17((byte)((ulong)uVar15 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                  CONCAT16((byte)((ulong)uVar15 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                           CONCAT15((byte)((ulong)uVar15 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28),
                                    CONCAT14((byte)((ulong)uVar15 >> 0x20) ^
                                             (byte)((ulong)uVar4 >> 0x20),
                                             CONCAT13((byte)((ulong)uVar15 >> 0x18) ^
                                                      (byte)((ulong)uVar4 >> 0x18),
                                                      CONCAT12((byte)((ulong)uVar15 >> 0x10) ^
                                                               (byte)((ulong)uVar4 >> 0x10),
                                                               CONCAT11((byte)((ulong)uVar15 >> 8) ^
                                                                        (byte)((ulong)uVar4 >> 8),
                                                                        (byte)uVar15 ^ (byte)uVar4))
                                                     )))));
    pbVar10 = pbVar10 + 0x10;
    pbVar6 = pbVar6 + 0x10;
  }
  if (uVar3 != 0) {
    if ((7 < uVar3) && ((pbVar6 + uVar3 <= pbVar10 || (pbVar10 + uVar3 <= pbVar6)))) {
      uVar11 = uVar3 & 8;
      pbVar7 = pbVar10;
      pbVar9 = pbVar6;
      uVar8 = uVar11;
      do {
        uVar4 = *(undefined8 *)pbVar9;
        uVar16 = *(undefined8 *)pbVar7;
        uVar8 = uVar8 - 8;
        *(ulong *)pbVar7 =
             CONCAT17((byte)((ulong)uVar16 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                      CONCAT16((byte)((ulong)uVar16 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                               CONCAT15((byte)((ulong)uVar16 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28)
                                        ,CONCAT14((byte)((ulong)uVar16 >> 0x20) ^
                                                  (byte)((ulong)uVar4 >> 0x20),
                                                  CONCAT13((byte)((ulong)uVar16 >> 0x18) ^
                                                           (byte)((ulong)uVar4 >> 0x18),
                                                           CONCAT12((byte)((ulong)uVar16 >> 0x10) ^
                                                                    (byte)((ulong)uVar4 >> 0x10),
                                                                    CONCAT11((byte)((ulong)uVar16 >>
                                                                                   8) ^
                                                                             (byte)((ulong)uVar4 >>
                                                                                   8),(byte)uVar16 ^
                                                                                      (byte)uVar4)))
                                                 ))));
        pbVar7 = pbVar7 + 8;
        pbVar9 = pbVar9 + 8;
      } while (uVar8 != 0);
      bVar2 = uVar3 == uVar11;
      uVar3 = uVar3 & 7;
      pbVar6 = pbVar6 + uVar11;
      pbVar10 = pbVar10 + uVar11;
      if (bVar2) goto LAB_004cd2e8;
    }
    do {
      uVar3 = uVar3 - 1;
      *pbVar10 = *pbVar10 ^ *pbVar6;
      pbVar6 = pbVar6 + 1;
      pbVar10 = pbVar10 + 1;
    } while (uVar3 != 0);
  }
LAB_004cd2e8:
  pbVar10 = (byte *)*plVar12;
  for (; 0xf < param_3; param_3 = param_3 - 0x10) {
    uVar16 = *(undefined8 *)(param_2 + 8);
    uVar4 = *(undefined8 *)param_2;
    uVar17 = *(undefined8 *)(pbVar10 + 8);
    uVar15 = *(undefined8 *)pbVar10;
    *(ulong *)(pbVar10 + 8) =
         CONCAT17((byte)((ulong)uVar17 >> 0x38) ^ (byte)((ulong)uVar16 >> 0x38),
                  CONCAT16((byte)((ulong)uVar17 >> 0x30) ^ (byte)((ulong)uVar16 >> 0x30),
                           CONCAT15((byte)((ulong)uVar17 >> 0x28) ^ (byte)((ulong)uVar16 >> 0x28),
                                    CONCAT14((byte)((ulong)uVar17 >> 0x20) ^
                                             (byte)((ulong)uVar16 >> 0x20),
                                             CONCAT13((byte)((ulong)uVar17 >> 0x18) ^
                                                      (byte)((ulong)uVar16 >> 0x18),
                                                      CONCAT12((byte)((ulong)uVar17 >> 0x10) ^
                                                               (byte)((ulong)uVar16 >> 0x10),
                                                               CONCAT11((byte)((ulong)uVar17 >> 8) ^
                                                                        (byte)((ulong)uVar16 >> 8),
                                                                        (byte)uVar17 ^ (byte)uVar16)
                                                              ))))));
    *(ulong *)pbVar10 =
         CONCAT17((byte)((ulong)uVar15 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                  CONCAT16((byte)((ulong)uVar15 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                           CONCAT15((byte)((ulong)uVar15 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28),
                                    CONCAT14((byte)((ulong)uVar15 >> 0x20) ^
                                             (byte)((ulong)uVar4 >> 0x20),
                                             CONCAT13((byte)((ulong)uVar15 >> 0x18) ^
                                                      (byte)((ulong)uVar4 >> 0x18),
                                                      CONCAT12((byte)((ulong)uVar15 >> 0x10) ^
                                                               (byte)((ulong)uVar4 >> 0x10),
                                                               CONCAT11((byte)((ulong)uVar15 >> 8) ^
                                                                        (byte)((ulong)uVar4 >> 8),
                                                                        (byte)uVar15 ^ (byte)uVar4))
                                                     )))));
    pbVar10 = pbVar10 + 0x10;
    param_2 = param_2 + 0x10;
  }
  if (param_3 != 0) {
    if ((7 < param_3) && ((param_2 + param_3 <= pbVar10 || (pbVar10 + param_3 <= param_2)))) {
      uVar8 = param_3 & 8;
      pbVar6 = pbVar10;
      uVar3 = uVar8;
      pbVar7 = param_2;
      do {
        uVar4 = *(undefined8 *)pbVar7;
        uVar16 = *(undefined8 *)pbVar6;
        uVar3 = uVar3 - 8;
        *(ulong *)pbVar6 =
             CONCAT17((byte)((ulong)uVar16 >> 0x38) ^ (byte)((ulong)uVar4 >> 0x38),
                      CONCAT16((byte)((ulong)uVar16 >> 0x30) ^ (byte)((ulong)uVar4 >> 0x30),
                               CONCAT15((byte)((ulong)uVar16 >> 0x28) ^ (byte)((ulong)uVar4 >> 0x28)
                                        ,CONCAT14((byte)((ulong)uVar16 >> 0x20) ^
                                                  (byte)((ulong)uVar4 >> 0x20),
                                                  CONCAT13((byte)((ulong)uVar16 >> 0x18) ^
                                                           (byte)((ulong)uVar4 >> 0x18),
                                                           CONCAT12((byte)((ulong)uVar16 >> 0x10) ^
                                                                    (byte)((ulong)uVar4 >> 0x10),
                                                                    CONCAT11((byte)((ulong)uVar16 >>
                                                                                   8) ^
                                                                             (byte)((ulong)uVar4 >>
                                                                                   8),(byte)uVar16 ^
                                                                                      (byte)uVar4)))
                                                 ))));
        pbVar6 = pbVar6 + 8;
        pbVar7 = pbVar7 + 8;
      } while (uVar3 != 0);
      bVar2 = param_3 == uVar8;
      param_3 = param_3 & 7;
      param_2 = param_2 + uVar8;
      pbVar10 = pbVar10 + uVar8;
      if (bVar2) goto LAB_004cd358;
    }
    do {
      param_3 = param_3 - 1;
      *pbVar10 = *pbVar10 ^ *param_2;
      param_2 = param_2 + 1;
      pbVar10 = pbVar10 + 1;
    } while (param_3 != 0);
  }
LAB_004cd358:
  (**(code **)(**(long **)(param_1 + 0x10) + 0x18))
            (*(long **)(param_1 + 0x10),*(long *)(param_1 + 0x18),
             *(long *)(param_1 + 0x20) - *(long *)(param_1 + 0x18));
  if (*(long *)(lVar1 + 0x28) == local_58) {
    return;
  }
                    /* WARNING: Subroutine does not return */
  __stack_chk_fail();
}

~~~

## 逆アセンブリ

命令アドレス、生バイト（メモリ順）、オペランド、フロー。

| アドレス | 生バイト | 命令・オペランド | フロー |
| --- | --- | --- | --- |
<a id="insn-004ccfec"></a> `004ccfec` | `ff c3 01 d1` | sub sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-004ccff0"></a> `004ccff0` | `fd 7b 02 a9` | stp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004ccff4"></a> `004ccff4` | `f9 1b 00 f9` | str x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004ccff8"></a> `004ccff8` | `f8 5f 04 a9` | stp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004ccffc"></a> `004ccffc` | `f6 57 05 a9` | stp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004cd000"></a> `004cd000` | `f4 4f 06 a9` | stp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004cd004"></a> `004cd004` | `fd 83 00 91` | add x29,sp,#0x20 | `FALL_THROUGH`
<a id="insn-004cd008"></a> `004cd008` | `59 d0 3b d5` | mrs x25,tpidr_el0 | `FALL_THROUGH`
<a id="insn-004cd00c"></a> `004cd00c` | `f3 03 00 aa` | mov x19,x0 | `FALL_THROUGH`
<a id="insn-004cd010"></a> `004cd010` | `f5 03 02 aa` | mov x21,x2 | `FALL_THROUGH`
<a id="insn-004cd014"></a> `004cd014` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004cd018"></a> `004cd018` | `f6 03 01 aa` | mov x22,x1 | `FALL_THROUGH`
<a id="insn-004cd01c"></a> `004cd01c` | `a8 83 1f f8` | stur x8,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cd020"></a> `004cd020` | `00 08 40 f9` | ldr x0,[x0, #0x10] | `FALL_THROUGH`
<a id="insn-004cd024"></a> `004cd024` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004cd028"></a> `004cd028` | `08 1d 40 f9` | ldr x8,[x8, #0x38] | `FALL_THROUGH`
<a id="insn-004cd02c"></a> `004cd02c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd030"></a> `004cd030` | `60 0a 40 f9` | ldr x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cd034"></a> `004cd034` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004cd038"></a> `004cd038` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-004cd03c"></a> `004cd03c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd040"></a> `004cd040` | `f7 03 13 aa` | mov x23,x19 | `FALL_THROUGH`
<a id="insn-004cd044"></a> `004cd044` | `e8 a6 c1 a9` | ldp x8,x9,[x23, #0x18]! | `FALL_THROUGH`
<a id="insn-004cd048"></a> `004cd048` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004cd04c"></a> `004cd04c` | `01 00 09 eb` | subs x1,x0,x9 | `FALL_THROUGH`
<a id="insn-004cd050"></a> `004cd050` | `89 00 00 54` | b.ls 0x004cd060 | `CONDITIONAL_JUMP`
<a id="insn-004cd054"></a> `004cd054` | `e0 03 17 aa` | mov x0,x23 | `FALL_THROUGH`
<a id="insn-004cd058"></a> `004cd058` | `01 ce 01 94` | bl 0x0054085c | `UNCONDITIONAL_CALL`
<a id="insn-004cd05c"></a> `004cd05c` | `04 00 00 14` | b 0x004cd06c | `UNCONDITIONAL_JUMP`
<a id="insn-004cd060"></a> `004cd060` | `62 00 00 54` | b.cs 0x004cd06c | `CONDITIONAL_JUMP`
<a id="insn-004cd064"></a> `004cd064` | `08 01 00 8b` | add x8,x8,x0 | `FALL_THROUGH`
<a id="insn-004cd068"></a> `004cd068` | `68 12 00 f9` | str x8,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-004cd06c"></a> `004cd06c` | `60 0a 40 f9` | ldr x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cd070"></a> `004cd070` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004cd074"></a> `004cd074` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-004cd078"></a> `004cd078` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd07c"></a> `004cd07c` | `f4 03 13 aa` | mov x20,x19 | `FALL_THROUGH`
<a id="insn-004cd080"></a> `004cd080` | `88 26 c3 a9` | ldp x8,x9,[x20, #0x30]! | `FALL_THROUGH`
<a id="insn-004cd084"></a> `004cd084` | `29 01 08 cb` | sub x9,x9,x8 | `FALL_THROUGH`
<a id="insn-004cd088"></a> `004cd088` | `01 00 09 eb` | subs x1,x0,x9 | `FALL_THROUGH`
<a id="insn-004cd08c"></a> `004cd08c` | `89 00 00 54` | b.ls 0x004cd09c | `CONDITIONAL_JUMP`
<a id="insn-004cd090"></a> `004cd090` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004cd094"></a> `004cd094` | `f2 cd 01 94` | bl 0x0054085c | `UNCONDITIONAL_CALL`
<a id="insn-004cd098"></a> `004cd098` | `04 00 00 14` | b 0x004cd0a8 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd09c"></a> `004cd09c` | `62 00 00 54` | b.cs 0x004cd0a8 | `CONDITIONAL_JUMP`
<a id="insn-004cd0a0"></a> `004cd0a0` | `08 01 00 8b` | add x8,x8,x0 | `FALL_THROUGH`
<a id="insn-004cd0a4"></a> `004cd0a4` | `68 1e 00 f9` | str x8,[x19, #0x38] | `FALL_THROUGH`
<a id="insn-004cd0a8"></a> `004cd0a8` | `60 a2 41 a9` | ldp x0,x8,[x19, #0x18] | `FALL_THROUGH`
<a id="insn-004cd0ac"></a> `004cd0ac` | `02 01 00 cb` | sub x2,x8,x0 | `FALL_THROUGH`
<a id="insn-004cd0b0"></a> `004cd0b0` | `5f 04 00 f1` | cmp x2,#0x1 | `FALL_THROUGH`
<a id="insn-004cd0b4"></a> `004cd0b4` | `6b 00 00 54` | b.lt 0x004cd0c0 | `CONDITIONAL_JUMP`
<a id="insn-004cd0b8"></a> `004cd0b8` | `c1 06 80 52` | mov w1,#0x36 | `FALL_THROUGH`
<a id="insn-004cd0bc"></a> `004cd0bc` | `c1 30 1e 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-004cd0c0"></a> `004cd0c0` | `60 22 43 a9` | ldp x0,x8,[x19, #0x30] | `FALL_THROUGH`
<a id="insn-004cd0c4"></a> `004cd0c4` | `02 01 00 cb` | sub x2,x8,x0 | `FALL_THROUGH`
<a id="insn-004cd0c8"></a> `004cd0c8` | `5f 04 00 f1` | cmp x2,#0x1 | `FALL_THROUGH`
<a id="insn-004cd0cc"></a> `004cd0cc` | `6b 00 00 54` | b.lt 0x004cd0d8 | `CONDITIONAL_JUMP`
<a id="insn-004cd0d0"></a> `004cd0d0` | `81 0b 80 52` | mov w1,#0x5c | `FALL_THROUGH`
<a id="insn-004cd0d4"></a> `004cd0d4` | `bb 30 1e 94` | bl 0x00c593c0 | `UNCONDITIONAL_CALL`
<a id="insn-004cd0d8"></a> `004cd0d8` | `60 0a 40 f9` | ldr x0,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cd0dc"></a> `004cd0dc` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004cd0e0"></a> `004cd0e0` | `08 25 40 f9` | ldr x8,[x8, #0x48] | `FALL_THROUGH`
<a id="insn-004cd0e4"></a> `004cd0e4` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd0e8"></a> `004cd0e8` | `1f 00 15 eb` | cmp x0,x21 | `FALL_THROUGH`
<a id="insn-004cd0ec"></a> `004cd0ec` | `a2 0b 00 54` | b.cs 0x004cd260 | `CONDITIONAL_JUMP`
<a id="insn-004cd0f0"></a> `004cd0f0` | `78 0a 40 f9` | ldr x24,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cd0f4"></a> `004cd0f4` | `e1 03 16 aa` | mov x1,x22 | `FALL_THROUGH`
<a id="insn-004cd0f8"></a> `004cd0f8` | `e2 03 15 aa` | mov x2,x21 | `FALL_THROUGH`
<a id="insn-004cd0fc"></a> `004cd0fc` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-004cd100"></a> `004cd100` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-004cd104"></a> `004cd104` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-004cd108"></a> `004cd108` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd10c"></a> `004cd10c` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-004cd110"></a> `004cd110` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-004cd114"></a> `004cd114` | `08 01 40 f9` | ldr x8,[x8] | `FALL_THROUGH`
<a id="insn-004cd118"></a> `004cd118` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd11c"></a> `004cd11c` | `e1 03 00 aa` | mov x1,x0 | `FALL_THROUGH`
<a id="insn-004cd120"></a> `004cd120` | `e0 03 00 91` | mov x0,sp | `FALL_THROUGH`
<a id="insn-004cd124"></a> `004cd124` | `d5 99 ff 97` | bl 0x004b3878 | `UNCONDITIONAL_CALL`
<a id="insn-004cd128"></a> `004cd128` | `08 03 40 f9` | ldr x8,[x24] | `FALL_THROUGH`
<a id="insn-004cd12c"></a> `004cd12c` | `e1 03 40 f9` | ldr x1,[sp] | `FALL_THROUGH`
<a id="insn-004cd130"></a> `004cd130` | `08 11 40 f9` | ldr x8,[x8, #0x20] | `FALL_THROUGH`
<a id="insn-004cd134"></a> `004cd134` | `e0 03 18 aa` | mov x0,x24 | `FALL_THROUGH`
<a id="insn-004cd138"></a> `004cd138` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd13c"></a> `004cd13c` | `e8 27 40 a9` | ldp x8,x9,[sp] | `FALL_THROUGH`
<a id="insn-004cd140"></a> `004cd140` | `2a 01 08 cb` | sub x10,x9,x8 | `FALL_THROUGH`
<a id="insn-004cd144"></a> `004cd144` | `e9 02 40 f9` | ldr x9,[x23] | `FALL_THROUGH`
<a id="insn-004cd148"></a> `004cd148` | `5f 41 00 f1` | cmp x10,#0x10 | `FALL_THROUGH`
<a id="insn-004cd14c"></a> `004cd14c` | `03 01 00 54` | b.cc 0x004cd16c | `CONDITIONAL_JUMP`
<a id="insn-004cd150"></a> `004cd150` | `00 05 c1 3c` | ldr q0,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-004cd154"></a> `004cd154` | `21 01 c0 3d` | ldr q1,[x9] | `FALL_THROUGH`
<a id="insn-004cd158"></a> `004cd158` | `4a 41 00 d1` | sub x10,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004cd15c"></a> `004cd15c` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004cd160"></a> `004cd160` | `5f 3d 00 f1` | cmp x10,#0xf | `FALL_THROUGH`
<a id="insn-004cd164"></a> `004cd164` | `20 05 81 3c` | str q0,[x9], #0x10 | `FALL_THROUGH`
<a id="insn-004cd168"></a> `004cd168` | `48 ff ff 54` | b.hi 0x004cd150 | `CONDITIONAL_JUMP`
<a id="insn-004cd16c"></a> `004cd16c` | `4a 02 00 b4` | cbz x10,0x004cd1b4 | `CONDITIONAL_JUMP`
<a id="insn-004cd170"></a> `004cd170` | `5f 21 00 f1` | cmp x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd174"></a> `004cd174` | `e3 00 00 54` | b.cc 0x004cd190 | `CONDITIONAL_JUMP`
<a id="insn-004cd178"></a> `004cd178` | `0b 01 0a 8b` | add x11,x8,x10 | `FALL_THROUGH`
<a id="insn-004cd17c"></a> `004cd17c` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-004cd180"></a> `004cd180` | `62 14 00 54` | b.cs 0x004cd40c | `CONDITIONAL_JUMP`
<a id="insn-004cd184"></a> `004cd184` | `2b 01 0a 8b` | add x11,x9,x10 | `FALL_THROUGH`
<a id="insn-004cd188"></a> `004cd188` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-004cd18c"></a> `004cd18c` | `02 14 00 54` | b.cs 0x004cd40c | `CONDITIONAL_JUMP`
<a id="insn-004cd190"></a> `004cd190` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-004cd194"></a> `004cd194` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-004cd198"></a> `004cd198` | `ed 03 09 aa` | mov x13,x9 | `FALL_THROUGH`
<a id="insn-004cd19c"></a> `004cd19c` | `88 15 40 38` | ldrb w8,[x12], #0x1 | `FALL_THROUGH`
<a id="insn-004cd1a0"></a> `004cd1a0` | `a9 01 40 39` | ldrb w9,[x13] | `FALL_THROUGH`
<a id="insn-004cd1a4"></a> `004cd1a4` | `6b 05 00 f1` | subs x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-004cd1a8"></a> `004cd1a8` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-004cd1ac"></a> `004cd1ac` | `a8 15 00 38` | strb w8,[x13], #0x1 | `FALL_THROUGH`
<a id="insn-004cd1b0"></a> `004cd1b0` | `61 ff ff 54` | b.ne 0x004cd19c | `CONDITIONAL_JUMP`
<a id="insn-004cd1b4"></a> `004cd1b4` | `e8 27 40 a9` | ldp x8,x9,[sp] | `FALL_THROUGH`
<a id="insn-004cd1b8"></a> `004cd1b8` | `2a 01 08 cb` | sub x10,x9,x8 | `FALL_THROUGH`
<a id="insn-004cd1bc"></a> `004cd1bc` | `89 02 40 f9` | ldr x9,[x20] | `FALL_THROUGH`
<a id="insn-004cd1c0"></a> `004cd1c0` | `5f 41 00 f1` | cmp x10,#0x10 | `FALL_THROUGH`
<a id="insn-004cd1c4"></a> `004cd1c4` | `03 01 00 54` | b.cc 0x004cd1e4 | `CONDITIONAL_JUMP`
<a id="insn-004cd1c8"></a> `004cd1c8` | `00 05 c1 3c` | ldr q0,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-004cd1cc"></a> `004cd1cc` | `21 01 c0 3d` | ldr q1,[x9] | `FALL_THROUGH`
<a id="insn-004cd1d0"></a> `004cd1d0` | `4a 41 00 d1` | sub x10,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004cd1d4"></a> `004cd1d4` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004cd1d8"></a> `004cd1d8` | `5f 3d 00 f1` | cmp x10,#0xf | `FALL_THROUGH`
<a id="insn-004cd1dc"></a> `004cd1dc` | `20 05 81 3c` | str q0,[x9], #0x10 | `FALL_THROUGH`
<a id="insn-004cd1e0"></a> `004cd1e0` | `48 ff ff 54` | b.hi 0x004cd1c8 | `CONDITIONAL_JUMP`
<a id="insn-004cd1e4"></a> `004cd1e4` | `4a 02 00 b4` | cbz x10,0x004cd22c | `CONDITIONAL_JUMP`
<a id="insn-004cd1e8"></a> `004cd1e8` | `5f 21 00 f1` | cmp x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd1ec"></a> `004cd1ec` | `e3 00 00 54` | b.cc 0x004cd208 | `CONDITIONAL_JUMP`
<a id="insn-004cd1f0"></a> `004cd1f0` | `0b 01 0a 8b` | add x11,x8,x10 | `FALL_THROUGH`
<a id="insn-004cd1f4"></a> `004cd1f4` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-004cd1f8"></a> `004cd1f8` | `62 12 00 54` | b.cs 0x004cd444 | `CONDITIONAL_JUMP`
<a id="insn-004cd1fc"></a> `004cd1fc` | `2b 01 0a 8b` | add x11,x9,x10 | `FALL_THROUGH`
<a id="insn-004cd200"></a> `004cd200` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-004cd204"></a> `004cd204` | `02 12 00 54` | b.cs 0x004cd444 | `CONDITIONAL_JUMP`
<a id="insn-004cd208"></a> `004cd208` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-004cd20c"></a> `004cd20c` | `ec 03 08 aa` | mov x12,x8 | `FALL_THROUGH`
<a id="insn-004cd210"></a> `004cd210` | `ed 03 09 aa` | mov x13,x9 | `FALL_THROUGH`
<a id="insn-004cd214"></a> `004cd214` | `88 15 40 38` | ldrb w8,[x12], #0x1 | `FALL_THROUGH`
<a id="insn-004cd218"></a> `004cd218` | `a9 01 40 39` | ldrb w9,[x13] | `FALL_THROUGH`
<a id="insn-004cd21c"></a> `004cd21c` | `6b 05 00 f1` | subs x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-004cd220"></a> `004cd220` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-004cd224"></a> `004cd224` | `a8 15 00 38` | strb w8,[x13], #0x1 | `FALL_THROUGH`
<a id="insn-004cd228"></a> `004cd228` | `61 ff ff 54` | b.ne 0x004cd214 | `CONDITIONAL_JUMP`
<a id="insn-004cd22c"></a> `004cd22c` | `f4 03 40 f9` | ldr x20,[sp] | `FALL_THROUGH`
<a id="insn-004cd230"></a> `004cd230` | `54 09 00 b4` | cbz x20,0x004cd358 | `CONDITIONAL_JUMP`
<a id="insn-004cd234"></a> `004cd234` | `f4 07 00 f9` | str x20,[sp, #0x8] | `FALL_THROUGH`
<a id="insn-004cd238"></a> `004cd238` | `e8 0b 40 f9` | ldr x8,[sp, #0x10] | `FALL_THROUGH`
<a id="insn-004cd23c"></a> `004cd23c` | `c9 3c 00 f0` | adrp x9,0xc68000 | `FALL_THROUGH`
<a id="insn-004cd240"></a> `004cd240` | `29 35 45 f9` | ldr x9,[x9, #0xa68] | `FALL_THROUGH`
<a id="insn-004cd244"></a> `004cd244` | `02 01 14 cb` | sub x2,x8,x20 | `FALL_THROUGH`
<a id="insn-004cd248"></a> `004cd248` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004cd24c"></a> `004cd24c` | `e1 03 1f 2a` | mov w1,wzr | `FALL_THROUGH`
<a id="insn-004cd250"></a> `004cd250` | `20 01 3f d6` | blr x9 | `COMPUTED_CALL`
<a id="insn-004cd254"></a> `004cd254` | `e0 03 14 aa` | mov x0,x20 | `FALL_THROUGH`
<a id="insn-004cd258"></a> `004cd258` | `ce 31 1e 94` | bl 0x00c59990 | `UNCONDITIONAL_CALL`
<a id="insn-004cd25c"></a> `004cd25c` | `3f 00 00 14` | b 0x004cd358 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd260"></a> `004cd260` | `e8 02 40 f9` | ldr x8,[x23] | `FALL_THROUGH`
<a id="insn-004cd264"></a> `004cd264` | `bf 42 00 f1` | cmp x21,#0x10 | `FALL_THROUGH`
<a id="insn-004cd268"></a> `004cd268` | `83 01 00 54` | b.cc 0x004cd298 | `CONDITIONAL_JUMP`
<a id="insn-004cd26c"></a> `004cd26c` | `ea 03 15 aa` | mov x10,x21 | `FALL_THROUGH`
<a id="insn-004cd270"></a> `004cd270` | `e9 03 16 aa` | mov x9,x22 | `FALL_THROUGH`
<a id="insn-004cd274"></a> `004cd274` | `20 05 c1 3c` | ldr q0,[x9], #0x10 | `FALL_THROUGH`
<a id="insn-004cd278"></a> `004cd278` | `01 01 c0 3d` | ldr q1,[x8] | `FALL_THROUGH`
<a id="insn-004cd27c"></a> `004cd27c` | `4a 41 00 d1` | sub x10,x10,#0x10 | `FALL_THROUGH`
<a id="insn-004cd280"></a> `004cd280` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004cd284"></a> `004cd284` | `5f 3d 00 f1` | cmp x10,#0xf | `FALL_THROUGH`
<a id="insn-004cd288"></a> `004cd288` | `00 05 81 3c` | str q0,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-004cd28c"></a> `004cd28c` | `48 ff ff 54` | b.hi 0x004cd274 | `CONDITIONAL_JUMP`
<a id="insn-004cd290"></a> `004cd290` | `aa 00 00 b5` | cbnz x10,0x004cd2a4 | `CONDITIONAL_JUMP`
<a id="insn-004cd294"></a> `004cd294` | `15 00 00 14` | b 0x004cd2e8 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd298"></a> `004cd298` | `e9 03 16 aa` | mov x9,x22 | `FALL_THROUGH`
<a id="insn-004cd29c"></a> `004cd29c` | `ea 03 15 aa` | mov x10,x21 | `FALL_THROUGH`
<a id="insn-004cd2a0"></a> `004cd2a0` | `4a 02 00 b4` | cbz x10,0x004cd2e8 | `CONDITIONAL_JUMP`
<a id="insn-004cd2a4"></a> `004cd2a4` | `5f 21 00 f1` | cmp x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd2a8"></a> `004cd2a8` | `e3 00 00 54` | b.cc 0x004cd2c4 | `CONDITIONAL_JUMP`
<a id="insn-004cd2ac"></a> `004cd2ac` | `2b 01 0a 8b` | add x11,x9,x10 | `FALL_THROUGH`
<a id="insn-004cd2b0"></a> `004cd2b0` | `1f 01 0b eb` | cmp x8,x11 | `FALL_THROUGH`
<a id="insn-004cd2b4"></a> `004cd2b4` | `42 07 00 54` | b.cs 0x004cd39c | `CONDITIONAL_JUMP`
<a id="insn-004cd2b8"></a> `004cd2b8` | `0b 01 0a 8b` | add x11,x8,x10 | `FALL_THROUGH`
<a id="insn-004cd2bc"></a> `004cd2bc` | `3f 01 0b eb` | cmp x9,x11 | `FALL_THROUGH`
<a id="insn-004cd2c0"></a> `004cd2c0` | `e2 06 00 54` | b.cs 0x004cd39c | `CONDITIONAL_JUMP`
<a id="insn-004cd2c4"></a> `004cd2c4` | `eb 03 0a aa` | mov x11,x10 | `FALL_THROUGH`
<a id="insn-004cd2c8"></a> `004cd2c8` | `ec 03 09 aa` | mov x12,x9 | `FALL_THROUGH`
<a id="insn-004cd2cc"></a> `004cd2cc` | `ed 03 08 aa` | mov x13,x8 | `FALL_THROUGH`
<a id="insn-004cd2d0"></a> `004cd2d0` | `88 15 40 38` | ldrb w8,[x12], #0x1 | `FALL_THROUGH`
<a id="insn-004cd2d4"></a> `004cd2d4` | `a9 01 40 39` | ldrb w9,[x13] | `FALL_THROUGH`
<a id="insn-004cd2d8"></a> `004cd2d8` | `6b 05 00 f1` | subs x11,x11,#0x1 | `FALL_THROUGH`
<a id="insn-004cd2dc"></a> `004cd2dc` | `28 01 08 4a` | eor w8,w9,w8 | `FALL_THROUGH`
<a id="insn-004cd2e0"></a> `004cd2e0` | `a8 15 00 38` | strb w8,[x13], #0x1 | `FALL_THROUGH`
<a id="insn-004cd2e4"></a> `004cd2e4` | `61 ff ff 54` | b.ne 0x004cd2d0 | `CONDITIONAL_JUMP`
<a id="insn-004cd2e8"></a> `004cd2e8` | `88 02 40 f9` | ldr x8,[x20] | `FALL_THROUGH`
<a id="insn-004cd2ec"></a> `004cd2ec` | `bf 42 00 f1` | cmp x21,#0x10 | `FALL_THROUGH`
<a id="insn-004cd2f0"></a> `004cd2f0` | `03 01 00 54` | b.cc 0x004cd310 | `CONDITIONAL_JUMP`
<a id="insn-004cd2f4"></a> `004cd2f4` | `c0 06 c1 3c` | ldr q0,[x22], #0x10 | `FALL_THROUGH`
<a id="insn-004cd2f8"></a> `004cd2f8` | `01 01 c0 3d` | ldr q1,[x8] | `FALL_THROUGH`
<a id="insn-004cd2fc"></a> `004cd2fc` | `b5 42 00 d1` | sub x21,x21,#0x10 | `FALL_THROUGH`
<a id="insn-004cd300"></a> `004cd300` | `20 1c 20 6e` | eor v0.16B,v1.16B,v0.16B | `FALL_THROUGH`
<a id="insn-004cd304"></a> `004cd304` | `bf 3e 00 f1` | cmp x21,#0xf | `FALL_THROUGH`
<a id="insn-004cd308"></a> `004cd308` | `00 05 81 3c` | str q0,[x8], #0x10 | `FALL_THROUGH`
<a id="insn-004cd30c"></a> `004cd30c` | `48 ff ff 54` | b.hi 0x004cd2f4 | `CONDITIONAL_JUMP`
<a id="insn-004cd310"></a> `004cd310` | `55 02 00 b4` | cbz x21,0x004cd358 | `CONDITIONAL_JUMP`
<a id="insn-004cd314"></a> `004cd314` | `bf 22 00 f1` | cmp x21,#0x8 | `FALL_THROUGH`
<a id="insn-004cd318"></a> `004cd318` | `e3 00 00 54` | b.cc 0x004cd334 | `CONDITIONAL_JUMP`
<a id="insn-004cd31c"></a> `004cd31c` | `c9 02 15 8b` | add x9,x22,x21 | `FALL_THROUGH`
<a id="insn-004cd320"></a> `004cd320` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cd324"></a> `004cd324` | `82 05 00 54` | b.cs 0x004cd3d4 | `CONDITIONAL_JUMP`
<a id="insn-004cd328"></a> `004cd328` | `09 01 15 8b` | add x9,x8,x21 | `FALL_THROUGH`
<a id="insn-004cd32c"></a> `004cd32c` | `df 02 09 eb` | cmp x22,x9 | `FALL_THROUGH`
<a id="insn-004cd330"></a> `004cd330` | `22 05 00 54` | b.cs 0x004cd3d4 | `CONDITIONAL_JUMP`
<a id="insn-004cd334"></a> `004cd334` | `e9 03 15 aa` | mov x9,x21 | `FALL_THROUGH`
<a id="insn-004cd338"></a> `004cd338` | `ea 03 16 aa` | mov x10,x22 | `FALL_THROUGH`
<a id="insn-004cd33c"></a> `004cd33c` | `eb 03 08 aa` | mov x11,x8 | `FALL_THROUGH`
<a id="insn-004cd340"></a> `004cd340` | `48 15 40 38` | ldrb w8,[x10], #0x1 | `FALL_THROUGH`
<a id="insn-004cd344"></a> `004cd344` | `6c 01 40 39` | ldrb w12,[x11] | `FALL_THROUGH`
<a id="insn-004cd348"></a> `004cd348` | `29 05 00 f1` | subs x9,x9,#0x1 | `FALL_THROUGH`
<a id="insn-004cd34c"></a> `004cd34c` | `88 01 08 4a` | eor w8,w12,w8 | `FALL_THROUGH`
<a id="insn-004cd350"></a> `004cd350` | `68 15 00 38` | strb w8,[x11], #0x1 | `FALL_THROUGH`
<a id="insn-004cd354"></a> `004cd354` | `61 ff ff 54` | b.ne 0x004cd340 | `CONDITIONAL_JUMP`
<a id="insn-004cd358"></a> `004cd358` | `60 06 41 a9` | ldp x0,x1,[x19, #0x10] | `FALL_THROUGH`
<a id="insn-004cd35c"></a> `004cd35c` | `69 12 40 f9` | ldr x9,[x19, #0x20] | `FALL_THROUGH`
<a id="insn-004cd360"></a> `004cd360` | `08 00 40 f9` | ldr x8,[x0] | `FALL_THROUGH`
<a id="insn-004cd364"></a> `004cd364` | `22 01 01 cb` | sub x2,x9,x1 | `FALL_THROUGH`
<a id="insn-004cd368"></a> `004cd368` | `08 0d 40 f9` | ldr x8,[x8, #0x18] | `FALL_THROUGH`
<a id="insn-004cd36c"></a> `004cd36c` | `00 01 3f d6` | blr x8 | `COMPUTED_CALL`
<a id="insn-004cd370"></a> `004cd370` | `28 17 40 f9` | ldr x8,[x25, #0x28] | `FALL_THROUGH`
<a id="insn-004cd374"></a> `004cd374` | `a9 83 5f f8` | ldur x9,[x29, #-0x8] | `FALL_THROUGH`
<a id="insn-004cd378"></a> `004cd378` | `1f 01 09 eb` | cmp x8,x9 | `FALL_THROUGH`
<a id="insn-004cd37c"></a> `004cd37c` | `41 09 00 54` | b.ne 0x004cd4a4 | `CONDITIONAL_JUMP`
<a id="insn-004cd380"></a> `004cd380` | `f4 4f 46 a9` | ldp x20,x19,[sp, #0x60] | `FALL_THROUGH`
<a id="insn-004cd384"></a> `004cd384` | `f9 1b 40 f9` | ldr x25,[sp, #0x30] | `FALL_THROUGH`
<a id="insn-004cd388"></a> `004cd388` | `f6 57 45 a9` | ldp x22,x21,[sp, #0x50] | `FALL_THROUGH`
<a id="insn-004cd38c"></a> `004cd38c` | `f8 5f 44 a9` | ldp x24,x23,[sp, #0x40] | `FALL_THROUGH`
<a id="insn-004cd390"></a> `004cd390` | `fd 7b 42 a9` | ldp x29,x30,[sp, #0x20] | `FALL_THROUGH`
<a id="insn-004cd394"></a> `004cd394` | `ff c3 01 91` | add sp,sp,#0x70 | `FALL_THROUGH`
<a id="insn-004cd398"></a> `004cd398` | `c0 03 5f d6` | ret | `TERMINATOR`
<a id="insn-004cd39c"></a> `004cd39c` | `4e 01 7d 92` | and x14,x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd3a0"></a> `004cd3a0` | `4b 09 40 92` | and x11,x10,#0x7 | `FALL_THROUGH`
<a id="insn-004cd3a4"></a> `004cd3a4` | `2c 01 0e 8b` | add x12,x9,x14 | `FALL_THROUGH`
<a id="insn-004cd3a8"></a> `004cd3a8` | `0d 01 0e 8b` | add x13,x8,x14 | `FALL_THROUGH`
<a id="insn-004cd3ac"></a> `004cd3ac` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-004cd3b0"></a> `004cd3b0` | `20 85 40 fc` | ldr d0,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-004cd3b4"></a> `004cd3b4` | `01 01 40 fd` | ldr d1,[x8] | `FALL_THROUGH`
<a id="insn-004cd3b8"></a> `004cd3b8` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004cd3bc"></a> `004cd3bc` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004cd3c0"></a> `004cd3c0` | `00 85 00 fc` | str d0,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004cd3c4"></a> `004cd3c4` | `61 ff ff 54` | b.ne 0x004cd3b0 | `CONDITIONAL_JUMP`
<a id="insn-004cd3c8"></a> `004cd3c8` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-004cd3cc"></a> `004cd3cc` | `21 f8 ff 54` | b.ne 0x004cd2d0 | `CONDITIONAL_JUMP`
<a id="insn-004cd3d0"></a> `004cd3d0` | `c6 ff ff 17` | b 0x004cd2e8 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd3d4"></a> `004cd3d4` | `ac 02 7d 92` | and x12,x21,#0x8 | `FALL_THROUGH`
<a id="insn-004cd3d8"></a> `004cd3d8` | `a9 0a 40 92` | and x9,x21,#0x7 | `FALL_THROUGH`
<a id="insn-004cd3dc"></a> `004cd3dc` | `ca 02 0c 8b` | add x10,x22,x12 | `FALL_THROUGH`
<a id="insn-004cd3e0"></a> `004cd3e0` | `0b 01 0c 8b` | add x11,x8,x12 | `FALL_THROUGH`
<a id="insn-004cd3e4"></a> `004cd3e4` | `ed 03 0c aa` | mov x13,x12 | `FALL_THROUGH`
<a id="insn-004cd3e8"></a> `004cd3e8` | `c0 86 40 fc` | ldr d0,[x22], #0x8 | `FALL_THROUGH`
<a id="insn-004cd3ec"></a> `004cd3ec` | `01 01 40 fd` | ldr d1,[x8] | `FALL_THROUGH`
<a id="insn-004cd3f0"></a> `004cd3f0` | `ad 21 00 f1` | subs x13,x13,#0x8 | `FALL_THROUGH`
<a id="insn-004cd3f4"></a> `004cd3f4` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004cd3f8"></a> `004cd3f8` | `00 85 00 fc` | str d0,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004cd3fc"></a> `004cd3fc` | `61 ff ff 54` | b.ne 0x004cd3e8 | `CONDITIONAL_JUMP`
<a id="insn-004cd400"></a> `004cd400` | `bf 02 0c eb` | cmp x21,x12 | `FALL_THROUGH`
<a id="insn-004cd404"></a> `004cd404` | `e1 f9 ff 54` | b.ne 0x004cd340 | `CONDITIONAL_JUMP`
<a id="insn-004cd408"></a> `004cd408` | `d4 ff ff 17` | b 0x004cd358 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd40c"></a> `004cd40c` | `4e 01 7d 92` | and x14,x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd410"></a> `004cd410` | `4b 09 40 92` | and x11,x10,#0x7 | `FALL_THROUGH`
<a id="insn-004cd414"></a> `004cd414` | `0c 01 0e 8b` | add x12,x8,x14 | `FALL_THROUGH`
<a id="insn-004cd418"></a> `004cd418` | `2d 01 0e 8b` | add x13,x9,x14 | `FALL_THROUGH`
<a id="insn-004cd41c"></a> `004cd41c` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-004cd420"></a> `004cd420` | `00 85 40 fc` | ldr d0,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004cd424"></a> `004cd424` | `21 01 40 fd` | ldr d1,[x9] | `FALL_THROUGH`
<a id="insn-004cd428"></a> `004cd428` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004cd42c"></a> `004cd42c` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004cd430"></a> `004cd430` | `20 85 00 fc` | str d0,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-004cd434"></a> `004cd434` | `61 ff ff 54` | b.ne 0x004cd420 | `CONDITIONAL_JUMP`
<a id="insn-004cd438"></a> `004cd438` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-004cd43c"></a> `004cd43c` | `01 eb ff 54` | b.ne 0x004cd19c | `CONDITIONAL_JUMP`
<a id="insn-004cd440"></a> `004cd440` | `5d ff ff 17` | b 0x004cd1b4 | `UNCONDITIONAL_JUMP`
<a id="insn-004cd444"></a> `004cd444` | `4e 01 7d 92` | and x14,x10,#0x8 | `FALL_THROUGH`
<a id="insn-004cd448"></a> `004cd448` | `4b 09 40 92` | and x11,x10,#0x7 | `FALL_THROUGH`
<a id="insn-004cd44c"></a> `004cd44c` | `0c 01 0e 8b` | add x12,x8,x14 | `FALL_THROUGH`
<a id="insn-004cd450"></a> `004cd450` | `2d 01 0e 8b` | add x13,x9,x14 | `FALL_THROUGH`
<a id="insn-004cd454"></a> `004cd454` | `ef 03 0e aa` | mov x15,x14 | `FALL_THROUGH`
<a id="insn-004cd458"></a> `004cd458` | `00 85 40 fc` | ldr d0,[x8], #0x8 | `FALL_THROUGH`
<a id="insn-004cd45c"></a> `004cd45c` | `21 01 40 fd` | ldr d1,[x9] | `FALL_THROUGH`
<a id="insn-004cd460"></a> `004cd460` | `ef 21 00 f1` | subs x15,x15,#0x8 | `FALL_THROUGH`
<a id="insn-004cd464"></a> `004cd464` | `20 1c 20 2e` | eor v0.8B,v1.8B,v0.8B | `FALL_THROUGH`
<a id="insn-004cd468"></a> `004cd468` | `20 85 00 fc` | str d0,[x9], #0x8 | `FALL_THROUGH`
<a id="insn-004cd46c"></a> `004cd46c` | `61 ff ff 54` | b.ne 0x004cd458 | `CONDITIONAL_JUMP`
<a id="insn-004cd470"></a> `004cd470` | `5f 01 0e eb` | cmp x10,x14 | `FALL_THROUGH`
<a id="insn-004cd474"></a> `004cd474` | `01 ed ff 54` | b.ne 0x004cd214 | `CONDITIONAL_JUMP`
<a id="insn-004cd478"></a> `004cd478` | `6d ff ff 17` | b 0x004cd22c | `UNCONDITIONAL_JUMP`
<a id="insn-004cd4a4"></a> `004cd4a4` | `5b 2f 1e 94` | bl 0x00c59210 | `CALL_TERMINATOR`

## 基本ブロックと分岐先

- ブロック [`004ccfec`](#insn-004ccfec) 範囲 `[['004ccfec', '004cd053']]`
  - `CONDITIONAL_JUMP` [`004cd050`](#insn-004cd050) → [`004cd060`](#insn-004cd060)
  - `FALL_THROUGH` [`004cd050`](#insn-004cd050) → [`004cd054`](#insn-004cd054)
- ブロック [`004cd054`](#insn-004cd054) 範囲 `[['004cd054', '004cd05f']]`
  - `UNCONDITIONAL_JUMP` [`004cd05c`](#insn-004cd05c) → [`004cd06c`](#insn-004cd06c)
- ブロック [`004cd060`](#insn-004cd060) 範囲 `[['004cd060', '004cd063']]`
  - `CONDITIONAL_JUMP` [`004cd060`](#insn-004cd060) → [`004cd06c`](#insn-004cd06c)
  - `FALL_THROUGH` [`004cd060`](#insn-004cd060) → [`004cd064`](#insn-004cd064)
- ブロック [`004cd064`](#insn-004cd064) 範囲 `[['004cd064', '004cd06b']]`
  - `FALL_THROUGH` [`004cd068`](#insn-004cd068) → [`004cd06c`](#insn-004cd06c)
- ブロック [`004cd06c`](#insn-004cd06c) 範囲 `[['004cd06c', '004cd08f']]`
  - `CONDITIONAL_JUMP` [`004cd08c`](#insn-004cd08c) → [`004cd09c`](#insn-004cd09c)
  - `FALL_THROUGH` [`004cd08c`](#insn-004cd08c) → [`004cd090`](#insn-004cd090)
- ブロック [`004cd090`](#insn-004cd090) 範囲 `[['004cd090', '004cd09b']]`
  - `UNCONDITIONAL_JUMP` [`004cd098`](#insn-004cd098) → [`004cd0a8`](#insn-004cd0a8)
- ブロック [`004cd09c`](#insn-004cd09c) 範囲 `[['004cd09c', '004cd09f']]`
  - `CONDITIONAL_JUMP` [`004cd09c`](#insn-004cd09c) → [`004cd0a8`](#insn-004cd0a8)
  - `FALL_THROUGH` [`004cd09c`](#insn-004cd09c) → [`004cd0a0`](#insn-004cd0a0)
- ブロック [`004cd0a0`](#insn-004cd0a0) 範囲 `[['004cd0a0', '004cd0a7']]`
  - `FALL_THROUGH` [`004cd0a4`](#insn-004cd0a4) → [`004cd0a8`](#insn-004cd0a8)
- ブロック [`004cd0a8`](#insn-004cd0a8) 範囲 `[['004cd0a8', '004cd0b7']]`
  - `CONDITIONAL_JUMP` [`004cd0b4`](#insn-004cd0b4) → [`004cd0c0`](#insn-004cd0c0)
  - `FALL_THROUGH` [`004cd0b4`](#insn-004cd0b4) → [`004cd0b8`](#insn-004cd0b8)
- ブロック [`004cd0b8`](#insn-004cd0b8) 範囲 `[['004cd0b8', '004cd0bf']]`
  - `FALL_THROUGH` [`004cd0bc`](#insn-004cd0bc) → [`004cd0c0`](#insn-004cd0c0)
- ブロック [`004cd0c0`](#insn-004cd0c0) 範囲 `[['004cd0c0', '004cd0cf']]`
  - `CONDITIONAL_JUMP` [`004cd0cc`](#insn-004cd0cc) → [`004cd0d8`](#insn-004cd0d8)
  - `FALL_THROUGH` [`004cd0cc`](#insn-004cd0cc) → [`004cd0d0`](#insn-004cd0d0)
- ブロック [`004cd0d0`](#insn-004cd0d0) 範囲 `[['004cd0d0', '004cd0d7']]`
  - `FALL_THROUGH` [`004cd0d4`](#insn-004cd0d4) → [`004cd0d8`](#insn-004cd0d8)
- ブロック [`004cd0d8`](#insn-004cd0d8) 範囲 `[['004cd0d8', '004cd0ef']]`
  - `CONDITIONAL_JUMP` [`004cd0ec`](#insn-004cd0ec) → [`004cd260`](#insn-004cd260)
  - `FALL_THROUGH` [`004cd0ec`](#insn-004cd0ec) → [`004cd0f0`](#insn-004cd0f0)
- ブロック [`004cd0f0`](#insn-004cd0f0) 範囲 `[['004cd0f0', '004cd14f']]`
  - `CONDITIONAL_JUMP` [`004cd14c`](#insn-004cd14c) → [`004cd16c`](#insn-004cd16c)
  - `FALL_THROUGH` [`004cd14c`](#insn-004cd14c) → [`004cd150`](#insn-004cd150)
- ブロック [`004cd150`](#insn-004cd150) 範囲 `[['004cd150', '004cd16b']]`
  - `CONDITIONAL_JUMP` [`004cd168`](#insn-004cd168) → [`004cd150`](#insn-004cd150)
  - `FALL_THROUGH` [`004cd168`](#insn-004cd168) → [`004cd16c`](#insn-004cd16c)
- ブロック [`004cd16c`](#insn-004cd16c) 範囲 `[['004cd16c', '004cd16f']]`
  - `CONDITIONAL_JUMP` [`004cd16c`](#insn-004cd16c) → [`004cd1b4`](#insn-004cd1b4)
  - `FALL_THROUGH` [`004cd16c`](#insn-004cd16c) → [`004cd170`](#insn-004cd170)
- ブロック [`004cd170`](#insn-004cd170) 範囲 `[['004cd170', '004cd177']]`
  - `CONDITIONAL_JUMP` [`004cd174`](#insn-004cd174) → [`004cd190`](#insn-004cd190)
  - `FALL_THROUGH` [`004cd174`](#insn-004cd174) → [`004cd178`](#insn-004cd178)
- ブロック [`004cd178`](#insn-004cd178) 範囲 `[['004cd178', '004cd183']]`
  - `CONDITIONAL_JUMP` [`004cd180`](#insn-004cd180) → [`004cd40c`](#insn-004cd40c)
  - `FALL_THROUGH` [`004cd180`](#insn-004cd180) → [`004cd184`](#insn-004cd184)
- ブロック [`004cd184`](#insn-004cd184) 範囲 `[['004cd184', '004cd18f']]`
  - `CONDITIONAL_JUMP` [`004cd18c`](#insn-004cd18c) → [`004cd40c`](#insn-004cd40c)
  - `FALL_THROUGH` [`004cd18c`](#insn-004cd18c) → [`004cd190`](#insn-004cd190)
- ブロック [`004cd190`](#insn-004cd190) 範囲 `[['004cd190', '004cd19b']]`
  - `FALL_THROUGH` [`004cd198`](#insn-004cd198) → [`004cd19c`](#insn-004cd19c)
- ブロック [`004cd19c`](#insn-004cd19c) 範囲 `[['004cd19c', '004cd1b3']]`
  - `CONDITIONAL_JUMP` [`004cd1b0`](#insn-004cd1b0) → [`004cd19c`](#insn-004cd19c)
  - `FALL_THROUGH` [`004cd1b0`](#insn-004cd1b0) → [`004cd1b4`](#insn-004cd1b4)
- ブロック [`004cd1b4`](#insn-004cd1b4) 範囲 `[['004cd1b4', '004cd1c7']]`
  - `CONDITIONAL_JUMP` [`004cd1c4`](#insn-004cd1c4) → [`004cd1e4`](#insn-004cd1e4)
  - `FALL_THROUGH` [`004cd1c4`](#insn-004cd1c4) → [`004cd1c8`](#insn-004cd1c8)
- ブロック [`004cd1c8`](#insn-004cd1c8) 範囲 `[['004cd1c8', '004cd1e3']]`
  - `CONDITIONAL_JUMP` [`004cd1e0`](#insn-004cd1e0) → [`004cd1c8`](#insn-004cd1c8)
  - `FALL_THROUGH` [`004cd1e0`](#insn-004cd1e0) → [`004cd1e4`](#insn-004cd1e4)
- ブロック [`004cd1e4`](#insn-004cd1e4) 範囲 `[['004cd1e4', '004cd1e7']]`
  - `CONDITIONAL_JUMP` [`004cd1e4`](#insn-004cd1e4) → [`004cd22c`](#insn-004cd22c)
  - `FALL_THROUGH` [`004cd1e4`](#insn-004cd1e4) → [`004cd1e8`](#insn-004cd1e8)
- ブロック [`004cd1e8`](#insn-004cd1e8) 範囲 `[['004cd1e8', '004cd1ef']]`
  - `CONDITIONAL_JUMP` [`004cd1ec`](#insn-004cd1ec) → [`004cd208`](#insn-004cd208)
  - `FALL_THROUGH` [`004cd1ec`](#insn-004cd1ec) → [`004cd1f0`](#insn-004cd1f0)
- ブロック [`004cd1f0`](#insn-004cd1f0) 範囲 `[['004cd1f0', '004cd1fb']]`
  - `CONDITIONAL_JUMP` [`004cd1f8`](#insn-004cd1f8) → [`004cd444`](#insn-004cd444)
  - `FALL_THROUGH` [`004cd1f8`](#insn-004cd1f8) → [`004cd1fc`](#insn-004cd1fc)
- ブロック [`004cd1fc`](#insn-004cd1fc) 範囲 `[['004cd1fc', '004cd207']]`
  - `CONDITIONAL_JUMP` [`004cd204`](#insn-004cd204) → [`004cd444`](#insn-004cd444)
  - `FALL_THROUGH` [`004cd204`](#insn-004cd204) → [`004cd208`](#insn-004cd208)
- ブロック [`004cd208`](#insn-004cd208) 範囲 `[['004cd208', '004cd213']]`
  - `FALL_THROUGH` [`004cd210`](#insn-004cd210) → [`004cd214`](#insn-004cd214)
- ブロック [`004cd214`](#insn-004cd214) 範囲 `[['004cd214', '004cd22b']]`
  - `CONDITIONAL_JUMP` [`004cd228`](#insn-004cd228) → [`004cd214`](#insn-004cd214)
  - `FALL_THROUGH` [`004cd228`](#insn-004cd228) → [`004cd22c`](#insn-004cd22c)
- ブロック [`004cd22c`](#insn-004cd22c) 範囲 `[['004cd22c', '004cd233']]`
  - `CONDITIONAL_JUMP` [`004cd230`](#insn-004cd230) → [`004cd358`](#insn-004cd358)
  - `FALL_THROUGH` [`004cd230`](#insn-004cd230) → [`004cd234`](#insn-004cd234)
- ブロック [`004cd234`](#insn-004cd234) 範囲 `[['004cd234', '004cd25f']]`
  - `UNCONDITIONAL_JUMP` [`004cd25c`](#insn-004cd25c) → [`004cd358`](#insn-004cd358)
- ブロック [`004cd260`](#insn-004cd260) 範囲 `[['004cd260', '004cd26b']]`
  - `CONDITIONAL_JUMP` [`004cd268`](#insn-004cd268) → [`004cd298`](#insn-004cd298)
  - `FALL_THROUGH` [`004cd268`](#insn-004cd268) → [`004cd26c`](#insn-004cd26c)
- ブロック [`004cd26c`](#insn-004cd26c) 範囲 `[['004cd26c', '004cd273']]`
  - `FALL_THROUGH` [`004cd270`](#insn-004cd270) → [`004cd274`](#insn-004cd274)
- ブロック [`004cd274`](#insn-004cd274) 範囲 `[['004cd274', '004cd28f']]`
  - `CONDITIONAL_JUMP` [`004cd28c`](#insn-004cd28c) → [`004cd274`](#insn-004cd274)
  - `FALL_THROUGH` [`004cd28c`](#insn-004cd28c) → [`004cd290`](#insn-004cd290)
- ブロック [`004cd290`](#insn-004cd290) 範囲 `[['004cd290', '004cd293']]`
  - `CONDITIONAL_JUMP` [`004cd290`](#insn-004cd290) → [`004cd2a4`](#insn-004cd2a4)
  - `FALL_THROUGH` [`004cd290`](#insn-004cd290) → [`004cd294`](#insn-004cd294)
- ブロック [`004cd294`](#insn-004cd294) 範囲 `[['004cd294', '004cd297']]`
  - `UNCONDITIONAL_JUMP` [`004cd294`](#insn-004cd294) → [`004cd2e8`](#insn-004cd2e8)
- ブロック [`004cd298`](#insn-004cd298) 範囲 `[['004cd298', '004cd2a3']]`
  - `CONDITIONAL_JUMP` [`004cd2a0`](#insn-004cd2a0) → [`004cd2e8`](#insn-004cd2e8)
  - `FALL_THROUGH` [`004cd2a0`](#insn-004cd2a0) → [`004cd2a4`](#insn-004cd2a4)
- ブロック [`004cd2a4`](#insn-004cd2a4) 範囲 `[['004cd2a4', '004cd2ab']]`
  - `CONDITIONAL_JUMP` [`004cd2a8`](#insn-004cd2a8) → [`004cd2c4`](#insn-004cd2c4)
  - `FALL_THROUGH` [`004cd2a8`](#insn-004cd2a8) → [`004cd2ac`](#insn-004cd2ac)
- ブロック [`004cd2ac`](#insn-004cd2ac) 範囲 `[['004cd2ac', '004cd2b7']]`
  - `CONDITIONAL_JUMP` [`004cd2b4`](#insn-004cd2b4) → [`004cd39c`](#insn-004cd39c)
  - `FALL_THROUGH` [`004cd2b4`](#insn-004cd2b4) → [`004cd2b8`](#insn-004cd2b8)
- ブロック [`004cd2b8`](#insn-004cd2b8) 範囲 `[['004cd2b8', '004cd2c3']]`
  - `CONDITIONAL_JUMP` [`004cd2c0`](#insn-004cd2c0) → [`004cd39c`](#insn-004cd39c)
  - `FALL_THROUGH` [`004cd2c0`](#insn-004cd2c0) → [`004cd2c4`](#insn-004cd2c4)
- ブロック [`004cd2c4`](#insn-004cd2c4) 範囲 `[['004cd2c4', '004cd2cf']]`
  - `FALL_THROUGH` [`004cd2cc`](#insn-004cd2cc) → [`004cd2d0`](#insn-004cd2d0)
- ブロック [`004cd2d0`](#insn-004cd2d0) 範囲 `[['004cd2d0', '004cd2e7']]`
  - `CONDITIONAL_JUMP` [`004cd2e4`](#insn-004cd2e4) → [`004cd2d0`](#insn-004cd2d0)
  - `FALL_THROUGH` [`004cd2e4`](#insn-004cd2e4) → [`004cd2e8`](#insn-004cd2e8)
- ブロック [`004cd2e8`](#insn-004cd2e8) 範囲 `[['004cd2e8', '004cd2f3']]`
  - `CONDITIONAL_JUMP` [`004cd2f0`](#insn-004cd2f0) → [`004cd310`](#insn-004cd310)
  - `FALL_THROUGH` [`004cd2f0`](#insn-004cd2f0) → [`004cd2f4`](#insn-004cd2f4)
- ブロック [`004cd2f4`](#insn-004cd2f4) 範囲 `[['004cd2f4', '004cd30f']]`
  - `CONDITIONAL_JUMP` [`004cd30c`](#insn-004cd30c) → [`004cd2f4`](#insn-004cd2f4)
  - `FALL_THROUGH` [`004cd30c`](#insn-004cd30c) → [`004cd310`](#insn-004cd310)
- ブロック [`004cd310`](#insn-004cd310) 範囲 `[['004cd310', '004cd313']]`
  - `CONDITIONAL_JUMP` [`004cd310`](#insn-004cd310) → [`004cd358`](#insn-004cd358)
  - `FALL_THROUGH` [`004cd310`](#insn-004cd310) → [`004cd314`](#insn-004cd314)
- ブロック [`004cd314`](#insn-004cd314) 範囲 `[['004cd314', '004cd31b']]`
  - `CONDITIONAL_JUMP` [`004cd318`](#insn-004cd318) → [`004cd334`](#insn-004cd334)
  - `FALL_THROUGH` [`004cd318`](#insn-004cd318) → [`004cd31c`](#insn-004cd31c)
- ブロック [`004cd31c`](#insn-004cd31c) 範囲 `[['004cd31c', '004cd327']]`
  - `CONDITIONAL_JUMP` [`004cd324`](#insn-004cd324) → [`004cd3d4`](#insn-004cd3d4)
  - `FALL_THROUGH` [`004cd324`](#insn-004cd324) → [`004cd328`](#insn-004cd328)
- ブロック [`004cd328`](#insn-004cd328) 範囲 `[['004cd328', '004cd333']]`
  - `CONDITIONAL_JUMP` [`004cd330`](#insn-004cd330) → [`004cd3d4`](#insn-004cd3d4)
  - `FALL_THROUGH` [`004cd330`](#insn-004cd330) → [`004cd334`](#insn-004cd334)
- ブロック [`004cd334`](#insn-004cd334) 範囲 `[['004cd334', '004cd33f']]`
  - `FALL_THROUGH` [`004cd33c`](#insn-004cd33c) → [`004cd340`](#insn-004cd340)
- ブロック [`004cd340`](#insn-004cd340) 範囲 `[['004cd340', '004cd357']]`
  - `CONDITIONAL_JUMP` [`004cd354`](#insn-004cd354) → [`004cd340`](#insn-004cd340)
  - `FALL_THROUGH` [`004cd354`](#insn-004cd354) → [`004cd358`](#insn-004cd358)
- ブロック [`004cd358`](#insn-004cd358) 範囲 `[['004cd358', '004cd37f']]`
  - `CONDITIONAL_JUMP` [`004cd37c`](#insn-004cd37c) → [`004cd4a4`](#insn-004cd4a4)
  - `FALL_THROUGH` [`004cd37c`](#insn-004cd37c) → [`004cd380`](#insn-004cd380)
- ブロック [`004cd380`](#insn-004cd380) 範囲 `[['004cd380', '004cd39b']]`
- ブロック [`004cd39c`](#insn-004cd39c) 範囲 `[['004cd39c', '004cd3af']]`
  - `FALL_THROUGH` [`004cd3ac`](#insn-004cd3ac) → [`004cd3b0`](#insn-004cd3b0)
- ブロック [`004cd3b0`](#insn-004cd3b0) 範囲 `[['004cd3b0', '004cd3c7']]`
  - `CONDITIONAL_JUMP` [`004cd3c4`](#insn-004cd3c4) → [`004cd3b0`](#insn-004cd3b0)
  - `FALL_THROUGH` [`004cd3c4`](#insn-004cd3c4) → [`004cd3c8`](#insn-004cd3c8)
- ブロック [`004cd3c8`](#insn-004cd3c8) 範囲 `[['004cd3c8', '004cd3cf']]`
  - `CONDITIONAL_JUMP` [`004cd3cc`](#insn-004cd3cc) → [`004cd2d0`](#insn-004cd2d0)
  - `FALL_THROUGH` [`004cd3cc`](#insn-004cd3cc) → [`004cd3d0`](#insn-004cd3d0)
- ブロック [`004cd3d0`](#insn-004cd3d0) 範囲 `[['004cd3d0', '004cd3d3']]`
  - `UNCONDITIONAL_JUMP` [`004cd3d0`](#insn-004cd3d0) → [`004cd2e8`](#insn-004cd2e8)
- ブロック [`004cd3d4`](#insn-004cd3d4) 範囲 `[['004cd3d4', '004cd3e7']]`
  - `FALL_THROUGH` [`004cd3e4`](#insn-004cd3e4) → [`004cd3e8`](#insn-004cd3e8)
- ブロック [`004cd3e8`](#insn-004cd3e8) 範囲 `[['004cd3e8', '004cd3ff']]`
  - `CONDITIONAL_JUMP` [`004cd3fc`](#insn-004cd3fc) → [`004cd3e8`](#insn-004cd3e8)
  - `FALL_THROUGH` [`004cd3fc`](#insn-004cd3fc) → [`004cd400`](#insn-004cd400)
- ブロック [`004cd400`](#insn-004cd400) 範囲 `[['004cd400', '004cd407']]`
  - `CONDITIONAL_JUMP` [`004cd404`](#insn-004cd404) → [`004cd340`](#insn-004cd340)
  - `FALL_THROUGH` [`004cd404`](#insn-004cd404) → [`004cd408`](#insn-004cd408)
- ブロック [`004cd408`](#insn-004cd408) 範囲 `[['004cd408', '004cd40b']]`
  - `UNCONDITIONAL_JUMP` [`004cd408`](#insn-004cd408) → [`004cd358`](#insn-004cd358)
- ブロック [`004cd40c`](#insn-004cd40c) 範囲 `[['004cd40c', '004cd41f']]`
  - `FALL_THROUGH` [`004cd41c`](#insn-004cd41c) → [`004cd420`](#insn-004cd420)
- ブロック [`004cd420`](#insn-004cd420) 範囲 `[['004cd420', '004cd437']]`
  - `CONDITIONAL_JUMP` [`004cd434`](#insn-004cd434) → [`004cd420`](#insn-004cd420)
  - `FALL_THROUGH` [`004cd434`](#insn-004cd434) → [`004cd438`](#insn-004cd438)
- ブロック [`004cd438`](#insn-004cd438) 範囲 `[['004cd438', '004cd43f']]`
  - `CONDITIONAL_JUMP` [`004cd43c`](#insn-004cd43c) → [`004cd19c`](#insn-004cd19c)
  - `FALL_THROUGH` [`004cd43c`](#insn-004cd43c) → [`004cd440`](#insn-004cd440)
- ブロック [`004cd440`](#insn-004cd440) 範囲 `[['004cd440', '004cd443']]`
  - `UNCONDITIONAL_JUMP` [`004cd440`](#insn-004cd440) → [`004cd1b4`](#insn-004cd1b4)
- ブロック [`004cd444`](#insn-004cd444) 範囲 `[['004cd444', '004cd457']]`
  - `FALL_THROUGH` [`004cd454`](#insn-004cd454) → [`004cd458`](#insn-004cd458)
- ブロック [`004cd458`](#insn-004cd458) 範囲 `[['004cd458', '004cd46f']]`
  - `CONDITIONAL_JUMP` [`004cd46c`](#insn-004cd46c) → [`004cd458`](#insn-004cd458)
  - `FALL_THROUGH` [`004cd46c`](#insn-004cd46c) → [`004cd470`](#insn-004cd470)
- ブロック [`004cd470`](#insn-004cd470) 範囲 `[['004cd470', '004cd477']]`
  - `CONDITIONAL_JUMP` [`004cd474`](#insn-004cd474) → [`004cd214`](#insn-004cd214)
  - `FALL_THROUGH` [`004cd474`](#insn-004cd474) → [`004cd478`](#insn-004cd478)
- ブロック [`004cd478`](#insn-004cd478) 範囲 `[['004cd478', '004cd47b']]`
  - `UNCONDITIONAL_JUMP` [`004cd478`](#insn-004cd478) → [`004cd22c`](#insn-004cd22c)
- ブロック [`004cd4a4`](#insn-004cd4a4) 範囲 `[['004cd4a4', '004cd4a7']]`

## 命令位置別の参照

- [`004ccff0`](#insn-004ccff0) → `Stack[-0x50]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccff4`](#insn-004ccff4) → `Stack[-0x40]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccff8`](#insn-004ccff8) → `Stack[-0x30]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004ccffc`](#insn-004ccffc) → `Stack[-0x20]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd000`](#insn-004cd000) → `Stack[-0x10]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd01c`](#insn-004cd01c) → `Stack[-0x58]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd050`](#insn-004cd050) → [`004cd060`](#insn-004cd060) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd058`](#insn-004cd058) → [`0054085c`](../00540/0054085c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0054085c` · 推定シンボル `None` · 推定型 `None`
- [`004cd05c`](#insn-004cd05c) → [`004cd06c`](#insn-004cd06c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd060`](#insn-004cd060) → [`004cd06c`](#insn-004cd06c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd08c`](#insn-004cd08c) → [`004cd09c`](#insn-004cd09c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd094`](#insn-004cd094) → [`0054085c`](../00540/0054085c.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `0054085c` · 推定シンボル `None` · 推定型 `None`
- [`004cd098`](#insn-004cd098) → [`004cd0a8`](#insn-004cd0a8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd09c`](#insn-004cd09c) → [`004cd0a8`](#insn-004cd0a8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd0b4`](#insn-004cd0b4) → [`004cd0c0`](#insn-004cd0c0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd0bc`](#insn-004cd0bc) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`004cd0cc`](#insn-004cd0cc) → [`004cd0d8`](#insn-004cd0d8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd0d4`](#insn-004cd0d4) → [`00c593c0`](../00c59/00c593c0.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c593c0` · 推定シンボル `None` · 推定型 `None`
- [`004cd0ec`](#insn-004cd0ec) → [`004cd260`](#insn-004cd260) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd124`](#insn-004cd124) → [`004b3878`](../004b3/004b3878.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `004b3878` · 推定シンボル `None` · 推定型 `None`
- [`004cd12c`](#insn-004cd12c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd13c`](#insn-004cd13c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd14c`](#insn-004cd14c) → [`004cd16c`](#insn-004cd16c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd168`](#insn-004cd168) → [`004cd150`](#insn-004cd150) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd16c`](#insn-004cd16c) → [`004cd1b4`](#insn-004cd1b4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd174`](#insn-004cd174) → [`004cd190`](#insn-004cd190) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd180`](#insn-004cd180) → [`004cd40c`](#insn-004cd40c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd18c`](#insn-004cd18c) → [`004cd40c`](#insn-004cd40c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1b0`](#insn-004cd1b0) → [`004cd19c`](#insn-004cd19c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1b4`](#insn-004cd1b4) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1c4`](#insn-004cd1c4) → [`004cd1e4`](#insn-004cd1e4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1e0`](#insn-004cd1e0) → [`004cd1c8`](#insn-004cd1c8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1e4`](#insn-004cd1e4) → [`004cd22c`](#insn-004cd22c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1ec`](#insn-004cd1ec) → [`004cd208`](#insn-004cd208) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd1f8`](#insn-004cd1f8) → [`004cd444`](#insn-004cd444) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd204`](#insn-004cd204) → [`004cd444`](#insn-004cd444) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd228`](#insn-004cd228) → [`004cd214`](#insn-004cd214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd22c`](#insn-004cd22c) → `Stack[-0x70]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd230`](#insn-004cd230) → [`004cd358`](#insn-004cd358) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd234`](#insn-004cd234) → `Stack[-0x68]`（関数外または未収録） · `WRITE` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd238`](#insn-004cd238) → `Stack[-0x60]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd240`](#insn-004cd240) → `00c68a68`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `pointer`
- [`004cd250`](#insn-004cd250) → [`0112b058`](../0112b/0112b058.md) · `COMPUTED_CALL` · `ANALYSIS` · 関数 `0112b058` · 推定シンボル `None` · 推定型 `None`
- [`004cd258`](#insn-004cd258) → [`00c59990`](../00c59/00c59990.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59990` · 推定シンボル `None` · 推定型 `None`
- [`004cd25c`](#insn-004cd25c) → [`004cd358`](#insn-004cd358) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd268`](#insn-004cd268) → [`004cd298`](#insn-004cd298) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd28c`](#insn-004cd28c) → [`004cd274`](#insn-004cd274) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd290`](#insn-004cd290) → [`004cd2a4`](#insn-004cd2a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd294`](#insn-004cd294) → [`004cd2e8`](#insn-004cd2e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2a0`](#insn-004cd2a0) → [`004cd2e8`](#insn-004cd2e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2a8`](#insn-004cd2a8) → [`004cd2c4`](#insn-004cd2c4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2b4`](#insn-004cd2b4) → [`004cd39c`](#insn-004cd39c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2c0`](#insn-004cd2c0) → [`004cd39c`](#insn-004cd39c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2e4`](#insn-004cd2e4) → [`004cd2d0`](#insn-004cd2d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd2f0`](#insn-004cd2f0) → [`004cd310`](#insn-004cd310) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd30c`](#insn-004cd30c) → [`004cd2f4`](#insn-004cd2f4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd310`](#insn-004cd310) → [`004cd358`](#insn-004cd358) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd318`](#insn-004cd318) → [`004cd334`](#insn-004cd334) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd324`](#insn-004cd324) → [`004cd3d4`](#insn-004cd3d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd330`](#insn-004cd330) → [`004cd3d4`](#insn-004cd3d4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd354`](#insn-004cd354) → [`004cd340`](#insn-004cd340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd374`](#insn-004cd374) → `Stack[-0x58]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd37c`](#insn-004cd37c) → [`004cd4a4`](#insn-004cd4a4) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd380`](#insn-004cd380) → `Stack[-0x10]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd384`](#insn-004cd384) → `Stack[-0x40]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd388`](#insn-004cd388) → `Stack[-0x20]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd38c`](#insn-004cd38c) → `Stack[-0x30]`（関数外または未収録） · `READ` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd390`](#insn-004cd390) → `Stack[-0x50]`（関数外または未収録） · `DATA` · `ANALYSIS` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd3c4`](#insn-004cd3c4) → [`004cd3b0`](#insn-004cd3b0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd3cc`](#insn-004cd3cc) → [`004cd2d0`](#insn-004cd2d0) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd3d0`](#insn-004cd3d0) → [`004cd2e8`](#insn-004cd2e8) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd3fc`](#insn-004cd3fc) → [`004cd3e8`](#insn-004cd3e8) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd404`](#insn-004cd404) → [`004cd340`](#insn-004cd340) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd408`](#insn-004cd408) → [`004cd358`](#insn-004cd358) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd434`](#insn-004cd434) → [`004cd420`](#insn-004cd420) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd43c`](#insn-004cd43c) → [`004cd19c`](#insn-004cd19c) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd440`](#insn-004cd440) → [`004cd1b4`](#insn-004cd1b4) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd46c`](#insn-004cd46c) → [`004cd458`](#insn-004cd458) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd474`](#insn-004cd474) → [`004cd214`](#insn-004cd214) · `CONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd478`](#insn-004cd478) → [`004cd22c`](#insn-004cd22c) · `UNCONDITIONAL_JUMP` · `DEFAULT` · 関数 `None` · 推定シンボル `None` · 推定型 `None`
- [`004cd4a4`](#insn-004cd4a4) → [`00c59210`](../00c59/00c59210.md) · `UNCONDITIONAL_CALL` · `DEFAULT` · 関数 `00c59210` · 推定シンボル `None` · 推定型 `None`

## 読み取り専用データの取得範囲

Ghidraが定義した境界から先頭32バイトまで取得。型は推定値です。ポインタ、再配置、書込可能領域は取得理由を別記します。

## 読み取り専用データ

- 参照命令 [`004ccff0`](#insn-004ccff0)

~~~json
{
  "source": "004ccff0",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccff4`](#insn-004ccff4)

~~~json
{
  "source": "004ccff4",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccff8`](#insn-004ccff8)

~~~json
{
  "source": "004ccff8",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004ccffc`](#insn-004ccffc)

~~~json
{
  "source": "004ccffc",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd000`](#insn-004cd000)

~~~json
{
  "source": "004cd000",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd01c`](#insn-004cd01c)

~~~json
{
  "source": "004cd01c",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd050`](#insn-004cd050)

~~~json
{
  "source": "004cd050",
  "target": "004cd060",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd058`](#insn-004cd058)

~~~json
{
  "source": "004cd058",
  "target": "0054085c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd05c`](#insn-004cd05c)

~~~json
{
  "source": "004cd05c",
  "target": "004cd06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd060`](#insn-004cd060)

~~~json
{
  "source": "004cd060",
  "target": "004cd06c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd08c`](#insn-004cd08c)

~~~json
{
  "source": "004cd08c",
  "target": "004cd09c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd094`](#insn-004cd094)

~~~json
{
  "source": "004cd094",
  "target": "0054085c",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd098`](#insn-004cd098)

~~~json
{
  "source": "004cd098",
  "target": "004cd0a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd09c`](#insn-004cd09c)

~~~json
{
  "source": "004cd09c",
  "target": "004cd0a8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd0b4`](#insn-004cd0b4)

~~~json
{
  "source": "004cd0b4",
  "target": "004cd0c0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd0bc`](#insn-004cd0bc)

~~~json
{
  "source": "004cd0bc",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd0cc`](#insn-004cd0cc)

~~~json
{
  "source": "004cd0cc",
  "target": "004cd0d8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd0d4`](#insn-004cd0d4)

~~~json
{
  "source": "004cd0d4",
  "target": "00c593c0",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd0ec`](#insn-004cd0ec)

~~~json
{
  "source": "004cd0ec",
  "target": "004cd260",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd124`](#insn-004cd124)

~~~json
{
  "source": "004cd124",
  "target": "004b3878",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd12c`](#insn-004cd12c)

~~~json
{
  "source": "004cd12c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd13c`](#insn-004cd13c)

~~~json
{
  "source": "004cd13c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd14c`](#insn-004cd14c)

~~~json
{
  "source": "004cd14c",
  "target": "004cd16c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd168`](#insn-004cd168)

~~~json
{
  "source": "004cd168",
  "target": "004cd150",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd16c`](#insn-004cd16c)

~~~json
{
  "source": "004cd16c",
  "target": "004cd1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd174`](#insn-004cd174)

~~~json
{
  "source": "004cd174",
  "target": "004cd190",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd180`](#insn-004cd180)

~~~json
{
  "source": "004cd180",
  "target": "004cd40c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd18c`](#insn-004cd18c)

~~~json
{
  "source": "004cd18c",
  "target": "004cd40c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1b0`](#insn-004cd1b0)

~~~json
{
  "source": "004cd1b0",
  "target": "004cd19c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1b4`](#insn-004cd1b4)

~~~json
{
  "source": "004cd1b4",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1c4`](#insn-004cd1c4)

~~~json
{
  "source": "004cd1c4",
  "target": "004cd1e4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1e0`](#insn-004cd1e0)

~~~json
{
  "source": "004cd1e0",
  "target": "004cd1c8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1e4`](#insn-004cd1e4)

~~~json
{
  "source": "004cd1e4",
  "target": "004cd22c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1ec`](#insn-004cd1ec)

~~~json
{
  "source": "004cd1ec",
  "target": "004cd208",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd1f8`](#insn-004cd1f8)

~~~json
{
  "source": "004cd1f8",
  "target": "004cd444",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd204`](#insn-004cd204)

~~~json
{
  "source": "004cd204",
  "target": "004cd444",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd228`](#insn-004cd228)

~~~json
{
  "source": "004cd228",
  "target": "004cd214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd22c`](#insn-004cd22c)

~~~json
{
  "source": "004cd22c",
  "target": "Stack[-0x70]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd230`](#insn-004cd230)

~~~json
{
  "source": "004cd230",
  "target": "004cd358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd234`](#insn-004cd234)

~~~json
{
  "source": "004cd234",
  "target": "Stack[-0x68]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd238`](#insn-004cd238)

~~~json
{
  "source": "004cd238",
  "target": "Stack[-0x60]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd240`](#insn-004cd240)

~~~json
{
  "source": "004cd240",
  "target": "00c68a68",
  "target_space": "ram",
  "resolution": "defined_data",
  "start": "00c68a68",
  "offset": 0,
  "size": 8,
  "datatype": "pointer",
  "capture_state": "pointer_requires_relocation_and_runtime_resolution"
}
~~~
- 参照命令 [`004cd250`](#insn-004cd250)

~~~json
{
  "source": "004cd250",
  "target": "0112b058",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd258`](#insn-004cd258)

~~~json
{
  "source": "004cd258",
  "target": "00c59990",
  "target_space": "ram",
  "resolution": "function"
}
~~~
- 参照命令 [`004cd25c`](#insn-004cd25c)

~~~json
{
  "source": "004cd25c",
  "target": "004cd358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd268`](#insn-004cd268)

~~~json
{
  "source": "004cd268",
  "target": "004cd298",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd28c`](#insn-004cd28c)

~~~json
{
  "source": "004cd28c",
  "target": "004cd274",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd290`](#insn-004cd290)

~~~json
{
  "source": "004cd290",
  "target": "004cd2a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd294`](#insn-004cd294)

~~~json
{
  "source": "004cd294",
  "target": "004cd2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2a0`](#insn-004cd2a0)

~~~json
{
  "source": "004cd2a0",
  "target": "004cd2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2a8`](#insn-004cd2a8)

~~~json
{
  "source": "004cd2a8",
  "target": "004cd2c4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2b4`](#insn-004cd2b4)

~~~json
{
  "source": "004cd2b4",
  "target": "004cd39c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2c0`](#insn-004cd2c0)

~~~json
{
  "source": "004cd2c0",
  "target": "004cd39c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2e4`](#insn-004cd2e4)

~~~json
{
  "source": "004cd2e4",
  "target": "004cd2d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd2f0`](#insn-004cd2f0)

~~~json
{
  "source": "004cd2f0",
  "target": "004cd310",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd30c`](#insn-004cd30c)

~~~json
{
  "source": "004cd30c",
  "target": "004cd2f4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd310`](#insn-004cd310)

~~~json
{
  "source": "004cd310",
  "target": "004cd358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd318`](#insn-004cd318)

~~~json
{
  "source": "004cd318",
  "target": "004cd334",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd324`](#insn-004cd324)

~~~json
{
  "source": "004cd324",
  "target": "004cd3d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd330`](#insn-004cd330)

~~~json
{
  "source": "004cd330",
  "target": "004cd3d4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd354`](#insn-004cd354)

~~~json
{
  "source": "004cd354",
  "target": "004cd340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd374`](#insn-004cd374)

~~~json
{
  "source": "004cd374",
  "target": "Stack[-0x58]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd37c`](#insn-004cd37c)

~~~json
{
  "source": "004cd37c",
  "target": "004cd4a4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd380`](#insn-004cd380)

~~~json
{
  "source": "004cd380",
  "target": "Stack[-0x10]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd384`](#insn-004cd384)

~~~json
{
  "source": "004cd384",
  "target": "Stack[-0x40]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd388`](#insn-004cd388)

~~~json
{
  "source": "004cd388",
  "target": "Stack[-0x20]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd38c`](#insn-004cd38c)

~~~json
{
  "source": "004cd38c",
  "target": "Stack[-0x30]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd390`](#insn-004cd390)

~~~json
{
  "source": "004cd390",
  "target": "Stack[-0x50]",
  "target_space": "stack",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd3c4`](#insn-004cd3c4)

~~~json
{
  "source": "004cd3c4",
  "target": "004cd3b0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd3cc`](#insn-004cd3cc)

~~~json
{
  "source": "004cd3cc",
  "target": "004cd2d0",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd3d0`](#insn-004cd3d0)

~~~json
{
  "source": "004cd3d0",
  "target": "004cd2e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd3fc`](#insn-004cd3fc)

~~~json
{
  "source": "004cd3fc",
  "target": "004cd3e8",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd404`](#insn-004cd404)

~~~json
{
  "source": "004cd404",
  "target": "004cd340",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd408`](#insn-004cd408)

~~~json
{
  "source": "004cd408",
  "target": "004cd358",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd434`](#insn-004cd434)

~~~json
{
  "source": "004cd434",
  "target": "004cd420",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd43c`](#insn-004cd43c)

~~~json
{
  "source": "004cd43c",
  "target": "004cd19c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd440`](#insn-004cd440)

~~~json
{
  "source": "004cd440",
  "target": "004cd1b4",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd46c`](#insn-004cd46c)

~~~json
{
  "source": "004cd46c",
  "target": "004cd458",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd474`](#insn-004cd474)

~~~json
{
  "source": "004cd474",
  "target": "004cd214",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd478`](#insn-004cd478)

~~~json
{
  "source": "004cd478",
  "target": "004cd22c",
  "target_space": "ram",
  "resolution": "boundary_unknown"
}
~~~
- 参照命令 [`004cd4a4`](#insn-004cd4a4)

~~~json
{
  "source": "004cd4a4",
  "target": "00c59210",
  "target_space": "ram",
  "resolution": "function"
}
~~~
