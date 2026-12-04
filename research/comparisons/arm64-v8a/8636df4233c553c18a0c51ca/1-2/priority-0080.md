# v16.0.3 → v16.0.4 · 最優先の変更候補 (80)

[一覧の目次](README.md)

<a id="compare-75670a0c614dcd3490ac235d0a20f3c1"></a>

### [`00bd1448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1448.md) → [`00bd16cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd16cc.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth10AuthResultEEEvRKNS_12FutureHandleEiPKcEUlPvE_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec60.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5eef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eef0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1730",
      "incomplete_value": false,
      "site": "00bd1734",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd14ac",
      "incomplete_value": false,
      "site": "00bd14b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1730",
      "PARAM",
      [
        "storage",
        "002a71e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd1730",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd14b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1448.md#insn-00bd14b0) · [`00bd1474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1448.md#insn-00bd1474) · [`00bd1480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1448.md#insn-00bd1480)
- 新版 [`00bd1734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd16cc.md#insn-00bd1734) · [`00bd16f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd16cc.md#insn-00bd16f8) · [`00bd1704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd16cc.md#insn-00bd1704)

~~~diff
- 00bd14b0 ["INT_ADD", "register:40f0:8", ["const:bd14b0:8", "const:4:8"]]
- 00bd14b0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1734 ["INT_ADD", "register:40f0:8", ["const:bd1734:8", "const:4:8"]]
+ 00bd1734 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd14b0 bytes fc2a0294
+ 00bd1734 bytes ff2a0294
- 00bd1474 ["INT_ADD", "register:40f0:8", ["const:bd1474:8", "const:4:8"]]
- 00bd1474 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd16f8 ["INT_ADD", "register:40f0:8", ["const:bd16f8:8", "const:4:8"]]
+ 00bd16f8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd1474 bytes 8b290294
+ 00bd16f8 bytes 8e290294
- 00bd1480 ["INT_ADD", "register:40f0:8", ["const:bd1480:8", "const:4:8"]]
- 00bd1480 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd1704 ["INT_ADD", "register:40f0:8", ["const:bd1704:8", "const:4:8"]]
+ 00bd1704 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd1480 bytes a82a0294
+ 00bd1704 bytes ab2a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a4a6b378605f171b00618c7b04efdea"></a>

### [`00bd1624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1624.md) → [`00bd18a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd18a8.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS_4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPvEUl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec90.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ef20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef20.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.72% / 新版 98.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1914",
      "incomplete_value": true,
      "site": "00bd1918",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1690",
      "incomplete_value": true,
      "site": "00bd1694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1914",
      "PARAM",
      [
        "storage",
        "002a71e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bd1914",
      "PARAM",
      [
        "storage",
        "002a70c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1624.md#insn-00bd1694) · [`00bd1658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1624.md#insn-00bd1658) · [`00bd1664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1624.md#insn-00bd1664)
- 新版 [`00bd1918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd18a8.md#insn-00bd1918) · [`00bd18dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd18a8.md#insn-00bd18dc) · [`00bd18e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd18a8.md#insn-00bd18e8)

~~~diff
- 00bd1694 ["INT_ADD", "register:40f0:8", ["const:bd1694:8", "const:4:8"]]
- 00bd1694 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1918 ["INT_ADD", "register:40f0:8", ["const:bd1918:8", "const:4:8"]]
+ 00bd1918 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd1694 bytes 832a0294
+ 00bd1918 bytes 862a0294
- 00bd1658 ["INT_ADD", "register:40f0:8", ["const:bd1658:8", "const:4:8"]]
- 00bd1658 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd18dc ["INT_ADD", "register:40f0:8", ["const:bd18dc:8", "const:4:8"]]
+ 00bd18dc ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd1658 bytes 12290294
+ 00bd18dc bytes 15290294
- 00bd1664 ["INT_ADD", "register:40f0:8", ["const:bd1664:8", "const:4:8"]]
- 00bd1664 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd18e8 ["INT_ADD", "register:40f0:8", ["const:bd18e8:8", "const:4:8"]]
+ 00bd18e8 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd1664 bytes 2f2a0294
+ 00bd18e8 bytes 322a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e163b680d584c6b85e00c50c929203b0"></a>

### [`00bd175c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd175c.md) → [`00bd19e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd19e0.md) _ZN8firebase4auth10authresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1a0c",
      "incomplete_value": true,
      "site": "00bd1a0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1788",
      "incomplete_value": true,
      "site": "00bd1788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd19f4",
      "incomplete_value": true,
      "site": "00bd19f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1770",
      "incomplete_value": true,
      "site": "00bd1770",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1a00",
      "incomplete_value": false,
      "site": "00bd1a04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:746:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd177c",
      "incomplete_value": false,
      "site": "00bd1780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:7d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd19f0",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a00",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1a0c",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd19f0",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a00",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1a0c",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd175c.md#insn-00bd1780) · [`00bd1788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd175c.md#insn-00bd1788) · [`00bd176c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd175c.md#insn-00bd176c)
- 新版 [`00bd1a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd19e0.md#insn-00bd1a04) · [`00bd1a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd19e0.md#insn-00bd1a0c) · [`00bd19f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd19e0.md#insn-00bd19f0)

~~~diff
- 00bd1780 ["INT_ADD", "register:40f0:8", ["const:bd1780:8", "const:4:8"]]
- 00bd1780 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1a04 ["INT_ADD", "register:40f0:8", ["const:bd1a04:8", "const:4:8"]]
+ 00bd1a04 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1780 bytes 0c2a0294
+ 00bd1a04 bytes 0f2a0294
- 00bd1788 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd1788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1a0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1a0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1788 bytes 608604f9
+ 00bd1a0c bytes 60c605f9
- 00bd176c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd176c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd19f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd19f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd176c bytes 688644f9
+ 00bd19f0 bytes 68c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f827ae9d592c2420f1104b2b8b5866de"></a>

### [`00bd179c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd179c.md) → [`00bd1a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a20.md) _ZN8firebase4auth10authresult19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1a4c",
      "incomplete_value": true,
      "site": "00bd1a4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd17c8",
      "incomplete_value": true,
      "site": "00bd17c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1a34",
      "incomplete_value": true,
      "site": "00bd1a34",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd17b0",
      "incomplete_value": true,
      "site": "00bd17b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1a3c",
      "incomplete_value": false,
      "site": "00bd1a44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:746:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd17b8",
      "incomplete_value": false,
      "site": "00bd17c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:7d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1a30",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a3c",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1a4c",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1a30",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a3c",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1a4c",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd17c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd179c.md#insn-00bd17c0) · [`00bd17c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd179c.md#insn-00bd17c8) · [`00bd17ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd179c.md#insn-00bd17ac)
- 新版 [`00bd1a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a20.md#insn-00bd1a44) · [`00bd1a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a20.md#insn-00bd1a4c) · [`00bd1a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a20.md#insn-00bd1a30)

~~~diff
- 00bd17c0 ["INT_ADD", "register:40f0:8", ["const:bd17c0:8", "const:4:8"]]
- 00bd17c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1a44 ["INT_ADD", "register:40f0:8", ["const:bd1a44:8", "const:4:8"]]
+ 00bd1a44 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd17c0 bytes fc290294
+ 00bd1a44 bytes ff290294
- 00bd17c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd17c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1a4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1a4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd17c8 bytes 608604f9
+ 00bd1a4c bytes 60c605f9
- 00bd17ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd17ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1a30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1a30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd17ac bytes 688644f9
+ 00bd1a30 bytes 68c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d60cd1c6c1beb6c2d94d5007d9aa8233"></a>

### [`00bd17dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd17dc.md) → [`00bd1a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a60.md) _ZN8firebase4auth10authresult10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1a90",
      "incomplete_value": true,
      "site": "00bd1a90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd180c",
      "incomplete_value": true,
      "site": "00bd180c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1a74",
      "incomplete_value": true,
      "site": "00bd1a74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd17f0",
      "incomplete_value": true,
      "site": "00bd17f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1a80",
      "incomplete_value": true,
      "site": "00bd1a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4018:8"
          ],
          [
            "leaf",
            "const:746:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd17fc",
      "incomplete_value": true,
      "site": "00bd1804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4018:8"
          ],
          [
            "leaf",
            "const:7d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1a70",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a80",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1a90",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1a70",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1a80",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1a90",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd17dc.md#insn-00bd1804) · [`00bd180c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd17dc.md#insn-00bd180c) · [`00bd17ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd17dc.md#insn-00bd17ec)
- 新版 [`00bd1a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a60.md#insn-00bd1a88) · [`00bd1a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a60.md#insn-00bd1a90) · [`00bd1a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1a60.md#insn-00bd1a70)

~~~diff
- 00bd1804 ["INT_ADD", "register:40f0:8", ["const:bd1804:8", "const:4:8"]]
- 00bd1804 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1a88 ["INT_ADD", "register:40f0:8", ["const:bd1a88:8", "const:4:8"]]
+ 00bd1a88 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1804 bytes eb290294
+ 00bd1a88 bytes ee290294
- 00bd180c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd180c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1a90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1a90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd180c bytes 608604f9
+ 00bd1a90 bytes 60c605f9
- 00bd17ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd17ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1a70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1a70 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd17ec bytes 688644f9
+ 00bd1a70 bytes 68c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f524d5d27c7bfe53d73e1d4b5e667fff"></a>

### [`00bd1820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1820.md) → [`00bd1aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1aa4.md) _ZN8firebase4auth10authresult10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 76.47% / 新版 76.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1ad4",
      "incomplete_value": true,
      "site": "00bd1ad4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1850",
      "incomplete_value": true,
      "site": "00bd1850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1ab8",
      "incomplete_value": true,
      "site": "00bd1ab8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1834",
      "incomplete_value": true,
      "site": "00bd1834",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1ac0",
      "incomplete_value": false,
      "site": "00bd1acc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:746:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd183c",
      "incomplete_value": false,
      "site": "00bd1848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:7d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1ab4",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ac0",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1ad4",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1ab4",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ac0",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1ad4",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1820.md#insn-00bd1848) · [`00bd1850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1820.md#insn-00bd1850) · [`00bd1830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1820.md#insn-00bd1830)
- 新版 [`00bd1acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1aa4.md#insn-00bd1acc) · [`00bd1ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1aa4.md#insn-00bd1ad4) · [`00bd1ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1aa4.md#insn-00bd1ab4)

~~~diff
- 00bd1848 ["INT_ADD", "register:40f0:8", ["const:bd1848:8", "const:4:8"]]
- 00bd1848 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1acc ["INT_ADD", "register:40f0:8", ["const:bd1acc:8", "const:4:8"]]
+ 00bd1acc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1848 bytes da290294
+ 00bd1acc bytes dd290294
- 00bd1850 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd1850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1ad4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1ad4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1850 bytes 608604f9
+ 00bd1ad4 bytes 60c605f9
- 00bd1830 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:908:8"]]
- 00bd1830 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1ab4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
+ 00bd1ab4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1830 bytes 688644f9
+ 00bd1ab4 bytes 68c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-125b54995ff6bfd3486bb22087e464de"></a>

### [`00bd1870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1870.md) → [`00bd1af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1af4.md) _ZN8firebase4auth10authresult15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1b4c",
      "incomplete_value": true,
      "site": "00bd1b4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd18c8",
      "incomplete_value": true,
      "site": "00bd18c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:910:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1b08",
      "READ",
      [
        "storage",
        "01127910",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1b28",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1b4c",
      "WRITE",
      [
        "storage",
        "01127910",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd1b08",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1b28",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1b4c",
      "WRITE",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd18c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1870.md#insn-00bd18c8) · [`00bd1884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1870.md#insn-00bd1884) · [`00bd18a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1870.md#insn-00bd18a4)
- 新版 [`00bd1b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1af4.md#insn-00bd1b4c) · [`00bd1b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1af4.md#insn-00bd1b08) · [`00bd1b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1af4.md#insn-00bd1b28)

~~~diff
- 00bd18c8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd18c8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:910:8"]]
- 00bd18c8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd1b4c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd1b4c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b90:8"]]
+ 00bd1b4c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd18c8 bytes a0422439
+ 00bd1b4c bytes a0422e39
- 00bd1884 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:910:8"]]
- 00bd1884 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd1884 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd1b08 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b90:8"]]
+ 00bd1b08 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1b08 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd1884 bytes a8426439
+ 00bd1b08 bytes a8426e39
- 00bd18a4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:908:8"]]
- 00bd18a4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1b28 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b88:8"]]
+ 00bd1b28 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd18a4 bytes 218544f9
+ 00bd1b28 bytes 21c545f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9d89385d34eb10f0c4465e23cfe7fd0"></a>

### [`00bd18dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd18dc.md) → [`00bd1b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1b60.md) _ZN8firebase4auth10authresult12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1b9c",
      "incomplete_value": true,
      "site": "00bd1b9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1918",
      "incomplete_value": true,
      "site": "00bd1918",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:910:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1bbc",
      "incomplete_value": true,
      "site": "00bd1bbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1938",
      "incomplete_value": true,
      "site": "00bd1938",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1b78",
      "incomplete_value": true,
      "site": "00bd1b78",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd18f4",
      "incomplete_value": true,
      "site": "00bd18f4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1b74",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1b80",
      "READ",
      [
        "storage",
        "01127910",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1b9c",
      "WRITE",
      [
        "storage",
        "01127910",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd1b74",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1b80",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1b9c",
      "WRITE",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd18dc.md#insn-00bd1918) · [`00bd1938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd18dc.md#insn-00bd1938) · [`00bd18f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd18dc.md#insn-00bd18f0)
- 新版 [`00bd1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1b60.md#insn-00bd1b9c) · [`00bd1bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1b60.md#insn-00bd1bbc) · [`00bd1b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1b60.md#insn-00bd1b74)

~~~diff
- 00bd1918 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd1918 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd1918 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:910:8"]]
- 00bd1918 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd1b9c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd1b9c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd1b9c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b90:8"]]
+ 00bd1b9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd1918 bytes bf422439
+ 00bd1b9c bytes bf422e39
- 00bd1938 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd1938 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd1938 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd1bbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1bbc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd1bbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd1938 bytes 9f8604f9
+ 00bd1bbc bytes 9fc605f9
- 00bd18f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd18f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1b74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1b74 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd18f0 bytes 818644f9
+ 00bd1b74 bytes 81c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a53c287264d4fb5e4c5167674f103b18"></a>

### [`00bd194c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd194c.md) → [`00bd1bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1bd0.md) _ZN8firebase4auth10authresult14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1c10",
      "incomplete_value": true,
      "site": "00bd1c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd198c",
      "incomplete_value": true,
      "site": "00bd198c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1bec",
      "incomplete_value": true,
      "site": "00bd1bec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1968",
      "incomplete_value": true,
      "site": "00bd1968",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd1968"
      ],
      [
        "FALL_THROUGH",
        "00bd1bec"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd1bec",
      "incomplete_value": true,
      "site": "00bd1c10",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1968",
      "incomplete_value": true,
      "site": "00bd198c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1be4",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1bf4",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1c10",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1be4",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1bf4",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1c10",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd198c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd194c.md#insn-00bd198c) · [`00bd1960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd194c.md#insn-00bd1960) · [`00bd1970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd194c.md#insn-00bd1970)
- 新版 [`00bd1c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1bd0.md#insn-00bd1c10) · [`00bd1be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1bd0.md#insn-00bd1be4) · [`00bd1bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1bd0.md#insn-00bd1bf4)

~~~diff
- 00bd198c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd198c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1c10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1c10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd198c bytes 808604f9
+ 00bd1c10 bytes 80c605f9
- 00bd1960 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd1960 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1be4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1be4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1960 bytes 818644f9
+ 00bd1be4 bytes 81c645f9
- 00bd1970 ["COPY", "tmp:0:8", ["const:7d1:8"]]
- 00bd1970 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1970 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1970 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd1bf4 ["COPY", "tmp:0:8", ["const:746:8"]]
+ 00bd1bf4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd1bf4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd1bf4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd1970 bytes 63441f91
+ 00bd1bf4 bytes 63181d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-849a536c1b98c8347f9208d1d5f44e29"></a>

### [`00bd19bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19bc.md) → [`00bd1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c40.md) _ZN8firebase4auth10authresult11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1c5c",
      "incomplete_value": false,
      "site": "00bd1c60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd19d8",
      "incomplete_value": false,
      "site": "00bd19dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd1c6c",
      "incomplete_value": true,
      "site": "00bd1c78",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd19e8",
      "incomplete_value": true,
      "site": "00bd19f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1c5c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd1c6c",
      "DATA",
      [
        "storage",
        "01127918",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1c5c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd1c6c",
      "DATA",
      [
        "storage",
        "01127b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd19dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19bc.md#insn-00bd19dc) · [`00bd19d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19bc.md#insn-00bd19d8) · [`00bd19e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19bc.md#insn-00bd19e4)
- 新版 [`00bd1c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c40.md#insn-00bd1c60) · [`00bd1c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c40.md#insn-00bd1c5c) · [`00bd1c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c40.md#insn-00bd1c68)

~~~diff
- 00bd19dc ["INT_ADD", "register:40f0:8", ["const:bd19dc:8", "const:4:8"]]
- 00bd19dc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1c60 ["INT_ADD", "register:40f0:8", ["const:bd1c60:8", "const:4:8"]]
+ 00bd1c60 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd19dc bytes b1290294
+ 00bd1c60 bytes b4290294
- 00bd19d8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd19d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd19d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd19d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd1c5c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd1c5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1c5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1c5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd19d8 bytes 008c1191
+ 00bd1c5c bytes 00600f91
- 00bd19e4 ["COPY", "tmp:0:8", ["const:918:8"]]
- 00bd19e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd19e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd19e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd1c68 ["COPY", "tmp:0:8", ["const:b98:8"]]
+ 00bd1c68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1c68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1c68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd19e4 bytes 08612491
+ 00bd1c68 bytes 08612e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a504c628c51e78cc37018a1a8ff0df8"></a>

### [`00bd19f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19f8.md) → [`00bd1c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c7c.md) _ZN8firebase4auth10authresult13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1cbc",
      "incomplete_value": true,
      "site": "00bd1cbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1a38",
      "incomplete_value": true,
      "site": "00bd1a38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:908:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1c98",
      "incomplete_value": true,
      "site": "00bd1c98",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1a14",
      "incomplete_value": true,
      "site": "00bd1a14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1ca0",
      "incomplete_value": false,
      "site": "00bd1cb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:746:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1a1c",
      "incomplete_value": false,
      "site": "00bd1a30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:7d1:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1c90",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ca0",
      "PARAM",
      [
        "storage",
        "002b27d1",
        null,
        "string"
      ]
    ],
    [
      "00bd1cbc",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1c90",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ca0",
      "PARAM",
      [
        "storage",
        "002b2746",
        null,
        "string"
      ]
    ],
    [
      "00bd1cbc",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19f8.md#insn-00bd1a30) · [`00bd1a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19f8.md#insn-00bd1a38) · [`00bd1a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd19f8.md#insn-00bd1a0c)
- 新版 [`00bd1cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c7c.md#insn-00bd1cb4) · [`00bd1cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c7c.md#insn-00bd1cbc) · [`00bd1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1c7c.md#insn-00bd1c90)

~~~diff
- 00bd1a30 ["INT_ADD", "register:40f0:8", ["const:bd1a30:8", "const:4:8"]]
- 00bd1a30 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1cb4 ["INT_ADD", "register:40f0:8", ["const:bd1cb4:8", "const:4:8"]]
+ 00bd1cb4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1a30 bytes 60290294
+ 00bd1cb4 bytes 63290294
- 00bd1a38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd1a38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1cbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1cbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1a38 bytes 808604f9
+ 00bd1cbc bytes 80c605f9
- 00bd1a0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd1a0c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1c90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd1c90 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1a0c bytes 818644f9
+ 00bd1c90 bytes 81c645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-539ae88ef5542d51c16a1abd07dfb540"></a>

### [`00bd1a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1a68.md) → [`00bd1cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1cec.md) _ZN8firebase4auth10authresult10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1d08",
      "incomplete_value": false,
      "site": "00bd1d0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1a84",
      "incomplete_value": false,
      "site": "00bd1a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd1d18",
      "incomplete_value": true,
      "site": "00bd1d24",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1a94",
      "incomplete_value": true,
      "site": "00bd1aa0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1d08",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd1d18",
      "DATA",
      [
        "storage",
        "01127930",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd1d08",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd1d18",
      "DATA",
      [
        "storage",
        "01127bb0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1a68.md#insn-00bd1a88) · [`00bd1a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1a68.md#insn-00bd1a84) · [`00bd1a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1a68.md#insn-00bd1a90)
- 新版 [`00bd1d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1cec.md#insn-00bd1d0c) · [`00bd1d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1cec.md#insn-00bd1d08) · [`00bd1d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1cec.md#insn-00bd1d14)

~~~diff
- 00bd1a88 ["INT_ADD", "register:40f0:8", ["const:bd1a88:8", "const:4:8"]]
- 00bd1a88 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1d0c ["INT_ADD", "register:40f0:8", ["const:bd1d0c:8", "const:4:8"]]
+ 00bd1d0c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd1a88 bytes 86290294
+ 00bd1d0c bytes 89290294
- 00bd1a84 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd1a84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1a84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1a84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd1d08 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd1d08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1d08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1d08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd1a84 bytes 00681891
+ 00bd1d08 bytes 003c1691
- 00bd1a90 ["COPY", "tmp:0:8", ["const:930:8"]]
- 00bd1a90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1a90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1a90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd1d14 ["COPY", "tmp:0:8", ["const:bb0:8"]]
+ 00bd1d14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1d14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1d14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd1a90 bytes 08c12491
+ 00bd1d14 bytes 08c12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f5ca91104eb81ef3538ddb4546bd3f3"></a>

### [`00bd1aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1aa4.md) → [`00bd1d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d28.md) _ZN8firebase4auth20additional_user_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocato

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1d54",
      "incomplete_value": true,
      "site": "00bd1d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ad0",
      "incomplete_value": true,
      "site": "00bd1ad0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1d3c",
      "incomplete_value": true,
      "site": "00bd1d3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ab8",
      "incomplete_value": true,
      "site": "00bd1ab8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1d48",
      "incomplete_value": false,
      "site": "00bd1d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ac4",
      "incomplete_value": false,
      "site": "00bd1ac8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:34b:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1d38",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1d48",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd1d54",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1d38",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1d48",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd1d54",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1aa4.md#insn-00bd1ac8) · [`00bd1ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1aa4.md#insn-00bd1ad0) · [`00bd1ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1aa4.md#insn-00bd1ab4)
- 新版 [`00bd1d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d28.md#insn-00bd1d4c) · [`00bd1d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d28.md#insn-00bd1d54) · [`00bd1d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d28.md#insn-00bd1d38)

~~~diff
- 00bd1ac8 ["INT_ADD", "register:40f0:8", ["const:bd1ac8:8", "const:4:8"]]
- 00bd1ac8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1d4c ["INT_ADD", "register:40f0:8", ["const:bd1d4c:8", "const:4:8"]]
+ 00bd1d4c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1ac8 bytes 3a290294
+ 00bd1d4c bytes 3d290294
- 00bd1ad0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1ad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1d54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1d54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1ad0 bytes 609e04f9
+ 00bd1d54 bytes 60de05f9
- 00bd1ab4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1ab4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1d38 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1d38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1ab4 bytes 689e44f9
+ 00bd1d38 bytes 68de45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38f9acf56b0b51c6f75dde3f718444ac"></a>

### [`00bd1ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1ae4.md) → [`00bd1d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d68.md) _ZN8firebase4auth20additional_user_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocato

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1d94",
      "incomplete_value": true,
      "site": "00bd1d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b10",
      "incomplete_value": true,
      "site": "00bd1b10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1d7c",
      "incomplete_value": true,
      "site": "00bd1d7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1af8",
      "incomplete_value": true,
      "site": "00bd1af8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1d84",
      "incomplete_value": false,
      "site": "00bd1d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b00",
      "incomplete_value": false,
      "site": "00bd1b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:34b:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1d78",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1d84",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd1d94",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1d78",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1d84",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd1d94",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1ae4.md#insn-00bd1b08) · [`00bd1b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1ae4.md#insn-00bd1b10) · [`00bd1af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1ae4.md#insn-00bd1af4)
- 新版 [`00bd1d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d68.md#insn-00bd1d8c) · [`00bd1d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d68.md#insn-00bd1d94) · [`00bd1d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1d68.md#insn-00bd1d78)

~~~diff
- 00bd1b08 ["INT_ADD", "register:40f0:8", ["const:bd1b08:8", "const:4:8"]]
- 00bd1b08 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1d8c ["INT_ADD", "register:40f0:8", ["const:bd1d8c:8", "const:4:8"]]
+ 00bd1d8c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1b08 bytes 2a290294
+ 00bd1d8c bytes 2d290294
- 00bd1b10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1b10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1d94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1d94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1b10 bytes 609e04f9
+ 00bd1d94 bytes 60de05f9
- 00bd1af4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1af4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1d78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1d78 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1af4 bytes 689e44f9
+ 00bd1d78 bytes 68de45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dde7211b5b8c48d0128a32c2d7875695"></a>

### [`00bd1b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b24.md) → [`00bd1da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1da8.md) _ZN8firebase4auth20additional_user_info10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1dd8",
      "incomplete_value": true,
      "site": "00bd1dd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b54",
      "incomplete_value": true,
      "site": "00bd1b54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1dbc",
      "incomplete_value": true,
      "site": "00bd1dbc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b38",
      "incomplete_value": true,
      "site": "00bd1b38",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1dc8",
      "incomplete_value": false,
      "site": "00bd1dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b44",
      "incomplete_value": false,
      "site": "00bd1b4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:34b:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1db8",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1dc8",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd1dd8",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1db8",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1dc8",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd1dd8",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b24.md#insn-00bd1b4c) · [`00bd1b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b24.md#insn-00bd1b54) · [`00bd1b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b24.md#insn-00bd1b34)
- 新版 [`00bd1dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1da8.md#insn-00bd1dd0) · [`00bd1dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1da8.md#insn-00bd1dd8) · [`00bd1db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1da8.md#insn-00bd1db8)

~~~diff
- 00bd1b4c ["INT_ADD", "register:40f0:8", ["const:bd1b4c:8", "const:4:8"]]
- 00bd1b4c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1dd0 ["INT_ADD", "register:40f0:8", ["const:bd1dd0:8", "const:4:8"]]
+ 00bd1dd0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1b4c bytes 19290294
+ 00bd1dd0 bytes 1c290294
- 00bd1b54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1b54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1dd8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1dd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1b54 bytes 609e04f9
+ 00bd1dd8 bytes 60de05f9
- 00bd1b34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1b34 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1db8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1db8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1b34 bytes 689e44f9
+ 00bd1db8 bytes 68de45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f37f7d7afefebd6a7247d24b132f9fdc"></a>

### [`00bd1b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b68.md) → [`00bd1dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1dec.md) _ZN8firebase4auth20additional_user_info10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1e1c",
      "incomplete_value": true,
      "site": "00bd1e1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b98",
      "incomplete_value": true,
      "site": "00bd1b98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1e00",
      "incomplete_value": true,
      "site": "00bd1e00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b7c",
      "incomplete_value": true,
      "site": "00bd1b7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1e08",
      "incomplete_value": false,
      "site": "00bd1e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1b84",
      "incomplete_value": false,
      "site": "00bd1b90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:34b:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1dfc",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1e08",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd1e1c",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1dfc",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1e08",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd1e1c",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b68.md#insn-00bd1b90) · [`00bd1b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b68.md#insn-00bd1b98) · [`00bd1b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1b68.md#insn-00bd1b78)
- 新版 [`00bd1e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1dec.md#insn-00bd1e14) · [`00bd1e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1dec.md#insn-00bd1e1c) · [`00bd1dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1dec.md#insn-00bd1dfc)

~~~diff
- 00bd1b90 ["INT_ADD", "register:40f0:8", ["const:bd1b90:8", "const:4:8"]]
- 00bd1b90 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1e14 ["INT_ADD", "register:40f0:8", ["const:bd1e14:8", "const:4:8"]]
+ 00bd1e14 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1b90 bytes 08290294
+ 00bd1e14 bytes 0b290294
- 00bd1b98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1e1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1e1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1b98 bytes 609e04f9
+ 00bd1e1c bytes 60de05f9
- 00bd1b78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
- 00bd1b78 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1dfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bb8:8"]]
+ 00bd1dfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1b78 bytes 689e44f9
+ 00bd1dfc bytes 68de45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ac1c72c4d50eeb2d9989b1aad444306"></a>

### [`00bd1bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1bb8.md) → [`00bd1e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1e3c.md) _ZN8firebase4auth20additional_user_info15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1e94",
      "incomplete_value": true,
      "site": "00bd1e94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1c10",
      "incomplete_value": true,
      "site": "00bd1c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:940:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1e70",
      "incomplete_value": true,
      "site": "00bd1e7c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:bb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1bec",
      "incomplete_value": true,
      "site": "00bd1bf8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:938:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1e50",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1e70",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1e94",
      "WRITE",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd1e50",
      "READ",
      [
        "storage",
        "01127bc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1e70",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1e94",
      "WRITE",
      [
        "storage",
        "01127bc0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1bb8.md#insn-00bd1bf8) · [`00bd1c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1bb8.md#insn-00bd1c10) · [`00bd1bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1bb8.md#insn-00bd1bcc)
- 新版 [`00bd1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1e3c.md#insn-00bd1e7c) · [`00bd1e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1e3c.md#insn-00bd1e94) · [`00bd1e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1e3c.md#insn-00bd1e50)

~~~diff
- 00bd1bf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd1bf8 ["INT_ADD", "register:40f0:8", ["const:bd1bf8:8", "const:4:8"]]
- 00bd1bf8 ["CALLIND", null, ["register:0:8"]]
+ 00bd1e7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd1e7c ["INT_ADD", "register:40f0:8", ["const:bd1e7c:8", "const:4:8"]]
+ 00bd1e7c ["CALLIND", null, ["register:0:8"]]
- 00bd1bf8 bytes 00013fd6
+ 00bd1e7c bytes 00013fd6
- 00bd1c10 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd1c10 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:940:8"]]
- 00bd1c10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd1e94 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd1e94 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bc0:8"]]
+ 00bd1e94 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd1c10 bytes a0022539
+ 00bd1e94 bytes a0022f39
- 00bd1bcc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:940:8"]]
- 00bd1bcc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd1bcc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd1e50 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bc0:8"]]
+ 00bd1e50 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1e50 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd1bcc bytes a8026539
+ 00bd1e50 bytes a8026f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0608b3caddbb92e4eecb10bfa47b6176"></a>

### [`00bd1c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c24.md) → [`00bd1ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1ea8.md) _ZN8firebase4auth20additional_user_info12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1ee4",
      "incomplete_value": true,
      "site": "00bd1ee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1c60",
      "incomplete_value": true,
      "site": "00bd1c60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:940:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1f04",
      "incomplete_value": true,
      "site": "00bd1f04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1c80",
      "incomplete_value": true,
      "site": "00bd1c80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1ec0",
      "incomplete_value": true,
      "site": "00bd1ec0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1c3c",
      "incomplete_value": true,
      "site": "00bd1c3c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1ebc",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ec8",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1ee4",
      "WRITE",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd1ebc",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1ec8",
      "READ",
      [
        "storage",
        "01127bc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd1ee4",
      "WRITE",
      [
        "storage",
        "01127bc0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c24.md#insn-00bd1c60) · [`00bd1c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c24.md#insn-00bd1c7c) · [`00bd1c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c24.md#insn-00bd1c80)
- 新版 [`00bd1ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1ea8.md#insn-00bd1ee4) · [`00bd1f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1ea8.md#insn-00bd1f00) · [`00bd1f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1ea8.md#insn-00bd1f04)

~~~diff
- 00bd1c60 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd1c60 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd1c60 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:940:8"]]
- 00bd1c60 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd1ee4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd1ee4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd1ee4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bc0:8"]]
+ 00bd1ee4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd1c60 bytes bf022539
+ 00bd1ee4 bytes bf022f39
- 00bd1c7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd1c7c ["INT_ADD", "register:40f0:8", ["const:bd1c7c:8", "const:4:8"]]
- 00bd1c7c ["CALLIND", null, ["register:0:8"]]
+ 00bd1f00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd1f00 ["INT_ADD", "register:40f0:8", ["const:bd1f00:8", "const:4:8"]]
+ 00bd1f00 ["CALLIND", null, ["register:0:8"]]
- 00bd1c7c bytes 00013fd6
+ 00bd1f00 bytes 00013fd6
- 00bd1c80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bd1c80 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd1c80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd1f04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bb8:8"]]
+ 00bd1f04 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd1f04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd1c80 bytes 9f9e04f9
+ 00bd1f04 bytes 9fde05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1ef1239d8a81ba56c75e0b5c37dc508"></a>

### [`00bd1c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c94.md) → [`00bd1f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f18.md) _ZN8firebase4auth20additional_user_info14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd1f58",
      "incomplete_value": true,
      "site": "00bd1f58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1cd4",
      "incomplete_value": true,
      "site": "00bd1cd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1f34",
      "incomplete_value": true,
      "site": "00bd1f34",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1cb0",
      "incomplete_value": true,
      "site": "00bd1cb0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1f3c",
      "incomplete_value": false,
      "site": "00bd1f50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1cb8",
      "incomplete_value": false,
      "site": "00bd1ccc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:34b:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1f2c",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1f3c",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd1f58",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1f2c",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1f3c",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd1f58",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c94.md#insn-00bd1ccc) · [`00bd1cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c94.md#insn-00bd1cd4) · [`00bd1ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1c94.md#insn-00bd1ca8)
- 新版 [`00bd1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f18.md#insn-00bd1f50) · [`00bd1f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f18.md#insn-00bd1f58) · [`00bd1f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f18.md#insn-00bd1f2c)

~~~diff
- 00bd1ccc ["INT_ADD", "register:40f0:8", ["const:bd1ccc:8", "const:4:8"]]
- 00bd1ccc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd1f50 ["INT_ADD", "register:40f0:8", ["const:bd1f50:8", "const:4:8"]]
+ 00bd1f50 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1ccc bytes b9280294
+ 00bd1f50 bytes bc280294
- 00bd1cd4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bd1cd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd1f58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bb8:8"]]
+ 00bd1f58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1cd4 bytes 809e04f9
+ 00bd1f58 bytes 80de05f9
- 00bd1ca8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bd1ca8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1f2c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bb8:8"]]
+ 00bd1f2c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1ca8 bytes 819e44f9
+ 00bd1f2c bytes 81de45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5665e50d3061f8a16082fd29a3b1054"></a>

### [`00bd1d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d04.md) → [`00bd1f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f88.md) _ZN8firebase4auth20additional_user_info11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd1fa4",
      "incomplete_value": false,
      "site": "00bd1fa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1d20",
      "incomplete_value": false,
      "site": "00bd1d24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd1fb4",
      "incomplete_value": true,
      "site": "00bd1fc0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1d30",
      "incomplete_value": true,
      "site": "00bd1d3c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1fa4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd1fb4",
      "DATA",
      [
        "storage",
        "01127948",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1fa4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd1fb4",
      "DATA",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d04.md#insn-00bd1d24) · [`00bd1d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d04.md#insn-00bd1d20) · [`00bd1d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d04.md#insn-00bd1d2c)
- 新版 [`00bd1fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f88.md#insn-00bd1fa8) · [`00bd1fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f88.md#insn-00bd1fa4) · [`00bd1fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1f88.md#insn-00bd1fb0)

~~~diff
- 00bd1d24 ["INT_ADD", "register:40f0:8", ["const:bd1d24:8", "const:4:8"]]
- 00bd1d24 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1fa8 ["INT_ADD", "register:40f0:8", ["const:bd1fa8:8", "const:4:8"]]
+ 00bd1fa8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd1d24 bytes df280294
+ 00bd1fa8 bytes e2280294
- 00bd1d20 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd1d20 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1d20 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1d20 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd1fa4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd1fa4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1fa4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd1fa4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd1d20 bytes 008c1191
+ 00bd1fa4 bytes 00600f91
- 00bd1d2c ["COPY", "tmp:0:8", ["const:948:8"]]
- 00bd1d2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1d2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1d2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd1fb0 ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 00bd1fb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1fb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd1fb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd1d2c bytes 08212591
+ 00bd1fb0 bytes 08212f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1861b155a2f20a5117947cc816908f77"></a>

### [`00bd1d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d40.md) → [`00bd1fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1fc4.md) _ZN8firebase4auth20additional_user_info13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2004",
      "incomplete_value": true,
      "site": "00bd2004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1d80",
      "incomplete_value": true,
      "site": "00bd1d80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd1fe0",
      "incomplete_value": true,
      "site": "00bd1fe0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1d5c",
      "incomplete_value": true,
      "site": "00bd1d5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd1d5c"
      ],
      [
        "FALL_THROUGH",
        "00bd1fe0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd1fe0",
      "incomplete_value": true,
      "site": "00bd2004",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1d5c",
      "incomplete_value": true,
      "site": "00bd1d80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd1fd8",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1fe8",
      "PARAM",
      [
        "storage",
        "002ac34b",
        null,
        "string"
      ]
    ],
    [
      "00bd2004",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd1fd8",
      "READ",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd1fe8",
      "PARAM",
      [
        "storage",
        "002ac2c0",
        null,
        "string"
      ]
    ],
    [
      "00bd2004",
      "WRITE",
      [
        "storage",
        "01127bb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d40.md#insn-00bd1d80) · [`00bd1d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d40.md#insn-00bd1d54) · [`00bd1d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1d40.md#insn-00bd1d64)
- 新版 [`00bd2004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1fc4.md#insn-00bd2004) · [`00bd1fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1fc4.md#insn-00bd1fd8) · [`00bd1fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1fc4.md#insn-00bd1fe8)

~~~diff
- 00bd1d80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bd1d80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2004 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bb8:8"]]
+ 00bd2004 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1d80 bytes 809e04f9
+ 00bd2004 bytes 80de05f9
- 00bd1d54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
- 00bd1d54 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd1fd8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bb8:8"]]
+ 00bd1fd8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1d54 bytes 819e44f9
+ 00bd1fd8 bytes 81de45f9
- 00bd1d64 ["COPY", "tmp:0:8", ["const:34b:8"]]
- 00bd1d64 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1d64 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1d64 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd1fe8 ["COPY", "tmp:0:8", ["const:2c0:8"]]
+ 00bd1fe8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd1fe8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd1fe8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd1d64 bytes 632c0d91
+ 00bd1fe8 bytes 63000b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58ec6b2bc91541ca5dfd979983cd6610"></a>

### [`00bd1db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1db0.md) → [`00bd2034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2034.md) _ZN8firebase4auth20additional_user_info10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2050",
      "incomplete_value": false,
      "site": "00bd2054",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1dcc",
      "incomplete_value": false,
      "site": "00bd1dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd2060",
      "incomplete_value": true,
      "site": "00bd206c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ddc",
      "incomplete_value": true,
      "site": "00bd1de8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2050",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd2060",
      "DATA",
      [
        "storage",
        "01127960",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2050",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd2060",
      "DATA",
      [
        "storage",
        "01127be0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1db0.md#insn-00bd1dd0) · [`00bd1dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1db0.md#insn-00bd1dcc) · [`00bd1dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1db0.md#insn-00bd1dd8)
- 新版 [`00bd2054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2034.md#insn-00bd2054) · [`00bd2050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2034.md#insn-00bd2050) · [`00bd205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2034.md#insn-00bd205c)

~~~diff
- 00bd1dd0 ["INT_ADD", "register:40f0:8", ["const:bd1dd0:8", "const:4:8"]]
- 00bd1dd0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2054 ["INT_ADD", "register:40f0:8", ["const:bd2054:8", "const:4:8"]]
+ 00bd2054 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd1dd0 bytes b4280294
+ 00bd2054 bytes b7280294
- 00bd1dcc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd1dcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1dcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd1dcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2050 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd2050 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2050 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2050 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd1dcc bytes 00681891
+ 00bd2050 bytes 003c1691
- 00bd1dd8 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00bd1dd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1dd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd1dd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd205c ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 00bd205c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd205c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd205c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd1dd8 bytes 08812591
+ 00bd205c bytes 08812f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-927fe0d9042f4de759e855918b3ca31e"></a>

### [`00bd1dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1dec.md) → [`00bd2070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2070.md) _ZN8firebase4auth27api_not_available_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd209c",
      "incomplete_value": true,
      "site": "00bd209c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e18",
      "incomplete_value": true,
      "site": "00bd1e18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2084",
      "incomplete_value": true,
      "site": "00bd2084",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e00",
      "incomplete_value": true,
      "site": "00bd1e00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2090",
      "incomplete_value": false,
      "site": "00bd2094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:434:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e0c",
      "incomplete_value": false,
      "site": "00bd1e10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:54c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2080",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2090",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd209c",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2080",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2090",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd209c",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1dec.md#insn-00bd1e10) · [`00bd1e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1dec.md#insn-00bd1e18) · [`00bd1dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1dec.md#insn-00bd1dfc)
- 新版 [`00bd2094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2070.md#insn-00bd2094) · [`00bd209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2070.md#insn-00bd209c) · [`00bd2080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2070.md#insn-00bd2080)

~~~diff
- 00bd1e10 ["INT_ADD", "register:40f0:8", ["const:bd1e10:8", "const:4:8"]]
- 00bd1e10 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2094 ["INT_ADD", "register:40f0:8", ["const:bd2094:8", "const:4:8"]]
+ 00bd2094 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1e10 bytes 68280294
+ 00bd2094 bytes 6b280294
- 00bd1e18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1e18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd209c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd209c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1e18 bytes 60b604f9
+ 00bd209c bytes 60f605f9
- 00bd1dfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1dfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2080 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd2080 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1dfc bytes 68b644f9
+ 00bd2080 bytes 68f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d513aa00ed7b29f7e1073bff7c7ca202"></a>

### [`00bd1e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e2c.md) → [`00bd20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20b0.md) _ZN8firebase4auth27api_not_available_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd20dc",
      "incomplete_value": true,
      "site": "00bd20dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e58",
      "incomplete_value": true,
      "site": "00bd1e58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd20c4",
      "incomplete_value": true,
      "site": "00bd20c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e40",
      "incomplete_value": true,
      "site": "00bd1e40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd20cc",
      "incomplete_value": false,
      "site": "00bd20d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:434:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e48",
      "incomplete_value": false,
      "site": "00bd1e50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:54c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd20c0",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd20cc",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd20dc",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd20c0",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd20cc",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd20dc",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e2c.md#insn-00bd1e50) · [`00bd1e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e2c.md#insn-00bd1e58) · [`00bd1e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e2c.md#insn-00bd1e3c)
- 新版 [`00bd20d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20b0.md#insn-00bd20d4) · [`00bd20dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20b0.md#insn-00bd20dc) · [`00bd20c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20b0.md#insn-00bd20c0)

~~~diff
- 00bd1e50 ["INT_ADD", "register:40f0:8", ["const:bd1e50:8", "const:4:8"]]
- 00bd1e50 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd20d4 ["INT_ADD", "register:40f0:8", ["const:bd20d4:8", "const:4:8"]]
+ 00bd20d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1e50 bytes 58280294
+ 00bd20d4 bytes 5b280294
- 00bd1e58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1e58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd20dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd20dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1e58 bytes 60b604f9
+ 00bd20dc bytes 60f605f9
- 00bd1e3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1e3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd20c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd20c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1e3c bytes 68b644f9
+ 00bd20c0 bytes 68f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcd21e572014d628da44a934f3c02768"></a>

### [`00bd1e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e6c.md) → [`00bd20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20f0.md) _ZN8firebase4auth27api_not_available_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2120",
      "incomplete_value": true,
      "site": "00bd2120",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e9c",
      "incomplete_value": true,
      "site": "00bd1e9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2104",
      "incomplete_value": true,
      "site": "00bd2104",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e80",
      "incomplete_value": true,
      "site": "00bd1e80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2110",
      "incomplete_value": false,
      "site": "00bd2118",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:434:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1e8c",
      "incomplete_value": false,
      "site": "00bd1e94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:54c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2100",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2110",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd2120",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2100",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2110",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd2120",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e6c.md#insn-00bd1e94) · [`00bd1e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e6c.md#insn-00bd1e9c) · [`00bd1e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1e6c.md#insn-00bd1e7c)
- 新版 [`00bd2118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20f0.md#insn-00bd2118) · [`00bd2120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20f0.md#insn-00bd2120) · [`00bd2100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd20f0.md#insn-00bd2100)

~~~diff
- 00bd1e94 ["INT_ADD", "register:40f0:8", ["const:bd1e94:8", "const:4:8"]]
- 00bd1e94 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2118 ["INT_ADD", "register:40f0:8", ["const:bd2118:8", "const:4:8"]]
+ 00bd2118 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd1e94 bytes 47280294
+ 00bd2118 bytes 4a280294
- 00bd1e9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1e9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2120 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd2120 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1e9c bytes 60b604f9
+ 00bd2120 bytes 60f605f9
- 00bd1e7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1e7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2100 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd2100 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1e7c bytes 68b644f9
+ 00bd2100 bytes 68f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f84a3b543f071bf7d82a534a6ca5b849"></a>

### [`00bd1eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1eb0.md) → [`00bd2134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2134.md) _ZN8firebase4auth27api_not_available_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2164",
      "incomplete_value": true,
      "site": "00bd2164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ee0",
      "incomplete_value": true,
      "site": "00bd1ee0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2148",
      "incomplete_value": true,
      "site": "00bd2148",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ec4",
      "incomplete_value": true,
      "site": "00bd1ec4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd1ec4"
      ],
      [
        "FALL_THROUGH",
        "00bd2148"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd2148",
      "incomplete_value": true,
      "site": "00bd2164",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ec4",
      "incomplete_value": true,
      "site": "00bd1ee0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2144",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2150",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd2164",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2144",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2150",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd2164",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1eb0.md#insn-00bd1ee0) · [`00bd1ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1eb0.md#insn-00bd1ec0) · [`00bd1ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1eb0.md#insn-00bd1ecc)
- 新版 [`00bd2164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2134.md#insn-00bd2164) · [`00bd2144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2134.md#insn-00bd2144) · [`00bd2150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2134.md#insn-00bd2150)

~~~diff
- 00bd1ee0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2164 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd2164 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd1ee0 bytes 60b604f9
+ 00bd2164 bytes 60f605f9
- 00bd1ec0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:968:8"]]
- 00bd1ec0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2144 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:be8:8"]]
+ 00bd2144 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1ec0 bytes 68b644f9
+ 00bd2144 bytes 68f645f9
- 00bd1ecc ["COPY", "tmp:0:8", ["const:54c:8"]]
- 00bd1ecc ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1ecc ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd1ecc ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd2150 ["COPY", "tmp:0:8", ["const:434:8"]]
+ 00bd2150 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd2150 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd2150 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd1ecc bytes 63301591
+ 00bd2150 bytes 63d01091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f2ec3a4bf897c297a9184c4e7828162"></a>

### [`00bd1f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f00.md) → [`00bd2184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2184.md) _ZN8firebase4auth27api_not_available_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd21dc",
      "incomplete_value": true,
      "site": "00bd21dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1f58",
      "incomplete_value": true,
      "site": "00bd1f58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd21b8",
      "incomplete_value": true,
      "site": "00bd21c4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:be8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1f34",
      "incomplete_value": true,
      "site": "00bd1f40",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:968:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2198",
      "READ",
      [
        "storage",
        "01127970",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd21b8",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd21dc",
      "WRITE",
      [
        "storage",
        "01127970",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2198",
      "READ",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd21b8",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd21dc",
      "WRITE",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f00.md#insn-00bd1f40) · [`00bd1f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f00.md#insn-00bd1f58) · [`00bd1f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f00.md#insn-00bd1f14)
- 新版 [`00bd21c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2184.md#insn-00bd21c4) · [`00bd21dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2184.md#insn-00bd21dc) · [`00bd2198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2184.md#insn-00bd2198)

~~~diff
- 00bd1f40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd1f40 ["INT_ADD", "register:40f0:8", ["const:bd1f40:8", "const:4:8"]]
- 00bd1f40 ["CALLIND", null, ["register:0:8"]]
+ 00bd21c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd21c4 ["INT_ADD", "register:40f0:8", ["const:bd21c4:8", "const:4:8"]]
+ 00bd21c4 ["CALLIND", null, ["register:0:8"]]
- 00bd1f40 bytes 00013fd6
+ 00bd21c4 bytes 00013fd6
- 00bd1f58 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd1f58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:970:8"]]
- 00bd1f58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd21dc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd21dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bf0:8"]]
+ 00bd21dc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd1f58 bytes a0c22539
+ 00bd21dc bytes a0c22f39
- 00bd1f14 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:970:8"]]
- 00bd1f14 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd1f14 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd2198 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bf0:8"]]
+ 00bd2198 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2198 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd1f14 bytes a8c26539
+ 00bd2198 bytes a8c26f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-947a7e918e861d8d901c9314a14e2e23"></a>

### [`00bd1f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f6c.md) → [`00bd21f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd21f0.md) _ZN8firebase4auth27api_not_available_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd222c",
      "incomplete_value": true,
      "site": "00bd222c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1fa8",
      "incomplete_value": true,
      "site": "00bd1fa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd224c",
      "incomplete_value": true,
      "site": "00bd224c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1fc8",
      "incomplete_value": true,
      "site": "00bd1fc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2208",
      "incomplete_value": true,
      "site": "00bd2208",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1f84",
      "incomplete_value": true,
      "site": "00bd1f84",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2204",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2210",
      "READ",
      [
        "storage",
        "01127970",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd222c",
      "WRITE",
      [
        "storage",
        "01127970",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2204",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2210",
      "READ",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd222c",
      "WRITE",
      [
        "storage",
        "01127bf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd1fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f6c.md#insn-00bd1fa8) · [`00bd1fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f6c.md#insn-00bd1fc4) · [`00bd1fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1f6c.md#insn-00bd1fc8)
- 新版 [`00bd222c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd21f0.md#insn-00bd222c) · [`00bd2248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd21f0.md#insn-00bd2248) · [`00bd224c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd21f0.md#insn-00bd224c)

~~~diff
- 00bd1fa8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd1fa8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd1fa8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:970:8"]]
- 00bd1fa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd222c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd222c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd222c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bf0:8"]]
+ 00bd222c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd1fa8 bytes bfc22539
+ 00bd222c bytes bfc22f39
- 00bd1fc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd1fc4 ["INT_ADD", "register:40f0:8", ["const:bd1fc4:8", "const:4:8"]]
- 00bd1fc4 ["CALLIND", null, ["register:0:8"]]
+ 00bd2248 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2248 ["INT_ADD", "register:40f0:8", ["const:bd2248:8", "const:4:8"]]
+ 00bd2248 ["CALLIND", null, ["register:0:8"]]
- 00bd1fc4 bytes 00013fd6
+ 00bd2248 bytes 00013fd6
- 00bd1fc8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00bd1fc8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd1fc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd224c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00bd224c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd224c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd1fc8 bytes 9fb604f9
+ 00bd224c bytes 9ff605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f1b3774dad2680551355ce1b2ed7d15"></a>

### [`00bd1fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1fdc.md) → [`00bd2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2260.md) _ZN8firebase4auth27api_not_available_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd22a0",
      "incomplete_value": true,
      "site": "00bd22a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd201c",
      "incomplete_value": true,
      "site": "00bd201c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd227c",
      "incomplete_value": true,
      "site": "00bd227c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd1ff8",
      "incomplete_value": true,
      "site": "00bd1ff8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2284",
      "incomplete_value": false,
      "site": "00bd2298",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:434:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2000",
      "incomplete_value": false,
      "site": "00bd2014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:54c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2274",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2284",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd22a0",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2274",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2284",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd22a0",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1fdc.md#insn-00bd2014) · [`00bd201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1fdc.md#insn-00bd201c) · [`00bd1ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1fdc.md#insn-00bd1ff0)
- 新版 [`00bd2298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2260.md#insn-00bd2298) · [`00bd22a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2260.md#insn-00bd22a0) · [`00bd2274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2260.md#insn-00bd2274)

~~~diff
- 00bd2014 ["INT_ADD", "register:40f0:8", ["const:bd2014:8", "const:4:8"]]
- 00bd2014 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2298 ["INT_ADD", "register:40f0:8", ["const:bd2298:8", "const:4:8"]]
+ 00bd2298 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2014 bytes e7270294
+ 00bd2298 bytes ea270294
- 00bd201c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00bd201c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd22a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00bd22a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd201c bytes 80b604f9
+ 00bd22a0 bytes 80f605f9
- 00bd1ff0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00bd1ff0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2274 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00bd2274 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd1ff0 bytes 81b644f9
+ 00bd2274 bytes 81f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20a1d67c20de976d12080442b4a04c49"></a>

### [`00bd204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd204c.md) → [`00bd22d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd22d0.md) _ZN8firebase4auth27api_not_available_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd22ec",
      "incomplete_value": false,
      "site": "00bd22f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2068",
      "incomplete_value": false,
      "site": "00bd206c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd22fc",
      "incomplete_value": true,
      "site": "00bd2308",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2078",
      "incomplete_value": true,
      "site": "00bd2084",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd22ec",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd22fc",
      "DATA",
      [
        "storage",
        "01127978",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd22ec",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd22fc",
      "DATA",
      [
        "storage",
        "01127bf8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd206c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd204c.md#insn-00bd206c) · [`00bd2068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd204c.md#insn-00bd2068) · [`00bd2074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd204c.md#insn-00bd2074)
- 新版 [`00bd22f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd22d0.md#insn-00bd22f0) · [`00bd22ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd22d0.md#insn-00bd22ec) · [`00bd22f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd22d0.md#insn-00bd22f8)

~~~diff
- 00bd206c ["INT_ADD", "register:40f0:8", ["const:bd206c:8", "const:4:8"]]
- 00bd206c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd22f0 ["INT_ADD", "register:40f0:8", ["const:bd22f0:8", "const:4:8"]]
+ 00bd22f0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd206c bytes 0d280294
+ 00bd22f0 bytes 10280294
- 00bd2068 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd2068 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2068 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2068 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd22ec ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd22ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd22ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd22ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2068 bytes 008c1191
+ 00bd22ec bytes 00600f91
- 00bd2074 ["COPY", "tmp:0:8", ["const:978:8"]]
- 00bd2074 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2074 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2074 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd22f8 ["COPY", "tmp:0:8", ["const:bf8:8"]]
+ 00bd22f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd22f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd22f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2074 bytes 08e12591
+ 00bd22f8 bytes 08e12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd390adaf7b08a4a8739d934030cdf6f"></a>

### [`00bd2088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2088.md) → [`00bd230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd230c.md) _ZN8firebase4auth27api_not_available_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd234c",
      "incomplete_value": true,
      "site": "00bd234c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd20c8",
      "incomplete_value": true,
      "site": "00bd20c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2328",
      "incomplete_value": true,
      "site": "00bd2328",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd20a4",
      "incomplete_value": true,
      "site": "00bd20a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2330",
      "incomplete_value": false,
      "site": "00bd2344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:434:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd20ac",
      "incomplete_value": false,
      "site": "00bd20c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:54c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2320",
      "READ",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2330",
      "PARAM",
      [
        "storage",
        "002a754c",
        null,
        "string"
      ]
    ],
    [
      "00bd234c",
      "WRITE",
      [
        "storage",
        "01127968",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2320",
      "READ",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2330",
      "PARAM",
      [
        "storage",
        "002a7434",
        null,
        "string"
      ]
    ],
    [
      "00bd234c",
      "WRITE",
      [
        "storage",
        "01127be8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd20c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2088.md#insn-00bd20c0) · [`00bd20c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2088.md#insn-00bd20c8) · [`00bd209c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2088.md#insn-00bd209c)
- 新版 [`00bd2344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd230c.md#insn-00bd2344) · [`00bd234c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd230c.md#insn-00bd234c) · [`00bd2320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd230c.md#insn-00bd2320)

~~~diff
- 00bd20c0 ["INT_ADD", "register:40f0:8", ["const:bd20c0:8", "const:4:8"]]
- 00bd20c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2344 ["INT_ADD", "register:40f0:8", ["const:bd2344:8", "const:4:8"]]
+ 00bd2344 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd20c0 bytes bc270294
+ 00bd2344 bytes bf270294
- 00bd20c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00bd20c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd234c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00bd234c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd20c8 bytes 80b604f9
+ 00bd234c bytes 80f605f9
- 00bd209c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:968:8"]]
- 00bd209c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2320 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
+ 00bd2320 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd209c bytes 81b644f9
+ 00bd2320 bytes 81f645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c64b898d53de7bbe483965f23bbad7c"></a>

### [`00bd20f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd20f8.md) → [`00bd237c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd237c.md) _ZN8firebase4auth27api_not_available_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2398",
      "incomplete_value": false,
      "site": "00bd239c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2114",
      "incomplete_value": false,
      "site": "00bd2118",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd23a8",
      "incomplete_value": true,
      "site": "00bd23b4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2124",
      "incomplete_value": true,
      "site": "00bd2130",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2398",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd23a8",
      "DATA",
      [
        "storage",
        "01127980",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2398",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd23a8",
      "DATA",
      [
        "storage",
        "01127c00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd20f8.md#insn-00bd2118) · [`00bd2114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd20f8.md#insn-00bd2114) · [`00bd2120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd20f8.md#insn-00bd2120)
- 新版 [`00bd239c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd237c.md#insn-00bd239c) · [`00bd2398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd237c.md#insn-00bd2398) · [`00bd23a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd237c.md#insn-00bd23a4)

~~~diff
- 00bd2118 ["INT_ADD", "register:40f0:8", ["const:bd2118:8", "const:4:8"]]
- 00bd2118 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd239c ["INT_ADD", "register:40f0:8", ["const:bd239c:8", "const:4:8"]]
+ 00bd239c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2118 bytes e2270294
+ 00bd239c bytes e5270294
- 00bd2114 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd2114 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2114 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2114 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2398 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd2398 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2398 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2398 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2114 bytes 00681891
+ 00bd2398 bytes 003c1691
- 00bd2120 ["COPY", "tmp:0:8", ["const:980:8"]]
- 00bd2120 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2120 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2120 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd23a4 ["COPY", "tmp:0:8", ["const:c00:8"]]
+ 00bd23a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd23a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd23a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2120 bytes 08012691
+ 00bd23a4 bytes 08013091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dbb6eb2ca898a951e623dfafb893472"></a>

### [`00bd2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2134.md) → [`00bd23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23b8.md) _ZN8firebase4auth21action_code_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd23e4",
      "incomplete_value": true,
      "site": "00bd23e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2160",
      "incomplete_value": true,
      "site": "00bd2160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd23cc",
      "incomplete_value": true,
      "site": "00bd23cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2148",
      "incomplete_value": true,
      "site": "00bd2148",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd23d8",
      "incomplete_value": false,
      "site": "00bd23dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:ff3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2154",
      "incomplete_value": false,
      "site": "00bd2158",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:7e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd23c8",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd23d8",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd23e4",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd23c8",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd23d8",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd23e4",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2134.md#insn-00bd2158) · [`00bd2160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2134.md#insn-00bd2160) · [`00bd2144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2134.md#insn-00bd2144)
- 新版 [`00bd23dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23b8.md#insn-00bd23dc) · [`00bd23e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23b8.md#insn-00bd23e4) · [`00bd23c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23b8.md#insn-00bd23c8)

~~~diff
- 00bd2158 ["INT_ADD", "register:40f0:8", ["const:bd2158:8", "const:4:8"]]
- 00bd2158 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd23dc ["INT_ADD", "register:40f0:8", ["const:bd23dc:8", "const:4:8"]]
+ 00bd23dc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2158 bytes 96270294
+ 00bd23dc bytes 99270294
- 00bd2160 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd2160 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd23e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd23e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2160 bytes 60c604f9
+ 00bd23e4 bytes 600606f9
- 00bd2144 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd2144 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd23c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd23c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2144 bytes 68c644f9
+ 00bd23c8 bytes 680646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5171149da871968f4c695c7bc0a0795a"></a>

### [`00bd2174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2174.md) → [`00bd23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md) _ZN8firebase4auth21action_code_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2424",
      "incomplete_value": true,
      "site": "00bd2424",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd21a0",
      "incomplete_value": true,
      "site": "00bd21a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd240c",
      "incomplete_value": true,
      "site": "00bd240c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2188",
      "incomplete_value": true,
      "site": "00bd2188",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2188"
      ],
      [
        "FALL_THROUGH",
        "00bd240c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd240c",
      "incomplete_value": true,
      "site": "00bd2424",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2188",
      "incomplete_value": true,
      "site": "00bd21a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2408",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2414",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd2424",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2408",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2414",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd2424",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd21a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2174.md#insn-00bd21a0) · [`00bd2184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2174.md#insn-00bd2184) · [`00bd218c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2174.md#insn-00bd218c)
- 新版 [`00bd2424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd2424) · [`00bd2408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd2408) · [`00bd2410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd23f8.md#insn-00bd2410)

~~~diff
- 00bd21a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd21a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2424 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd2424 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd21a0 bytes 60c604f9
+ 00bd2424 bytes 600606f9
- 00bd2184 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd2184 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2408 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd2408 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2184 bytes 68c644f9
+ 00bd2408 bytes 680646f9
- 00bd218c ["COPY", "register:4018:8", ["const:2a5000:8"]]
+ 00bd2410 ["COPY", "register:4018:8", ["const:2a4000:8"]]
- 00bd218c bytes 83b6fff0
+ 00bd2410 bytes 83b6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b8b42fd1cd4c67b142eabd34b21cc67"></a>

### [`00bd21b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21b4.md) → [`00bd2438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md) _ZN8firebase4auth21action_code_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2468",
      "incomplete_value": true,
      "site": "00bd2468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd21e4",
      "incomplete_value": true,
      "site": "00bd21e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd244c",
      "incomplete_value": true,
      "site": "00bd244c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd21c8",
      "incomplete_value": true,
      "site": "00bd21c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2458",
      "incomplete_value": false,
      "site": "00bd2460",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:ff3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd21d4",
      "incomplete_value": false,
      "site": "00bd21dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:7e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2448",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2458",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd2468",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2448",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2458",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd2468",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd21dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21b4.md#insn-00bd21dc) · [`00bd21e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21b4.md#insn-00bd21e4) · [`00bd21c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21b4.md#insn-00bd21c4)
- 新版 [`00bd2460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2460) · [`00bd2468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2468) · [`00bd2448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2438.md#insn-00bd2448)

~~~diff
- 00bd21dc ["INT_ADD", "register:40f0:8", ["const:bd21dc:8", "const:4:8"]]
- 00bd21dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2460 ["INT_ADD", "register:40f0:8", ["const:bd2460:8", "const:4:8"]]
+ 00bd2460 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd21dc bytes 75270294
+ 00bd2460 bytes 78270294
- 00bd21e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd21e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2468 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd2468 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd21e4 bytes 60c604f9
+ 00bd2468 bytes 600606f9
- 00bd21c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd21c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2448 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd2448 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd21c4 bytes 68c644f9
+ 00bd2448 bytes 680646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f611d154d176373ef74cb5c9fc8d9ace"></a>

### [`00bd21f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21f8.md) → [`00bd247c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md) _ZN8firebase4auth21action_code_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd24ac",
      "incomplete_value": true,
      "site": "00bd24ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2228",
      "incomplete_value": true,
      "site": "00bd2228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2490",
      "incomplete_value": true,
      "site": "00bd2490",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd220c",
      "incomplete_value": true,
      "site": "00bd220c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2498",
      "incomplete_value": false,
      "site": "00bd24a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:ff3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2214",
      "incomplete_value": false,
      "site": "00bd2220",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:7e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd248c",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2498",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd24ac",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd248c",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2498",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd24ac",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21f8.md#insn-00bd2220) · [`00bd2228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21f8.md#insn-00bd2228) · [`00bd2208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd21f8.md#insn-00bd2208)
- 新版 [`00bd24a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd24a4) · [`00bd24ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd24ac) · [`00bd248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd247c.md#insn-00bd248c)

~~~diff
- 00bd2220 ["INT_ADD", "register:40f0:8", ["const:bd2220:8", "const:4:8"]]
- 00bd2220 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd24a4 ["INT_ADD", "register:40f0:8", ["const:bd24a4:8", "const:4:8"]]
+ 00bd24a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2220 bytes 64270294
+ 00bd24a4 bytes 67270294
- 00bd2228 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd2228 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd24ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd24ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2228 bytes 60c604f9
+ 00bd24ac bytes 600606f9
- 00bd2208 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:988:8"]]
- 00bd2208 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd248c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c08:8"]]
+ 00bd248c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2208 bytes 68c644f9
+ 00bd248c bytes 680646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-549489ef6384c676980b31b3594bfff1"></a>

### [`00bd2248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2248.md) → [`00bd24cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd24cc.md) _ZN8firebase4auth21action_code_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2524",
      "incomplete_value": true,
      "site": "00bd2524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd22a0",
      "incomplete_value": true,
      "site": "00bd22a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:990:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2500",
      "incomplete_value": true,
      "site": "00bd250c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:c08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd227c",
      "incomplete_value": true,
      "site": "00bd2288",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:988:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd24e0",
      "READ",
      [
        "storage",
        "01127990",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2500",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2524",
      "WRITE",
      [
        "storage",
        "01127990",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd24e0",
      "READ",
      [
        "storage",
        "01127c10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2500",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2524",
      "WRITE",
      [
        "storage",
        "01127c10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2248.md#insn-00bd2288) · [`00bd22a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2248.md#insn-00bd22a0) · [`00bd225c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2248.md#insn-00bd225c)
- 新版 [`00bd250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd24cc.md#insn-00bd250c) · [`00bd2524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd24cc.md#insn-00bd2524) · [`00bd24e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd24cc.md#insn-00bd24e0)

~~~diff
- 00bd2288 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2288 ["INT_ADD", "register:40f0:8", ["const:bd2288:8", "const:4:8"]]
- 00bd2288 ["CALLIND", null, ["register:0:8"]]
+ 00bd250c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd250c ["INT_ADD", "register:40f0:8", ["const:bd250c:8", "const:4:8"]]
+ 00bd250c ["CALLIND", null, ["register:0:8"]]
- 00bd2288 bytes 00013fd6
+ 00bd250c bytes 00013fd6
- 00bd22a0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd22a0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:990:8"]]
- 00bd22a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd2524 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd2524 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c10:8"]]
+ 00bd2524 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd22a0 bytes a0422639
+ 00bd2524 bytes a0423039
- 00bd225c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:990:8"]]
- 00bd225c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd225c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd24e0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c10:8"]]
+ 00bd24e0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd24e0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd225c bytes a8426639
+ 00bd24e0 bytes a8427039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26e3c7121f58281536a3acdd93d355aa"></a>

### [`00bd22b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd22b4.md) → [`00bd2538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md) _ZN8firebase4auth21action_code_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2574",
      "incomplete_value": true,
      "site": "00bd2574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd22f0",
      "incomplete_value": true,
      "site": "00bd22f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:990:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2594",
      "incomplete_value": true,
      "site": "00bd2594",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2310",
      "incomplete_value": true,
      "site": "00bd2310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2550",
      "incomplete_value": true,
      "site": "00bd2550",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd22cc",
      "incomplete_value": true,
      "site": "00bd22cc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd254c",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2558",
      "READ",
      [
        "storage",
        "01127990",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2574",
      "WRITE",
      [
        "storage",
        "01127990",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd254c",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2558",
      "READ",
      [
        "storage",
        "01127c10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2574",
      "WRITE",
      [
        "storage",
        "01127c10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd22f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd22b4.md#insn-00bd22f0) · [`00bd2310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd22b4.md#insn-00bd2310) · [`00bd22c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd22b4.md#insn-00bd22c8)
- 新版 [`00bd2574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd2574) · [`00bd2594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd2594) · [`00bd254c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2538.md#insn-00bd254c)

~~~diff
- 00bd22f0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd22f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd22f0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:990:8"]]
- 00bd22f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd2574 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd2574 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd2574 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c10:8"]]
+ 00bd2574 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd22f0 bytes bf422639
+ 00bd2574 bytes bf423039
- 00bd2310 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd2310 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd2310 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd2594 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd2594 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd2594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd2310 bytes 9fc604f9
+ 00bd2594 bytes 9f0606f9
- 00bd22c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd22c8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd254c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd254c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd22c8 bytes 81c644f9
+ 00bd254c bytes 810646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c62b43aeed8fd57d30da01f83382949"></a>

### [`00bd2324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2324.md) → [`00bd25a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md) _ZN8firebase4auth21action_code_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd25e8",
      "incomplete_value": true,
      "site": "00bd25e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2364",
      "incomplete_value": true,
      "site": "00bd2364",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd25c4",
      "incomplete_value": true,
      "site": "00bd25c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2340",
      "incomplete_value": true,
      "site": "00bd2340",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd25cc",
      "incomplete_value": false,
      "site": "00bd25e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:ff3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2348",
      "incomplete_value": false,
      "site": "00bd235c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:7e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd25bc",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd25cc",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd25e8",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd25bc",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd25cc",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd25e8",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2324.md#insn-00bd235c) · [`00bd2364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2324.md#insn-00bd2364) · [`00bd2338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2324.md#insn-00bd2338)
- 新版 [`00bd25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25e0) · [`00bd25e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25e8) · [`00bd25bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd25a8.md#insn-00bd25bc)

~~~diff
- 00bd235c ["INT_ADD", "register:40f0:8", ["const:bd235c:8", "const:4:8"]]
- 00bd235c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd25e0 ["INT_ADD", "register:40f0:8", ["const:bd25e0:8", "const:4:8"]]
+ 00bd25e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd235c bytes 15270294
+ 00bd25e0 bytes 18270294
- 00bd2364 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd2364 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd25e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd25e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2364 bytes 80c604f9
+ 00bd25e8 bytes 800606f9
- 00bd2338 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd2338 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd25bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd25bc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2338 bytes 81c644f9
+ 00bd25bc bytes 810646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42173bc035618c134b30021ae0d1dfe6"></a>

### [`00bd2394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2394.md) → [`00bd2618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md) _ZN8firebase4auth21action_code_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2634",
      "incomplete_value": false,
      "site": "00bd2638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd23b0",
      "incomplete_value": false,
      "site": "00bd23b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd2644",
      "incomplete_value": true,
      "site": "00bd2650",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd23c0",
      "incomplete_value": true,
      "site": "00bd23cc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2634",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd2644",
      "DATA",
      [
        "storage",
        "01127998",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2634",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd2644",
      "DATA",
      [
        "storage",
        "01127c18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd23b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2394.md#insn-00bd23b4) · [`00bd23b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2394.md#insn-00bd23b0) · [`00bd23bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2394.md#insn-00bd23bc)
- 新版 [`00bd2638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2638) · [`00bd2634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2634) · [`00bd2640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2618.md#insn-00bd2640)

~~~diff
- 00bd23b4 ["INT_ADD", "register:40f0:8", ["const:bd23b4:8", "const:4:8"]]
- 00bd23b4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2638 ["INT_ADD", "register:40f0:8", ["const:bd2638:8", "const:4:8"]]
+ 00bd2638 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd23b4 bytes 3b270294
+ 00bd2638 bytes 3e270294
- 00bd23b0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd23b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd23b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd23b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2634 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd2634 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2634 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2634 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd23b0 bytes 008c1191
+ 00bd2634 bytes 00600f91
- 00bd23bc ["COPY", "tmp:0:8", ["const:998:8"]]
- 00bd23bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd23bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd23bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd2640 ["COPY", "tmp:0:8", ["const:c18:8"]]
+ 00bd2640 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2640 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2640 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd23bc bytes 08612691
+ 00bd2640 bytes 08613091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20f99fefd160ecb5cf6c984a6386a632"></a>

### [`00bd23d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd23d0.md) → [`00bd2654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md) _ZN8firebase4auth21action_code_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2694",
      "incomplete_value": true,
      "site": "00bd2694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2410",
      "incomplete_value": true,
      "site": "00bd2410",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:988:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2670",
      "incomplete_value": true,
      "site": "00bd2670",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd23ec",
      "incomplete_value": true,
      "site": "00bd23ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2678",
      "incomplete_value": false,
      "site": "00bd268c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:ff3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd23f4",
      "incomplete_value": false,
      "site": "00bd2408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:7e:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2668",
      "READ",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2678",
      "PARAM",
      [
        "storage",
        "002a507e",
        null,
        "string"
      ]
    ],
    [
      "00bd2694",
      "WRITE",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2668",
      "READ",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2678",
      "PARAM",
      [
        "storage",
        "002a4ff3",
        null,
        "string"
      ]
    ],
    [
      "00bd2694",
      "WRITE",
      [
        "storage",
        "01127c08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd23d0.md#insn-00bd2408) · [`00bd2410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd23d0.md#insn-00bd2410) · [`00bd23e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd23d0.md#insn-00bd23e4)
- 新版 [`00bd268c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd268c) · [`00bd2694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd2694) · [`00bd2668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2654.md#insn-00bd2668)

~~~diff
- 00bd2408 ["INT_ADD", "register:40f0:8", ["const:bd2408:8", "const:4:8"]]
- 00bd2408 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd268c ["INT_ADD", "register:40f0:8", ["const:bd268c:8", "const:4:8"]]
+ 00bd268c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2408 bytes ea260294
+ 00bd268c bytes ed260294
- 00bd2410 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd2410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2694 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd2694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2410 bytes 80c604f9
+ 00bd2694 bytes 800606f9
- 00bd23e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:988:8"]]
- 00bd23e4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2668 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00bd2668 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd23e4 bytes 81c644f9
+ 00bd2668 bytes 810646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2558d5847c567488b39c0bfc588d8286"></a>

### [`00bd2440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2440.md) → [`00bd26c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd26c4.md) _ZN8firebase4auth21action_code_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd26e0",
      "incomplete_value": false,
      "site": "00bd26e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd245c",
      "incomplete_value": false,
      "site": "00bd2460",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd26f0",
      "incomplete_value": true,
      "site": "00bd26fc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd246c",
      "incomplete_value": true,
      "site": "00bd2478",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd26e0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd26f0",
      "DATA",
      [
        "storage",
        "011279a0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd26e0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd26f0",
      "DATA",
      [
        "storage",
        "01127c20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2440.md#insn-00bd2460) · [`00bd245c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2440.md#insn-00bd245c) · [`00bd2468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2440.md#insn-00bd2468)
- 新版 [`00bd26e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd26c4.md#insn-00bd26e4) · [`00bd26e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd26c4.md#insn-00bd26e0) · [`00bd26ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd26c4.md#insn-00bd26ec)

~~~diff
- 00bd2460 ["INT_ADD", "register:40f0:8", ["const:bd2460:8", "const:4:8"]]
- 00bd2460 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd26e4 ["INT_ADD", "register:40f0:8", ["const:bd26e4:8", "const:4:8"]]
+ 00bd26e4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2460 bytes 10270294
+ 00bd26e4 bytes 13270294
- 00bd245c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd245c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd245c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd245c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd26e0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd26e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd26e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd26e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd245c bytes 00681891
+ 00bd26e0 bytes 003c1691
- 00bd2468 ["COPY", "tmp:0:8", ["const:9a0:8"]]
- 00bd2468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd26ec ["COPY", "tmp:0:8", ["const:c20:8"]]
+ 00bd26ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd26ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd26ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2468 bytes 08812691
+ 00bd26ec bytes 08813091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-187964350d91754b1c659bb4ae865682"></a>

### [`00bd247c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd247c.md) → [`00bd2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md) _ZN8firebase4auth15email_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd272c",
      "incomplete_value": true,
      "site": "00bd272c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd24a8",
      "incomplete_value": true,
      "site": "00bd24a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2714",
      "incomplete_value": true,
      "site": "00bd2714",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2490",
      "incomplete_value": true,
      "site": "00bd2490",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2490"
      ],
      [
        "FALL_THROUGH",
        "00bd2714"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd2714",
      "incomplete_value": true,
      "site": "00bd272c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2490",
      "incomplete_value": true,
      "site": "00bd24a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2710",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd272c",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2710",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd272c",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd24a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd247c.md#insn-00bd24a8) · [`00bd248c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd247c.md#insn-00bd248c) · [`00bd24a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd247c.md#insn-00bd24a0)
- 新版 [`00bd272c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd272c) · [`00bd2710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd2710) · [`00bd2724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2700.md#insn-00bd2724)

~~~diff
- 00bd24a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd24a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd272c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd272c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd24a8 bytes 60d604f9
+ 00bd272c bytes 601606f9
- 00bd248c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd248c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2710 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd2710 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd248c bytes 68d644f9
+ 00bd2710 bytes 681646f9
- 00bd24a0 ["INT_ADD", "register:40f0:8", ["const:bd24a0:8", "const:4:8"]]
- 00bd24a0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2724 ["INT_ADD", "register:40f0:8", ["const:bd2724:8", "const:4:8"]]
+ 00bd2724 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd24a0 bytes c4260294
+ 00bd2724 bytes c7260294
~~~


<a id="compare-36b3806214b88ac6409a2a28cdbaab6d"></a>

### [`00bd24bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24bc.md) → [`00bd2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md) _ZN8firebase4auth15email_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd276c",
      "incomplete_value": true,
      "site": "00bd276c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd24e8",
      "incomplete_value": true,
      "site": "00bd24e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2754",
      "incomplete_value": true,
      "site": "00bd2754",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd24d0",
      "incomplete_value": true,
      "site": "00bd24d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd24d0"
      ],
      [
        "FALL_THROUGH",
        "00bd2754"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd2754",
      "incomplete_value": true,
      "site": "00bd276c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd24d0",
      "incomplete_value": true,
      "site": "00bd24e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2750",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd276c",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2750",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd276c",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd24e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24bc.md#insn-00bd24e8) · [`00bd24cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24bc.md#insn-00bd24cc) · [`00bd24e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24bc.md#insn-00bd24e0)
- 新版 [`00bd276c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd276c) · [`00bd2750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd2750) · [`00bd2764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2740.md#insn-00bd2764)

~~~diff
- 00bd24e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd24e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd276c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd276c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd24e8 bytes 60d604f9
+ 00bd276c bytes 601606f9
- 00bd24cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd24cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2750 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd2750 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd24cc bytes 68d644f9
+ 00bd2750 bytes 681646f9
- 00bd24e0 ["INT_ADD", "register:40f0:8", ["const:bd24e0:8", "const:4:8"]]
- 00bd24e0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2764 ["INT_ADD", "register:40f0:8", ["const:bd2764:8", "const:4:8"]]
+ 00bd2764 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd24e0 bytes b4260294
+ 00bd2764 bytes b7260294
~~~


<a id="compare-db9783208cde5f77d5dda846ac473611"></a>

### [`00bd24fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24fc.md) → [`00bd2780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md) _ZN8firebase4auth15email_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd27b0",
      "incomplete_value": true,
      "site": "00bd27b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd252c",
      "incomplete_value": true,
      "site": "00bd252c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2794",
      "incomplete_value": true,
      "site": "00bd2794",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2510",
      "incomplete_value": true,
      "site": "00bd2510",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2510"
      ],
      [
        "FALL_THROUGH",
        "00bd2794"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd2794",
      "incomplete_value": true,
      "site": "00bd27b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2510",
      "incomplete_value": true,
      "site": "00bd252c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2790",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd27b0",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2790",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd27b0",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd252c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24fc.md#insn-00bd252c) · [`00bd250c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24fc.md#insn-00bd250c) · [`00bd2524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd24fc.md#insn-00bd2524)
- 新版 [`00bd27b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd27b0) · [`00bd2790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd2790) · [`00bd27a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2780.md#insn-00bd27a8)

~~~diff
- 00bd252c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd252c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd27b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd27b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd252c bytes 60d604f9
+ 00bd27b0 bytes 601606f9
- 00bd250c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd250c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2790 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd2790 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd250c bytes 68d644f9
+ 00bd2790 bytes 681646f9
- 00bd2524 ["INT_ADD", "register:40f0:8", ["const:bd2524:8", "const:4:8"]]
- 00bd2524 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd27a8 ["INT_ADD", "register:40f0:8", ["const:bd27a8:8", "const:4:8"]]
+ 00bd27a8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2524 bytes a3260294
+ 00bd27a8 bytes a6260294
~~~


<a id="compare-198ba05ab26803c90f7ffca37dc3ddab"></a>

### [`00bd2540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2540.md) → [`00bd27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md) _ZN8firebase4auth15email_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd27f4",
      "incomplete_value": true,
      "site": "00bd27f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2570",
      "incomplete_value": true,
      "site": "00bd2570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd27d8",
      "incomplete_value": true,
      "site": "00bd27d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2554",
      "incomplete_value": true,
      "site": "00bd2554",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2554"
      ],
      [
        "FALL_THROUGH",
        "00bd27d8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd27d8",
      "incomplete_value": true,
      "site": "00bd27f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2554",
      "incomplete_value": true,
      "site": "00bd2570",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd27d4",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd27f4",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd27d4",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd27f4",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2540.md#insn-00bd2570) · [`00bd2550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2540.md#insn-00bd2550) · [`00bd2568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2540.md#insn-00bd2568)
- 新版 [`00bd27f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27f4) · [`00bd27d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27d4) · [`00bd27ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd27c4.md#insn-00bd27ec)

~~~diff
- 00bd2570 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd2570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd27f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd27f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2570 bytes 60d604f9
+ 00bd27f4 bytes 601606f9
- 00bd2550 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9a8:8"]]
- 00bd2550 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd27d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c28:8"]]
+ 00bd27d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2550 bytes 68d644f9
+ 00bd27d4 bytes 681646f9
- 00bd2568 ["INT_ADD", "register:40f0:8", ["const:bd2568:8", "const:4:8"]]
- 00bd2568 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd27ec ["INT_ADD", "register:40f0:8", ["const:bd27ec:8", "const:4:8"]]
+ 00bd27ec ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2568 bytes 92260294
+ 00bd27ec bytes 95260294
~~~


<a id="compare-03ae1727a23b5fcfa8c2a664b9e9505b"></a>

### [`00bd2590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2590.md) → [`00bd2814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2814.md) _ZN8firebase4auth15email_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd286c",
      "incomplete_value": true,
      "site": "00bd286c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd25e8",
      "incomplete_value": true,
      "site": "00bd25e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9b0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2848",
      "incomplete_value": true,
      "site": "00bd2854",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:c28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd25c4",
      "incomplete_value": true,
      "site": "00bd25d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2828",
      "READ",
      [
        "storage",
        "011279b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2848",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd286c",
      "WRITE",
      [
        "storage",
        "011279b0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2828",
      "READ",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2848",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd286c",
      "WRITE",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd25d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2590.md#insn-00bd25d0) · [`00bd25e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2590.md#insn-00bd25e8) · [`00bd25a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2590.md#insn-00bd25a4)
- 新版 [`00bd2854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2814.md#insn-00bd2854) · [`00bd286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2814.md#insn-00bd286c) · [`00bd2828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2814.md#insn-00bd2828)

~~~diff
- 00bd25d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd25d0 ["INT_ADD", "register:40f0:8", ["const:bd25d0:8", "const:4:8"]]
- 00bd25d0 ["CALLIND", null, ["register:0:8"]]
+ 00bd2854 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2854 ["INT_ADD", "register:40f0:8", ["const:bd2854:8", "const:4:8"]]
+ 00bd2854 ["CALLIND", null, ["register:0:8"]]
- 00bd25d0 bytes 00013fd6
+ 00bd2854 bytes 00013fd6
- 00bd25e8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd25e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9b0:8"]]
- 00bd25e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd286c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd286c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c30:8"]]
+ 00bd286c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd25e8 bytes a0c22639
+ 00bd286c bytes a0c23039
- 00bd25a4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9b0:8"]]
- 00bd25a4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd25a4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd2828 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c30:8"]]
+ 00bd2828 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2828 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd25a4 bytes a8c26639
+ 00bd2828 bytes a8c27039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d8664ec9738651790f6a1a6db98d25c"></a>

### [`00bd25fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd25fc.md) → [`00bd2880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md) _ZN8firebase4auth15email_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd28bc",
      "incomplete_value": true,
      "site": "00bd28bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2638",
      "incomplete_value": true,
      "site": "00bd2638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9b0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd28dc",
      "incomplete_value": true,
      "site": "00bd28dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2658",
      "incomplete_value": true,
      "site": "00bd2658",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2898",
      "incomplete_value": true,
      "site": "00bd2898",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2614",
      "incomplete_value": true,
      "site": "00bd2614",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2894",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd28a0",
      "READ",
      [
        "storage",
        "011279b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd28bc",
      "WRITE",
      [
        "storage",
        "011279b0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2894",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd28a0",
      "READ",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd28bc",
      "WRITE",
      [
        "storage",
        "01127c30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd25fc.md#insn-00bd2638) · [`00bd2654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd25fc.md#insn-00bd2654) · [`00bd2658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd25fc.md#insn-00bd2658)
- 新版 [`00bd28bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd28bc) · [`00bd28d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd28d8) · [`00bd28dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2880.md#insn-00bd28dc)

~~~diff
- 00bd2638 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2638 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2638 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9b0:8"]]
- 00bd2638 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd28bc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd28bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd28bc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c30:8"]]
+ 00bd28bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2638 bytes bfc22639
+ 00bd28bc bytes bfc23039
- 00bd2654 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2654 ["INT_ADD", "register:40f0:8", ["const:bd2654:8", "const:4:8"]]
- 00bd2654 ["CALLIND", null, ["register:0:8"]]
+ 00bd28d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd28d8 ["INT_ADD", "register:40f0:8", ["const:bd28d8:8", "const:4:8"]]
+ 00bd28d8 ["CALLIND", null, ["register:0:8"]]
- 00bd2654 bytes 00013fd6
+ 00bd28d8 bytes 00013fd6
- 00bd2658 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9a8:8"]]
- 00bd2658 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd2658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd28dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00bd28dc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd28dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd2658 bytes 9fd604f9
+ 00bd28dc bytes 9f1606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1402b5b54d788257f3b001a5616bbff2"></a>

### [`00bd266c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd266c.md) → [`00bd28f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md) _ZN8firebase4auth15email_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2930",
      "incomplete_value": true,
      "site": "00bd2930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd26ac",
      "incomplete_value": true,
      "site": "00bd26ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd290c",
      "incomplete_value": true,
      "site": "00bd290c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2688",
      "incomplete_value": true,
      "site": "00bd2688",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2688"
      ],
      [
        "FALL_THROUGH",
        "00bd290c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd290c",
      "incomplete_value": true,
      "site": "00bd2930",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2688",
      "incomplete_value": true,
      "site": "00bd26ac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2904",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2930",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2948",
      "PARAM",
      [
        "storage",
        "011279b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2904",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2930",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2948",
      "PARAM",
      [
        "storage",
        "01127c38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd26ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd266c.md#insn-00bd26ac) · [`00bd2680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd266c.md#insn-00bd2680) · [`00bd26a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd266c.md#insn-00bd26a4)
- 新版 [`00bd2930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd2930) · [`00bd2904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd2904) · [`00bd2928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd28f0.md#insn-00bd2928)

~~~diff
- 00bd26ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9a8:8"]]
- 00bd26ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2930 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00bd2930 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd26ac bytes 80d604f9
+ 00bd2930 bytes 801606f9
- 00bd2680 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9a8:8"]]
- 00bd2680 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2904 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00bd2904 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2680 bytes 81d644f9
+ 00bd2904 bytes 811646f9
- 00bd26a4 ["INT_ADD", "register:40f0:8", ["const:bd26a4:8", "const:4:8"]]
- 00bd26a4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2928 ["INT_ADD", "register:40f0:8", ["const:bd2928:8", "const:4:8"]]
+ 00bd2928 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd26a4 bytes 43260294
+ 00bd2928 bytes 46260294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb25e372ff7d0fa3450dc9e024dee4cc"></a>

### [`00bd26dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd26dc.md) → [`00bd2960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md) _ZN8firebase4auth15email_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd297c",
      "incomplete_value": false,
      "site": "00bd2980",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd26f8",
      "incomplete_value": false,
      "site": "00bd26fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd298c",
      "incomplete_value": true,
      "site": "00bd2998",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2708",
      "incomplete_value": true,
      "site": "00bd2714",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd297c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd298c",
      "DATA",
      [
        "storage",
        "011279b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd297c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd298c",
      "DATA",
      [
        "storage",
        "01127c38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd26fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd26dc.md#insn-00bd26fc) · [`00bd26f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd26dc.md#insn-00bd26f8) · [`00bd2704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd26dc.md#insn-00bd2704)
- 新版 [`00bd2980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd2980) · [`00bd297c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd297c) · [`00bd2988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2960.md#insn-00bd2988)

~~~diff
- 00bd26fc ["INT_ADD", "register:40f0:8", ["const:bd26fc:8", "const:4:8"]]
- 00bd26fc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2980 ["INT_ADD", "register:40f0:8", ["const:bd2980:8", "const:4:8"]]
+ 00bd2980 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd26fc bytes 69260294
+ 00bd2980 bytes 6c260294
- 00bd26f8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd26f8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd26f8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd26f8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd297c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd297c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd297c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd297c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd26f8 bytes 008c1191
+ 00bd297c bytes 00600f91
- 00bd2704 ["COPY", "tmp:0:8", ["const:9b8:8"]]
- 00bd2704 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2704 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2704 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd2988 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 00bd2988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2704 bytes 08e12691
+ 00bd2988 bytes 08e13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca2bbb98fd1fda7afe77751b2134806c"></a>

### [`00bd2718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2718.md) → [`00bd299c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md) _ZN8firebase4auth15email_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd29dc",
      "incomplete_value": true,
      "site": "00bd29dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2758",
      "incomplete_value": true,
      "site": "00bd2758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd29b8",
      "incomplete_value": true,
      "site": "00bd29b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2734",
      "incomplete_value": true,
      "site": "00bd2734",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2734"
      ],
      [
        "FALL_THROUGH",
        "00bd29b8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd29b8",
      "incomplete_value": true,
      "site": "00bd29dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2734",
      "incomplete_value": true,
      "site": "00bd2758",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd29b0",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd29dc",
      "WRITE",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd29f4",
      "PARAM",
      [
        "storage",
        "011279c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd29b0",
      "READ",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd29dc",
      "WRITE",
      [
        "storage",
        "01127c28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd29f4",
      "PARAM",
      [
        "storage",
        "01127c40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2718.md#insn-00bd2758) · [`00bd272c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2718.md#insn-00bd272c) · [`00bd2750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2718.md#insn-00bd2750)
- 新版 [`00bd29dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29dc) · [`00bd29b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29b0) · [`00bd29d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd299c.md#insn-00bd29d4)

~~~diff
- 00bd2758 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9a8:8"]]
- 00bd2758 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd29dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00bd29dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2758 bytes 80d604f9
+ 00bd29dc bytes 801606f9
- 00bd272c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9a8:8"]]
- 00bd272c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd29b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00bd29b0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd272c bytes 81d644f9
+ 00bd29b0 bytes 811646f9
- 00bd2750 ["INT_ADD", "register:40f0:8", ["const:bd2750:8", "const:4:8"]]
- 00bd2750 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd29d4 ["INT_ADD", "register:40f0:8", ["const:bd29d4:8", "const:4:8"]]
+ 00bd29d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2750 bytes 18260294
+ 00bd29d4 bytes 1b260294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4c17d730cb58892cda3681e6edb84f5"></a>

### [`00bd2788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2788.md) → [`00bd2a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md) _ZN8firebase4auth15email_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2a28",
      "incomplete_value": false,
      "site": "00bd2a2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd27a4",
      "incomplete_value": false,
      "site": "00bd27a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd2a38",
      "incomplete_value": true,
      "site": "00bd2a44",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd27b4",
      "incomplete_value": true,
      "site": "00bd27c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2a28",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd2a38",
      "DATA",
      [
        "storage",
        "011279c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2a28",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd2a38",
      "DATA",
      [
        "storage",
        "01127c40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd27a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2788.md#insn-00bd27a8) · [`00bd27a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2788.md#insn-00bd27a4) · [`00bd27b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2788.md#insn-00bd27b0)
- 新版 [`00bd2a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a2c) · [`00bd2a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a28) · [`00bd2a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a0c.md#insn-00bd2a34)

~~~diff
- 00bd27a8 ["INT_ADD", "register:40f0:8", ["const:bd27a8:8", "const:4:8"]]
- 00bd27a8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2a2c ["INT_ADD", "register:40f0:8", ["const:bd2a2c:8", "const:4:8"]]
+ 00bd2a2c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd27a8 bytes 3e260294
+ 00bd2a2c bytes 41260294
- 00bd27a4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd27a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd27a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd27a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2a28 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd2a28 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2a28 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2a28 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd27a4 bytes 00681891
+ 00bd2a28 bytes 003c1691
- 00bd27b0 ["COPY", "tmp:0:8", ["const:9c0:8"]]
- 00bd27b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd27b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd27b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd2a34 ["COPY", "tmp:0:8", ["const:c40:8"]]
+ 00bd2a34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2a34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2a34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd27b0 bytes 08012791
+ 00bd2a34 bytes 08013191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d862d7b3a27b2ba9967f1152f84d9ca"></a>

### [`00bd27c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd27c4.md) → [`00bd2a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md) _ZN8firebase4auth23weak_password_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2a74",
      "incomplete_value": true,
      "site": "00bd2a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd27f0",
      "incomplete_value": true,
      "site": "00bd27f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2a5c",
      "incomplete_value": true,
      "site": "00bd2a5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd27d8",
      "incomplete_value": true,
      "site": "00bd27d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2a68",
      "incomplete_value": false,
      "site": "00bd2a6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd27e4",
      "incomplete_value": false,
      "site": "00bd27e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2a58",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2a68",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2a74",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2a58",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2a68",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2a74",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd27e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd27c4.md#insn-00bd27e8) · [`00bd27f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd27c4.md#insn-00bd27f0) · [`00bd27d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd27c4.md#insn-00bd27d4)
- 新版 [`00bd2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a6c) · [`00bd2a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a74) · [`00bd2a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a48.md#insn-00bd2a58)

~~~diff
- 00bd27e8 ["INT_ADD", "register:40f0:8", ["const:bd27e8:8", "const:4:8"]]
- 00bd27e8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2a6c ["INT_ADD", "register:40f0:8", ["const:bd2a6c:8", "const:4:8"]]
+ 00bd2a6c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd27e8 bytes f2250294
+ 00bd2a6c bytes f5250294
- 00bd27f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd27f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2a74 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd27f0 bytes 60e604f9
+ 00bd2a74 bytes 602606f9
- 00bd27d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd27d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2a58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2a58 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd27d4 bytes 68e644f9
+ 00bd2a58 bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1ded65563b487e98582eaa2352187c4"></a>

### [`00bd2804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2804.md) → [`00bd2a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md) _ZN8firebase4auth23weak_password_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2ab4",
      "incomplete_value": true,
      "site": "00bd2ab4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2830",
      "incomplete_value": true,
      "site": "00bd2830",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2a9c",
      "incomplete_value": true,
      "site": "00bd2a9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2818",
      "incomplete_value": true,
      "site": "00bd2818",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2aa4",
      "incomplete_value": false,
      "site": "00bd2aac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2820",
      "incomplete_value": false,
      "site": "00bd2828",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2a98",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2aa4",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2ab4",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2a98",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2aa4",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2ab4",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2804.md#insn-00bd2828) · [`00bd2830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2804.md#insn-00bd2830) · [`00bd2814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2804.md#insn-00bd2814)
- 新版 [`00bd2aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2aac) · [`00bd2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2ab4) · [`00bd2a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2a88.md#insn-00bd2a98)

~~~diff
- 00bd2828 ["INT_ADD", "register:40f0:8", ["const:bd2828:8", "const:4:8"]]
- 00bd2828 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2aac ["INT_ADD", "register:40f0:8", ["const:bd2aac:8", "const:4:8"]]
+ 00bd2aac ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2828 bytes e2250294
+ 00bd2aac bytes e5250294
- 00bd2830 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd2830 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2ab4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2ab4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2830 bytes 60e604f9
+ 00bd2ab4 bytes 602606f9
- 00bd2814 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd2814 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2a98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2a98 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2814 bytes 68e644f9
+ 00bd2a98 bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb37c5c0e1396efde287bc61770595b5"></a>

### [`00bd2844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2844.md) → [`00bd2ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md) _ZN8firebase4auth23weak_password_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2af8",
      "incomplete_value": true,
      "site": "00bd2af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2874",
      "incomplete_value": true,
      "site": "00bd2874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2adc",
      "incomplete_value": true,
      "site": "00bd2adc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2858",
      "incomplete_value": true,
      "site": "00bd2858",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2ae8",
      "incomplete_value": false,
      "site": "00bd2af0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2864",
      "incomplete_value": false,
      "site": "00bd286c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2ad8",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2ae8",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2af8",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2ad8",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2ae8",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2af8",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd286c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2844.md#insn-00bd286c) · [`00bd2874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2844.md#insn-00bd2874) · [`00bd2854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2844.md#insn-00bd2854)
- 新版 [`00bd2af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2af0) · [`00bd2af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2af8) · [`00bd2ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ac8.md#insn-00bd2ad8)

~~~diff
- 00bd286c ["INT_ADD", "register:40f0:8", ["const:bd286c:8", "const:4:8"]]
- 00bd286c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2af0 ["INT_ADD", "register:40f0:8", ["const:bd2af0:8", "const:4:8"]]
+ 00bd2af0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd286c bytes d1250294
+ 00bd2af0 bytes d4250294
- 00bd2874 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd2874 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2af8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2af8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2874 bytes 60e604f9
+ 00bd2af8 bytes 602606f9
- 00bd2854 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd2854 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2ad8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2ad8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2854 bytes 68e644f9
+ 00bd2ad8 bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d874bfe4823d2c359d92b616b8f80b3"></a>

### [`00bd2888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2888.md) → [`00bd2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md) _ZN8firebase4auth23weak_password_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2b3c",
      "incomplete_value": true,
      "site": "00bd2b3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd28b8",
      "incomplete_value": true,
      "site": "00bd28b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2b20",
      "incomplete_value": true,
      "site": "00bd2b20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd289c",
      "incomplete_value": true,
      "site": "00bd289c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2b28",
      "incomplete_value": false,
      "site": "00bd2b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd28a4",
      "incomplete_value": false,
      "site": "00bd28b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2b1c",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2b28",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2b3c",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2b1c",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2b28",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2b3c",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd28b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2888.md#insn-00bd28b0) · [`00bd28b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2888.md#insn-00bd28b8) · [`00bd2898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2888.md#insn-00bd2898)
- 新版 [`00bd2b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b34) · [`00bd2b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b3c) · [`00bd2b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b0c.md#insn-00bd2b1c)

~~~diff
- 00bd28b0 ["INT_ADD", "register:40f0:8", ["const:bd28b0:8", "const:4:8"]]
- 00bd28b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2b34 ["INT_ADD", "register:40f0:8", ["const:bd2b34:8", "const:4:8"]]
+ 00bd2b34 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd28b0 bytes c0250294
+ 00bd2b34 bytes c3250294
- 00bd28b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd28b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2b3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2b3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd28b8 bytes 60e604f9
+ 00bd2b3c bytes 602606f9
- 00bd2898 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c8:8"]]
- 00bd2898 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2b1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c48:8"]]
+ 00bd2b1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2898 bytes 68e644f9
+ 00bd2b1c bytes 682646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ed1e1be912d2b88e61015cb08ea0ccf"></a>

### [`00bd28d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd28d8.md) → [`00bd2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md) _ZN8firebase4auth23weak_password_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2bb4",
      "incomplete_value": true,
      "site": "00bd2bb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2930",
      "incomplete_value": true,
      "site": "00bd2930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2b90",
      "incomplete_value": true,
      "site": "00bd2b9c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd290c",
      "incomplete_value": true,
      "site": "00bd2918",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2b70",
      "READ",
      [
        "storage",
        "011279d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2b90",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2bb4",
      "WRITE",
      [
        "storage",
        "011279d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2b70",
      "READ",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2b90",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2bb4",
      "WRITE",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd28d8.md#insn-00bd2918) · [`00bd2930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd28d8.md#insn-00bd2930) · [`00bd28ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd28d8.md#insn-00bd28ec)
- 新版 [`00bd2b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md#insn-00bd2b9c) · [`00bd2bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md#insn-00bd2bb4) · [`00bd2b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2b5c.md#insn-00bd2b70)

~~~diff
- 00bd2918 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2918 ["INT_ADD", "register:40f0:8", ["const:bd2918:8", "const:4:8"]]
- 00bd2918 ["CALLIND", null, ["register:0:8"]]
+ 00bd2b9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2b9c ["INT_ADD", "register:40f0:8", ["const:bd2b9c:8", "const:4:8"]]
+ 00bd2b9c ["CALLIND", null, ["register:0:8"]]
- 00bd2918 bytes 00013fd6
+ 00bd2b9c bytes 00013fd6
- 00bd2930 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd2930 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9d0:8"]]
- 00bd2930 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd2bb4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd2bb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c50:8"]]
+ 00bd2bb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd2930 bytes a0422739
+ 00bd2bb4 bytes a0423139
- 00bd28ec ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9d0:8"]]
- 00bd28ec ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd28ec ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd2b70 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c50:8"]]
+ 00bd2b70 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2b70 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd28ec bytes a8426739
+ 00bd2b70 bytes a8427139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b943a427c1134e0579ccd841a9c7424"></a>

### [`00bd2944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2944.md) → [`00bd2bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md) _ZN8firebase4auth23weak_password_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2c04",
      "incomplete_value": true,
      "site": "00bd2c04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2980",
      "incomplete_value": true,
      "site": "00bd2980",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2c24",
      "incomplete_value": true,
      "site": "00bd2c24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29a0",
      "incomplete_value": true,
      "site": "00bd29a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2be0",
      "incomplete_value": true,
      "site": "00bd2be0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd295c",
      "incomplete_value": true,
      "site": "00bd295c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2bdc",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2be8",
      "READ",
      [
        "storage",
        "011279d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2c04",
      "WRITE",
      [
        "storage",
        "011279d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2bdc",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2be8",
      "READ",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2c04",
      "WRITE",
      [
        "storage",
        "01127c50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2944.md#insn-00bd2980) · [`00bd299c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2944.md#insn-00bd299c) · [`00bd29a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2944.md#insn-00bd29a0)
- 新版 [`00bd2c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c04) · [`00bd2c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c20) · [`00bd2c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2bc8.md#insn-00bd2c24)

~~~diff
- 00bd2980 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2980 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2980 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9d0:8"]]
- 00bd2980 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd2c04 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd2c04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd2c04 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c50:8"]]
+ 00bd2c04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2980 bytes bf422739
+ 00bd2c04 bytes bf423139
- 00bd299c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd299c ["INT_ADD", "register:40f0:8", ["const:bd299c:8", "const:4:8"]]
- 00bd299c ["CALLIND", null, ["register:0:8"]]
+ 00bd2c20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2c20 ["INT_ADD", "register:40f0:8", ["const:bd2c20:8", "const:4:8"]]
+ 00bd2c20 ["CALLIND", null, ["register:0:8"]]
- 00bd299c bytes 00013fd6
+ 00bd2c20 bytes 00013fd6
- 00bd29a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00bd29a0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd29a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd2c24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
+ 00bd2c24 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd2c24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd29a0 bytes 9fe604f9
+ 00bd2c24 bytes 9f2606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3031a1aab5fc0f2c809dc625160f4ce3"></a>

### [`00bd29b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd29b4.md) → [`00bd2c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md) _ZN8firebase4auth23weak_password_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2c78",
      "incomplete_value": true,
      "site": "00bd2c78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29f4",
      "incomplete_value": true,
      "site": "00bd29f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2c54",
      "incomplete_value": true,
      "site": "00bd2c54",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29d0",
      "incomplete_value": true,
      "site": "00bd29d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2c5c",
      "incomplete_value": false,
      "site": "00bd2c70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd29d8",
      "incomplete_value": false,
      "site": "00bd29ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2c4c",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2c5c",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2c78",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2c4c",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2c5c",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2c78",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd29ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd29b4.md#insn-00bd29ec) · [`00bd29f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd29b4.md#insn-00bd29f4) · [`00bd29c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd29b4.md#insn-00bd29c8)
- 新版 [`00bd2c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c70) · [`00bd2c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c78) · [`00bd2c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2c38.md#insn-00bd2c4c)

~~~diff
- 00bd29ec ["INT_ADD", "register:40f0:8", ["const:bd29ec:8", "const:4:8"]]
- 00bd29ec ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2c70 ["INT_ADD", "register:40f0:8", ["const:bd2c70:8", "const:4:8"]]
+ 00bd2c70 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd29ec bytes 71250294
+ 00bd2c70 bytes 74250294
- 00bd29f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00bd29f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2c78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
+ 00bd2c78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd29f4 bytes 80e604f9
+ 00bd2c78 bytes 802606f9
- 00bd29c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00bd29c8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2c4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
+ 00bd2c4c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd29c8 bytes 81e644f9
+ 00bd2c4c bytes 812646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e79eaefd2fadfa331b339dcfd779667"></a>

### [`00bd2a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a24.md) → [`00bd2ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md) _ZN8firebase4auth23weak_password_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2cc4",
      "incomplete_value": false,
      "site": "00bd2cc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2a40",
      "incomplete_value": false,
      "site": "00bd2a44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd2cd4",
      "incomplete_value": true,
      "site": "00bd2ce0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2a50",
      "incomplete_value": true,
      "site": "00bd2a5c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2cc4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd2cd4",
      "DATA",
      [
        "storage",
        "011279d8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2cc4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd2cd4",
      "DATA",
      [
        "storage",
        "01127c58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a24.md#insn-00bd2a44) · [`00bd2a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a24.md#insn-00bd2a40) · [`00bd2a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a24.md#insn-00bd2a4c)
- 新版 [`00bd2cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cc8) · [`00bd2cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cc4) · [`00bd2cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ca8.md#insn-00bd2cd0)

~~~diff
- 00bd2a44 ["INT_ADD", "register:40f0:8", ["const:bd2a44:8", "const:4:8"]]
- 00bd2a44 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2cc8 ["INT_ADD", "register:40f0:8", ["const:bd2cc8:8", "const:4:8"]]
+ 00bd2cc8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2a44 bytes 97250294
+ 00bd2cc8 bytes 9a250294
- 00bd2a40 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd2a40 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2a40 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2a40 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2cc4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd2cc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2cc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2cc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2a40 bytes 008c1191
+ 00bd2cc4 bytes 00600f91
- 00bd2a4c ["COPY", "tmp:0:8", ["const:9d8:8"]]
- 00bd2a4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2a4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2a4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd2cd0 ["COPY", "tmp:0:8", ["const:c58:8"]]
+ 00bd2cd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2cd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2cd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2a4c bytes 08612791
+ 00bd2cd0 bytes 08613191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53cd282c4bb898d60f6b4e5f56d559d5"></a>

### [`00bd2a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a60.md) → [`00bd2ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md) _ZN8firebase4auth23weak_password_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2d24",
      "incomplete_value": true,
      "site": "00bd2d24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2aa0",
      "incomplete_value": true,
      "site": "00bd2aa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9c8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2d00",
      "incomplete_value": true,
      "site": "00bd2d00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2a7c",
      "incomplete_value": true,
      "site": "00bd2a7c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2d08",
      "incomplete_value": false,
      "site": "00bd2d1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:55a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2a84",
      "incomplete_value": false,
      "site": "00bd2a98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:5e5:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2cf8",
      "READ",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2d08",
      "PARAM",
      [
        "storage",
        "002af5e5",
        null,
        "string"
      ]
    ],
    [
      "00bd2d24",
      "WRITE",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2cf8",
      "READ",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2d08",
      "PARAM",
      [
        "storage",
        "002af55a",
        null,
        "string"
      ]
    ],
    [
      "00bd2d24",
      "WRITE",
      [
        "storage",
        "01127c48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a60.md#insn-00bd2a98) · [`00bd2aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a60.md#insn-00bd2aa0) · [`00bd2a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2a60.md#insn-00bd2a74)
- 新版 [`00bd2d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2d1c) · [`00bd2d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2d24) · [`00bd2cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ce4.md#insn-00bd2cf8)

~~~diff
- 00bd2a98 ["INT_ADD", "register:40f0:8", ["const:bd2a98:8", "const:4:8"]]
- 00bd2a98 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2d1c ["INT_ADD", "register:40f0:8", ["const:bd2d1c:8", "const:4:8"]]
+ 00bd2d1c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2a98 bytes 46250294
+ 00bd2d1c bytes 49250294
- 00bd2aa0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00bd2aa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2d24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
+ 00bd2d24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2aa0 bytes 80e604f9
+ 00bd2d24 bytes 802606f9
- 00bd2a74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9c8:8"]]
- 00bd2a74 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2cf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c48:8"]]
+ 00bd2cf8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2a74 bytes 81e644f9
+ 00bd2cf8 bytes 812646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2be1a0543b45b7b52f95e3617d76c46"></a>

### [`00bd2ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ad0.md) → [`00bd2d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md) _ZN8firebase4auth23weak_password_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2d70",
      "incomplete_value": false,
      "site": "00bd2d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2aec",
      "incomplete_value": false,
      "site": "00bd2af0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd2d80",
      "incomplete_value": true,
      "site": "00bd2d8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2afc",
      "incomplete_value": true,
      "site": "00bd2b08",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2d70",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd2d80",
      "DATA",
      [
        "storage",
        "011279e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd2d70",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd2d80",
      "DATA",
      [
        "storage",
        "01127c60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ad0.md#insn-00bd2af0) · [`00bd2aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ad0.md#insn-00bd2aec) · [`00bd2af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ad0.md#insn-00bd2af8)
- 新版 [`00bd2d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d74) · [`00bd2d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d70) · [`00bd2d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d54.md#insn-00bd2d7c)

~~~diff
- 00bd2af0 ["INT_ADD", "register:40f0:8", ["const:bd2af0:8", "const:4:8"]]
- 00bd2af0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd2d74 ["INT_ADD", "register:40f0:8", ["const:bd2d74:8", "const:4:8"]]
+ 00bd2d74 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2af0 bytes 6c250294
+ 00bd2d74 bytes 6f250294
- 00bd2aec ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd2aec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2aec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2aec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd2d70 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd2d70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2d70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd2d70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2aec bytes 00681891
+ 00bd2d70 bytes 003c1691
- 00bd2af8 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 00bd2af8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2af8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2af8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd2d7c ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 00bd2d7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2d7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd2d7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2af8 bytes 08812791
+ 00bd2d7c bytes 08813191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80dc4a7e64221a5ce0f8be99b651ec56"></a>

### [`00bd2b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b0c.md) → [`00bd2d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md) _ZN8firebase4auth29invalid_credentials_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2dbc",
      "incomplete_value": true,
      "site": "00bd2dbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b38",
      "incomplete_value": true,
      "site": "00bd2b38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2da4",
      "incomplete_value": true,
      "site": "00bd2da4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b20",
      "incomplete_value": true,
      "site": "00bd2b20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2db0",
      "incomplete_value": false,
      "site": "00bd2db4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b2c",
      "incomplete_value": false,
      "site": "00bd2b30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2da0",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2db0",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd2dbc",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2da0",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2db0",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd2dbc",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b0c.md#insn-00bd2b30) · [`00bd2b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b0c.md#insn-00bd2b38) · [`00bd2b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b0c.md#insn-00bd2b1c)
- 新版 [`00bd2db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2db4) · [`00bd2dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2dbc) · [`00bd2da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2d90.md#insn-00bd2da0)

~~~diff
- 00bd2b30 ["INT_ADD", "register:40f0:8", ["const:bd2b30:8", "const:4:8"]]
- 00bd2b30 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2db4 ["INT_ADD", "register:40f0:8", ["const:bd2db4:8", "const:4:8"]]
+ 00bd2db4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2b30 bytes 20250294
+ 00bd2db4 bytes 23250294
- 00bd2b38 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2b38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2dbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2dbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2b38 bytes 60f604f9
+ 00bd2dbc bytes 603606f9
- 00bd2b1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2b1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2da0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2da0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2b1c bytes 68f644f9
+ 00bd2da0 bytes 683646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72bdc9c334d63e082ec5b1787068cd11"></a>

### [`00bd2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b4c.md) → [`00bd2dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md) _ZN8firebase4auth29invalid_credentials_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2dfc",
      "incomplete_value": true,
      "site": "00bd2dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b78",
      "incomplete_value": true,
      "site": "00bd2b78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2de4",
      "incomplete_value": true,
      "site": "00bd2de4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b60",
      "incomplete_value": true,
      "site": "00bd2b60",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2dec",
      "incomplete_value": false,
      "site": "00bd2df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2b68",
      "incomplete_value": false,
      "site": "00bd2b70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2de0",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2dec",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd2dfc",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2de0",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2dec",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd2dfc",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b4c.md#insn-00bd2b70) · [`00bd2b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b4c.md#insn-00bd2b78) · [`00bd2b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b4c.md#insn-00bd2b5c)
- 新版 [`00bd2df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2df4) · [`00bd2dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2dfc) · [`00bd2de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2dd0.md#insn-00bd2de0)

~~~diff
- 00bd2b70 ["INT_ADD", "register:40f0:8", ["const:bd2b70:8", "const:4:8"]]
- 00bd2b70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2df4 ["INT_ADD", "register:40f0:8", ["const:bd2df4:8", "const:4:8"]]
+ 00bd2df4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2b70 bytes 10250294
+ 00bd2df4 bytes 13250294
- 00bd2b78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2b78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2dfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2dfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2b78 bytes 60f604f9
+ 00bd2dfc bytes 603606f9
- 00bd2b5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2b5c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2de0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2de0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2b5c bytes 68f644f9
+ 00bd2de0 bytes 683646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8570a36c322524dd91ec7dea6f67e6f9"></a>

### [`00bd2b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b8c.md) → [`00bd2e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md) _ZN8firebase4auth29invalid_credentials_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2e40",
      "incomplete_value": true,
      "site": "00bd2e40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2bbc",
      "incomplete_value": true,
      "site": "00bd2bbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2e24",
      "incomplete_value": true,
      "site": "00bd2e24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ba0",
      "incomplete_value": true,
      "site": "00bd2ba0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2e30",
      "incomplete_value": false,
      "site": "00bd2e38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2bac",
      "incomplete_value": false,
      "site": "00bd2bb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2e20",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2e30",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd2e40",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2e20",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2e30",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd2e40",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b8c.md#insn-00bd2bb4) · [`00bd2bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b8c.md#insn-00bd2bbc) · [`00bd2b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2b8c.md#insn-00bd2b9c)
- 新版 [`00bd2e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e38) · [`00bd2e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e40) · [`00bd2e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e10.md#insn-00bd2e20)

~~~diff
- 00bd2bb4 ["INT_ADD", "register:40f0:8", ["const:bd2bb4:8", "const:4:8"]]
- 00bd2bb4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2e38 ["INT_ADD", "register:40f0:8", ["const:bd2e38:8", "const:4:8"]]
+ 00bd2e38 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2bb4 bytes ff240294
+ 00bd2e38 bytes 02250294
- 00bd2bbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2bbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2e40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2e40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2bbc bytes 60f604f9
+ 00bd2e40 bytes 603606f9
- 00bd2b9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2b9c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2e20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2e20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2b9c bytes 68f644f9
+ 00bd2e20 bytes 683646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bacbebe765a280559ae744d6807bdec"></a>

### [`00bd2bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2bd0.md) → [`00bd2e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md) _ZN8firebase4auth29invalid_credentials_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2e84",
      "incomplete_value": true,
      "site": "00bd2e84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2c00",
      "incomplete_value": true,
      "site": "00bd2c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2e68",
      "incomplete_value": true,
      "site": "00bd2e68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2be4",
      "incomplete_value": true,
      "site": "00bd2be4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2e70",
      "incomplete_value": false,
      "site": "00bd2e7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2bec",
      "incomplete_value": false,
      "site": "00bd2bf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2e64",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2e70",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd2e84",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2e64",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2e70",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd2e84",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2bd0.md#insn-00bd2bf8) · [`00bd2c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2bd0.md#insn-00bd2c00) · [`00bd2be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2bd0.md#insn-00bd2be0)
- 新版 [`00bd2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e7c) · [`00bd2e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e84) · [`00bd2e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2e54.md#insn-00bd2e64)

~~~diff
- 00bd2bf8 ["INT_ADD", "register:40f0:8", ["const:bd2bf8:8", "const:4:8"]]
- 00bd2bf8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2e7c ["INT_ADD", "register:40f0:8", ["const:bd2e7c:8", "const:4:8"]]
+ 00bd2e7c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2bf8 bytes ee240294
+ 00bd2e7c bytes f1240294
- 00bd2c00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2c00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2e84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2e84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2c00 bytes 60f604f9
+ 00bd2e84 bytes 603606f9
- 00bd2be0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9e8:8"]]
- 00bd2be0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2e64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c68:8"]]
+ 00bd2e64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2be0 bytes 68f644f9
+ 00bd2e64 bytes 683646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-100e831beff6d740d49313e8183390ea"></a>

### [`00bd2c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c20.md) → [`00bd2ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md) _ZN8firebase4auth29invalid_credentials_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2efc",
      "incomplete_value": true,
      "site": "00bd2efc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2c78",
      "incomplete_value": true,
      "site": "00bd2c78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2ed8",
      "incomplete_value": true,
      "site": "00bd2ee4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:c68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2c54",
      "incomplete_value": true,
      "site": "00bd2c60",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:9e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2eb8",
      "READ",
      [
        "storage",
        "011279f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2ed8",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2efc",
      "WRITE",
      [
        "storage",
        "011279f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2eb8",
      "READ",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2ed8",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2efc",
      "WRITE",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c20.md#insn-00bd2c60) · [`00bd2c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c20.md#insn-00bd2c78) · [`00bd2c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c20.md#insn-00bd2c34)
- 新版 [`00bd2ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2ee4) · [`00bd2efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2efc) · [`00bd2eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ea4.md#insn-00bd2eb8)

~~~diff
- 00bd2c60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2c60 ["INT_ADD", "register:40f0:8", ["const:bd2c60:8", "const:4:8"]]
- 00bd2c60 ["CALLIND", null, ["register:0:8"]]
+ 00bd2ee4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2ee4 ["INT_ADD", "register:40f0:8", ["const:bd2ee4:8", "const:4:8"]]
+ 00bd2ee4 ["CALLIND", null, ["register:0:8"]]
- 00bd2c60 bytes 00013fd6
+ 00bd2ee4 bytes 00013fd6
- 00bd2c78 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd2c78 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9f0:8"]]
- 00bd2c78 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd2efc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd2efc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c70:8"]]
+ 00bd2efc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd2c78 bytes a0c22739
+ 00bd2efc bytes a0c23139
- 00bd2c34 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9f0:8"]]
- 00bd2c34 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd2c34 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd2eb8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c70:8"]]
+ 00bd2eb8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2eb8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd2c34 bytes a8c26739
+ 00bd2eb8 bytes a8c27139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-224ccbdbe450a364b0e7e545e60cada5"></a>

### [`00bd2c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c8c.md) → [`00bd2f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md) _ZN8firebase4auth29invalid_credentials_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2f4c",
      "incomplete_value": true,
      "site": "00bd2f4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2cc8",
      "incomplete_value": true,
      "site": "00bd2cc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2f6c",
      "incomplete_value": true,
      "site": "00bd2f6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ce8",
      "incomplete_value": true,
      "site": "00bd2ce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2f28",
      "incomplete_value": true,
      "site": "00bd2f28",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ca4",
      "incomplete_value": true,
      "site": "00bd2ca4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2f24",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2f30",
      "READ",
      [
        "storage",
        "011279f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2f4c",
      "WRITE",
      [
        "storage",
        "011279f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd2f24",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2f30",
      "READ",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd2f4c",
      "WRITE",
      [
        "storage",
        "01127c70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c8c.md#insn-00bd2cc8) · [`00bd2ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c8c.md#insn-00bd2ce4) · [`00bd2ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2c8c.md#insn-00bd2ce8)
- 新版 [`00bd2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f4c) · [`00bd2f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f68) · [`00bd2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f10.md#insn-00bd2f6c)

~~~diff
- 00bd2cc8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd2cc8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd2cc8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9f0:8"]]
- 00bd2cc8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd2f4c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd2f4c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd2f4c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c70:8"]]
+ 00bd2f4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd2cc8 bytes bfc22739
+ 00bd2f4c bytes bfc23139
- 00bd2ce4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2ce4 ["INT_ADD", "register:40f0:8", ["const:bd2ce4:8", "const:4:8"]]
- 00bd2ce4 ["CALLIND", null, ["register:0:8"]]
+ 00bd2f68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd2f68 ["INT_ADD", "register:40f0:8", ["const:bd2f68:8", "const:4:8"]]
+ 00bd2f68 ["CALLIND", null, ["register:0:8"]]
- 00bd2ce4 bytes 00013fd6
+ 00bd2f68 bytes 00013fd6
- 00bd2ce8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e8:8"]]
- 00bd2ce8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd2ce8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd2f6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
+ 00bd2f6c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd2f6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd2ce8 bytes 9ff604f9
+ 00bd2f6c bytes 9f3606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-605ce1f958f65a0a93c3eddd37c221af"></a>

### [`00bd2cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2cfc.md) → [`00bd2f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md) _ZN8firebase4auth29invalid_credentials_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd2fc0",
      "incomplete_value": true,
      "site": "00bd2fc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d3c",
      "incomplete_value": true,
      "site": "00bd2d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd2f9c",
      "incomplete_value": true,
      "site": "00bd2f9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d18",
      "incomplete_value": true,
      "site": "00bd2d18",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd2fa4",
      "incomplete_value": false,
      "site": "00bd2fb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d20",
      "incomplete_value": false,
      "site": "00bd2d34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd2f94",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2fa4",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd2fc0",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd2f94",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd2fa4",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd2fc0",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2cfc.md#insn-00bd2d34) · [`00bd2d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2cfc.md#insn-00bd2d3c) · [`00bd2d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2cfc.md#insn-00bd2d10)
- 新版 [`00bd2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2fb8) · [`00bd2fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2fc0) · [`00bd2f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2f80.md#insn-00bd2f94)

~~~diff
- 00bd2d34 ["INT_ADD", "register:40f0:8", ["const:bd2d34:8", "const:4:8"]]
- 00bd2d34 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd2fb8 ["INT_ADD", "register:40f0:8", ["const:bd2fb8:8", "const:4:8"]]
+ 00bd2fb8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2d34 bytes 9f240294
+ 00bd2fb8 bytes a2240294
- 00bd2d3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e8:8"]]
- 00bd2d3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd2fc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
+ 00bd2fc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2d3c bytes 80f604f9
+ 00bd2fc0 bytes 803606f9
- 00bd2d10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e8:8"]]
- 00bd2d10 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd2f94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
+ 00bd2f94 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2d10 bytes 81f644f9
+ 00bd2f94 bytes 813646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25a63dc6b604262fa65b47b779c3f4f3"></a>

### [`00bd2d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2d6c.md) → [`00bd2ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md) _ZN8firebase4auth29invalid_credentials_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd300c",
      "incomplete_value": false,
      "site": "00bd3010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d88",
      "incomplete_value": false,
      "site": "00bd2d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd301c",
      "incomplete_value": true,
      "site": "00bd3028",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2d98",
      "incomplete_value": true,
      "site": "00bd2da4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd300c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd301c",
      "DATA",
      [
        "storage",
        "011279f8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd300c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd301c",
      "DATA",
      [
        "storage",
        "01127c78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2d6c.md#insn-00bd2d8c) · [`00bd2d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2d6c.md#insn-00bd2d88) · [`00bd2d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2d6c.md#insn-00bd2d94)
- 新版 [`00bd3010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd3010) · [`00bd300c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd300c) · [`00bd3018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd2/00bd2ff0.md#insn-00bd3018)

~~~diff
- 00bd2d8c ["INT_ADD", "register:40f0:8", ["const:bd2d8c:8", "const:4:8"]]
- 00bd2d8c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3010 ["INT_ADD", "register:40f0:8", ["const:bd3010:8", "const:4:8"]]
+ 00bd3010 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2d8c bytes c5240294
+ 00bd3010 bytes c8240294
- 00bd2d88 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd2d88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2d88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2d88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd300c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd300c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd300c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd300c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2d88 bytes 008c1191
+ 00bd300c bytes 00600f91
- 00bd2d94 ["COPY", "tmp:0:8", ["const:9f8:8"]]
- 00bd2d94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2d94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2d94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3018 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 00bd3018 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3018 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3018 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2d94 bytes 08e12791
+ 00bd3018 bytes 08e13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8536b20e865d0b5f2f0fb9e4a45eb24"></a>

### [`00bd2da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2da8.md) → [`00bd302c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md) _ZN8firebase4auth29invalid_credentials_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd306c",
      "incomplete_value": true,
      "site": "00bd306c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2de8",
      "incomplete_value": true,
      "site": "00bd2de8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:9e8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3048",
      "incomplete_value": true,
      "site": "00bd3048",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2dc4",
      "incomplete_value": true,
      "site": "00bd2dc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3050",
      "incomplete_value": false,
      "site": "00bd3064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:c75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2dcc",
      "incomplete_value": false,
      "site": "00bd2de0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3040",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3050",
      "PARAM",
      [
        "storage",
        "002b9d18",
        null,
        "string"
      ]
    ],
    [
      "00bd306c",
      "WRITE",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3040",
      "READ",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3050",
      "PARAM",
      [
        "storage",
        "002b9c75",
        null,
        "string"
      ]
    ],
    [
      "00bd306c",
      "WRITE",
      [
        "storage",
        "01127c68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2da8.md#insn-00bd2de0) · [`00bd2de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2da8.md#insn-00bd2de8) · [`00bd2dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2da8.md#insn-00bd2dbc)
- 新版 [`00bd3064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd3064) · [`00bd306c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd306c) · [`00bd3040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd302c.md#insn-00bd3040)

~~~diff
- 00bd2de0 ["INT_ADD", "register:40f0:8", ["const:bd2de0:8", "const:4:8"]]
- 00bd2de0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3064 ["INT_ADD", "register:40f0:8", ["const:bd3064:8", "const:4:8"]]
+ 00bd3064 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2de0 bytes 74240294
+ 00bd3064 bytes 77240294
- 00bd2de8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e8:8"]]
- 00bd2de8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd306c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
+ 00bd306c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2de8 bytes 80f604f9
+ 00bd306c bytes 803606f9
- 00bd2dbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9e8:8"]]
- 00bd2dbc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3040 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c68:8"]]
+ 00bd3040 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2dbc bytes 81f644f9
+ 00bd3040 bytes 813646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9534013553106d6f9f14da98ba3e6117"></a>

### [`00bd2e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e18.md) → [`00bd309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md) _ZN8firebase4auth29invalid_credentials_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd30b8",
      "incomplete_value": false,
      "site": "00bd30bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e34",
      "incomplete_value": false,
      "site": "00bd2e38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd30c8",
      "incomplete_value": true,
      "site": "00bd30d4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e44",
      "incomplete_value": true,
      "site": "00bd2e50",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd30b8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd30c8",
      "DATA",
      [
        "storage",
        "01127a00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd30b8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd30c8",
      "DATA",
      [
        "storage",
        "01127c80",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e18.md#insn-00bd2e38) · [`00bd2e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e18.md#insn-00bd2e34) · [`00bd2e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e18.md#insn-00bd2e40)
- 新版 [`00bd30bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30bc) · [`00bd30b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30b8) · [`00bd30c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd309c.md#insn-00bd30c4)

~~~diff
- 00bd2e38 ["INT_ADD", "register:40f0:8", ["const:bd2e38:8", "const:4:8"]]
- 00bd2e38 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd30bc ["INT_ADD", "register:40f0:8", ["const:bd30bc:8", "const:4:8"]]
+ 00bd30bc ["CALL", null, ["callee:00c5c330:8"]]
- 00bd2e38 bytes 9a240294
+ 00bd30bc bytes 9d240294
- 00bd2e34 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd2e34 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2e34 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd2e34 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd30b8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd30b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd30b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd30b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd2e34 bytes 00681891
+ 00bd30b8 bytes 003c1691
- 00bd2e40 ["COPY", "tmp:0:8", ["const:a00:8"]]
- 00bd2e40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2e40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd2e40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd30c4 ["COPY", "tmp:0:8", ["const:c80:8"]]
+ 00bd30c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd30c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd30c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd2e40 bytes 08012891
+ 00bd30c4 bytes 08013291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-757921609b6c6eefe06965590483b5b1"></a>

### [`00bd2e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e54.md) → [`00bd30d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md) _ZN8firebase4auth22invalid_user_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3104",
      "incomplete_value": true,
      "site": "00bd3104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e80",
      "incomplete_value": true,
      "site": "00bd2e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd30ec",
      "incomplete_value": true,
      "site": "00bd30ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e68",
      "incomplete_value": true,
      "site": "00bd2e68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2e68"
      ],
      [
        "FALL_THROUGH",
        "00bd30ec"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd30ec",
      "incomplete_value": true,
      "site": "00bd3104",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2e68",
      "incomplete_value": true,
      "site": "00bd2e80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd30e8",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3104",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd30e8",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3104",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e54.md#insn-00bd2e80) · [`00bd2e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e54.md#insn-00bd2e64) · [`00bd2e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e54.md#insn-00bd2e78)
- 新版 [`00bd3104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd3104) · [`00bd30e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd30e8) · [`00bd30fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd30d8.md#insn-00bd30fc)

~~~diff
- 00bd2e80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2e80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3104 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd3104 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2e80 bytes 600605f9
+ 00bd3104 bytes 604606f9
- 00bd2e64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2e64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd30e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd30e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2e64 bytes 680645f9
+ 00bd30e8 bytes 684646f9
- 00bd2e78 ["INT_ADD", "register:40f0:8", ["const:bd2e78:8", "const:4:8"]]
- 00bd2e78 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd30fc ["INT_ADD", "register:40f0:8", ["const:bd30fc:8", "const:4:8"]]
+ 00bd30fc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2e78 bytes 4e240294
+ 00bd30fc bytes 51240294
~~~


<a id="compare-96a136995877ae9d9ffb874d629c2c71"></a>

### [`00bd2e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e94.md) → [`00bd3118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md) _ZN8firebase4auth22invalid_user_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3144",
      "incomplete_value": true,
      "site": "00bd3144",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ec0",
      "incomplete_value": true,
      "site": "00bd2ec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd312c",
      "incomplete_value": true,
      "site": "00bd312c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ea8",
      "incomplete_value": true,
      "site": "00bd2ea8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2ea8"
      ],
      [
        "FALL_THROUGH",
        "00bd312c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd312c",
      "incomplete_value": true,
      "site": "00bd3144",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ea8",
      "incomplete_value": true,
      "site": "00bd2ec0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3128",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3144",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3128",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3144",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e94.md#insn-00bd2ec0) · [`00bd2ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e94.md#insn-00bd2ea4) · [`00bd2eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2e94.md#insn-00bd2eb8)
- 新版 [`00bd3144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd3144) · [`00bd3128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd3128) · [`00bd313c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3118.md#insn-00bd313c)

~~~diff
- 00bd2ec0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2ec0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3144 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd3144 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2ec0 bytes 600605f9
+ 00bd3144 bytes 604606f9
- 00bd2ea4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2ea4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3128 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd3128 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2ea4 bytes 680645f9
+ 00bd3128 bytes 684646f9
- 00bd2eb8 ["INT_ADD", "register:40f0:8", ["const:bd2eb8:8", "const:4:8"]]
- 00bd2eb8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd313c ["INT_ADD", "register:40f0:8", ["const:bd313c:8", "const:4:8"]]
+ 00bd313c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2eb8 bytes 3e240294
+ 00bd313c bytes 41240294
~~~


<a id="compare-3d6c1dd56ad79df10421ac4fec6a572f"></a>

### [`00bd2ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ed4.md) → [`00bd3158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md) _ZN8firebase4auth22invalid_user_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3188",
      "incomplete_value": true,
      "site": "00bd3188",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2f04",
      "incomplete_value": true,
      "site": "00bd2f04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd316c",
      "incomplete_value": true,
      "site": "00bd316c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ee8",
      "incomplete_value": true,
      "site": "00bd2ee8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2ee8"
      ],
      [
        "FALL_THROUGH",
        "00bd316c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd316c",
      "incomplete_value": true,
      "site": "00bd3188",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2ee8",
      "incomplete_value": true,
      "site": "00bd2f04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3168",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3188",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3168",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3188",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ed4.md#insn-00bd2f04) · [`00bd2ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ed4.md#insn-00bd2ee4) · [`00bd2efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2ed4.md#insn-00bd2efc)
- 新版 [`00bd3188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3188) · [`00bd3168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3168) · [`00bd3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3158.md#insn-00bd3180)

~~~diff
- 00bd2f04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2f04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3188 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd3188 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2f04 bytes 600605f9
+ 00bd3188 bytes 604606f9
- 00bd2ee4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2ee4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3168 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd3168 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2ee4 bytes 680645f9
+ 00bd3168 bytes 684646f9
- 00bd2efc ["INT_ADD", "register:40f0:8", ["const:bd2efc:8", "const:4:8"]]
- 00bd2efc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3180 ["INT_ADD", "register:40f0:8", ["const:bd3180:8", "const:4:8"]]
+ 00bd3180 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2efc bytes 2d240294
+ 00bd3180 bytes 30240294
~~~


<a id="compare-7eabcc136fc3246b4c11588f0657ed4c"></a>

### [`00bd2f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f18.md) → [`00bd319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md) _ZN8firebase4auth22invalid_user_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd31cc",
      "incomplete_value": true,
      "site": "00bd31cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2f48",
      "incomplete_value": true,
      "site": "00bd2f48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd31b0",
      "incomplete_value": true,
      "site": "00bd31b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2f2c",
      "incomplete_value": true,
      "site": "00bd2f2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd2f2c"
      ],
      [
        "FALL_THROUGH",
        "00bd31b0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd31b0",
      "incomplete_value": true,
      "site": "00bd31cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2f2c",
      "incomplete_value": true,
      "site": "00bd2f48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd31ac",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd31cc",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd31ac",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd31cc",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f18.md#insn-00bd2f48) · [`00bd2f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f18.md#insn-00bd2f28) · [`00bd2f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f18.md#insn-00bd2f40)
- 新版 [`00bd31cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31cc) · [`00bd31ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31ac) · [`00bd31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd319c.md#insn-00bd31c4)

~~~diff
- 00bd2f48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2f48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd31cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd31cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd2f48 bytes 600605f9
+ 00bd31cc bytes 604606f9
- 00bd2f28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a08:8"]]
- 00bd2f28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd31ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c88:8"]]
+ 00bd31ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd2f28 bytes 680645f9
+ 00bd31ac bytes 684646f9
- 00bd2f40 ["INT_ADD", "register:40f0:8", ["const:bd2f40:8", "const:4:8"]]
- 00bd2f40 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd31c4 ["INT_ADD", "register:40f0:8", ["const:bd31c4:8", "const:4:8"]]
+ 00bd31c4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd2f40 bytes 1c240294
+ 00bd31c4 bytes 1f240294
~~~


<a id="compare-dc71e891f2b8b543fb027fd82684004e"></a>

### [`00bd2f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f68.md) → [`00bd31ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd31ec.md) _ZN8firebase4auth22invalid_user_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3244",
      "incomplete_value": true,
      "site": "00bd3244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2fc0",
      "incomplete_value": true,
      "site": "00bd2fc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3220",
      "incomplete_value": true,
      "site": "00bd322c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2f9c",
      "incomplete_value": true,
      "site": "00bd2fa8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:a08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3200",
      "READ",
      [
        "storage",
        "01127a10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3220",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3244",
      "WRITE",
      [
        "storage",
        "01127a10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3200",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3220",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3244",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f68.md#insn-00bd2fa8) · [`00bd2fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f68.md#insn-00bd2fc0) · [`00bd2f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2f68.md#insn-00bd2f7c)
- 新版 [`00bd322c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd31ec.md#insn-00bd322c) · [`00bd3244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd31ec.md#insn-00bd3244) · [`00bd3200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd31ec.md#insn-00bd3200)

~~~diff
- 00bd2fa8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd2fa8 ["INT_ADD", "register:40f0:8", ["const:bd2fa8:8", "const:4:8"]]
- 00bd2fa8 ["CALLIND", null, ["register:0:8"]]
+ 00bd322c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd322c ["INT_ADD", "register:40f0:8", ["const:bd322c:8", "const:4:8"]]
+ 00bd322c ["CALLIND", null, ["register:0:8"]]
- 00bd2fa8 bytes 00013fd6
+ 00bd322c bytes 00013fd6
- 00bd2fc0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd2fc0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a10:8"]]
- 00bd2fc0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd3244 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd3244 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c90:8"]]
+ 00bd3244 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd2fc0 bytes a0422839
+ 00bd3244 bytes a0423239
- 00bd2f7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a10:8"]]
- 00bd2f7c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd2f7c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd3200 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c90:8"]]
+ 00bd3200 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3200 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd2f7c bytes a8426839
+ 00bd3200 bytes a8427239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ef26140acca630d5968f5c8bf14b9d0"></a>

### [`00bd2fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2fd4.md) → [`00bd3258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md) _ZN8firebase4auth22invalid_user_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3294",
      "incomplete_value": true,
      "site": "00bd3294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3010",
      "incomplete_value": true,
      "site": "00bd3010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd32b4",
      "incomplete_value": true,
      "site": "00bd32b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3030",
      "incomplete_value": true,
      "site": "00bd3030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3270",
      "incomplete_value": true,
      "site": "00bd3270",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd2fec",
      "incomplete_value": true,
      "site": "00bd2fec",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd326c",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3278",
      "READ",
      [
        "storage",
        "01127a10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3294",
      "WRITE",
      [
        "storage",
        "01127a10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd326c",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3278",
      "READ",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3294",
      "WRITE",
      [
        "storage",
        "01127c90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2fd4.md#insn-00bd3010) · [`00bd302c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2fd4.md#insn-00bd302c) · [`00bd3030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd2/00bd2fd4.md#insn-00bd3030)
- 新版 [`00bd3294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd3294) · [`00bd32b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd32b0) · [`00bd32b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3258.md#insn-00bd32b4)

~~~diff
- 00bd3010 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3010 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3010 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a10:8"]]
- 00bd3010 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd3294 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd3294 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd3294 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c90:8"]]
+ 00bd3294 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3010 bytes bf422839
+ 00bd3294 bytes bf423239
- 00bd302c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd302c ["INT_ADD", "register:40f0:8", ["const:bd302c:8", "const:4:8"]]
- 00bd302c ["CALLIND", null, ["register:0:8"]]
+ 00bd32b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd32b0 ["INT_ADD", "register:40f0:8", ["const:bd32b0:8", "const:4:8"]]
+ 00bd32b0 ["CALLIND", null, ["register:0:8"]]
- 00bd302c bytes 00013fd6
+ 00bd32b0 bytes 00013fd6
- 00bd3030 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
- 00bd3030 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3030 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd32b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00bd32b4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd32b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3030 bytes 9f0605f9
+ 00bd32b4 bytes 9f4606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7d1275776d17db5365631c922e7f8d3"></a>

### [`00bd3044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3044.md) → [`00bd32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md) _ZN8firebase4auth22invalid_user_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3308",
      "incomplete_value": true,
      "site": "00bd3308",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3084",
      "incomplete_value": true,
      "site": "00bd3084",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd32e4",
      "incomplete_value": true,
      "site": "00bd32e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3060",
      "incomplete_value": true,
      "site": "00bd3060",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd3060"
      ],
      [
        "FALL_THROUGH",
        "00bd32e4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd32e4",
      "incomplete_value": true,
      "site": "00bd3308",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3060",
      "incomplete_value": true,
      "site": "00bd3084",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd32dc",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3308",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3320",
      "PARAM",
      [
        "storage",
        "01127a18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd32dc",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3308",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3320",
      "PARAM",
      [
        "storage",
        "01127c98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3044.md#insn-00bd3084) · [`00bd3058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3044.md#insn-00bd3058) · [`00bd307c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3044.md#insn-00bd307c)
- 新版 [`00bd3308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd3308) · [`00bd32dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd32dc) · [`00bd3300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd32c8.md#insn-00bd3300)

~~~diff
- 00bd3084 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
- 00bd3084 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3308 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00bd3308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3084 bytes 800605f9
+ 00bd3308 bytes 804606f9
- 00bd3058 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
- 00bd3058 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd32dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00bd32dc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3058 bytes 810645f9
+ 00bd32dc bytes 814646f9
- 00bd307c ["INT_ADD", "register:40f0:8", ["const:bd307c:8", "const:4:8"]]
- 00bd307c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3300 ["INT_ADD", "register:40f0:8", ["const:bd3300:8", "const:4:8"]]
+ 00bd3300 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd307c bytes cd230294
+ 00bd3300 bytes d0230294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c58348e34d3e0c225ca1c324649c667f"></a>

### [`00bd30b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30b4.md) → [`00bd3338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md) _ZN8firebase4auth22invalid_user_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3354",
      "incomplete_value": false,
      "site": "00bd3358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd30d0",
      "incomplete_value": false,
      "site": "00bd30d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd3364",
      "incomplete_value": true,
      "site": "00bd3370",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd30e0",
      "incomplete_value": true,
      "site": "00bd30ec",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3354",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd3364",
      "DATA",
      [
        "storage",
        "01127a18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3354",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd3364",
      "DATA",
      [
        "storage",
        "01127c98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd30d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30b4.md#insn-00bd30d4) · [`00bd30d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30b4.md#insn-00bd30d0) · [`00bd30dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30b4.md#insn-00bd30dc)
- 新版 [`00bd3358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3358) · [`00bd3354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3354) · [`00bd3360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3338.md#insn-00bd3360)

~~~diff
- 00bd30d4 ["INT_ADD", "register:40f0:8", ["const:bd30d4:8", "const:4:8"]]
- 00bd30d4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3358 ["INT_ADD", "register:40f0:8", ["const:bd3358:8", "const:4:8"]]
+ 00bd3358 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd30d4 bytes f3230294
+ 00bd3358 bytes f6230294
- 00bd30d0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd30d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd30d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd30d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3354 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd3354 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3354 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3354 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd30d0 bytes 008c1191
+ 00bd3354 bytes 00600f91
- 00bd30dc ["COPY", "tmp:0:8", ["const:a18:8"]]
- 00bd30dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd30dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd30dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3360 ["COPY", "tmp:0:8", ["const:c98:8"]]
+ 00bd3360 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3360 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3360 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd30dc bytes 08612891
+ 00bd3360 bytes 08613291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54b55159f5585a3a2b5dfc5336fceeb2"></a>

### [`00bd30f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30f0.md) → [`00bd3374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md) _ZN8firebase4auth22invalid_user_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd33b4",
      "incomplete_value": true,
      "site": "00bd33b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3130",
      "incomplete_value": true,
      "site": "00bd3130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3390",
      "incomplete_value": true,
      "site": "00bd3390",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd310c",
      "incomplete_value": true,
      "site": "00bd310c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd310c"
      ],
      [
        "FALL_THROUGH",
        "00bd3390"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3390",
      "incomplete_value": true,
      "site": "00bd33b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd310c",
      "incomplete_value": true,
      "site": "00bd3130",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3388",
      "READ",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd33b4",
      "WRITE",
      [
        "storage",
        "01127a08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd33cc",
      "PARAM",
      [
        "storage",
        "01127a20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3388",
      "READ",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd33b4",
      "WRITE",
      [
        "storage",
        "01127c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd33cc",
      "PARAM",
      [
        "storage",
        "01127ca0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30f0.md#insn-00bd3130) · [`00bd3104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30f0.md#insn-00bd3104) · [`00bd3128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd30f0.md#insn-00bd3128)
- 新版 [`00bd33b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd33b4) · [`00bd3388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd3388) · [`00bd33ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3374.md#insn-00bd33ac)

~~~diff
- 00bd3130 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
- 00bd3130 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd33b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00bd33b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3130 bytes 800605f9
+ 00bd33b4 bytes 804606f9
- 00bd3104 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a08:8"]]
- 00bd3104 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3388 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00bd3388 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3104 bytes 810645f9
+ 00bd3388 bytes 814646f9
- 00bd3128 ["INT_ADD", "register:40f0:8", ["const:bd3128:8", "const:4:8"]]
- 00bd3128 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd33ac ["INT_ADD", "register:40f0:8", ["const:bd33ac:8", "const:4:8"]]
+ 00bd33ac ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3128 bytes a2230294
+ 00bd33ac bytes a5230294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a22ee20f886d68b1bb317030639efbf"></a>

### [`00bd3160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3160.md) → [`00bd33e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md) _ZN8firebase4auth22invalid_user_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3400",
      "incomplete_value": false,
      "site": "00bd3404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd317c",
      "incomplete_value": false,
      "site": "00bd3180",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd3410",
      "incomplete_value": true,
      "site": "00bd341c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd318c",
      "incomplete_value": true,
      "site": "00bd3198",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3400",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd3410",
      "DATA",
      [
        "storage",
        "01127a20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3400",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd3410",
      "DATA",
      [
        "storage",
        "01127ca0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3160.md#insn-00bd3180) · [`00bd317c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3160.md#insn-00bd317c) · [`00bd3188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3160.md#insn-00bd3188)
- 新版 [`00bd3404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd3404) · [`00bd3400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd3400) · [`00bd340c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd33e4.md#insn-00bd340c)

~~~diff
- 00bd3180 ["INT_ADD", "register:40f0:8", ["const:bd3180:8", "const:4:8"]]
- 00bd3180 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3404 ["INT_ADD", "register:40f0:8", ["const:bd3404:8", "const:4:8"]]
+ 00bd3404 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3180 bytes c8230294
+ 00bd3404 bytes cb230294
- 00bd317c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd317c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd317c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd317c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3400 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd3400 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3400 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3400 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd317c bytes 00681891
+ 00bd3400 bytes 003c1691
- 00bd3188 ["COPY", "tmp:0:8", ["const:a20:8"]]
- 00bd3188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd340c ["COPY", "tmp:0:8", ["const:ca0:8"]]
+ 00bd340c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd340c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd340c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3188 bytes 08812891
+ 00bd340c bytes 08813291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31b217a9e40ae23dc5f883d2cdc42a17"></a>

### [`00bd319c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd319c.md) → [`00bd3420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md) _ZN8firebase4auth31recent_login_required_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd344c",
      "incomplete_value": true,
      "site": "00bd344c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31c8",
      "incomplete_value": true,
      "site": "00bd31c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3434",
      "incomplete_value": true,
      "site": "00bd3434",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31b0",
      "incomplete_value": true,
      "site": "00bd31b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3440",
      "incomplete_value": false,
      "site": "00bd3444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31bc",
      "incomplete_value": false,
      "site": "00bd31c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3430",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3440",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd344c",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3430",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3440",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd344c",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd31c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd319c.md#insn-00bd31c0) · [`00bd31c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd319c.md#insn-00bd31c8) · [`00bd31ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd319c.md#insn-00bd31ac)
- 新版 [`00bd3444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd3444) · [`00bd344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd344c) · [`00bd3430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3420.md#insn-00bd3430)

~~~diff
- 00bd31c0 ["INT_ADD", "register:40f0:8", ["const:bd31c0:8", "const:4:8"]]
- 00bd31c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3444 ["INT_ADD", "register:40f0:8", ["const:bd3444:8", "const:4:8"]]
+ 00bd3444 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd31c0 bytes 7c230294
+ 00bd3444 bytes 7f230294
- 00bd31c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd31c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd344c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd344c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd31c8 bytes 601605f9
+ 00bd344c bytes 605606f9
- 00bd31ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd31ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3430 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd3430 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd31ac bytes 681645f9
+ 00bd3430 bytes 685646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d515c69e799f362d6e5376edceea6705"></a>

### [`00bd31dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd31dc.md) → [`00bd3460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md) _ZN8firebase4auth31recent_login_required_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd348c",
      "incomplete_value": true,
      "site": "00bd348c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3208",
      "incomplete_value": true,
      "site": "00bd3208",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3474",
      "incomplete_value": true,
      "site": "00bd3474",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31f0",
      "incomplete_value": true,
      "site": "00bd31f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd347c",
      "incomplete_value": false,
      "site": "00bd3484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd31f8",
      "incomplete_value": false,
      "site": "00bd3200",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3470",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd347c",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd348c",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3470",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd347c",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd348c",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd31dc.md#insn-00bd3200) · [`00bd3208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd31dc.md#insn-00bd3208) · [`00bd31ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd31dc.md#insn-00bd31ec)
- 新版 [`00bd3484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd3484) · [`00bd348c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd348c) · [`00bd3470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3460.md#insn-00bd3470)

~~~diff
- 00bd3200 ["INT_ADD", "register:40f0:8", ["const:bd3200:8", "const:4:8"]]
- 00bd3200 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3484 ["INT_ADD", "register:40f0:8", ["const:bd3484:8", "const:4:8"]]
+ 00bd3484 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3200 bytes 6c230294
+ 00bd3484 bytes 6f230294
- 00bd3208 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd3208 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd348c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd348c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3208 bytes 601605f9
+ 00bd348c bytes 605606f9
- 00bd31ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd31ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3470 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd3470 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd31ec bytes 681645f9
+ 00bd3470 bytes 685646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d944013a0dc359c3f31552885374b79"></a>

### [`00bd321c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd321c.md) → [`00bd34a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md) _ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd34d0",
      "incomplete_value": true,
      "site": "00bd34d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd324c",
      "incomplete_value": true,
      "site": "00bd324c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd34b4",
      "incomplete_value": true,
      "site": "00bd34b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3230",
      "incomplete_value": true,
      "site": "00bd3230",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd34c0",
      "incomplete_value": false,
      "site": "00bd34c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd323c",
      "incomplete_value": false,
      "site": "00bd3244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd34b0",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd34c0",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd34d0",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd34b0",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd34c0",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd34d0",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd321c.md#insn-00bd3244) · [`00bd324c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd321c.md#insn-00bd324c) · [`00bd322c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd321c.md#insn-00bd322c)
- 新版 [`00bd34c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34c8) · [`00bd34d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34d0) · [`00bd34b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34a0.md#insn-00bd34b0)

~~~diff
- 00bd3244 ["INT_ADD", "register:40f0:8", ["const:bd3244:8", "const:4:8"]]
- 00bd3244 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd34c8 ["INT_ADD", "register:40f0:8", ["const:bd34c8:8", "const:4:8"]]
+ 00bd34c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3244 bytes 5b230294
+ 00bd34c8 bytes 5e230294
- 00bd324c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd324c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd34d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd34d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd324c bytes 601605f9
+ 00bd34d0 bytes 605606f9
- 00bd322c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd322c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd34b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd34b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd322c bytes 681645f9
+ 00bd34b0 bytes 685646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee162bc6a3fd5c3d46e6030ecfcfd127"></a>

### [`00bd3260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3260.md) → [`00bd34e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md) _ZN8firebase4auth31recent_login_required_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3514",
      "incomplete_value": true,
      "site": "00bd3514",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3290",
      "incomplete_value": true,
      "site": "00bd3290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd34f8",
      "incomplete_value": true,
      "site": "00bd34f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3274",
      "incomplete_value": true,
      "site": "00bd3274",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3500",
      "incomplete_value": false,
      "site": "00bd350c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd327c",
      "incomplete_value": false,
      "site": "00bd3288",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd34f4",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3500",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd3514",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd34f4",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3500",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd3514",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3260.md#insn-00bd3288) · [`00bd3290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3260.md#insn-00bd3290) · [`00bd3270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3260.md#insn-00bd3270)
- 新版 [`00bd350c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd350c) · [`00bd3514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd3514) · [`00bd34f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd34e4.md#insn-00bd34f4)

~~~diff
- 00bd3288 ["INT_ADD", "register:40f0:8", ["const:bd3288:8", "const:4:8"]]
- 00bd3288 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd350c ["INT_ADD", "register:40f0:8", ["const:bd350c:8", "const:4:8"]]
+ 00bd350c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3288 bytes 4a230294
+ 00bd350c bytes 4d230294
- 00bd3290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd3290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3514 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd3514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3290 bytes 601605f9
+ 00bd3514 bytes 605606f9
- 00bd3270 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a28:8"]]
- 00bd3270 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd34f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca8:8"]]
+ 00bd34f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3270 bytes 681645f9
+ 00bd34f4 bytes 685646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02aa2cb5c26ed4a51db6fb5085c0f884"></a>

### [`00bd32b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd32b0.md) → [`00bd3534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3534.md) _ZN8firebase4auth31recent_login_required_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd358c",
      "incomplete_value": true,
      "site": "00bd358c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3308",
      "incomplete_value": true,
      "site": "00bd3308",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3568",
      "incomplete_value": true,
      "site": "00bd3574",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd32e4",
      "incomplete_value": true,
      "site": "00bd32f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:a28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3548",
      "READ",
      [
        "storage",
        "01127a30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3568",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd358c",
      "WRITE",
      [
        "storage",
        "01127a30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3548",
      "READ",
      [
        "storage",
        "01127cb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3568",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd358c",
      "WRITE",
      [
        "storage",
        "01127cb0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd32f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd32b0.md#insn-00bd32f0) · [`00bd3308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd32b0.md#insn-00bd3308) · [`00bd32c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd32b0.md#insn-00bd32c4)
- 新版 [`00bd3574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3534.md#insn-00bd3574) · [`00bd358c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3534.md#insn-00bd358c) · [`00bd3548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3534.md#insn-00bd3548)

~~~diff
- 00bd32f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd32f0 ["INT_ADD", "register:40f0:8", ["const:bd32f0:8", "const:4:8"]]
- 00bd32f0 ["CALLIND", null, ["register:0:8"]]
+ 00bd3574 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3574 ["INT_ADD", "register:40f0:8", ["const:bd3574:8", "const:4:8"]]
+ 00bd3574 ["CALLIND", null, ["register:0:8"]]
- 00bd32f0 bytes 00013fd6
+ 00bd3574 bytes 00013fd6
- 00bd3308 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3308 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a30:8"]]
- 00bd3308 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd358c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd358c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cb0:8"]]
+ 00bd358c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3308 bytes a0c22839
+ 00bd358c bytes a0c23239
- 00bd32c4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a30:8"]]
- 00bd32c4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd32c4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd3548 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cb0:8"]]
+ 00bd3548 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3548 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd32c4 bytes a8c26839
+ 00bd3548 bytes a8c27239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85ae76f5ea21a1ef51459f75a4ecdf89"></a>

### [`00bd331c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd331c.md) → [`00bd35a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md) _ZN8firebase4auth31recent_login_required_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd35dc",
      "incomplete_value": true,
      "site": "00bd35dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3358",
      "incomplete_value": true,
      "site": "00bd3358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd35fc",
      "incomplete_value": true,
      "site": "00bd35fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3378",
      "incomplete_value": true,
      "site": "00bd3378",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd35b8",
      "incomplete_value": true,
      "site": "00bd35b8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3334",
      "incomplete_value": true,
      "site": "00bd3334",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd35b4",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd35c0",
      "READ",
      [
        "storage",
        "01127a30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd35dc",
      "WRITE",
      [
        "storage",
        "01127a30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd35b4",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd35c0",
      "READ",
      [
        "storage",
        "01127cb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd35dc",
      "WRITE",
      [
        "storage",
        "01127cb0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd331c.md#insn-00bd3358) · [`00bd3374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd331c.md#insn-00bd3374) · [`00bd3378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd331c.md#insn-00bd3378)
- 新版 [`00bd35dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35dc) · [`00bd35f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35f8) · [`00bd35fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd35a0.md#insn-00bd35fc)

~~~diff
- 00bd3358 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3358 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3358 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a30:8"]]
- 00bd3358 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd35dc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd35dc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd35dc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cb0:8"]]
+ 00bd35dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3358 bytes bfc22839
+ 00bd35dc bytes bfc23239
- 00bd3374 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3374 ["INT_ADD", "register:40f0:8", ["const:bd3374:8", "const:4:8"]]
- 00bd3374 ["CALLIND", null, ["register:0:8"]]
+ 00bd35f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd35f8 ["INT_ADD", "register:40f0:8", ["const:bd35f8:8", "const:4:8"]]
+ 00bd35f8 ["CALLIND", null, ["register:0:8"]]
- 00bd3374 bytes 00013fd6
+ 00bd35f8 bytes 00013fd6
- 00bd3378 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a28:8"]]
- 00bd3378 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3378 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd35fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00bd35fc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd35fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3378 bytes 9f1605f9
+ 00bd35fc bytes 9f5606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b60ce906b406e465a9fc4681cd78155c"></a>

### [`00bd338c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd338c.md) → [`00bd3610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md) _ZN8firebase4auth31recent_login_required_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3650",
      "incomplete_value": true,
      "site": "00bd3650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd33cc",
      "incomplete_value": true,
      "site": "00bd33cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd362c",
      "incomplete_value": true,
      "site": "00bd362c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd33a8",
      "incomplete_value": true,
      "site": "00bd33a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3634",
      "incomplete_value": false,
      "site": "00bd3648",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd33b0",
      "incomplete_value": false,
      "site": "00bd33c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3624",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3634",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd3650",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3624",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3634",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd3650",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd33c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd338c.md#insn-00bd33c4) · [`00bd33cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd338c.md#insn-00bd33cc) · [`00bd33a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd338c.md#insn-00bd33a0)
- 新版 [`00bd3648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd3648) · [`00bd3650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd3650) · [`00bd3624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3610.md#insn-00bd3624)

~~~diff
- 00bd33c4 ["INT_ADD", "register:40f0:8", ["const:bd33c4:8", "const:4:8"]]
- 00bd33c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3648 ["INT_ADD", "register:40f0:8", ["const:bd3648:8", "const:4:8"]]
+ 00bd3648 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd33c4 bytes fb220294
+ 00bd3648 bytes fe220294
- 00bd33cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a28:8"]]
- 00bd33cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3650 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00bd3650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd33cc bytes 801605f9
+ 00bd3650 bytes 805606f9
- 00bd33a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a28:8"]]
- 00bd33a0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3624 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00bd3624 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd33a0 bytes 811645f9
+ 00bd3624 bytes 815646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b4abb5b437115fc0f60ce31987a1b7c"></a>

### [`00bd33fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd33fc.md) → [`00bd3680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md) _ZN8firebase4auth31recent_login_required_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd369c",
      "incomplete_value": false,
      "site": "00bd36a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3418",
      "incomplete_value": false,
      "site": "00bd341c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd36ac",
      "incomplete_value": true,
      "site": "00bd36b8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3428",
      "incomplete_value": true,
      "site": "00bd3434",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd369c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd36ac",
      "DATA",
      [
        "storage",
        "01127a38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd369c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd36ac",
      "DATA",
      [
        "storage",
        "01127cb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd341c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd33fc.md#insn-00bd341c) · [`00bd3418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd33fc.md#insn-00bd3418) · [`00bd3424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd33fc.md#insn-00bd3424)
- 新版 [`00bd36a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd36a0) · [`00bd369c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd369c) · [`00bd36a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3680.md#insn-00bd36a8)

~~~diff
- 00bd341c ["INT_ADD", "register:40f0:8", ["const:bd341c:8", "const:4:8"]]
- 00bd341c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd36a0 ["INT_ADD", "register:40f0:8", ["const:bd36a0:8", "const:4:8"]]
+ 00bd36a0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd341c bytes 21230294
+ 00bd36a0 bytes 24230294
- 00bd3418 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd3418 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3418 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3418 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd369c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd369c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd369c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd369c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3418 bytes 008c1191
+ 00bd369c bytes 00600f91
- 00bd3424 ["COPY", "tmp:0:8", ["const:a38:8"]]
- 00bd3424 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3424 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3424 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd36a8 ["COPY", "tmp:0:8", ["const:cb8:8"]]
+ 00bd36a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd36a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd36a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3424 bytes 08e12891
+ 00bd36a8 bytes 08e13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6148951a10d979471cb80a5c0459a8a8"></a>

### [`00bd3438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3438.md) → [`00bd36bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md) _ZN8firebase4auth31recent_login_required_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd36fc",
      "incomplete_value": true,
      "site": "00bd36fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3478",
      "incomplete_value": true,
      "site": "00bd3478",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd36d8",
      "incomplete_value": true,
      "site": "00bd36d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3454",
      "incomplete_value": true,
      "site": "00bd3454",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd36e0",
      "incomplete_value": false,
      "site": "00bd36f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:127:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd345c",
      "incomplete_value": false,
      "site": "00bd3470",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:1ca:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd36d0",
      "READ",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd36e0",
      "PARAM",
      [
        "storage",
        "002bc1ca",
        null,
        "string"
      ]
    ],
    [
      "00bd36fc",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd36d0",
      "READ",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd36e0",
      "PARAM",
      [
        "storage",
        "002bc127",
        null,
        "string"
      ]
    ],
    [
      "00bd36fc",
      "WRITE",
      [
        "storage",
        "01127ca8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3438.md#insn-00bd3470) · [`00bd3478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3438.md#insn-00bd3478) · [`00bd344c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3438.md#insn-00bd344c)
- 新版 [`00bd36f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36f4) · [`00bd36fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36fc) · [`00bd36d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd36bc.md#insn-00bd36d0)

~~~diff
- 00bd3470 ["INT_ADD", "register:40f0:8", ["const:bd3470:8", "const:4:8"]]
- 00bd3470 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd36f4 ["INT_ADD", "register:40f0:8", ["const:bd36f4:8", "const:4:8"]]
+ 00bd36f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3470 bytes d0220294
+ 00bd36f4 bytes d3220294
- 00bd3478 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a28:8"]]
- 00bd3478 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd36fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00bd36fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3478 bytes 801605f9
+ 00bd36fc bytes 805606f9
- 00bd344c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a28:8"]]
- 00bd344c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd36d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00bd36d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd344c bytes 811645f9
+ 00bd36d0 bytes 815646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c5ff34a94ceba2f887282450e0cc49f"></a>

### [`00bd34a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34a8.md) → [`00bd372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md) _ZN8firebase4auth31recent_login_required_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3748",
      "incomplete_value": false,
      "site": "00bd374c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:58f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd34c4",
      "incomplete_value": false,
      "site": "00bd34c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:61a:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd3758",
      "incomplete_value": true,
      "site": "00bd3764",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd34d4",
      "incomplete_value": true,
      "site": "00bd34e0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3748",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd3758",
      "DATA",
      [
        "storage",
        "01127a40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3748",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd3758",
      "DATA",
      [
        "storage",
        "01127cc0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd34c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34a8.md#insn-00bd34c8) · [`00bd34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34a8.md#insn-00bd34c4) · [`00bd34d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34a8.md#insn-00bd34d0)
- 新版 [`00bd374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd374c) · [`00bd3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd3748) · [`00bd3754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd372c.md#insn-00bd3754)

~~~diff
- 00bd34c8 ["INT_ADD", "register:40f0:8", ["const:bd34c8:8", "const:4:8"]]
- 00bd34c8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd374c ["INT_ADD", "register:40f0:8", ["const:bd374c:8", "const:4:8"]]
+ 00bd374c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd34c8 bytes f6220294
+ 00bd374c bytes f9220294
- 00bd34c4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd34c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd34c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd34c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3748 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd3748 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3748 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3748 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd34c4 bytes 00681891
+ 00bd3748 bytes 003c1691
- 00bd34d0 ["COPY", "tmp:0:8", ["const:a40:8"]]
- 00bd34d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd34d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd34d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3754 ["COPY", "tmp:0:8", ["const:cc0:8"]]
+ 00bd3754 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3754 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3754 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd34d0 bytes 08012991
+ 00bd3754 bytes 08013391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffad01296c2389377b0e7af7ac1ea06a"></a>

### [`00bd34e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34e4.md) → [`00bd3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md) _ZN8firebase4auth24user_collision_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allo

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3794",
      "incomplete_value": true,
      "site": "00bd3794",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3510",
      "incomplete_value": true,
      "site": "00bd3510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd377c",
      "incomplete_value": true,
      "site": "00bd377c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd34f8",
      "incomplete_value": true,
      "site": "00bd34f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3788",
      "incomplete_value": false,
      "site": "00bd378c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:cea:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3504",
      "incomplete_value": false,
      "site": "00bd3508",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:d75:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3778",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3788",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd3794",
      "WRITE",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3778",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3788",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd3794",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34e4.md#insn-00bd3508) · [`00bd3510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34e4.md#insn-00bd3510) · [`00bd34f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd34e4.md#insn-00bd34f4)
- 新版 [`00bd378c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd378c) · [`00bd3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd3794) · [`00bd3778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3768.md#insn-00bd3778)

~~~diff
- 00bd3508 ["INT_ADD", "register:40f0:8", ["const:bd3508:8", "const:4:8"]]
- 00bd3508 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd378c ["INT_ADD", "register:40f0:8", ["const:bd378c:8", "const:4:8"]]
+ 00bd378c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3508 bytes aa220294
+ 00bd378c bytes ad220294
- 00bd3510 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd3510 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3794 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd3794 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3510 bytes 602605f9
+ 00bd3794 bytes 606606f9
- 00bd34f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd34f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3778 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd3778 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd34f4 bytes 682645f9
+ 00bd3778 bytes 686646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ed0933025586649ed791d0ed783d07c"></a>

### [`00bd3524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3524.md) → [`00bd37a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md) _ZN8firebase4auth24user_collision_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allo

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd37d4",
      "incomplete_value": true,
      "site": "00bd37d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3550",
      "incomplete_value": true,
      "site": "00bd3550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd37bc",
      "incomplete_value": true,
      "site": "00bd37bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3538",
      "incomplete_value": true,
      "site": "00bd3538",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd3538"
      ],
      [
        "FALL_THROUGH",
        "00bd37bc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd37bc",
      "incomplete_value": true,
      "site": "00bd37d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3538",
      "incomplete_value": true,
      "site": "00bd3550",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd37b8",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd37c4",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd37d4",
      "WRITE",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd37b8",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd37c4",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd37d4",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3524.md#insn-00bd3550) · [`00bd3534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3524.md#insn-00bd3534) · [`00bd3540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3524.md#insn-00bd3540)
- 新版 [`00bd37d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37d4) · [`00bd37b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37b8) · [`00bd37c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37a8.md#insn-00bd37c4)

~~~diff
- 00bd3550 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd3550 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd37d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd37d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3550 bytes 602605f9
+ 00bd37d4 bytes 606606f9
- 00bd3534 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd3534 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd37b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd37b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3534 bytes 682645f9
+ 00bd37b8 bytes 686646f9
- 00bd3540 ["COPY", "tmp:0:8", ["const:d75:8"]]
- 00bd3540 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd3540 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd3540 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd37c4 ["COPY", "tmp:0:8", ["const:cea:8"]]
+ 00bd37c4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd37c4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd37c4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd3540 bytes 63d43591
+ 00bd37c4 bytes 63a83391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-299b18e6ebb127575457d54ae38a4efd"></a>

### [`00bd3564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3564.md) → [`00bd37e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37e8.md) _ZN8firebase4auth24user_collision_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3818",
      "incomplete_value": true,
      "site": "00bd3818",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3594",
      "incomplete_value": true,
      "site": "00bd3594",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd37fc",
      "incomplete_value": true,
      "site": "00bd37fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3578",
      "incomplete_value": true,
      "site": "00bd3578",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3808",
      "incomplete_value": false,
      "site": "00bd3810",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:cea:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3584",
      "incomplete_value": false,
      "site": "00bd358c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:d75:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd37f8",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3808",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd3818",
      "WRITE",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd37f8",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3808",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd3818",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd358c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3564.md#insn-00bd358c) · [`00bd3594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3564.md#insn-00bd3594) · [`00bd3574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3564.md#insn-00bd3574)
- 新版 [`00bd3810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37e8.md#insn-00bd3810) · [`00bd3818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37e8.md#insn-00bd3818) · [`00bd37f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd37e8.md#insn-00bd37f8)

~~~diff
- 00bd358c ["INT_ADD", "register:40f0:8", ["const:bd358c:8", "const:4:8"]]
- 00bd358c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3810 ["INT_ADD", "register:40f0:8", ["const:bd3810:8", "const:4:8"]]
+ 00bd3810 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd358c bytes 89220294
+ 00bd3810 bytes 8c220294
- 00bd3594 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd3594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3818 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd3818 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3594 bytes 602605f9
+ 00bd3818 bytes 606606f9
- 00bd3574 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd3574 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd37f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd37f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3574 bytes 682645f9
+ 00bd37f8 bytes 686646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34ccf29a6f9aaeb2f7c840f40b1f8112"></a>

### [`00bd35a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35a8.md) → [`00bd382c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md) _ZN8firebase4auth24user_collision_exception10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd385c",
      "incomplete_value": true,
      "site": "00bd385c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd35d8",
      "incomplete_value": true,
      "site": "00bd35d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3840",
      "incomplete_value": true,
      "site": "00bd3840",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd35bc",
      "incomplete_value": true,
      "site": "00bd35bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3848",
      "incomplete_value": false,
      "site": "00bd3854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:cea:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd35c4",
      "incomplete_value": false,
      "site": "00bd35d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:d75:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd383c",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3848",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd385c",
      "WRITE",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd383c",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3848",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd385c",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd35d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35a8.md#insn-00bd35d0) · [`00bd35d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35a8.md#insn-00bd35d8) · [`00bd35b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35a8.md#insn-00bd35b8)
- 新版 [`00bd3854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd3854) · [`00bd385c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd385c) · [`00bd383c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd382c.md#insn-00bd383c)

~~~diff
- 00bd35d0 ["INT_ADD", "register:40f0:8", ["const:bd35d0:8", "const:4:8"]]
- 00bd35d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3854 ["INT_ADD", "register:40f0:8", ["const:bd3854:8", "const:4:8"]]
+ 00bd3854 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd35d0 bytes 78220294
+ 00bd3854 bytes 7b220294
- 00bd35d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd35d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd385c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd385c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd35d8 bytes 602605f9
+ 00bd385c bytes 606606f9
- 00bd35b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a48:8"]]
- 00bd35b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd383c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc8:8"]]
+ 00bd383c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd35b8 bytes 682645f9
+ 00bd383c bytes 686646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4ea578912654e40b1a94e2c0e740846"></a>

### [`00bd35f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35f8.md) → [`00bd387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md) _ZN8firebase4auth24user_collision_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd38d4",
      "incomplete_value": true,
      "site": "00bd38d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3650",
      "incomplete_value": true,
      "site": "00bd3650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd38b0",
      "incomplete_value": true,
      "site": "00bd38bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:cc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd362c",
      "incomplete_value": true,
      "site": "00bd3638",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1127000:8"
              ],
              [
                "leaf",
                "const:a48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3890",
      "READ",
      [
        "storage",
        "01127a50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd38b0",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd38d4",
      "WRITE",
      [
        "storage",
        "01127a50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3890",
      "READ",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd38b0",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd38d4",
      "WRITE",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35f8.md#insn-00bd3638) · [`00bd3650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35f8.md#insn-00bd3650) · [`00bd360c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd35f8.md#insn-00bd360c)
- 新版 [`00bd38bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md#insn-00bd38bc) · [`00bd38d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md#insn-00bd38d4) · [`00bd3890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd387c.md#insn-00bd3890)

~~~diff
- 00bd3638 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3638 ["INT_ADD", "register:40f0:8", ["const:bd3638:8", "const:4:8"]]
- 00bd3638 ["CALLIND", null, ["register:0:8"]]
+ 00bd38bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd38bc ["INT_ADD", "register:40f0:8", ["const:bd38bc:8", "const:4:8"]]
+ 00bd38bc ["CALLIND", null, ["register:0:8"]]
- 00bd3638 bytes 00013fd6
+ 00bd38bc bytes 00013fd6
- 00bd3650 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3650 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a50:8"]]
- 00bd3650 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd38d4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd38d4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cd0:8"]]
+ 00bd38d4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3650 bytes a0422939
+ 00bd38d4 bytes a0423339
- 00bd360c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a50:8"]]
- 00bd360c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd360c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd3890 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cd0:8"]]
+ 00bd3890 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3890 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd360c bytes a8426939
+ 00bd3890 bytes a8427339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae985c72f10c8c6e435ef2e9c8d41bb9"></a>

### [`00bd3664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3664.md) → [`00bd38e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md) _ZN8firebase4auth24user_collision_exception12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3924",
      "incomplete_value": true,
      "site": "00bd3924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36a0",
      "incomplete_value": true,
      "site": "00bd36a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3944",
      "incomplete_value": true,
      "site": "00bd3944",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36c0",
      "incomplete_value": true,
      "site": "00bd36c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3900",
      "incomplete_value": true,
      "site": "00bd3900",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd367c",
      "incomplete_value": true,
      "site": "00bd367c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd38fc",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3908",
      "READ",
      [
        "storage",
        "01127a50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3924",
      "WRITE",
      [
        "storage",
        "01127a50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd38fc",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3908",
      "READ",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3924",
      "WRITE",
      [
        "storage",
        "01127cd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd36a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3664.md#insn-00bd36a0) · [`00bd36bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3664.md#insn-00bd36bc) · [`00bd36c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3664.md#insn-00bd36c0)
- 新版 [`00bd3924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd3924) · [`00bd3940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd3940) · [`00bd3944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd38e8.md#insn-00bd3944)

~~~diff
- 00bd36a0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd36a0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd36a0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a50:8"]]
- 00bd36a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd3924 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd3924 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd3924 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cd0:8"]]
+ 00bd3924 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd36a0 bytes bf422939
+ 00bd3924 bytes bf423339
- 00bd36bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd36bc ["INT_ADD", "register:40f0:8", ["const:bd36bc:8", "const:4:8"]]
- 00bd36bc ["CALLIND", null, ["register:0:8"]]
+ 00bd3940 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3940 ["INT_ADD", "register:40f0:8", ["const:bd3940:8", "const:4:8"]]
+ 00bd3940 ["CALLIND", null, ["register:0:8"]]
- 00bd36bc bytes 00013fd6
+ 00bd3940 bytes 00013fd6
- 00bd36c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a48:8"]]
- 00bd36c0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd36c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd3944 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
+ 00bd3944 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd3944 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd36c0 bytes 9f2605f9
+ 00bd3944 bytes 9f6606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f72dae6bad7284356d96dd826ba1b4a"></a>

### [`00bd36d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd36d4.md) → [`00bd3958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md) _ZN8firebase4auth24user_collision_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd3998",
      "incomplete_value": true,
      "site": "00bd3998",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3714",
      "incomplete_value": true,
      "site": "00bd3714",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:a48:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd3974",
      "incomplete_value": true,
      "site": "00bd3974",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36f0",
      "incomplete_value": true,
      "site": "00bd36f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd36f0"
      ],
      [
        "FALL_THROUGH",
        "00bd3974"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3974",
      "incomplete_value": true,
      "site": "00bd3998",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd36f0",
      "incomplete_value": true,
      "site": "00bd3714",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd396c",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd397c",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd3998",
      "WRITE",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd396c",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd397c",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd3998",
      "WRITE",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd36d4.md#insn-00bd3714) · [`00bd36e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd36d4.md#insn-00bd36e8) · [`00bd36f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd36d4.md#insn-00bd36f8)
- 新版 [`00bd3998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd3998) · [`00bd396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd396c) · [`00bd397c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3958.md#insn-00bd397c)

~~~diff
- 00bd3714 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a48:8"]]
- 00bd3714 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3998 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
+ 00bd3998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3714 bytes 802605f9
+ 00bd3998 bytes 806606f9
- 00bd36e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a48:8"]]
- 00bd36e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd396c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
+ 00bd396c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd36e8 bytes 812645f9
+ 00bd396c bytes 816646f9
- 00bd36f8 ["COPY", "tmp:0:8", ["const:d75:8"]]
- 00bd36f8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd36f8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd36f8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd397c ["COPY", "tmp:0:8", ["const:cea:8"]]
+ 00bd397c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd397c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd397c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd36f8 bytes 63d43591
+ 00bd397c bytes 63a83391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba7e7d5efb13dedc695137c5de76595e"></a>

### [`00bd3744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3744.md) → [`00bd39c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md) _ZN8firebase4auth24user_collision_exception11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd39e4",
      "incomplete_value": false,
      "site": "00bd39e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3760",
      "incomplete_value": false,
      "site": "00bd3764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:463:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd39f4",
      "incomplete_value": true,
      "site": "00bd3a00",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3770",
      "incomplete_value": true,
      "site": "00bd377c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd39e4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd39f4",
      "DATA",
      [
        "storage",
        "01127a58",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd39e4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd39f4",
      "DATA",
      [
        "storage",
        "01127cd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3744.md#insn-00bd3764) · [`00bd3760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3744.md#insn-00bd3760) · [`00bd376c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3744.md#insn-00bd376c)
- 新版 [`00bd39e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39e8) · [`00bd39e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39e4) · [`00bd39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd39c8.md#insn-00bd39f0)

~~~diff
- 00bd3764 ["INT_ADD", "register:40f0:8", ["const:bd3764:8", "const:4:8"]]
- 00bd3764 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd39e8 ["INT_ADD", "register:40f0:8", ["const:bd39e8:8", "const:4:8"]]
+ 00bd39e8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3764 bytes 4f220294
+ 00bd39e8 bytes 52220294
- 00bd3760 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd3760 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3760 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3760 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd39e4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd39e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd39e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd39e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3760 bytes 008c1191
+ 00bd39e4 bytes 00600f91
- 00bd376c ["COPY", "tmp:0:8", ["const:a58:8"]]
- 00bd376c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd376c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd376c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd39f0 ["COPY", "tmp:0:8", ["const:cd8:8"]]
+ 00bd39f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd39f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd39f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd376c bytes 08612991
+ 00bd39f0 bytes 08613391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

