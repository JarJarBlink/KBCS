# v16.0.3 → v16.0.4 · 最優先の変更候補 (81)

[一覧の目次](README.md)

<a id="compare-9683536a673facf4cd4c08439973b87d"></a>

### [`00bd3780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3780.md) → [`00bd3a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md) _ZN8firebase4auth24user_collision_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd3a44",
      "incomplete_value": true,
      "site": "00bd3a44",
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
      "definition_site": "00bd37c0",
      "incomplete_value": true,
      "site": "00bd37c0",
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
      "definition_site": "00bd3a20",
      "incomplete_value": true,
      "site": "00bd3a20",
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
      "definition_site": "00bd379c",
      "incomplete_value": true,
      "site": "00bd379c",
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
      "definition_site": "00bd3a28",
      "incomplete_value": false,
      "site": "00bd3a3c",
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
      "definition_site": "00bd37a4",
      "incomplete_value": false,
      "site": "00bd37b8",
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
      "00bd3a18",
      "READ",
      [
        "storage",
        "01127a48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3a28",
      "PARAM",
      [
        "storage",
        "002a2d75",
        null,
        "string"
      ]
    ],
    [
      "00bd3a44",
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
      "00bd3a18",
      "READ",
      [
        "storage",
        "01127cc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3a28",
      "PARAM",
      [
        "storage",
        "002a2cea",
        null,
        "string"
      ]
    ],
    [
      "00bd3a44",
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

- 旧版 [`00bd37b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3780.md#insn-00bd37b8) · [`00bd37c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3780.md#insn-00bd37c0) · [`00bd3794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3780.md#insn-00bd3794)
- 新版 [`00bd3a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a3c) · [`00bd3a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a44) · [`00bd3a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a04.md#insn-00bd3a18)

~~~diff
- 00bd37b8 ["INT_ADD", "register:40f0:8", ["const:bd37b8:8", "const:4:8"]]
- 00bd37b8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3a3c ["INT_ADD", "register:40f0:8", ["const:bd3a3c:8", "const:4:8"]]
+ 00bd3a3c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd37b8 bytes fe210294
+ 00bd3a3c bytes 01220294
- 00bd37c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a48:8"]]
- 00bd37c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3a44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
+ 00bd3a44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd37c0 bytes 802605f9
+ 00bd3a44 bytes 806606f9
- 00bd3794 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a48:8"]]
- 00bd3794 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3a18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc8:8"]]
+ 00bd3a18 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3794 bytes 812645f9
+ 00bd3a18 bytes 816646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-675e0d2fdcef102533557e11ed3029b8"></a>

### [`00bd37f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd37f0.md) → [`00bd3a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md) _ZN8firebase4auth24user_collision_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd3a90",
      "incomplete_value": false,
      "site": "00bd3a94",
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
      "definition_site": "00bd380c",
      "incomplete_value": false,
      "site": "00bd3810",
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
      "definition_site": "00bd3aa0",
      "incomplete_value": true,
      "site": "00bd3aac",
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
      "definition_site": "00bd381c",
      "incomplete_value": true,
      "site": "00bd3828",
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
      "00bd3a90",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd3aa0",
      "DATA",
      [
        "storage",
        "01127a60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3a90",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd3aa0",
      "DATA",
      [
        "storage",
        "01127ce0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd37f0.md#insn-00bd3810) · [`00bd380c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd37f0.md#insn-00bd380c) · [`00bd3818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd37f0.md#insn-00bd3818)
- 新版 [`00bd3a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a94) · [`00bd3a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a90) · [`00bd3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3a74.md#insn-00bd3a9c)

~~~diff
- 00bd3810 ["INT_ADD", "register:40f0:8", ["const:bd3810:8", "const:4:8"]]
- 00bd3810 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3a94 ["INT_ADD", "register:40f0:8", ["const:bd3a94:8", "const:4:8"]]
+ 00bd3a94 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3810 bytes 24220294
+ 00bd3a94 bytes 27220294
- 00bd380c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd380c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd380c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd380c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3a90 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd3a90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3a90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3a90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd380c bytes 00681891
+ 00bd3a90 bytes 003c1691
- 00bd3818 ["COPY", "tmp:0:8", ["const:a60:8"]]
- 00bd3818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3a9c ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 00bd3a9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3a9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3a9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3818 bytes 08812991
+ 00bd3a9c bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e6dcd4c9fef38cb11d5af9f7d80f22e"></a>

### [`00bd382c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd382c.md) → [`00bd3ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md) _ZN8firebase4auth21android_web_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bd3adc",
      "incomplete_value": true,
      "site": "00bd3adc",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3858",
      "incomplete_value": true,
      "site": "00bd3858",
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
            "const:a68:8"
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
      "definition_site": "00bd3ac4",
      "incomplete_value": true,
      "site": "00bd3ac4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bd3840"
      ],
      [
        "FALL_THROUGH",
        "00bd3ac4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3ac4",
      "incomplete_value": true,
      "site": "00bd3adc",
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
      "definition_site": "00bd3840",
      "incomplete_value": true,
      "site": "00bd3858",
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
      "00bd3ac0",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3adc",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3ac0",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3adc",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd382c.md#insn-00bd3858) · [`00bd383c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd382c.md#insn-00bd383c) · [`00bd3850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd382c.md#insn-00bd3850)
- 新版 [`00bd3adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3adc) · [`00bd3ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3ac0) · [`00bd3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ab0.md#insn-00bd3ad4)

~~~diff
- 00bd3858 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd3858 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3adc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3adc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3858 bytes 603605f9
+ 00bd3adc bytes 607606f9
- 00bd383c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd383c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3ac0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3ac0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd383c bytes 683645f9
+ 00bd3ac0 bytes 687646f9
- 00bd3850 ["INT_ADD", "register:40f0:8", ["const:bd3850:8", "const:4:8"]]
- 00bd3850 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3ad4 ["INT_ADD", "register:40f0:8", ["const:bd3ad4:8", "const:4:8"]]
+ 00bd3ad4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3850 bytes d8210294
+ 00bd3ad4 bytes db210294
~~~


<a id="compare-1686ed599de4f2174204b561db4dcbd2"></a>

### [`00bd386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd386c.md) → [`00bd3af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md) _ZN8firebase4auth21android_web_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bd3b1c",
      "incomplete_value": true,
      "site": "00bd3b1c",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3898",
      "incomplete_value": true,
      "site": "00bd3898",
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
            "const:a68:8"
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
      "definition_site": "00bd3b04",
      "incomplete_value": true,
      "site": "00bd3b04",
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
      "definition_site": "00bd3880",
      "incomplete_value": true,
      "site": "00bd3880",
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
        "00bd3880"
      ],
      [
        "FALL_THROUGH",
        "00bd3b04"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3b04",
      "incomplete_value": true,
      "site": "00bd3b1c",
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
      "definition_site": "00bd3880",
      "incomplete_value": true,
      "site": "00bd3898",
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
      "00bd3b00",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3b1c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3b00",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3b1c",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd386c.md#insn-00bd3898) · [`00bd387c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd386c.md#insn-00bd387c) · [`00bd3890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd386c.md#insn-00bd3890)
- 新版 [`00bd3b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3b1c) · [`00bd3b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3b00) · [`00bd3b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3af0.md#insn-00bd3b14)

~~~diff
- 00bd3898 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd3898 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3b1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3b1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3898 bytes 603605f9
+ 00bd3b1c bytes 607606f9
- 00bd387c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd387c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3b00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3b00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd387c bytes 683645f9
+ 00bd3b00 bytes 687646f9
- 00bd3890 ["INT_ADD", "register:40f0:8", ["const:bd3890:8", "const:4:8"]]
- 00bd3890 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3b14 ["INT_ADD", "register:40f0:8", ["const:bd3b14:8", "const:4:8"]]
+ 00bd3b14 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3890 bytes c8210294
+ 00bd3b14 bytes cb210294
~~~


<a id="compare-2c7541adec4578d716b604416df076ee"></a>

### [`00bd38ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38ac.md) → [`00bd3b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md) _ZN8firebase4auth21android_web_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd3b60",
      "incomplete_value": true,
      "site": "00bd3b60",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd38dc",
      "incomplete_value": true,
      "site": "00bd38dc",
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
            "const:a68:8"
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
      "definition_site": "00bd3b44",
      "incomplete_value": true,
      "site": "00bd3b44",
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
      "definition_site": "00bd38c0",
      "incomplete_value": true,
      "site": "00bd38c0",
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
        "00bd38c0"
      ],
      [
        "FALL_THROUGH",
        "00bd3b44"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3b44",
      "incomplete_value": true,
      "site": "00bd3b60",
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
      "definition_site": "00bd38c0",
      "incomplete_value": true,
      "site": "00bd38dc",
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
      "00bd3b40",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3b60",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3b40",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3b60",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd38dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38ac.md#insn-00bd38dc) · [`00bd38bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38ac.md#insn-00bd38bc) · [`00bd38d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38ac.md#insn-00bd38d4)
- 新版 [`00bd3b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b60) · [`00bd3b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b40) · [`00bd3b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b30.md#insn-00bd3b58)

~~~diff
- 00bd38dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd38dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3b60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3b60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd38dc bytes 603605f9
+ 00bd3b60 bytes 607606f9
- 00bd38bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd38bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3b40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3b40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd38bc bytes 683645f9
+ 00bd3b40 bytes 687646f9
- 00bd38d4 ["INT_ADD", "register:40f0:8", ["const:bd38d4:8", "const:4:8"]]
- 00bd38d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3b58 ["INT_ADD", "register:40f0:8", ["const:bd3b58:8", "const:4:8"]]
+ 00bd3b58 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd38d4 bytes b7210294
+ 00bd3b58 bytes ba210294
~~~


<a id="compare-80fd0ed12c7a41314827fb108f728654"></a>

### [`00bd38f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38f0.md) → [`00bd3b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md) _ZN8firebase4auth21android_web_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd3ba4",
      "incomplete_value": true,
      "site": "00bd3ba4",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3920",
      "incomplete_value": true,
      "site": "00bd3920",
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
            "const:a68:8"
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
      "definition_site": "00bd3b88",
      "incomplete_value": true,
      "site": "00bd3b88",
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
      "definition_site": "00bd3904",
      "incomplete_value": true,
      "site": "00bd3904",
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
        "00bd3904"
      ],
      [
        "FALL_THROUGH",
        "00bd3b88"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3b88",
      "incomplete_value": true,
      "site": "00bd3ba4",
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
      "definition_site": "00bd3904",
      "incomplete_value": true,
      "site": "00bd3920",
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
      "00bd3b84",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ba4",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3b84",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ba4",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38f0.md#insn-00bd3920) · [`00bd3900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38f0.md#insn-00bd3900) · [`00bd3918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd38f0.md#insn-00bd3918)
- 新版 [`00bd3ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3ba4) · [`00bd3b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3b84) · [`00bd3b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3b74.md#insn-00bd3b9c)

~~~diff
- 00bd3920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd3920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3ba4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3ba4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3920 bytes 603605f9
+ 00bd3ba4 bytes 607606f9
- 00bd3900 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
- 00bd3900 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3b84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce8:8"]]
+ 00bd3b84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3900 bytes 683645f9
+ 00bd3b84 bytes 687646f9
- 00bd3918 ["INT_ADD", "register:40f0:8", ["const:bd3918:8", "const:4:8"]]
- 00bd3918 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3b9c ["INT_ADD", "register:40f0:8", ["const:bd3b9c:8", "const:4:8"]]
+ 00bd3b9c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3918 bytes a6210294
+ 00bd3b9c bytes a9210294
~~~


<a id="compare-7a8c7ec033af7e4ac890405249db8fef"></a>

### [`00bd3940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3940.md) → [`00bd3bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md) _ZN8firebase4auth21android_web_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd3c1c",
      "incomplete_value": true,
      "site": "00bd3c1c",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3998",
      "incomplete_value": true,
      "site": "00bd3998",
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
            "const:a70:8"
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
      "definition_site": "00bd3bf8",
      "incomplete_value": true,
      "site": "00bd3c04",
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
                "const:ce8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3974",
      "incomplete_value": true,
      "site": "00bd3980",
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
                "const:a68:8"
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
      "00bd3bd8",
      "READ",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3bf8",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3c1c",
      "WRITE",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3bd8",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3bf8",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3c1c",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3940.md#insn-00bd3980) · [`00bd3998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3940.md#insn-00bd3998) · [`00bd3954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3940.md#insn-00bd3954)
- 新版 [`00bd3c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3c04) · [`00bd3c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3c1c) · [`00bd3bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3bc4.md#insn-00bd3bd8)

~~~diff
- 00bd3980 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3980 ["INT_ADD", "register:40f0:8", ["const:bd3980:8", "const:4:8"]]
- 00bd3980 ["CALLIND", null, ["register:0:8"]]
+ 00bd3c04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3c04 ["INT_ADD", "register:40f0:8", ["const:bd3c04:8", "const:4:8"]]
+ 00bd3c04 ["CALLIND", null, ["register:0:8"]]
- 00bd3980 bytes 00013fd6
+ 00bd3c04 bytes 00013fd6
- 00bd3998 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3998 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a70:8"]]
- 00bd3998 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd3c1c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd3c1c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cf0:8"]]
+ 00bd3c1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3998 bytes a0c22939
+ 00bd3c1c bytes a0c23339
- 00bd3954 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a70:8"]]
- 00bd3954 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd3954 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd3bd8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cf0:8"]]
+ 00bd3bd8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3bd8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd3954 bytes a8c26939
+ 00bd3bd8 bytes a8c27339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d1e20976d558b7bd21fb151133f728b"></a>

### [`00bd39ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd39ac.md) → [`00bd3c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md) _ZN8firebase4auth21android_web_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd3c6c",
      "incomplete_value": true,
      "site": "00bd3c6c",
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
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd39e8",
      "incomplete_value": true,
      "site": "00bd39e8",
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
            "const:a70:8"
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
      "definition_site": "00bd3c8c",
      "incomplete_value": true,
      "site": "00bd3c8c",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3a08",
      "incomplete_value": true,
      "site": "00bd3a08",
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
            "const:a68:8"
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
      "definition_site": "00bd3c48",
      "incomplete_value": true,
      "site": "00bd3c48",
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
      "definition_site": "00bd39c4",
      "incomplete_value": true,
      "site": "00bd39c4",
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
      "00bd3c44",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3c50",
      "READ",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3c6c",
      "WRITE",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3c44",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3c50",
      "READ",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3c6c",
      "WRITE",
      [
        "storage",
        "01127cf0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd39ac.md#insn-00bd39e8) · [`00bd3a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd39ac.md#insn-00bd3a04) · [`00bd3a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd39ac.md#insn-00bd3a08)
- 新版 [`00bd3c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c6c) · [`00bd3c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c88) · [`00bd3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3c30.md#insn-00bd3c8c)

~~~diff
- 00bd39e8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd39e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd39e8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a70:8"]]
- 00bd39e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd3c6c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd3c6c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd3c6c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cf0:8"]]
+ 00bd3c6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd39e8 bytes bfc22939
+ 00bd3c6c bytes bfc23339
- 00bd3a04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3a04 ["INT_ADD", "register:40f0:8", ["const:bd3a04:8", "const:4:8"]]
- 00bd3a04 ["CALLIND", null, ["register:0:8"]]
+ 00bd3c88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3c88 ["INT_ADD", "register:40f0:8", ["const:bd3c88:8", "const:4:8"]]
+ 00bd3c88 ["CALLIND", null, ["register:0:8"]]
- 00bd3a04 bytes 00013fd6
+ 00bd3c88 bytes 00013fd6
- 00bd3a08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00bd3a08 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3a08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd3c8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00bd3c8c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd3c8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3a08 bytes 9f3605f9
+ 00bd3c8c bytes 9f7606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d2971a19ac5104f31f7a596bcef35fd"></a>

### [`00bd3a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a1c.md) → [`00bd3ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md) _ZN8firebase4auth21android_web_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd3ce0",
      "incomplete_value": true,
      "site": "00bd3ce0",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3a5c",
      "incomplete_value": true,
      "site": "00bd3a5c",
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
            "const:a68:8"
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
      "definition_site": "00bd3cbc",
      "incomplete_value": true,
      "site": "00bd3cbc",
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
      "definition_site": "00bd3a38",
      "incomplete_value": true,
      "site": "00bd3a38",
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
        "00bd3a38"
      ],
      [
        "FALL_THROUGH",
        "00bd3cbc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3cbc",
      "incomplete_value": true,
      "site": "00bd3ce0",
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
      "definition_site": "00bd3a38",
      "incomplete_value": true,
      "site": "00bd3a5c",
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
      "00bd3cb4",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ce0",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3cf8",
      "PARAM",
      [
        "storage",
        "01127a78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3cb4",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ce0",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3cf8",
      "PARAM",
      [
        "storage",
        "01127cf8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a1c.md#insn-00bd3a5c) · [`00bd3a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a1c.md#insn-00bd3a30) · [`00bd3a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a1c.md#insn-00bd3a54)
- 新版 [`00bd3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3ce0) · [`00bd3cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3cb4) · [`00bd3cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ca0.md#insn-00bd3cd8)

~~~diff
- 00bd3a5c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00bd3a5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3ce0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00bd3ce0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3a5c bytes 803605f9
+ 00bd3ce0 bytes 807606f9
- 00bd3a30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00bd3a30 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3cb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00bd3cb4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3a30 bytes 813645f9
+ 00bd3cb4 bytes 817646f9
- 00bd3a54 ["INT_ADD", "register:40f0:8", ["const:bd3a54:8", "const:4:8"]]
- 00bd3a54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3cd8 ["INT_ADD", "register:40f0:8", ["const:bd3cd8:8", "const:4:8"]]
+ 00bd3cd8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3a54 bytes 57210294
+ 00bd3cd8 bytes 5a210294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd3b065aad916daa666d5cfb25e4d101"></a>

### [`00bd3a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a8c.md) → [`00bd3d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md) _ZN8firebase4auth21android_web_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd3d2c",
      "incomplete_value": false,
      "site": "00bd3d30",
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
      "definition_site": "00bd3aa8",
      "incomplete_value": false,
      "site": "00bd3aac",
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
      "definition_site": "00bd3d3c",
      "incomplete_value": true,
      "site": "00bd3d48",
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
      "definition_site": "00bd3ab8",
      "incomplete_value": true,
      "site": "00bd3ac4",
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
      "00bd3d2c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd3d3c",
      "DATA",
      [
        "storage",
        "01127a78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3d2c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd3d3c",
      "DATA",
      [
        "storage",
        "01127cf8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a8c.md#insn-00bd3aac) · [`00bd3aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a8c.md#insn-00bd3aa8) · [`00bd3ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3a8c.md#insn-00bd3ab4)
- 新版 [`00bd3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d30) · [`00bd3d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d2c) · [`00bd3d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d10.md#insn-00bd3d38)

~~~diff
- 00bd3aac ["INT_ADD", "register:40f0:8", ["const:bd3aac:8", "const:4:8"]]
- 00bd3aac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3d30 ["INT_ADD", "register:40f0:8", ["const:bd3d30:8", "const:4:8"]]
+ 00bd3d30 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3aac bytes 7d210294
+ 00bd3d30 bytes 80210294
- 00bd3aa8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd3aa8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3aa8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3aa8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3d2c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd3d2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3d2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3d2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3aa8 bytes 008c1191
+ 00bd3d2c bytes 00600f91
- 00bd3ab4 ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00bd3ab4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3ab4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3ab4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3d38 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 00bd3d38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3d38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3d38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3ab4 bytes 08e12991
+ 00bd3d38 bytes 08e13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4237959b90e5b8562039e883cb671484"></a>

### [`00bd3ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ac8.md) → [`00bd3d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md) _ZN8firebase4auth21android_web_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd3d8c",
      "incomplete_value": true,
      "site": "00bd3d8c",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3b08",
      "incomplete_value": true,
      "site": "00bd3b08",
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
            "const:a68:8"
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
      "definition_site": "00bd3d68",
      "incomplete_value": true,
      "site": "00bd3d68",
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
      "definition_site": "00bd3ae4",
      "incomplete_value": true,
      "site": "00bd3ae4",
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
        "00bd3ae4"
      ],
      [
        "FALL_THROUGH",
        "00bd3d68"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3d68",
      "incomplete_value": true,
      "site": "00bd3d8c",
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
      "definition_site": "00bd3ae4",
      "incomplete_value": true,
      "site": "00bd3b08",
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
      "00bd3d60",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3d8c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3da4",
      "PARAM",
      [
        "storage",
        "01127a80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3d60",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3d8c",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3da4",
      "PARAM",
      [
        "storage",
        "01127d00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ac8.md#insn-00bd3b08) · [`00bd3adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ac8.md#insn-00bd3adc) · [`00bd3b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ac8.md#insn-00bd3b00)
- 新版 [`00bd3d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d8c) · [`00bd3d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d60) · [`00bd3d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3d4c.md#insn-00bd3d84)

~~~diff
- 00bd3b08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00bd3b08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3d8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00bd3d8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3b08 bytes 803605f9
+ 00bd3d8c bytes 807606f9
- 00bd3adc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
- 00bd3adc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3d60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce8:8"]]
+ 00bd3d60 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3adc bytes 813645f9
+ 00bd3d60 bytes 817646f9
- 00bd3b00 ["INT_ADD", "register:40f0:8", ["const:bd3b00:8", "const:4:8"]]
- 00bd3b00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3d84 ["INT_ADD", "register:40f0:8", ["const:bd3d84:8", "const:4:8"]]
+ 00bd3d84 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3b00 bytes 2c210294
+ 00bd3d84 bytes 2f210294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c27a955dff4ef14de2983c73484dcb0"></a>

### [`00bd3b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b38.md) → [`00bd3dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3dbc.md) _ZN8firebase4auth21android_web_exception10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd3dd8",
      "incomplete_value": false,
      "site": "00bd3ddc",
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
      "definition_site": "00bd3b54",
      "incomplete_value": false,
      "site": "00bd3b58",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd3dd8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd3de8",
      "DATA",
      [
        "storage",
        "01127a80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd3dd8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd3de8",
      "DATA",
      [
        "storage",
        "01127d00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b38.md#insn-00bd3b58) · [`00bd3b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b38.md#insn-00bd3b54) · [`00bd3b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b38.md#insn-00bd3b60)
- 新版 [`00bd3ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3dbc.md#insn-00bd3ddc) · [`00bd3dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3dbc.md#insn-00bd3dd8) · [`00bd3de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3dbc.md#insn-00bd3de4)

~~~diff
- 00bd3b58 ["INT_ADD", "register:40f0:8", ["const:bd3b58:8", "const:4:8"]]
- 00bd3b58 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd3ddc ["INT_ADD", "register:40f0:8", ["const:bd3ddc:8", "const:4:8"]]
+ 00bd3ddc ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3b58 bytes 52210294
+ 00bd3ddc bytes 55210294
- 00bd3b54 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd3b54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3b54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3b54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd3dd8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd3dd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3dd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd3dd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3b54 bytes 00681891
+ 00bd3dd8 bytes 003c1691
- 00bd3b60 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 00bd3b60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3b60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3b60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd3de4 ["COPY", "tmp:0:8", ["const:d00:8"]]
+ 00bd3de4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3de4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd3de4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3b60 bytes 08012a91
+ 00bd3de4 bytes 08013491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ee6657acf9e375ac69b123a38e14c44"></a>

### [`00bd3b74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b74.md) → [`00bd3df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md) _ZN8firebase4auth23firebase_auth_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bd3e24",
      "incomplete_value": true,
      "site": "00bd3e24",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ba0",
      "incomplete_value": true,
      "site": "00bd3ba0",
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
            "const:a88:8"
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
      "definition_site": "00bd3e0c",
      "incomplete_value": true,
      "site": "00bd3e0c",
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
      "definition_site": "00bd3b88",
      "incomplete_value": true,
      "site": "00bd3b88",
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
        "00bd3b88"
      ],
      [
        "FALL_THROUGH",
        "00bd3e0c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3e0c",
      "incomplete_value": true,
      "site": "00bd3e24",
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
      "definition_site": "00bd3b88",
      "incomplete_value": true,
      "site": "00bd3ba0",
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
      "00bd3e08",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3e24",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3e08",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3e24",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b74.md#insn-00bd3ba0) · [`00bd3b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b74.md#insn-00bd3b84) · [`00bd3b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3b74.md#insn-00bd3b98)
- 新版 [`00bd3e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e24) · [`00bd3e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e08) · [`00bd3e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3df8.md#insn-00bd3e1c)

~~~diff
- 00bd3ba0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3ba0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3e24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3e24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3ba0 bytes 604605f9
+ 00bd3e24 bytes 608606f9
- 00bd3b84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3b84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3e08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3e08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3b84 bytes 684645f9
+ 00bd3e08 bytes 688646f9
- 00bd3b98 ["INT_ADD", "register:40f0:8", ["const:bd3b98:8", "const:4:8"]]
- 00bd3b98 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3e1c ["INT_ADD", "register:40f0:8", ["const:bd3e1c:8", "const:4:8"]]
+ 00bd3e1c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3b98 bytes 06210294
+ 00bd3e1c bytes 09210294
~~~


<a id="compare-838474139f4f062364f270f8e845d51e"></a>

### [`00bd3bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bb4.md) → [`00bd3e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md) _ZN8firebase4auth23firebase_auth_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bd3e64",
      "incomplete_value": true,
      "site": "00bd3e64",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3be0",
      "incomplete_value": true,
      "site": "00bd3be0",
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
            "const:a88:8"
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
      "definition_site": "00bd3e4c",
      "incomplete_value": true,
      "site": "00bd3e4c",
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
      "definition_site": "00bd3bc8",
      "incomplete_value": true,
      "site": "00bd3bc8",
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
        "00bd3bc8"
      ],
      [
        "FALL_THROUGH",
        "00bd3e4c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3e4c",
      "incomplete_value": true,
      "site": "00bd3e64",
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
      "definition_site": "00bd3bc8",
      "incomplete_value": true,
      "site": "00bd3be0",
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
      "00bd3e48",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3e64",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3e48",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3e64",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bb4.md#insn-00bd3be0) · [`00bd3bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bb4.md#insn-00bd3bc4) · [`00bd3bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bb4.md#insn-00bd3bd8)
- 新版 [`00bd3e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e64) · [`00bd3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e48) · [`00bd3e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e38.md#insn-00bd3e5c)

~~~diff
- 00bd3be0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3be0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3e64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3e64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3be0 bytes 604605f9
+ 00bd3e64 bytes 608606f9
- 00bd3bc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3bc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3e48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3e48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3bc4 bytes 684645f9
+ 00bd3e48 bytes 688646f9
- 00bd3bd8 ["INT_ADD", "register:40f0:8", ["const:bd3bd8:8", "const:4:8"]]
- 00bd3bd8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3e5c ["INT_ADD", "register:40f0:8", ["const:bd3e5c:8", "const:4:8"]]
+ 00bd3e5c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3bd8 bytes f6200294
+ 00bd3e5c bytes f9200294
~~~


<a id="compare-fda26f5351cad88d5742dfaa06929403"></a>

### [`00bd3bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bf4.md) → [`00bd3e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md) _ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd3ea8",
      "incomplete_value": true,
      "site": "00bd3ea8",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3c24",
      "incomplete_value": true,
      "site": "00bd3c24",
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
            "const:a88:8"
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
      "definition_site": "00bd3e8c",
      "incomplete_value": true,
      "site": "00bd3e8c",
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
      "definition_site": "00bd3c08",
      "incomplete_value": true,
      "site": "00bd3c08",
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
        "00bd3c08"
      ],
      [
        "FALL_THROUGH",
        "00bd3e8c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3e8c",
      "incomplete_value": true,
      "site": "00bd3ea8",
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
      "definition_site": "00bd3c08",
      "incomplete_value": true,
      "site": "00bd3c24",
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
      "00bd3e88",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ea8",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3e88",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3ea8",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bf4.md#insn-00bd3c24) · [`00bd3c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bf4.md#insn-00bd3c04) · [`00bd3c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3bf4.md#insn-00bd3c1c)
- 新版 [`00bd3ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3ea8) · [`00bd3e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3e88) · [`00bd3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3e78.md#insn-00bd3ea0)

~~~diff
- 00bd3c24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3c24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3ea8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3ea8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3c24 bytes 604605f9
+ 00bd3ea8 bytes 608606f9
- 00bd3c04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3c04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3e88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3e88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3c04 bytes 684645f9
+ 00bd3e88 bytes 688646f9
- 00bd3c1c ["INT_ADD", "register:40f0:8", ["const:bd3c1c:8", "const:4:8"]]
- 00bd3c1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3ea0 ["INT_ADD", "register:40f0:8", ["const:bd3ea0:8", "const:4:8"]]
+ 00bd3ea0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3c1c bytes e5200294
+ 00bd3ea0 bytes e8200294
~~~


<a id="compare-79fb64cfa9b1eb796225c74e77755175"></a>

### [`00bd3c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c38.md) → [`00bd3ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md) _ZN8firebase4auth23firebase_auth_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd3eec",
      "incomplete_value": true,
      "site": "00bd3eec",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3c68",
      "incomplete_value": true,
      "site": "00bd3c68",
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
            "const:a88:8"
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
      "definition_site": "00bd3ed0",
      "incomplete_value": true,
      "site": "00bd3ed0",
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
      "definition_site": "00bd3c4c",
      "incomplete_value": true,
      "site": "00bd3c4c",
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
        "00bd3c4c"
      ],
      [
        "FALL_THROUGH",
        "00bd3ed0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd3ed0",
      "incomplete_value": true,
      "site": "00bd3eec",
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
      "definition_site": "00bd3c4c",
      "incomplete_value": true,
      "site": "00bd3c68",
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
      "00bd3ecc",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3eec",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd3ecc",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3eec",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c38.md#insn-00bd3c68) · [`00bd3c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c38.md#insn-00bd3c48) · [`00bd3c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c38.md#insn-00bd3c60)
- 新版 [`00bd3eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3eec) · [`00bd3ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3ecc) · [`00bd3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3ebc.md#insn-00bd3ee4)

~~~diff
- 00bd3c68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3c68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd3eec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3eec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3c68 bytes 604605f9
+ 00bd3eec bytes 608606f9
- 00bd3c48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a88:8"]]
- 00bd3c48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3ecc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00bd3ecc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3c48 bytes 684645f9
+ 00bd3ecc bytes 688646f9
- 00bd3c60 ["INT_ADD", "register:40f0:8", ["const:bd3c60:8", "const:4:8"]]
- 00bd3c60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd3ee4 ["INT_ADD", "register:40f0:8", ["const:bd3ee4:8", "const:4:8"]]
+ 00bd3ee4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3c60 bytes d4200294
+ 00bd3ee4 bytes d7200294
~~~


<a id="compare-1b9a9430ac05d684091de312964b15b9"></a>

### [`00bd3c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c88.md) → [`00bd3f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md) _ZN8firebase4auth23firebase_auth_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd3f64",
      "incomplete_value": true,
      "site": "00bd3f64",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ce0",
      "incomplete_value": true,
      "site": "00bd3ce0",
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
            "const:a90:8"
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
      "definition_site": "00bd3f40",
      "incomplete_value": true,
      "site": "00bd3f4c",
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
                "const:d08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3cbc",
      "incomplete_value": true,
      "site": "00bd3cc8",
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
                "const:a88:8"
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
      "00bd3f20",
      "READ",
      [
        "storage",
        "01127a90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3f40",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3f64",
      "WRITE",
      [
        "storage",
        "01127a90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3f20",
      "READ",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3f40",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3f64",
      "WRITE",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c88.md#insn-00bd3cc8) · [`00bd3ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c88.md#insn-00bd3ce0) · [`00bd3c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3c88.md#insn-00bd3c9c)
- 新版 [`00bd3f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f4c) · [`00bd3f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f64) · [`00bd3f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f0c.md#insn-00bd3f20)

~~~diff
- 00bd3cc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3cc8 ["INT_ADD", "register:40f0:8", ["const:bd3cc8:8", "const:4:8"]]
- 00bd3cc8 ["CALLIND", null, ["register:0:8"]]
+ 00bd3f4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3f4c ["INT_ADD", "register:40f0:8", ["const:bd3f4c:8", "const:4:8"]]
+ 00bd3f4c ["CALLIND", null, ["register:0:8"]]
- 00bd3cc8 bytes 00013fd6
+ 00bd3f4c bytes 00013fd6
- 00bd3ce0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd3ce0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a90:8"]]
- 00bd3ce0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd3f64 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd3f64 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d10:8"]]
+ 00bd3f64 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd3ce0 bytes a0422a39
+ 00bd3f64 bytes a0423439
- 00bd3c9c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a90:8"]]
- 00bd3c9c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd3c9c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd3f20 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d10:8"]]
+ 00bd3f20 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3f20 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd3c9c bytes a8426a39
+ 00bd3f20 bytes a8427439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b2469748b2edb393dbe3429b90c2977"></a>

### [`00bd3cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3cf4.md) → [`00bd3f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md) _ZN8firebase4auth23firebase_auth_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd3fb4",
      "incomplete_value": true,
      "site": "00bd3fb4",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3d30",
      "incomplete_value": true,
      "site": "00bd3d30",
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
            "const:a90:8"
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
      "definition_site": "00bd3fd4",
      "incomplete_value": true,
      "site": "00bd3fd4",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3d50",
      "incomplete_value": true,
      "site": "00bd3d50",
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
            "const:a88:8"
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
      "definition_site": "00bd3f90",
      "incomplete_value": true,
      "site": "00bd3f90",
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
      "definition_site": "00bd3d0c",
      "incomplete_value": true,
      "site": "00bd3d0c",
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
      "00bd3f8c",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3f98",
      "READ",
      [
        "storage",
        "01127a90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3fb4",
      "WRITE",
      [
        "storage",
        "01127a90",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd3f8c",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd3f98",
      "READ",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd3fb4",
      "WRITE",
      [
        "storage",
        "01127d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3cf4.md#insn-00bd3d30) · [`00bd3d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3cf4.md#insn-00bd3d4c) · [`00bd3d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3cf4.md#insn-00bd3d50)
- 新版 [`00bd3fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fb4) · [`00bd3fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fd0) · [`00bd3fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3f78.md#insn-00bd3fd4)

~~~diff
- 00bd3d30 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd3d30 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd3d30 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a90:8"]]
- 00bd3d30 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd3fb4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd3fb4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd3fb4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d10:8"]]
+ 00bd3fb4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd3d30 bytes bf422a39
+ 00bd3fb4 bytes bf423439
- 00bd3d4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd3d4c ["INT_ADD", "register:40f0:8", ["const:bd3d4c:8", "const:4:8"]]
- 00bd3d4c ["CALLIND", null, ["register:0:8"]]
+ 00bd3fd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd3fd0 ["INT_ADD", "register:40f0:8", ["const:bd3fd0:8", "const:4:8"]]
+ 00bd3fd0 ["CALLIND", null, ["register:0:8"]]
- 00bd3d4c bytes 00013fd6
+ 00bd3fd0 bytes 00013fd6
- 00bd3d50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a88:8"]]
- 00bd3d50 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd3d50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd3fd4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bd3fd4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd3fd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd3d50 bytes 9f4605f9
+ 00bd3fd4 bytes 9f8606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d81a2393539a0f1c3e5294b2b31d34a"></a>

### [`00bd3d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3d64.md) → [`00bd3fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md) _ZN8firebase4auth23firebase_auth_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd4028",
      "incomplete_value": true,
      "site": "00bd4028",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3da4",
      "incomplete_value": true,
      "site": "00bd3da4",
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
            "const:a88:8"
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
      "definition_site": "00bd4004",
      "incomplete_value": true,
      "site": "00bd4004",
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
      "definition_site": "00bd3d80",
      "incomplete_value": true,
      "site": "00bd3d80",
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
        "00bd3d80"
      ],
      [
        "FALL_THROUGH",
        "00bd4004"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd4004",
      "incomplete_value": true,
      "site": "00bd4028",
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
      "definition_site": "00bd3d80",
      "incomplete_value": true,
      "site": "00bd3da4",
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
      "00bd3ffc",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4028",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd403c",
      "PARAM",
      [
        "storage",
        "00c92d28",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd3ffc",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4028",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd403c",
      "PARAM",
      [
        "storage",
        "00c92fb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3d64.md#insn-00bd3da4) · [`00bd3d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3d64.md#insn-00bd3d78) · [`00bd3d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3d64.md#insn-00bd3d9c)
- 新版 [`00bd4028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd4028) · [`00bd3ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd3ffc) · [`00bd4020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd3/00bd3fe8.md#insn-00bd4020)

~~~diff
- 00bd3da4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a88:8"]]
- 00bd3da4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4028 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bd4028 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3da4 bytes 804605f9
+ 00bd4028 bytes 808606f9
- 00bd3d78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a88:8"]]
- 00bd3d78 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd3ffc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bd3ffc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3d78 bytes 814645f9
+ 00bd3ffc bytes 818646f9
- 00bd3d9c ["INT_ADD", "register:40f0:8", ["const:bd3d9c:8", "const:4:8"]]
- 00bd3d9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4020 ["INT_ADD", "register:40f0:8", ["const:bd4020:8", "const:4:8"]]
+ 00bd4020 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3d9c bytes 85200294
+ 00bd4020 bytes 88200294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90b80f5fed222f62389d7f6091eeb39d"></a>

### [`00bd3dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3dd4.md) → [`00bd4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md) _ZN8firebase4auth23firebase_auth_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd4074",
      "incomplete_value": false,
      "site": "00bd4078",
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
      "definition_site": "00bd3df0",
      "incomplete_value": false,
      "site": "00bd3df4",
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
      "definition_site": "00bd4084",
      "incomplete_value": true,
      "site": "00bd4090",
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
      "definition_site": "00bd3e00",
      "incomplete_value": true,
      "site": "00bd3e0c",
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
      "00bd4074",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd4084",
      "DATA",
      [
        "storage",
        "01127a98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4074",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd4084",
      "DATA",
      [
        "storage",
        "01127d18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3dd4.md#insn-00bd3df4) · [`00bd3df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3dd4.md#insn-00bd3df0) · [`00bd3dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3dd4.md#insn-00bd3dfc)
- 新版 [`00bd4078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4078) · [`00bd4074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4074) · [`00bd4080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4058.md#insn-00bd4080)

~~~diff
- 00bd3df4 ["INT_ADD", "register:40f0:8", ["const:bd3df4:8", "const:4:8"]]
- 00bd3df4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd4078 ["INT_ADD", "register:40f0:8", ["const:bd4078:8", "const:4:8"]]
+ 00bd4078 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3df4 bytes ab200294
+ 00bd4078 bytes ae200294
- 00bd3df0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd3df0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3df0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3df0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4074 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd4074 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4074 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4074 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3df0 bytes 008c1191
+ 00bd4074 bytes 00600f91
- 00bd3dfc ["COPY", "tmp:0:8", ["const:a98:8"]]
- 00bd3dfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3dfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3dfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd4080 ["COPY", "tmp:0:8", ["const:d18:8"]]
+ 00bd4080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3dfc bytes 08612a91
+ 00bd4080 bytes 08613491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-569029dedbab03fbf27a43a7b865a981"></a>

### [`00bd3e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e10.md) → [`00bd4094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md) _ZN8firebase4auth23firebase_auth_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd40d4",
      "incomplete_value": true,
      "site": "00bd40d4",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3e50",
      "incomplete_value": true,
      "site": "00bd3e50",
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
            "const:a88:8"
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
      "definition_site": "00bd40b0",
      "incomplete_value": true,
      "site": "00bd40b0",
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
      "definition_site": "00bd3e2c",
      "incomplete_value": true,
      "site": "00bd3e2c",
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
        "00bd3e2c"
      ],
      [
        "FALL_THROUGH",
        "00bd40b0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd40b0",
      "incomplete_value": true,
      "site": "00bd40d4",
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
      "definition_site": "00bd3e2c",
      "incomplete_value": true,
      "site": "00bd3e50",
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
      "00bd40a8",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd40d4",
      "WRITE",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd40ec",
      "PARAM",
      [
        "storage",
        "01127aa0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd40a8",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd40d4",
      "WRITE",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd40ec",
      "PARAM",
      [
        "storage",
        "01127d20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e10.md#insn-00bd3e50) · [`00bd3e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e10.md#insn-00bd3e24) · [`00bd3e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e10.md#insn-00bd3e48)
- 新版 [`00bd40d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40d4) · [`00bd40a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40a8) · [`00bd40cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4094.md#insn-00bd40cc)

~~~diff
- 00bd3e50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a88:8"]]
- 00bd3e50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd40d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bd40d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3e50 bytes 804605f9
+ 00bd40d4 bytes 808606f9
- 00bd3e24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a88:8"]]
- 00bd3e24 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd40a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00bd40a8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3e24 bytes 814645f9
+ 00bd40a8 bytes 818646f9
- 00bd3e48 ["INT_ADD", "register:40f0:8", ["const:bd3e48:8", "const:4:8"]]
- 00bd3e48 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd40cc ["INT_ADD", "register:40f0:8", ["const:bd40cc:8", "const:4:8"]]
+ 00bd40cc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3e48 bytes 5a200294
+ 00bd40cc bytes 5d200294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9da137570ee46cb7e653a1a035a80fa6"></a>

### [`00bd3e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e80.md) → [`00bd4104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md) _ZN8firebase4auth23firebase_auth_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd4120",
      "incomplete_value": false,
      "site": "00bd4124",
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
      "definition_site": "00bd3e9c",
      "incomplete_value": false,
      "site": "00bd3ea0",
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
      "definition_site": "00bd4130",
      "incomplete_value": true,
      "site": "00bd413c",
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
      "definition_site": "00bd3eac",
      "incomplete_value": true,
      "site": "00bd3eb8",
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
      "00bd4120",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd4130",
      "DATA",
      [
        "storage",
        "01127aa0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4120",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd4130",
      "DATA",
      [
        "storage",
        "01127d20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e80.md#insn-00bd3ea0) · [`00bd3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e80.md#insn-00bd3e9c) · [`00bd3ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3e80.md#insn-00bd3ea8)
- 新版 [`00bd4124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd4124) · [`00bd4120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd4120) · [`00bd412c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4104.md#insn-00bd412c)

~~~diff
- 00bd3ea0 ["INT_ADD", "register:40f0:8", ["const:bd3ea0:8", "const:4:8"]]
- 00bd3ea0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd4124 ["INT_ADD", "register:40f0:8", ["const:bd4124:8", "const:4:8"]]
+ 00bd4124 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd3ea0 bytes 80200294
+ 00bd4124 bytes 83200294
- 00bd3e9c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd3e9c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3e9c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd3e9c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4120 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd4120 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4120 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4120 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd3e9c bytes 00681891
+ 00bd4120 bytes 003c1691
- 00bd3ea8 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 00bd3ea8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3ea8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd3ea8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd412c ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 00bd412c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd412c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd412c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd3ea8 bytes 08812a91
+ 00bd412c bytes 08813491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a0e19a21d3ec9db1ba53013799cc9d8"></a>

### [`00bd3ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ebc.md) → [`00bd4140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md) _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd416c",
      "incomplete_value": true,
      "site": "00bd416c",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3ee8",
      "incomplete_value": true,
      "site": "00bd3ee8",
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
            "const:aa8:8"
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
      "definition_site": "00bd4154",
      "incomplete_value": true,
      "site": "00bd4154",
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
      "definition_site": "00bd3ed0",
      "incomplete_value": true,
      "site": "00bd3ed0",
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
        "00bd3ed0"
      ],
      [
        "FALL_THROUGH",
        "00bd4154"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd4154",
      "incomplete_value": true,
      "site": "00bd416c",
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
      "definition_site": "00bd3ed0",
      "incomplete_value": true,
      "site": "00bd3ee8",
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
      "00bd4150",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd416c",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4150",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd416c",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ebc.md#insn-00bd3ee8) · [`00bd3ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ebc.md#insn-00bd3ecc) · [`00bd3ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3ebc.md#insn-00bd3ee0)
- 新版 [`00bd416c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd416c) · [`00bd4150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd4150) · [`00bd4164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4140.md#insn-00bd4164)

~~~diff
- 00bd3ee8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3ee8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd416c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd416c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3ee8 bytes 605605f9
+ 00bd416c bytes 609606f9
- 00bd3ecc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3ecc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4150 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd4150 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3ecc bytes 685645f9
+ 00bd4150 bytes 689646f9
- 00bd3ee0 ["INT_ADD", "register:40f0:8", ["const:bd3ee0:8", "const:4:8"]]
- 00bd3ee0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4164 ["INT_ADD", "register:40f0:8", ["const:bd4164:8", "const:4:8"]]
+ 00bd4164 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3ee0 bytes 34200294
+ 00bd4164 bytes 37200294
~~~


<a id="compare-8551d8a6d0636e6d5ff79eee750aea8d"></a>

### [`00bd3efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3efc.md) → [`00bd4180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md) _ZN8firebase4auth26firebase_network_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9al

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
      "definition_site": "00bd41ac",
      "incomplete_value": true,
      "site": "00bd41ac",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3f28",
      "incomplete_value": true,
      "site": "00bd3f28",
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
            "const:aa8:8"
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
      "definition_site": "00bd4194",
      "incomplete_value": true,
      "site": "00bd4194",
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
      "definition_site": "00bd3f10",
      "incomplete_value": true,
      "site": "00bd3f10",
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
        "00bd3f10"
      ],
      [
        "FALL_THROUGH",
        "00bd4194"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd4194",
      "incomplete_value": true,
      "site": "00bd41ac",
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
      "definition_site": "00bd3f10",
      "incomplete_value": true,
      "site": "00bd3f28",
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
      "00bd4190",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd41ac",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4190",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd41ac",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3efc.md#insn-00bd3f28) · [`00bd3f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3efc.md#insn-00bd3f0c) · [`00bd3f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3efc.md#insn-00bd3f20)
- 新版 [`00bd41ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd41ac) · [`00bd4190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd4190) · [`00bd41a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4180.md#insn-00bd41a4)

~~~diff
- 00bd3f28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3f28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd41ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd41ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3f28 bytes 605605f9
+ 00bd41ac bytes 609606f9
- 00bd3f0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3f0c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4190 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd4190 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3f0c bytes 685645f9
+ 00bd4190 bytes 689646f9
- 00bd3f20 ["INT_ADD", "register:40f0:8", ["const:bd3f20:8", "const:4:8"]]
- 00bd3f20 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd41a4 ["INT_ADD", "register:40f0:8", ["const:bd41a4:8", "const:4:8"]]
+ 00bd41a4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3f20 bytes 24200294
+ 00bd41a4 bytes 27200294
~~~


<a id="compare-30d0c0fbfdeb86799166759fef842855"></a>

### [`00bd3f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f3c.md) → [`00bd41c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md) _ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd41f0",
      "incomplete_value": true,
      "site": "00bd41f0",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3f6c",
      "incomplete_value": true,
      "site": "00bd3f6c",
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
            "const:aa8:8"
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
      "definition_site": "00bd41d4",
      "incomplete_value": true,
      "site": "00bd41d4",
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
      "definition_site": "00bd3f50",
      "incomplete_value": true,
      "site": "00bd3f50",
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
        "00bd3f50"
      ],
      [
        "FALL_THROUGH",
        "00bd41d4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd41d4",
      "incomplete_value": true,
      "site": "00bd41f0",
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
      "definition_site": "00bd3f50",
      "incomplete_value": true,
      "site": "00bd3f6c",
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
      "00bd41d0",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd41f0",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd41d0",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd41f0",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f3c.md#insn-00bd3f6c) · [`00bd3f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f3c.md#insn-00bd3f4c) · [`00bd3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f3c.md#insn-00bd3f64)
- 新版 [`00bd41f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41f0) · [`00bd41d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41d0) · [`00bd41e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd41c0.md#insn-00bd41e8)

~~~diff
- 00bd3f6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3f6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd41f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd41f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3f6c bytes 605605f9
+ 00bd41f0 bytes 609606f9
- 00bd3f4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3f4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd41d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd41d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3f4c bytes 685645f9
+ 00bd41d0 bytes 689646f9
- 00bd3f64 ["INT_ADD", "register:40f0:8", ["const:bd3f64:8", "const:4:8"]]
- 00bd3f64 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd41e8 ["INT_ADD", "register:40f0:8", ["const:bd41e8:8", "const:4:8"]]
+ 00bd41e8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3f64 bytes 13200294
+ 00bd41e8 bytes 16200294
~~~


<a id="compare-7b5d6fec15df6a8575051f1f18dd0200"></a>

### [`00bd3f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f80.md) → [`00bd4204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md) _ZN8firebase4auth26firebase_network_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd4234",
      "incomplete_value": true,
      "site": "00bd4234",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd3fb0",
      "incomplete_value": true,
      "site": "00bd3fb0",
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
            "const:aa8:8"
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
      "definition_site": "00bd4218",
      "incomplete_value": true,
      "site": "00bd4218",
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
      "definition_site": "00bd3f94",
      "incomplete_value": true,
      "site": "00bd3f94",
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
        "00bd3f94"
      ],
      [
        "FALL_THROUGH",
        "00bd4218"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd4218",
      "incomplete_value": true,
      "site": "00bd4234",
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
      "definition_site": "00bd3f94",
      "incomplete_value": true,
      "site": "00bd3fb0",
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
      "00bd4214",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4234",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4214",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4234",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd3fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f80.md#insn-00bd3fb0) · [`00bd3f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f80.md#insn-00bd3f90) · [`00bd3fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3f80.md#insn-00bd3fa8)
- 新版 [`00bd4234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd4234) · [`00bd4214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd4214) · [`00bd422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4204.md#insn-00bd422c)

~~~diff
- 00bd3fb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3fb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4234 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd4234 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd3fb0 bytes 605605f9
+ 00bd4234 bytes 609606f9
- 00bd3f90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:aa8:8"]]
- 00bd3f90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4214 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
+ 00bd4214 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd3f90 bytes 685645f9
+ 00bd4214 bytes 689646f9
- 00bd3fa8 ["INT_ADD", "register:40f0:8", ["const:bd3fa8:8", "const:4:8"]]
- 00bd3fa8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd422c ["INT_ADD", "register:40f0:8", ["const:bd422c:8", "const:4:8"]]
+ 00bd422c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd3fa8 bytes 02200294
+ 00bd422c bytes 05200294
~~~


<a id="compare-905986099bf81f48b076cd01e6c6d6b7"></a>

### [`00bd3fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3fd0.md) → [`00bd4254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md) _ZN8firebase4auth26firebase_network_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd42ac",
      "incomplete_value": true,
      "site": "00bd42ac",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4028",
      "incomplete_value": true,
      "site": "00bd4028",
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
            "const:ab0:8"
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
      "definition_site": "00bd4288",
      "incomplete_value": true,
      "site": "00bd4294",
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
                "const:d28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4004",
      "incomplete_value": true,
      "site": "00bd4010",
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
                "const:aa8:8"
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
      "00bd4268",
      "READ",
      [
        "storage",
        "01127ab0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4288",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd42ac",
      "WRITE",
      [
        "storage",
        "01127ab0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd4268",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4288",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd42ac",
      "WRITE",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3fd0.md#insn-00bd4010) · [`00bd4028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3fd0.md#insn-00bd4028) · [`00bd3fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd3/00bd3fd0.md#insn-00bd3fe4)
- 新版 [`00bd4294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd4294) · [`00bd42ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd42ac) · [`00bd4268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4254.md#insn-00bd4268)

~~~diff
- 00bd4010 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4010 ["INT_ADD", "register:40f0:8", ["const:bd4010:8", "const:4:8"]]
- 00bd4010 ["CALLIND", null, ["register:0:8"]]
+ 00bd4294 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd4294 ["INT_ADD", "register:40f0:8", ["const:bd4294:8", "const:4:8"]]
+ 00bd4294 ["CALLIND", null, ["register:0:8"]]
- 00bd4010 bytes 00013fd6
+ 00bd4294 bytes 00013fd6
- 00bd4028 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd4028 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ab0:8"]]
- 00bd4028 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd42ac ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd42ac ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d30:8"]]
+ 00bd42ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd4028 bytes a0c22a39
+ 00bd42ac bytes a0c23439
- 00bd3fe4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ab0:8"]]
- 00bd3fe4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd3fe4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd4268 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d30:8"]]
+ 00bd4268 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4268 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd3fe4 bytes a8c26a39
+ 00bd4268 bytes a8c27439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7afc1b82db41a02443cd2533b2c11b78"></a>

### [`00bd403c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd403c.md) → [`00bd42c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md) _ZN8firebase4auth26firebase_network_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd42fc",
      "incomplete_value": true,
      "site": "00bd42fc",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4078",
      "incomplete_value": true,
      "site": "00bd4078",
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
            "const:ab0:8"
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
      "definition_site": "00bd431c",
      "incomplete_value": true,
      "site": "00bd431c",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4098",
      "incomplete_value": true,
      "site": "00bd4098",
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
            "const:aa8:8"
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
      "definition_site": "00bd42d8",
      "incomplete_value": true,
      "site": "00bd42d8",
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
      "definition_site": "00bd4054",
      "incomplete_value": true,
      "site": "00bd4054",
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
      "00bd42d4",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd42e0",
      "READ",
      [
        "storage",
        "01127ab0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd42fc",
      "WRITE",
      [
        "storage",
        "01127ab0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd42d4",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd42e0",
      "READ",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd42fc",
      "WRITE",
      [
        "storage",
        "01127d30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd403c.md#insn-00bd4078) · [`00bd4094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd403c.md#insn-00bd4094) · [`00bd4098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd403c.md#insn-00bd4098)
- 新版 [`00bd42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd42fc) · [`00bd4318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd4318) · [`00bd431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd42c0.md#insn-00bd431c)

~~~diff
- 00bd4078 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd4078 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd4078 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ab0:8"]]
- 00bd4078 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd42fc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd42fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd42fc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
+ 00bd42fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd4078 bytes bfc22a39
+ 00bd42fc bytes bfc23439
- 00bd4094 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4094 ["INT_ADD", "register:40f0:8", ["const:bd4094:8", "const:4:8"]]
- 00bd4094 ["CALLIND", null, ["register:0:8"]]
+ 00bd4318 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd4318 ["INT_ADD", "register:40f0:8", ["const:bd4318:8", "const:4:8"]]
+ 00bd4318 ["CALLIND", null, ["register:0:8"]]
- 00bd4094 bytes 00013fd6
+ 00bd4318 bytes 00013fd6
- 00bd4098 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:aa8:8"]]
- 00bd4098 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd4098 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd431c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bd431c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd431c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd4098 bytes 9f5605f9
+ 00bd431c bytes 9f9606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7c1ac3c15b90223afe8d749f67187d5"></a>

### [`00bd40ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd40ac.md) → [`00bd4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md) _ZN8firebase4auth26firebase_network_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd4370",
      "incomplete_value": true,
      "site": "00bd4370",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd40ec",
      "incomplete_value": true,
      "site": "00bd40ec",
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
            "const:aa8:8"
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
      "definition_site": "00bd434c",
      "incomplete_value": true,
      "site": "00bd434c",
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
      "definition_site": "00bd40c8",
      "incomplete_value": true,
      "site": "00bd40c8",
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
        "00bd40c8"
      ],
      [
        "FALL_THROUGH",
        "00bd434c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd434c",
      "incomplete_value": true,
      "site": "00bd4370",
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
      "definition_site": "00bd40c8",
      "incomplete_value": true,
      "site": "00bd40ec",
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
      "00bd4344",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4370",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4388",
      "PARAM",
      [
        "storage",
        "01127ab8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4344",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4370",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4388",
      "PARAM",
      [
        "storage",
        "01127d38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd40ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd40ac.md#insn-00bd40ec) · [`00bd40c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd40ac.md#insn-00bd40c0) · [`00bd40e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd40ac.md#insn-00bd40e4)
- 新版 [`00bd4370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd4370) · [`00bd4344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd4344) · [`00bd4368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4330.md#insn-00bd4368)

~~~diff
- 00bd40ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:aa8:8"]]
- 00bd40ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4370 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bd4370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd40ec bytes 805605f9
+ 00bd4370 bytes 809606f9
- 00bd40c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:aa8:8"]]
- 00bd40c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4344 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bd4344 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd40c0 bytes 815645f9
+ 00bd4344 bytes 819646f9
- 00bd40e4 ["INT_ADD", "register:40f0:8", ["const:bd40e4:8", "const:4:8"]]
- 00bd40e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4368 ["INT_ADD", "register:40f0:8", ["const:bd4368:8", "const:4:8"]]
+ 00bd4368 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd40e4 bytes b31f0294
+ 00bd4368 bytes b61f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f87d6abc6006787814e96cc5a824e17a"></a>

### [`00bd411c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd411c.md) → [`00bd43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md) _ZN8firebase4auth26firebase_network_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd43bc",
      "incomplete_value": false,
      "site": "00bd43c0",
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
      "definition_site": "00bd4138",
      "incomplete_value": false,
      "site": "00bd413c",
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
      "definition_site": "00bd43cc",
      "incomplete_value": true,
      "site": "00bd43d8",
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
      "definition_site": "00bd4148",
      "incomplete_value": true,
      "site": "00bd4154",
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
      "00bd43bc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd43cc",
      "DATA",
      [
        "storage",
        "01127ab8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd43bc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd43cc",
      "DATA",
      [
        "storage",
        "01127d38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd413c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd411c.md#insn-00bd413c) · [`00bd4138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd411c.md#insn-00bd4138) · [`00bd4144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd411c.md#insn-00bd4144)
- 新版 [`00bd43c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43c0) · [`00bd43bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43bc) · [`00bd43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43a0.md#insn-00bd43c8)

~~~diff
- 00bd413c ["INT_ADD", "register:40f0:8", ["const:bd413c:8", "const:4:8"]]
- 00bd413c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd43c0 ["INT_ADD", "register:40f0:8", ["const:bd43c0:8", "const:4:8"]]
+ 00bd43c0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd413c bytes d91f0294
+ 00bd43c0 bytes dc1f0294
- 00bd4138 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd4138 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4138 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4138 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd43bc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd43bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd43bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd43bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4138 bytes 008c1191
+ 00bd43bc bytes 00600f91
- 00bd4144 ["COPY", "tmp:0:8", ["const:ab8:8"]]
- 00bd4144 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4144 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4144 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd43c8 ["COPY", "tmp:0:8", ["const:d38:8"]]
+ 00bd43c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd43c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd43c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd4144 bytes 08e12a91
+ 00bd43c8 bytes 08e13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a1f1d5c98f47d4a8645a8beec0abde2"></a>

### [`00bd4158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4158.md) → [`00bd43dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md) _ZN8firebase4auth26firebase_network_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd441c",
      "incomplete_value": true,
      "site": "00bd441c",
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
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4198",
      "incomplete_value": true,
      "site": "00bd4198",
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
            "const:aa8:8"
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
      "definition_site": "00bd43f8",
      "incomplete_value": true,
      "site": "00bd43f8",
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
      "definition_site": "00bd4174",
      "incomplete_value": true,
      "site": "00bd4174",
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
        "00bd4174"
      ],
      [
        "FALL_THROUGH",
        "00bd43f8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd43f8",
      "incomplete_value": true,
      "site": "00bd441c",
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
      "definition_site": "00bd4174",
      "incomplete_value": true,
      "site": "00bd4198",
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
      "00bd43f0",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd441c",
      "WRITE",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4434",
      "PARAM",
      [
        "storage",
        "01127ac0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd43f0",
      "READ",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd441c",
      "WRITE",
      [
        "storage",
        "01127d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4434",
      "PARAM",
      [
        "storage",
        "01127d40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4158.md#insn-00bd4198) · [`00bd416c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4158.md#insn-00bd416c) · [`00bd4190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4158.md#insn-00bd4190)
- 新版 [`00bd441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd441c) · [`00bd43f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd43f0) · [`00bd4414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd43dc.md#insn-00bd4414)

~~~diff
- 00bd4198 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:aa8:8"]]
- 00bd4198 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd441c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bd441c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4198 bytes 805605f9
+ 00bd441c bytes 809606f9
- 00bd416c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:aa8:8"]]
- 00bd416c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd43f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00bd43f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd416c bytes 815645f9
+ 00bd43f0 bytes 819646f9
- 00bd4190 ["INT_ADD", "register:40f0:8", ["const:bd4190:8", "const:4:8"]]
- 00bd4190 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4414 ["INT_ADD", "register:40f0:8", ["const:bd4414:8", "const:4:8"]]
+ 00bd4414 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4190 bytes 881f0294
+ 00bd4414 bytes 8b1f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb7c390796916f5589e4b4b4dd943adf"></a>

### [`00bd41c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd41c8.md) → [`00bd444c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd444c.md) _ZN8firebase4auth26firebase_network_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd4468",
      "incomplete_value": false,
      "site": "00bd446c",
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
      "definition_site": "00bd41e4",
      "incomplete_value": false,
      "site": "00bd41e8",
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
      "definition_site": "00bd4478",
      "incomplete_value": true,
      "site": "00bd4484",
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
      "definition_site": "00bd41f4",
      "incomplete_value": true,
      "site": "00bd4200",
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
      "00bd4468",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd4478",
      "DATA",
      [
        "storage",
        "01127ac0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4468",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd4478",
      "DATA",
      [
        "storage",
        "01127d40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd41e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd41c8.md#insn-00bd41e8) · [`00bd41e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd41c8.md#insn-00bd41e4) · [`00bd41f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd41c8.md#insn-00bd41f0)
- 新版 [`00bd446c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd444c.md#insn-00bd446c) · [`00bd4468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd444c.md#insn-00bd4468) · [`00bd4474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd444c.md#insn-00bd4474)

~~~diff
- 00bd41e8 ["INT_ADD", "register:40f0:8", ["const:bd41e8:8", "const:4:8"]]
- 00bd41e8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd446c ["INT_ADD", "register:40f0:8", ["const:bd446c:8", "const:4:8"]]
+ 00bd446c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd41e8 bytes ae1f0294
+ 00bd446c bytes b11f0294
- 00bd41e4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd41e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd41e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd41e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4468 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd4468 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4468 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4468 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd41e4 bytes 00681891
+ 00bd4468 bytes 003c1691
- 00bd41f0 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 00bd41f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd41f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd41f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd4474 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 00bd4474 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4474 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4474 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd41f0 bytes 08012b91
+ 00bd4474 bytes 08013591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4514eb6bcbcb360784ba5d82eb4d15d7"></a>

### [`00bd4204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4204.md) → [`00bd4488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md) _ZN8firebase4auth27too_many_requests_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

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
      "definition_site": "00bd44b4",
      "incomplete_value": true,
      "site": "00bd44b4",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4230",
      "incomplete_value": true,
      "site": "00bd4230",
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
            "const:ac8:8"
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
      "definition_site": "00bd449c",
      "incomplete_value": true,
      "site": "00bd449c",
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
      "definition_site": "00bd4218",
      "incomplete_value": true,
      "site": "00bd4218",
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
      "definition_site": "00bd44a8",
      "incomplete_value": false,
      "site": "00bd44ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4224",
      "incomplete_value": false,
      "site": "00bd4228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd4498",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd44a8",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd44b4",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4498",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd44a8",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd44b4",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4204.md#insn-00bd4228) · [`00bd4230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4204.md#insn-00bd4230) · [`00bd4214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4204.md#insn-00bd4214)
- 新版 [`00bd44ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd44ac) · [`00bd44b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd44b4) · [`00bd4498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4488.md#insn-00bd4498)

~~~diff
- 00bd4228 ["INT_ADD", "register:40f0:8", ["const:bd4228:8", "const:4:8"]]
- 00bd4228 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd44ac ["INT_ADD", "register:40f0:8", ["const:bd44ac:8", "const:4:8"]]
+ 00bd44ac ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4228 bytes 621f0294
+ 00bd44ac bytes 651f0294
- 00bd4230 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd4230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd44b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd44b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4230 bytes 606605f9
+ 00bd44b4 bytes 60a606f9
- 00bd4214 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd4214 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4498 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd4498 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4214 bytes 686645f9
+ 00bd4498 bytes 68a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1abf6a9b0d34a3a458727722fcec59c"></a>

### [`00bd4244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4244.md) → [`00bd44c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md) _ZN8firebase4auth27too_many_requests_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9a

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
      "definition_site": "00bd44f4",
      "incomplete_value": true,
      "site": "00bd44f4",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4270",
      "incomplete_value": true,
      "site": "00bd4270",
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
            "const:ac8:8"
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
      "definition_site": "00bd44dc",
      "incomplete_value": true,
      "site": "00bd44dc",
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
      "definition_site": "00bd4258",
      "incomplete_value": true,
      "site": "00bd4258",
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
      "definition_site": "00bd44e4",
      "incomplete_value": false,
      "site": "00bd44ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4260",
      "incomplete_value": false,
      "site": "00bd4268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd44d8",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd44e4",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd44f4",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd44d8",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd44e4",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd44f4",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4244.md#insn-00bd4268) · [`00bd4270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4244.md#insn-00bd4270) · [`00bd4254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4244.md#insn-00bd4254)
- 新版 [`00bd44ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44ec) · [`00bd44f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44f4) · [`00bd44d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd44c8.md#insn-00bd44d8)

~~~diff
- 00bd4268 ["INT_ADD", "register:40f0:8", ["const:bd4268:8", "const:4:8"]]
- 00bd4268 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd44ec ["INT_ADD", "register:40f0:8", ["const:bd44ec:8", "const:4:8"]]
+ 00bd44ec ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4268 bytes 521f0294
+ 00bd44ec bytes 551f0294
- 00bd4270 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd4270 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd44f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd44f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4270 bytes 606605f9
+ 00bd44f4 bytes 60a606f9
- 00bd4254 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd4254 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd44d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd44d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4254 bytes 686645f9
+ 00bd44d8 bytes 68a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed51a9759dbef28c37e2871fe86ac541"></a>

### [`00bd4284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4284.md) → [`00bd4508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md) _ZN8firebase4auth27too_many_requests_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd4538",
      "incomplete_value": true,
      "site": "00bd4538",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42b4",
      "incomplete_value": true,
      "site": "00bd42b4",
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
            "const:ac8:8"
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
      "definition_site": "00bd451c",
      "incomplete_value": true,
      "site": "00bd451c",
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
      "definition_site": "00bd4298",
      "incomplete_value": true,
      "site": "00bd4298",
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
      "definition_site": "00bd4528",
      "incomplete_value": false,
      "site": "00bd4530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42a4",
      "incomplete_value": false,
      "site": "00bd42ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd4518",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4528",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd4538",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4518",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4528",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd4538",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd42ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4284.md#insn-00bd42ac) · [`00bd42b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4284.md#insn-00bd42b4) · [`00bd4294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4284.md#insn-00bd4294)
- 新版 [`00bd4530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4530) · [`00bd4538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4538) · [`00bd4518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4508.md#insn-00bd4518)

~~~diff
- 00bd42ac ["INT_ADD", "register:40f0:8", ["const:bd42ac:8", "const:4:8"]]
- 00bd42ac ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4530 ["INT_ADD", "register:40f0:8", ["const:bd4530:8", "const:4:8"]]
+ 00bd4530 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd42ac bytes 411f0294
+ 00bd4530 bytes 441f0294
- 00bd42b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd42b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4538 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd4538 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd42b4 bytes 606605f9
+ 00bd4538 bytes 60a606f9
- 00bd4294 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd4294 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4518 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd4518 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4294 bytes 686645f9
+ 00bd4518 bytes 68a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06f54e7de6308ce1d6033c01927f1ceb"></a>

### [`00bd42c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd42c8.md) → [`00bd454c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md) _ZN8firebase4auth27too_many_requests_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd457c",
      "incomplete_value": true,
      "site": "00bd457c",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42f8",
      "incomplete_value": true,
      "site": "00bd42f8",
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
            "const:ac8:8"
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
      "definition_site": "00bd4560",
      "incomplete_value": true,
      "site": "00bd4560",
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
      "definition_site": "00bd42dc",
      "incomplete_value": true,
      "site": "00bd42dc",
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
      "definition_site": "00bd4568",
      "incomplete_value": false,
      "site": "00bd4574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd42e4",
      "incomplete_value": false,
      "site": "00bd42f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd455c",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4568",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd457c",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd455c",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4568",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd457c",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd42f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd42c8.md#insn-00bd42f0) · [`00bd42f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd42c8.md#insn-00bd42f8) · [`00bd42d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd42c8.md#insn-00bd42d8)
- 新版 [`00bd4574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd4574) · [`00bd457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd457c) · [`00bd455c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd454c.md#insn-00bd455c)

~~~diff
- 00bd42f0 ["INT_ADD", "register:40f0:8", ["const:bd42f0:8", "const:4:8"]]
- 00bd42f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4574 ["INT_ADD", "register:40f0:8", ["const:bd4574:8", "const:4:8"]]
+ 00bd4574 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd42f0 bytes 301f0294
+ 00bd4574 bytes 331f0294
- 00bd42f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd42f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd457c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd457c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd42f8 bytes 606605f9
+ 00bd457c bytes 60a606f9
- 00bd42d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ac8:8"]]
- 00bd42d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd455c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00bd455c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd42d8 bytes 686645f9
+ 00bd455c bytes 68a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a10b345d6b69cc451556fbc8310d685"></a>

### [`00bd4318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4318.md) → [`00bd459c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md) _ZN8firebase4auth27too_many_requests_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd45f4",
      "incomplete_value": true,
      "site": "00bd45f4",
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
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4370",
      "incomplete_value": true,
      "site": "00bd4370",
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
            "const:ad0:8"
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
      "definition_site": "00bd45d0",
      "incomplete_value": true,
      "site": "00bd45dc",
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
                "const:d48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd434c",
      "incomplete_value": true,
      "site": "00bd4358",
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
                "const:ac8:8"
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
      "00bd45b0",
      "READ",
      [
        "storage",
        "01127ad0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd45d0",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd45f4",
      "WRITE",
      [
        "storage",
        "01127ad0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd45b0",
      "READ",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd45d0",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd45f4",
      "WRITE",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4318.md#insn-00bd4358) · [`00bd4370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4318.md#insn-00bd4370) · [`00bd432c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4318.md#insn-00bd432c)
- 新版 [`00bd45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45dc) · [`00bd45f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45f4) · [`00bd45b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd459c.md#insn-00bd45b0)

~~~diff
- 00bd4358 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4358 ["INT_ADD", "register:40f0:8", ["const:bd4358:8", "const:4:8"]]
- 00bd4358 ["CALLIND", null, ["register:0:8"]]
+ 00bd45dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd45dc ["INT_ADD", "register:40f0:8", ["const:bd45dc:8", "const:4:8"]]
+ 00bd45dc ["CALLIND", null, ["register:0:8"]]
- 00bd4358 bytes 00013fd6
+ 00bd45dc bytes 00013fd6
- 00bd4370 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd4370 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ad0:8"]]
- 00bd4370 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd45f4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd45f4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d50:8"]]
+ 00bd45f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd4370 bytes a0422b39
+ 00bd45f4 bytes a0423539
- 00bd432c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ad0:8"]]
- 00bd432c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd432c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd45b0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d50:8"]]
+ 00bd45b0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd45b0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd432c bytes a8426b39
+ 00bd45b0 bytes a8427539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-317cfa95467c0f09c40db89f6dd50089"></a>

### [`00bd4384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4384.md) → [`00bd4608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md) _ZN8firebase4auth27too_many_requests_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd4644",
      "incomplete_value": true,
      "site": "00bd4644",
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
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd43c0",
      "incomplete_value": true,
      "site": "00bd43c0",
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
            "const:ad0:8"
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
      "definition_site": "00bd4664",
      "incomplete_value": true,
      "site": "00bd4664",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd43e0",
      "incomplete_value": true,
      "site": "00bd43e0",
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
            "const:ac8:8"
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
      "definition_site": "00bd4620",
      "incomplete_value": true,
      "site": "00bd4620",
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
      "definition_site": "00bd439c",
      "incomplete_value": true,
      "site": "00bd439c",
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
      "00bd461c",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4628",
      "READ",
      [
        "storage",
        "01127ad0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4644",
      "WRITE",
      [
        "storage",
        "01127ad0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd461c",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4628",
      "READ",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4644",
      "WRITE",
      [
        "storage",
        "01127d50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd43c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4384.md#insn-00bd43c0) · [`00bd43dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4384.md#insn-00bd43dc) · [`00bd43e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4384.md#insn-00bd43e0)
- 新版 [`00bd4644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd4644) · [`00bd4660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd4660) · [`00bd4664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4608.md#insn-00bd4664)

~~~diff
- 00bd43c0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd43c0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd43c0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ad0:8"]]
- 00bd43c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd4644 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd4644 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd4644 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d50:8"]]
+ 00bd4644 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd43c0 bytes bf422b39
+ 00bd4644 bytes bf423539
- 00bd43dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd43dc ["INT_ADD", "register:40f0:8", ["const:bd43dc:8", "const:4:8"]]
- 00bd43dc ["CALLIND", null, ["register:0:8"]]
+ 00bd4660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd4660 ["INT_ADD", "register:40f0:8", ["const:bd4660:8", "const:4:8"]]
+ 00bd4660 ["CALLIND", null, ["register:0:8"]]
- 00bd43dc bytes 00013fd6
+ 00bd4660 bytes 00013fd6
- 00bd43e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac8:8"]]
- 00bd43e0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd43e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd4664 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00bd4664 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd4664 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd43e0 bytes 9f6605f9
+ 00bd4664 bytes 9fa606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb177fbeebb7a0331388f1050785d3d6"></a>

### [`00bd43f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd43f4.md) → [`00bd4678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md) _ZN8firebase4auth27too_many_requests_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd46b8",
      "incomplete_value": true,
      "site": "00bd46b8",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4434",
      "incomplete_value": true,
      "site": "00bd4434",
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
            "const:ac8:8"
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
      "definition_site": "00bd4694",
      "incomplete_value": true,
      "site": "00bd4694",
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
      "definition_site": "00bd4410",
      "incomplete_value": true,
      "site": "00bd4410",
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
      "definition_site": "00bd469c",
      "incomplete_value": false,
      "site": "00bd46b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4418",
      "incomplete_value": false,
      "site": "00bd442c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd468c",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd469c",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd46b8",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd468c",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd469c",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd46b8",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd442c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd43f4.md#insn-00bd442c) · [`00bd4434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd43f4.md#insn-00bd4434) · [`00bd4408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd43f4.md#insn-00bd4408)
- 新版 [`00bd46b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd46b0) · [`00bd46b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd46b8) · [`00bd468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4678.md#insn-00bd468c)

~~~diff
- 00bd442c ["INT_ADD", "register:40f0:8", ["const:bd442c:8", "const:4:8"]]
- 00bd442c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd46b0 ["INT_ADD", "register:40f0:8", ["const:bd46b0:8", "const:4:8"]]
+ 00bd46b0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd442c bytes e11e0294
+ 00bd46b0 bytes e41e0294
- 00bd4434 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac8:8"]]
- 00bd4434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd46b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00bd46b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4434 bytes 806605f9
+ 00bd46b8 bytes 80a606f9
- 00bd4408 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac8:8"]]
- 00bd4408 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd468c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00bd468c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4408 bytes 816645f9
+ 00bd468c bytes 81a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7812c4362deaf92ffa418a6d3270863a"></a>

### [`00bd4464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4464.md) → [`00bd46e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd46e8.md) _ZN8firebase4auth27too_many_requests_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd4704",
      "incomplete_value": false,
      "site": "00bd4708",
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
      "definition_site": "00bd4480",
      "incomplete_value": false,
      "site": "00bd4484",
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
      "definition_site": "00bd4714",
      "incomplete_value": true,
      "site": "00bd4720",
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
      "definition_site": "00bd4490",
      "incomplete_value": true,
      "site": "00bd449c",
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
      "00bd4704",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd4714",
      "DATA",
      [
        "storage",
        "01127ad8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4704",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd4714",
      "DATA",
      [
        "storage",
        "01127d58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4464.md#insn-00bd4484) · [`00bd4480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4464.md#insn-00bd4480) · [`00bd448c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4464.md#insn-00bd448c)
- 新版 [`00bd4708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd46e8.md#insn-00bd4708) · [`00bd4704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd46e8.md#insn-00bd4704) · [`00bd4710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd46e8.md#insn-00bd4710)

~~~diff
- 00bd4484 ["INT_ADD", "register:40f0:8", ["const:bd4484:8", "const:4:8"]]
- 00bd4484 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd4708 ["INT_ADD", "register:40f0:8", ["const:bd4708:8", "const:4:8"]]
+ 00bd4708 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd4484 bytes 071f0294
+ 00bd4708 bytes 0a1f0294
- 00bd4480 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd4480 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4480 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4480 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4704 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd4704 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4704 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4704 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4480 bytes 008c1191
+ 00bd4704 bytes 00600f91
- 00bd448c ["COPY", "tmp:0:8", ["const:ad8:8"]]
- 00bd448c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd448c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd448c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd4710 ["COPY", "tmp:0:8", ["const:d58:8"]]
+ 00bd4710 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4710 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4710 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd448c bytes 08612b91
+ 00bd4710 bytes 08613591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3a8071a6ccbddb900e657624054b8b2"></a>

### [`00bd44a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd44a0.md) → [`00bd4724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md) _ZN8firebase4auth27too_many_requests_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd4764",
      "incomplete_value": true,
      "site": "00bd4764",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44e0",
      "incomplete_value": true,
      "site": "00bd44e0",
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
            "const:ac8:8"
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
      "definition_site": "00bd4740",
      "incomplete_value": true,
      "site": "00bd4740",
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
      "definition_site": "00bd44bc",
      "incomplete_value": true,
      "site": "00bd44bc",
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
      "definition_site": "00bd4748",
      "incomplete_value": false,
      "site": "00bd475c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:c09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd44c4",
      "incomplete_value": false,
      "site": "00bd44d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "00bd4738",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4748",
      "PARAM",
      [
        "storage",
        "002b5d28",
        null,
        "string"
      ]
    ],
    [
      "00bd4764",
      "WRITE",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4738",
      "READ",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4748",
      "PARAM",
      [
        "storage",
        "002b5c09",
        null,
        "string"
      ]
    ],
    [
      "00bd4764",
      "WRITE",
      [
        "storage",
        "01127d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd44d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd44a0.md#insn-00bd44d8) · [`00bd44e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd44a0.md#insn-00bd44e0) · [`00bd44b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd44a0.md#insn-00bd44b4)
- 新版 [`00bd475c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd475c) · [`00bd4764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd4764) · [`00bd4738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4724.md#insn-00bd4738)

~~~diff
- 00bd44d8 ["INT_ADD", "register:40f0:8", ["const:bd44d8:8", "const:4:8"]]
- 00bd44d8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd475c ["INT_ADD", "register:40f0:8", ["const:bd475c:8", "const:4:8"]]
+ 00bd475c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd44d8 bytes b61e0294
+ 00bd475c bytes b91e0294
- 00bd44e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac8:8"]]
- 00bd44e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4764 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00bd4764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd44e0 bytes 806605f9
+ 00bd4764 bytes 80a606f9
- 00bd44b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ac8:8"]]
- 00bd44b4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4738 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00bd4738 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd44b4 bytes 816645f9
+ 00bd4738 bytes 81a646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24f28dfbd337bb85ba3ad437720f8045"></a>

### [`00bd4510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4510.md) → [`00bd4794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md) _ZN8firebase4auth27too_many_requests_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd47b0",
      "incomplete_value": false,
      "site": "00bd47b4",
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
      "definition_site": "00bd452c",
      "incomplete_value": false,
      "site": "00bd4530",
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
      "definition_site": "00bd47c0",
      "incomplete_value": true,
      "site": "00bd47cc",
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
      "definition_site": "00bd453c",
      "incomplete_value": true,
      "site": "00bd4548",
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
      "00bd47b0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd47c0",
      "DATA",
      [
        "storage",
        "01127ae0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd47b0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd47c0",
      "DATA",
      [
        "storage",
        "01127d60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4510.md#insn-00bd4530) · [`00bd452c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4510.md#insn-00bd452c) · [`00bd4538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4510.md#insn-00bd4538)
- 新版 [`00bd47b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47b4) · [`00bd47b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47b0) · [`00bd47bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4794.md#insn-00bd47bc)

~~~diff
- 00bd4530 ["INT_ADD", "register:40f0:8", ["const:bd4530:8", "const:4:8"]]
- 00bd4530 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd47b4 ["INT_ADD", "register:40f0:8", ["const:bd47b4:8", "const:4:8"]]
+ 00bd47b4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd4530 bytes dc1e0294
+ 00bd47b4 bytes df1e0294
- 00bd452c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd452c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd452c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd452c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd47b0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd47b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd47b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd47b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd452c bytes 00681891
+ 00bd47b0 bytes 003c1691
- 00bd4538 ["COPY", "tmp:0:8", ["const:ae0:8"]]
- 00bd4538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd47bc ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 00bd47bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd47bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd47bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd4538 bytes 08812b91
+ 00bd47bc bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4c0b85f50e25587041c9d19a039b175"></a>

### [`00bd454c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd454c.md) → [`00bd47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md) _ZN8firebase4auth18firebase_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bd47fc",
      "incomplete_value": true,
      "site": "00bd47fc",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4578",
      "incomplete_value": true,
      "site": "00bd4578",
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
            "const:ae8:8"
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
      "definition_site": "00bd47e4",
      "incomplete_value": true,
      "site": "00bd47e4",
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
      "definition_site": "00bd4560",
      "incomplete_value": true,
      "site": "00bd4560",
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
      "definition_site": "00bd47f0",
      "incomplete_value": false,
      "site": "00bd47f4",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd456c",
      "incomplete_value": false,
      "site": "00bd4570",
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
            "const:db5:8"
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
      "00bd47e0",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd47f0",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd47fc",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd47e0",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd47f0",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd47fc",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd454c.md#insn-00bd4570) · [`00bd4578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd454c.md#insn-00bd4578) · [`00bd455c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd454c.md#insn-00bd455c)
- 新版 [`00bd47f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47f4) · [`00bd47fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47fc) · [`00bd47e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd47d0.md#insn-00bd47e0)

~~~diff
- 00bd4570 ["INT_ADD", "register:40f0:8", ["const:bd4570:8", "const:4:8"]]
- 00bd4570 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd47f4 ["INT_ADD", "register:40f0:8", ["const:bd47f4:8", "const:4:8"]]
+ 00bd47f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4570 bytes 901e0294
+ 00bd47f4 bytes 931e0294
- 00bd4578 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd4578 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd47fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd47fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4578 bytes 607605f9
+ 00bd47fc bytes 60b606f9
- 00bd455c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd455c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd47e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd47e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd455c bytes 687645f9
+ 00bd47e0 bytes 68b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a7ed0b84272943f51cca64032c1c958"></a>

### [`00bd458c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd458c.md) → [`00bd4810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md) _ZN8firebase4auth18firebase_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorI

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
      "definition_site": "00bd483c",
      "incomplete_value": true,
      "site": "00bd483c",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45b8",
      "incomplete_value": true,
      "site": "00bd45b8",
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
            "const:ae8:8"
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
      "definition_site": "00bd4824",
      "incomplete_value": true,
      "site": "00bd4824",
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
      "definition_site": "00bd45a0",
      "incomplete_value": true,
      "site": "00bd45a0",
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
      "definition_site": "00bd482c",
      "incomplete_value": false,
      "site": "00bd4834",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45a8",
      "incomplete_value": false,
      "site": "00bd45b0",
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
            "const:db5:8"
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
      "00bd4820",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd482c",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd483c",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4820",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd482c",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd483c",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd45b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd458c.md#insn-00bd45b0) · [`00bd45b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd458c.md#insn-00bd45b8) · [`00bd459c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd458c.md#insn-00bd459c)
- 新版 [`00bd4834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd4834) · [`00bd483c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd483c) · [`00bd4820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4810.md#insn-00bd4820)

~~~diff
- 00bd45b0 ["INT_ADD", "register:40f0:8", ["const:bd45b0:8", "const:4:8"]]
- 00bd45b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4834 ["INT_ADD", "register:40f0:8", ["const:bd4834:8", "const:4:8"]]
+ 00bd4834 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd45b0 bytes 801e0294
+ 00bd4834 bytes 831e0294
- 00bd45b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd45b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd483c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd483c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd45b8 bytes 607605f9
+ 00bd483c bytes 60b606f9
- 00bd459c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd459c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4820 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd4820 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd459c bytes 687645f9
+ 00bd4820 bytes 68b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d591beb4c0e2aa0df77dbbffec8300ca"></a>

### [`00bd45cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd45cc.md) → [`00bd4850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md) _ZN8firebase4auth18firebase_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd4880",
      "incomplete_value": true,
      "site": "00bd4880",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45fc",
      "incomplete_value": true,
      "site": "00bd45fc",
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
            "const:ae8:8"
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
      "definition_site": "00bd4864",
      "incomplete_value": true,
      "site": "00bd4864",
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
      "definition_site": "00bd45e0",
      "incomplete_value": true,
      "site": "00bd45e0",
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
      "definition_site": "00bd4870",
      "incomplete_value": false,
      "site": "00bd4878",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd45ec",
      "incomplete_value": false,
      "site": "00bd45f4",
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
            "const:db5:8"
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
      "00bd4860",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4870",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd4880",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4860",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4870",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd4880",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd45f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd45cc.md#insn-00bd45f4) · [`00bd45fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd45cc.md#insn-00bd45fc) · [`00bd45dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd45cc.md#insn-00bd45dc)
- 新版 [`00bd4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4878) · [`00bd4880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4880) · [`00bd4860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4850.md#insn-00bd4860)

~~~diff
- 00bd45f4 ["INT_ADD", "register:40f0:8", ["const:bd45f4:8", "const:4:8"]]
- 00bd45f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4878 ["INT_ADD", "register:40f0:8", ["const:bd4878:8", "const:4:8"]]
+ 00bd4878 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd45f4 bytes 6f1e0294
+ 00bd4878 bytes 721e0294
- 00bd45fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd45fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4880 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd4880 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd45fc bytes 607605f9
+ 00bd4880 bytes 60b606f9
- 00bd45dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd45dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4860 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd4860 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd45dc bytes 687645f9
+ 00bd4860 bytes 68b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaa5441472e01e96364adf7338e17ffa"></a>

### [`00bd4610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4610.md) → [`00bd4894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md) _ZN8firebase4auth18firebase_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd48c4",
      "incomplete_value": true,
      "site": "00bd48c4",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4640",
      "incomplete_value": true,
      "site": "00bd4640",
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
            "const:ae8:8"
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
      "definition_site": "00bd48a8",
      "incomplete_value": true,
      "site": "00bd48a8",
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
      "definition_site": "00bd4624",
      "incomplete_value": true,
      "site": "00bd4624",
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
      "definition_site": "00bd48b0",
      "incomplete_value": false,
      "site": "00bd48bc",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd462c",
      "incomplete_value": false,
      "site": "00bd4638",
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
            "const:db5:8"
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
      "00bd48a4",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd48b0",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd48c4",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd48a4",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd48b0",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd48c4",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4610.md#insn-00bd4638) · [`00bd4640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4610.md#insn-00bd4640) · [`00bd4620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4610.md#insn-00bd4620)
- 新版 [`00bd48bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48bc) · [`00bd48c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48c4) · [`00bd48a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4894.md#insn-00bd48a4)

~~~diff
- 00bd4638 ["INT_ADD", "register:40f0:8", ["const:bd4638:8", "const:4:8"]]
- 00bd4638 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd48bc ["INT_ADD", "register:40f0:8", ["const:bd48bc:8", "const:4:8"]]
+ 00bd48bc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4638 bytes 5e1e0294
+ 00bd48bc bytes 611e0294
- 00bd4640 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd4640 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd48c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd48c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4640 bytes 607605f9
+ 00bd48c4 bytes 60b606f9
- 00bd4620 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ae8:8"]]
- 00bd4620 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd48a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00bd48a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4620 bytes 687645f9
+ 00bd48a4 bytes 68b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5ff0bbbda226e368532ebaa87800e0e"></a>

### [`00bd4660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4660.md) → [`00bd48e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md) _ZN8firebase4auth18firebase_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd493c",
      "incomplete_value": true,
      "site": "00bd493c",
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
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd46b8",
      "incomplete_value": true,
      "site": "00bd46b8",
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
            "const:af0:8"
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
      "definition_site": "00bd4918",
      "incomplete_value": true,
      "site": "00bd4924",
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
                "const:d68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4694",
      "incomplete_value": true,
      "site": "00bd46a0",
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
                "const:ae8:8"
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
      "00bd48f8",
      "READ",
      [
        "storage",
        "01127af0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4918",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd493c",
      "WRITE",
      [
        "storage",
        "01127af0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd48f8",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd4918",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd493c",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd46a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4660.md#insn-00bd46a0) · [`00bd46b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4660.md#insn-00bd46b8) · [`00bd4674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4660.md#insn-00bd4674)
- 新版 [`00bd4924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd4924) · [`00bd493c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd493c) · [`00bd48f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd48e4.md#insn-00bd48f8)

~~~diff
- 00bd46a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd46a0 ["INT_ADD", "register:40f0:8", ["const:bd46a0:8", "const:4:8"]]
- 00bd46a0 ["CALLIND", null, ["register:0:8"]]
+ 00bd4924 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd4924 ["INT_ADD", "register:40f0:8", ["const:bd4924:8", "const:4:8"]]
+ 00bd4924 ["CALLIND", null, ["register:0:8"]]
- 00bd46a0 bytes 00013fd6
+ 00bd4924 bytes 00013fd6
- 00bd46b8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd46b8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:af0:8"]]
- 00bd46b8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd493c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd493c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d70:8"]]
+ 00bd493c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd46b8 bytes a0c22b39
+ 00bd493c bytes a0c23539
- 00bd4674 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:af0:8"]]
- 00bd4674 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd4674 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd48f8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d70:8"]]
+ 00bd48f8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd48f8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd4674 bytes a8c26b39
+ 00bd48f8 bytes a8c27539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8f0474d00dea49a565a152fbc3287ba"></a>

### [`00bd46cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd46cc.md) → [`00bd4950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md) _ZN8firebase4auth18firebase_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd498c",
      "incomplete_value": true,
      "site": "00bd498c",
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
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4708",
      "incomplete_value": true,
      "site": "00bd4708",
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
            "const:af0:8"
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
      "definition_site": "00bd49ac",
      "incomplete_value": true,
      "site": "00bd49ac",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4728",
      "incomplete_value": true,
      "site": "00bd4728",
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
            "const:ae8:8"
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
      "definition_site": "00bd4968",
      "incomplete_value": true,
      "site": "00bd4968",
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
      "definition_site": "00bd46e4",
      "incomplete_value": true,
      "site": "00bd46e4",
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
      "00bd4964",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4970",
      "READ",
      [
        "storage",
        "01127af0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd498c",
      "WRITE",
      [
        "storage",
        "01127af0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd4964",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4970",
      "READ",
      [
        "storage",
        "01127d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd498c",
      "WRITE",
      [
        "storage",
        "01127d70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd46cc.md#insn-00bd4708) · [`00bd4728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd46cc.md#insn-00bd4728) · [`00bd46e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd46cc.md#insn-00bd46e0)
- 新版 [`00bd498c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd498c) · [`00bd49ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd49ac) · [`00bd4964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4950.md#insn-00bd4964)

~~~diff
- 00bd4708 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd4708 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd4708 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:af0:8"]]
- 00bd4708 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd498c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd498c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd498c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d70:8"]]
+ 00bd498c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd4708 bytes bfc22b39
+ 00bd498c bytes bfc23539
- 00bd4728 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd4728 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd4728 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd49ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd49ac ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd49ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd4728 bytes 9f7605f9
+ 00bd49ac bytes 9fb606f9
- 00bd46e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd46e0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4964 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd4964 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd46e0 bytes 817645f9
+ 00bd4964 bytes 81b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba97f8e79e167ad4a40b407f7e0605ae"></a>

### [`00bd473c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd473c.md) → [`00bd49c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md) _ZN8firebase4auth18firebase_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd4a00",
      "incomplete_value": true,
      "site": "00bd4a00",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd477c",
      "incomplete_value": true,
      "site": "00bd477c",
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
            "const:ae8:8"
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
      "definition_site": "00bd49dc",
      "incomplete_value": true,
      "site": "00bd49dc",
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
      "definition_site": "00bd4758",
      "incomplete_value": true,
      "site": "00bd4758",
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
      "definition_site": "00bd49e4",
      "incomplete_value": false,
      "site": "00bd49f8",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4760",
      "incomplete_value": false,
      "site": "00bd4774",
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
            "const:db5:8"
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
      "00bd49d4",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd49e4",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd4a00",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd49d4",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd49e4",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd4a00",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd473c.md#insn-00bd4774) · [`00bd477c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd473c.md#insn-00bd477c) · [`00bd4750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd473c.md#insn-00bd4750)
- 新版 [`00bd49f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd49f8) · [`00bd4a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd4a00) · [`00bd49d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd49c0.md#insn-00bd49d4)

~~~diff
- 00bd4774 ["INT_ADD", "register:40f0:8", ["const:bd4774:8", "const:4:8"]]
- 00bd4774 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd49f8 ["INT_ADD", "register:40f0:8", ["const:bd49f8:8", "const:4:8"]]
+ 00bd49f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4774 bytes 0f1e0294
+ 00bd49f8 bytes 121e0294
- 00bd477c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd477c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4a00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd4a00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd477c bytes 807605f9
+ 00bd4a00 bytes 80b606f9
- 00bd4750 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd4750 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd49d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd49d4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd4750 bytes 817645f9
+ 00bd49d4 bytes 81b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f56ccfa66ee5e52ba179182ea3fbfb59"></a>

### [`00bd47ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47ac.md) → [`00bd4a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md) _ZN8firebase4auth18firebase_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd4a4c",
      "incomplete_value": false,
      "site": "00bd4a50",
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
      "definition_site": "00bd47c8",
      "incomplete_value": false,
      "site": "00bd47cc",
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
      "definition_site": "00bd4a5c",
      "incomplete_value": true,
      "site": "00bd4a68",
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
      "definition_site": "00bd47d8",
      "incomplete_value": true,
      "site": "00bd47e4",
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
      "00bd4a4c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd4a5c",
      "DATA",
      [
        "storage",
        "01127af8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4a4c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd4a5c",
      "DATA",
      [
        "storage",
        "01127d78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd47cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47ac.md#insn-00bd47cc) · [`00bd47c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47ac.md#insn-00bd47c8) · [`00bd47d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47ac.md#insn-00bd47d4)
- 新版 [`00bd4a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a50) · [`00bd4a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a4c) · [`00bd4a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a30.md#insn-00bd4a58)

~~~diff
- 00bd47cc ["INT_ADD", "register:40f0:8", ["const:bd47cc:8", "const:4:8"]]
- 00bd47cc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd4a50 ["INT_ADD", "register:40f0:8", ["const:bd4a50:8", "const:4:8"]]
+ 00bd4a50 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd47cc bytes 351e0294
+ 00bd4a50 bytes 381e0294
- 00bd47c8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd47c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd47c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd47c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4a4c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd4a4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4a4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4a4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd47c8 bytes 008c1191
+ 00bd4a4c bytes 00600f91
- 00bd47d4 ["COPY", "tmp:0:8", ["const:af8:8"]]
- 00bd47d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd47d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd47d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd4a58 ["COPY", "tmp:0:8", ["const:d78:8"]]
+ 00bd4a58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4a58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4a58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd47d4 bytes 08e12b91
+ 00bd4a58 bytes 08e13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2edb5a65ec2bf216edfeda8e52c978cd"></a>

### [`00bd47e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47e8.md) → [`00bd4a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md) _ZN8firebase4auth18firebase_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd4aac",
      "incomplete_value": true,
      "site": "00bd4aac",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4828",
      "incomplete_value": true,
      "site": "00bd4828",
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
            "const:ae8:8"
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
      "definition_site": "00bd4a88",
      "incomplete_value": true,
      "site": "00bd4a88",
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
      "definition_site": "00bd4804",
      "incomplete_value": true,
      "site": "00bd4804",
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
      "definition_site": "00bd4a90",
      "incomplete_value": true,
      "site": "00bd4aa4",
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
            "const:d2a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd480c",
      "incomplete_value": true,
      "site": "00bd4820",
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
            "const:db5:8"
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
      "00bd4a80",
      "READ",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4a90",
      "PARAM",
      [
        "storage",
        "002a2db5",
        null,
        "string"
      ]
    ],
    [
      "00bd4aac",
      "WRITE",
      [
        "storage",
        "01127ae8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd4a80",
      "READ",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4a90",
      "PARAM",
      [
        "storage",
        "002a2d2a",
        null,
        "string"
      ]
    ],
    [
      "00bd4aac",
      "WRITE",
      [
        "storage",
        "01127d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47e8.md#insn-00bd4820) · [`00bd4828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47e8.md#insn-00bd4828) · [`00bd47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd47e8.md#insn-00bd47fc)
- 新版 [`00bd4aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4aa4) · [`00bd4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4aac) · [`00bd4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4a6c.md#insn-00bd4a80)

~~~diff
- 00bd4820 ["INT_ADD", "register:40f0:8", ["const:bd4820:8", "const:4:8"]]
- 00bd4820 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd4aa4 ["INT_ADD", "register:40f0:8", ["const:bd4aa4:8", "const:4:8"]]
+ 00bd4aa4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd4820 bytes e41d0294
+ 00bd4aa4 bytes e71d0294
- 00bd4828 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd4828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4aac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd4aac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd4828 bytes 807605f9
+ 00bd4aac bytes 80b606f9
- 00bd47fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ae8:8"]]
- 00bd47fc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd4a80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00bd4a80 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd47fc bytes 817645f9
+ 00bd4a80 bytes 81b646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10156ab2242b29bf3dcef13b73cafe3f"></a>

### [`00bd4858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4858.md) → [`00bd4adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md) _ZN8firebase4auth18firebase_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd4af8",
      "incomplete_value": false,
      "site": "00bd4afc",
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
      "definition_site": "00bd4874",
      "incomplete_value": false,
      "site": "00bd4878",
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
      "definition_site": "00bd4b08",
      "incomplete_value": true,
      "site": "00bd4b14",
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
      "definition_site": "00bd4884",
      "incomplete_value": true,
      "site": "00bd4890",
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
      "00bd4af8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd4b08",
      "DATA",
      [
        "storage",
        "01127b00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4af8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd4b08",
      "DATA",
      [
        "storage",
        "01127d80",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd4878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4858.md#insn-00bd4878) · [`00bd4874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4858.md#insn-00bd4874) · [`00bd4880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4858.md#insn-00bd4880)
- 新版 [`00bd4afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4afc) · [`00bd4af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4af8) · [`00bd4b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4adc.md#insn-00bd4b04)

~~~diff
- 00bd4878 ["INT_ADD", "register:40f0:8", ["const:bd4878:8", "const:4:8"]]
- 00bd4878 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd4afc ["INT_ADD", "register:40f0:8", ["const:bd4afc:8", "const:4:8"]]
+ 00bd4afc ["CALL", null, ["callee:00c5c330:8"]]
- 00bd4878 bytes 0a1e0294
+ 00bd4afc bytes 0d1e0294
- 00bd4874 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd4874 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4874 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd4874 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd4af8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd4af8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4af8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd4af8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd4874 bytes 00681891
+ 00bd4af8 bytes 003c1691
- 00bd4880 ["COPY", "tmp:0:8", ["const:b00:8"]]
- 00bd4880 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4880 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd4880 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd4b04 ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 00bd4b04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4b04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd4b04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd4880 bytes 08012c91
+ 00bd4b04 bytes 08013691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f9d918a68312664267a919108e6e93c"></a>

### [`00bd4894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4894.md) → [`00bd4b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md) _ZN8firebase4auth20CacheCommonMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ed30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed30.md) · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 1件 [`00c5efc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efc0.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 83.67% / 新版 83.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 25件, `store_condition` 1件, `store_destination` 15件

アドレスに依存する影響 `branch_value` 14件, `store_condition` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd4b5c",
      "incomplete_value": true,
      "site": "00bd4b5c",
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
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd48d8",
      "incomplete_value": true,
      "site": "00bd48d8",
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
            "const:a68:8"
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
      "definition_site": "00bd4bb4",
      "incomplete_value": true,
      "site": "00bd4bb4",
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
            "const:b88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4930",
      "incomplete_value": true,
      "site": "00bd4930",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd4c0c",
      "incomplete_value": true,
      "site": "00bd4c0c",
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
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd4988",
      "incomplete_value": true,
      "site": "00bd4988",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd4b30",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4b5c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4b74",
      "PARAM",
      [
        "storage",
        "01127a78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd4b30",
      "READ",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4b5c",
      "WRITE",
      [
        "storage",
        "01127ce8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd4b74",
      "PARAM",
      [
        "storage",
        "01127cf8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd48d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4894.md#insn-00bd48d8) · [`00bd48f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4894.md#insn-00bd48f0) · [`00bd4900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4894.md#insn-00bd4900)
- 新版 [`00bd4b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4b5c) · [`00bd4b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4b74) · [`00bd4b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd4/00bd4b18.md#insn-00bd4b84)

~~~diff
- 00bd48d8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
- 00bd48d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd4b5c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ce8:8"]]
+ 00bd4b5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd48d8 bytes a03605f9
+ 00bd4b5c bytes a07606f9
- 00bd48f0 ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00bd48f0 ["INT_CARRY", "register:105:1", ["register:4020:8", "tmp:0:8"]]
- 00bd48f0 ["INT_SCARRY", "register:106:1", ["register:4020:8", "tmp:0:8"]]
- 00bd48f0 ["INT_ADD", "tmp:1:8", ["register:4020:8", "tmp:0:8"]]
+ 00bd4b74 ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 00bd4b74 ["INT_CARRY", "register:105:1", ["register:4020:8", "tmp:0:8"]]
+ 00bd4b74 ["INT_SCARRY", "register:106:1", ["register:4020:8", "tmp:0:8"]]
+ 00bd4b74 ["INT_ADD", "tmp:1:8", ["register:4020:8", "tmp:0:8"]]
- 00bd48f0 bytes 84e02991
+ 00bd4b74 bytes 84e03391
- 00bd4900 ["INT_ADD", "register:40f0:8", ["const:bd4900:8", "const:4:8"]]
- 00bd4900 ["CALL", null, ["callee:00c5c260:8"]]
+ 00bd4b84 ["INT_ADD", "register:40f0:8", ["const:bd4b84:8", "const:4:8"]]
+ 00bd4b84 ["CALL", null, ["callee:00c5c260:8"]]
- 00bd4900 bytes b41d0294
+ 00bd4b84 bytes b71d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-868453e10779d862209c79e805a859e9"></a>

### [`00bd4df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4df0.md) → [`00bd5074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md) _ZN8firebase4auth20ReleaseCommonClassesEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ed40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed40.md) · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efd0.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 12件, `store_destination` 30件

アドレスに依存する影響 `branch_value` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd50b0",
      "incomplete_value": true,
      "site": "00bd50b0",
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
      "definition_site": "00bd4e2c",
      "incomplete_value": true,
      "site": "00bd4e2c",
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
      "definition_site": "00bd50d0",
      "incomplete_value": true,
      "site": "00bd50d0",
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
      "definition_site": "00bd4e4c",
      "incomplete_value": true,
      "site": "00bd4e4c",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd50fc",
      "incomplete_value": true,
      "site": "00bd50fc",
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
      "definition_site": "00bd4e78",
      "incomplete_value": true,
      "site": "00bd4e78",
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
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd5088",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5098",
      "READ",
      [
        "storage",
        "01127910",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd50b0",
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
      "00bd5088",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5098",
      "READ",
      [
        "storage",
        "01127b90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd50b0",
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

- 旧版 [`00bd4e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4df0.md#insn-00bd4e28) · [`00bd4e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4df0.md#insn-00bd4e2c) · [`00bd4e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd4/00bd4df0.md#insn-00bd4e4c)
- 新版 [`00bd50ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd50ac) · [`00bd50b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd50b0) · [`00bd50d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5074.md#insn-00bd50d0)

~~~diff
- 00bd4e28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd4e28 ["INT_ADD", "register:40f0:8", ["const:bd4e28:8", "const:4:8"]]
- 00bd4e28 ["CALLIND", null, ["register:0:8"]]
+ 00bd50ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd50ac ["INT_ADD", "register:40f0:8", ["const:bd50ac:8", "const:4:8"]]
+ 00bd50ac ["CALLIND", null, ["register:0:8"]]
- 00bd4e28 bytes 00013fd6
+ 00bd50ac bytes 00013fd6
- 00bd4e2c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd4e2c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd4e2c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:910:8"]]
- 00bd4e2c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd50b0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd50b0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd50b0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b90:8"]]
+ 00bd50b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd4e2c bytes bf422439
+ 00bd50b0 bytes bf422e39
- 00bd4e4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
- 00bd4e4c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd4e4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd50d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b88:8"]]
+ 00bd50d0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd50d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd4e4c bytes 9f8604f9
+ 00bd50d0 bytes 9fc605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f68bccd19e813333c6a236321a094a9"></a>

### [`00bd5288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5288.md) → [`00bd550c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md) _ZN8firebase4auth22ErrorCodeFromExceptionEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ee20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee20.md) · 呼出先 10件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0b0.md) · 呼出先 10件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.91% / 新版 84.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 9件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bd5630",
      "incomplete_value": true,
      "site": "00bd5630",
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
                "const:be8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd53ac",
      "incomplete_value": true,
      "site": "00bd53ac",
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
                "const:968:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bd5638",
      "incomplete_value": true,
      "site": "00bd5638",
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
      "definition_site": "00bd53b4",
      "incomplete_value": true,
      "site": "00bd53b4",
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
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bd5638",
      "incomplete_value": false,
      "site": "00bd5638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c93000:8"
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd53b4",
      "incomplete_value": false,
      "site": "00bd53b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd5550",
      "READ",
      [
        "storage",
        "01127a88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5570",
      "READ",
      [
        "storage",
        "01127a98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd55fc",
      "READ",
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
      "00bd5550",
      "READ",
      [
        "storage",
        "01127d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5570",
      "READ",
      [
        "storage",
        "01127d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd55fc",
      "READ",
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

- 旧版 [`00bd52dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5288.md#insn-00bd52dc) · [`00bd52f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5288.md#insn-00bd52f8) · [`00bd52cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5288.md#insn-00bd52cc)
- 新版 [`00bd5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd5560) · [`00bd557c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd557c) · [`00bd5550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd550c.md#insn-00bd5550)

~~~diff
- 00bd52dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd52dc ["INT_ADD", "register:40f0:8", ["const:bd52dc:8", "const:4:8"]]
- 00bd52dc ["CALLIND", null, ["register:0:8"]]
+ 00bd5560 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd5560 ["INT_ADD", "register:40f0:8", ["const:bd5560:8", "const:4:8"]]
+ 00bd5560 ["CALLIND", null, ["register:0:8"]]
- 00bd52dc bytes 00013fd6
+ 00bd5560 bytes 00013fd6
- 00bd52f8 ["INT_ADD", "register:40f0:8", ["const:bd52f8:8", "const:4:8"]]
- 00bd52f8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd557c ["INT_ADD", "register:40f0:8", ["const:bd557c:8", "const:4:8"]]
+ 00bd557c ["CALL", null, ["callee:00497ba4:8"]]
- 00bd52f8 bytes 270ae397
+ 00bd557c bytes 8a09e397
- 00bd52cc ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a88:8"]]
- 00bd52cc ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd5550 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:d08:8"]]
+ 00bd5550 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd52cc bytes e24645f9
+ 00bd5550 bytes e28646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22dfc79fca022814dbed0ddc2c147f56"></a>

### [`00bd58bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md) → [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) _ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`00bcf158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf158.md) [`00bcf920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf920.md) [`00bcfb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb90.md) [`00bcfd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md) [`00bcffa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md) · 呼出先 11件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5ba90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba90.md) [`00c5bad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bad0.md) [`00c5baf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baf0.md)
- 新版 呼出元 11件 [`00bcf3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf3dc.md) [`00bcfba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfba4.md) [`00bcfe14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfe14.md) [`00bcffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md) [`00bd022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md) · 呼出先 11件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5bd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd60.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.08% / 新版 98.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd5b94",
      "incomplete_value": true,
      "site": "00bd5ba0",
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5910",
      "incomplete_value": true,
      "site": "00bd591c",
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
                "const:918:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd5c30",
      "incomplete_value": true,
      "site": "00bd5c3c",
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
                "const:ba0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd59ac",
      "incomplete_value": true,
      "site": "00bd59b8",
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
                "const:920:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd5b94",
      "READ",
      [
        "storage",
        "01127918",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5c30",
      "READ",
      [
        "storage",
        "01127920",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5c70",
      "READ",
      [
        "storage",
        "01127928",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd5b94",
      "READ",
      [
        "storage",
        "01127b98",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5c30",
      "READ",
      [
        "storage",
        "01127ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5c70",
      "READ",
      [
        "storage",
        "01127ba8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd591c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md#insn-00bd591c) · [`00bd59b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md#insn-00bd59b8) · [`00bd5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md#insn-00bd5900)
- 新版 [`00bd5ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5ba0) · [`00bd5c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5c3c) · [`00bd5b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md#insn-00bd5b84)

~~~diff
- 00bd591c ["INT_ADD", "register:40f0:8", ["const:bd591c:8", "const:4:8"]]
- 00bd591c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd5ba0 ["INT_ADD", "register:40f0:8", ["const:bd5ba0:8", "const:4:8"]]
+ 00bd5ba0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bd591c bytes 9e08e397
+ 00bd5ba0 bytes 0108e397
- 00bd59b8 ["INT_ADD", "register:40f0:8", ["const:bd59b8:8", "const:4:8"]]
- 00bd59b8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd5c3c ["INT_ADD", "register:40f0:8", ["const:bd5c3c:8", "const:4:8"]]
+ 00bd5c3c ["CALL", null, ["callee:00497ba4:8"]]
- 00bd59b8 bytes 7708e397
+ 00bd5c3c bytes da07e397
- 00bd5900 ["INT_ADD", "register:40f0:8", ["const:bd5900:8", "const:4:8"]]
- 00bd5900 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bd5b84 ["INT_ADD", "register:40f0:8", ["const:bd5b84:8", "const:4:8"]]
+ 00bd5b84 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bd5900 bytes 081a0294
+ 00bd5b84 bytes 0b1a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dd636557ee5a41e0155a6728b268b95"></a>

### [`00bd5a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5a84.md) → [`00bd5d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md) _ZN8firebase4auth22ReadAdditionalUserInfoEP7_JNIEnvP8_jobjectPNS0_18AdditionalUserInfoE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ee30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee30.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5ba90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba90.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5f0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0c0.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.41% / 新版 98.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd5d40",
      "incomplete_value": true,
      "site": "00bd5d4c",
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
                "const:bc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5abc",
      "incomplete_value": true,
      "site": "00bd5ac8",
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
                "const:948:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd5d40",
      "READ",
      [
        "storage",
        "01127948",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d5c",
      "READ",
      [
        "storage",
        "01127950",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d78",
      "READ",
      [
        "storage",
        "01127958",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd5d40",
      "READ",
      [
        "storage",
        "01127bc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d5c",
      "READ",
      [
        "storage",
        "01127bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd5d78",
      "READ",
      [
        "storage",
        "01127bd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5a84.md#insn-00bd5ac8) · [`00bd5ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5a84.md#insn-00bd5ab8) · [`00bd5ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5a84.md#insn-00bd5ad4)
- 新版 [`00bd5d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md#insn-00bd5d4c) · [`00bd5d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md#insn-00bd5d3c) · [`00bd5d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5d08.md#insn-00bd5d58)

~~~diff
- 00bd5ac8 ["INT_ADD", "register:40f0:8", ["const:bd5ac8:8", "const:4:8"]]
- 00bd5ac8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd5d4c ["INT_ADD", "register:40f0:8", ["const:bd5d4c:8", "const:4:8"]]
+ 00bd5d4c ["CALL", null, ["callee:00497ba4:8"]]
- 00bd5ac8 bytes 3308e397
+ 00bd5d4c bytes 9607e397
- 00bd5ab8 ["COPY", "tmp:0:8", ["const:948:8"]]
- 00bd5ab8 ["INT_CARRY", "register:105:1", ["register:40c8:8", "tmp:0:8"]]
- 00bd5ab8 ["INT_SCARRY", "register:106:1", ["register:40c8:8", "tmp:0:8"]]
- 00bd5ab8 ["INT_ADD", "tmp:1:8", ["register:40c8:8", "tmp:0:8"]]
+ 00bd5d3c ["COPY", "tmp:0:8", ["const:bc8:8"]]
+ 00bd5d3c ["INT_CARRY", "register:105:1", ["register:40c8:8", "tmp:0:8"]]
+ 00bd5d3c ["INT_SCARRY", "register:106:1", ["register:40c8:8", "tmp:0:8"]]
+ 00bd5d3c ["INT_ADD", "tmp:1:8", ["register:40c8:8", "tmp:0:8"]]
- 00bd5ab8 bytes 39232591
+ 00bd5d3c bytes 39232f91
- 00bd5ad4 ["INT_ADD", "register:40f0:8", ["const:bd5ad4:8", "const:4:8"]]
- 00bd5ad4 ["CALL", null, ["callee:00c5c290:8"]]
+ 00bd5d58 ["INT_ADD", "register:40f0:8", ["const:bd5d58:8", "const:4:8"]]
+ 00bd5d58 ["CALL", null, ["callee:00c5c290:8"]]
- 00bd5ad4 bytes 4b190294
+ 00bd5d58 bytes 4e190294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a82694253b977214fd5b5bbfc7dd7648"></a>

### [`00bd5f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f10.md) → [`00bd6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md) _ZN8firebase4auth10credential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00bd61c0",
      "incomplete_value": true,
      "site": "00bd61c0",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5f3c",
      "incomplete_value": true,
      "site": "00bd5f3c",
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
            "const:b08:8"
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
      "definition_site": "00bd61a8",
      "incomplete_value": true,
      "site": "00bd61a8",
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
      "definition_site": "00bd5f24",
      "incomplete_value": true,
      "site": "00bd5f24",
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
      "definition_site": "00bd61b4",
      "incomplete_value": false,
      "site": "00bd61b8",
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
            "const:d03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5f30",
      "incomplete_value": false,
      "site": "00bd5f34",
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
            "const:da6:8"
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
      "00bd61a4",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61b4",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd61c0",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd61a4",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61b4",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd61c0",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f10.md#insn-00bd5f34) · [`00bd5f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f10.md#insn-00bd5f3c) · [`00bd5f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f10.md#insn-00bd5f20)
- 新版 [`00bd61b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61b8) · [`00bd61c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61c0) · [`00bd61a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6194.md#insn-00bd61a4)

~~~diff
- 00bd5f34 ["INT_ADD", "register:40f0:8", ["const:bd5f34:8", "const:4:8"]]
- 00bd5f34 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd61b8 ["INT_ADD", "register:40f0:8", ["const:bd61b8:8", "const:4:8"]]
+ 00bd61b8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd5f34 bytes 1f180294
+ 00bd61b8 bytes 22180294
- 00bd5f3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5f3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd61c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd61c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd5f3c bytes 608605f9
+ 00bd61c0 bytes 60c606f9
- 00bd5f20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5f20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd61a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd61a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd5f20 bytes 688645f9
+ 00bd61a4 bytes 68c646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52735e827371b67732ef3bdf72b84d2f"></a>

### [`00bd5f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f50.md) → [`00bd61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md) _ZN8firebase4auth10credential19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd6200",
      "incomplete_value": true,
      "site": "00bd6200",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5f7c",
      "incomplete_value": true,
      "site": "00bd5f7c",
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
            "const:b08:8"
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
      "definition_site": "00bd61e8",
      "incomplete_value": true,
      "site": "00bd61e8",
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
      "definition_site": "00bd5f64",
      "incomplete_value": true,
      "site": "00bd5f64",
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
      "definition_site": "00bd61f0",
      "incomplete_value": false,
      "site": "00bd61f8",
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
            "const:d03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5f6c",
      "incomplete_value": false,
      "site": "00bd5f74",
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
            "const:da6:8"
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
      "00bd61e4",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61f0",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd6200",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd61e4",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd61f0",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd6200",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f50.md#insn-00bd5f74) · [`00bd5f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f50.md#insn-00bd5f7c) · [`00bd5f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f50.md#insn-00bd5f60)
- 新版 [`00bd61f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd61f8) · [`00bd6200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd6200) · [`00bd61e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd61d4.md#insn-00bd61e4)

~~~diff
- 00bd5f74 ["INT_ADD", "register:40f0:8", ["const:bd5f74:8", "const:4:8"]]
- 00bd5f74 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd61f8 ["INT_ADD", "register:40f0:8", ["const:bd61f8:8", "const:4:8"]]
+ 00bd61f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd5f74 bytes 0f180294
+ 00bd61f8 bytes 12180294
- 00bd5f7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5f7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6200 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd6200 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd5f7c bytes 608605f9
+ 00bd6200 bytes 60c606f9
- 00bd5f60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5f60 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd61e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd61e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd5f60 bytes 688645f9
+ 00bd61e4 bytes 68c646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac9a386aa247055e95d6a003b0b80816"></a>

### [`00bd5f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f90.md) → [`00bd6214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md) _ZN8firebase4auth10credential10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6244",
      "incomplete_value": true,
      "site": "00bd6244",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5fc0",
      "incomplete_value": true,
      "site": "00bd5fc0",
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
            "const:b08:8"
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
      "definition_site": "00bd6228",
      "incomplete_value": true,
      "site": "00bd6228",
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
      "definition_site": "00bd5fa4",
      "incomplete_value": true,
      "site": "00bd5fa4",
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
      "definition_site": "00bd6234",
      "incomplete_value": false,
      "site": "00bd623c",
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
            "const:d03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5fb0",
      "incomplete_value": false,
      "site": "00bd5fb8",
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
            "const:da6:8"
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
      "00bd6224",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6234",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd6244",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6224",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6234",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd6244",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f90.md#insn-00bd5fb8) · [`00bd5fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f90.md#insn-00bd5fc0) · [`00bd5fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5f90.md#insn-00bd5fa0)
- 新版 [`00bd623c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd623c) · [`00bd6244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd6244) · [`00bd6224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6214.md#insn-00bd6224)

~~~diff
- 00bd5fb8 ["INT_ADD", "register:40f0:8", ["const:bd5fb8:8", "const:4:8"]]
- 00bd5fb8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd623c ["INT_ADD", "register:40f0:8", ["const:bd623c:8", "const:4:8"]]
+ 00bd623c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd5fb8 bytes fe170294
+ 00bd623c bytes 01180294
- 00bd5fc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5fc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6244 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd6244 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd5fc0 bytes 608605f9
+ 00bd6244 bytes 60c606f9
- 00bd5fa0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5fa0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6224 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd6224 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd5fa0 bytes 688645f9
+ 00bd6224 bytes 68c646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c8ade8ef580792312f952ba5346e73a"></a>

### [`00bd5fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5fd4.md) → [`00bd6258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md) _ZN8firebase4auth10credential10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6288",
      "incomplete_value": true,
      "site": "00bd6288",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6004",
      "incomplete_value": true,
      "site": "00bd6004",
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
            "const:b08:8"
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
      "definition_site": "00bd626c",
      "incomplete_value": true,
      "site": "00bd626c",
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
      "definition_site": "00bd5fe8",
      "incomplete_value": true,
      "site": "00bd5fe8",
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
      "definition_site": "00bd6274",
      "incomplete_value": false,
      "site": "00bd6280",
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
            "const:d03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd5ff0",
      "incomplete_value": false,
      "site": "00bd5ffc",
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
            "const:da6:8"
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
      "00bd6268",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6274",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd6288",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6268",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6274",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd6288",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd5ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5fd4.md#insn-00bd5ffc) · [`00bd6004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5fd4.md#insn-00bd6004) · [`00bd5fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5fd4.md#insn-00bd5fe4)
- 新版 [`00bd6280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd6280) · [`00bd6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd6288) · [`00bd6268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6258.md#insn-00bd6268)

~~~diff
- 00bd5ffc ["INT_ADD", "register:40f0:8", ["const:bd5ffc:8", "const:4:8"]]
- 00bd5ffc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6280 ["INT_ADD", "register:40f0:8", ["const:bd6280:8", "const:4:8"]]
+ 00bd6280 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd5ffc bytes ed170294
+ 00bd6280 bytes f0170294
- 00bd6004 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd6004 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6288 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd6288 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6004 bytes 608605f9
+ 00bd6288 bytes 60c606f9
- 00bd5fe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b08:8"]]
- 00bd5fe4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6268 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d88:8"]]
+ 00bd6268 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd5fe4 bytes 688645f9
+ 00bd6268 bytes 68c646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbd5aed56d04647df981cd90198ad797"></a>

### [`00bd6024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6024.md) → [`00bd62a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md) _ZN8firebase4auth10credential15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd6300",
      "incomplete_value": true,
      "site": "00bd6300",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd607c",
      "incomplete_value": true,
      "site": "00bd607c",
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
            "const:b10:8"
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
      "definition_site": "00bd62dc",
      "incomplete_value": true,
      "site": "00bd62e8",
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
                "const:d88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6058",
      "incomplete_value": true,
      "site": "00bd6064",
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
                "const:b08:8"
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
      "00bd62bc",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd62dc",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6300",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd62bc",
      "READ",
      [
        "storage",
        "01127d90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd62dc",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6300",
      "WRITE",
      [
        "storage",
        "01127d90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6024.md#insn-00bd6064) · [`00bd607c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6024.md#insn-00bd607c) · [`00bd6038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6024.md#insn-00bd6038)
- 新版 [`00bd62e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd62e8) · [`00bd6300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd6300) · [`00bd62bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd62a8.md#insn-00bd62bc)

~~~diff
- 00bd6064 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6064 ["INT_ADD", "register:40f0:8", ["const:bd6064:8", "const:4:8"]]
- 00bd6064 ["CALLIND", null, ["register:0:8"]]
+ 00bd62e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd62e8 ["INT_ADD", "register:40f0:8", ["const:bd62e8:8", "const:4:8"]]
+ 00bd62e8 ["CALLIND", null, ["register:0:8"]]
- 00bd6064 bytes 00013fd6
+ 00bd62e8 bytes 00013fd6
- 00bd607c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd607c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b10:8"]]
- 00bd607c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd6300 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd6300 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d90:8"]]
+ 00bd6300 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd607c bytes a0422c39
+ 00bd6300 bytes a0423639
- 00bd6038 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b10:8"]]
- 00bd6038 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd6038 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd62bc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d90:8"]]
+ 00bd62bc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd62bc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd6038 bytes a8426c39
+ 00bd62bc bytes a8427639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edc7692706681a3a5f013eef70a56b62"></a>

### [`00bd6090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6090.md) → [`00bd6314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6314.md) _ZN8firebase4auth10credential12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd6350",
      "incomplete_value": true,
      "site": "00bd6350",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd60cc",
      "incomplete_value": true,
      "site": "00bd60cc",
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
            "const:b10:8"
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
      "definition_site": "00bd6370",
      "incomplete_value": true,
      "site": "00bd6370",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd60ec",
      "incomplete_value": true,
      "site": "00bd60ec",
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
            "const:b08:8"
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
      "definition_site": "00bd632c",
      "incomplete_value": true,
      "site": "00bd632c",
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
      "definition_site": "00bd60a8",
      "incomplete_value": true,
      "site": "00bd60a8",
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
      "00bd6328",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6334",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6350",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6328",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6334",
      "READ",
      [
        "storage",
        "01127d90",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6350",
      "WRITE",
      [
        "storage",
        "01127d90",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd60cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6090.md#insn-00bd60cc) · [`00bd60e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6090.md#insn-00bd60e8) · [`00bd60ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6090.md#insn-00bd60ec)
- 新版 [`00bd6350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6314.md#insn-00bd6350) · [`00bd636c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6314.md#insn-00bd636c) · [`00bd6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6314.md#insn-00bd6370)

~~~diff
- 00bd60cc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd60cc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd60cc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b10:8"]]
- 00bd60cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd6350 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd6350 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd6350 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d90:8"]]
+ 00bd6350 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd60cc bytes bf422c39
+ 00bd6350 bytes bf423639
- 00bd60e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd60e8 ["INT_ADD", "register:40f0:8", ["const:bd60e8:8", "const:4:8"]]
- 00bd60e8 ["CALLIND", null, ["register:0:8"]]
+ 00bd636c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd636c ["INT_ADD", "register:40f0:8", ["const:bd636c:8", "const:4:8"]]
+ 00bd636c ["CALLIND", null, ["register:0:8"]]
- 00bd60e8 bytes 00013fd6
+ 00bd636c bytes 00013fd6
- 00bd60ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00bd60ec ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd60ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd6370 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
+ 00bd6370 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd6370 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd60ec bytes 9f8605f9
+ 00bd6370 bytes 9fc606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8112238ba16a979a347ebeda2e62ffca"></a>

### [`00bd6100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6100.md) → [`00bd6384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md) _ZN8firebase4auth10credential14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd63c4",
      "incomplete_value": true,
      "site": "00bd63c4",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6140",
      "incomplete_value": true,
      "site": "00bd6140",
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
            "const:b08:8"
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
      "definition_site": "00bd63a0",
      "incomplete_value": true,
      "site": "00bd63a0",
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
      "definition_site": "00bd611c",
      "incomplete_value": true,
      "site": "00bd611c",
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
        "00bd611c"
      ],
      [
        "FALL_THROUGH",
        "00bd63a0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd63a0",
      "incomplete_value": true,
      "site": "00bd63c4",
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
      "definition_site": "00bd611c",
      "incomplete_value": true,
      "site": "00bd6140",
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
      "00bd6398",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63a8",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd63c4",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6398",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd63a8",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd63c4",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6100.md#insn-00bd6140) · [`00bd6114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6100.md#insn-00bd6114) · [`00bd6124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6100.md#insn-00bd6124)
- 新版 [`00bd63c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd63c4) · [`00bd6398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd6398) · [`00bd63a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6384.md#insn-00bd63a8)

~~~diff
- 00bd6140 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00bd6140 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd63c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
+ 00bd63c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6140 bytes 808605f9
+ 00bd63c4 bytes 80c606f9
- 00bd6114 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00bd6114 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6398 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
+ 00bd6398 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6114 bytes 818645f9
+ 00bd6398 bytes 81c646f9
- 00bd6124 ["COPY", "tmp:0:8", ["const:da6:8"]]
- 00bd6124 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd6124 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd6124 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd63a8 ["COPY", "tmp:0:8", ["const:d03:8"]]
+ 00bd63a8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd63a8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd63a8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd6124 bytes 63983691
+ 00bd63a8 bytes 630c3491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd77f81b4a57d1010010fc316a12f52d"></a>

### [`00bd6170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6170.md) → [`00bd63f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd63f4.md) _ZN8firebase4auth10credential11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6410",
      "incomplete_value": false,
      "site": "00bd6414",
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
      "definition_site": "00bd618c",
      "incomplete_value": false,
      "site": "00bd6190",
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
      "definition_site": "00bd6420",
      "incomplete_value": true,
      "site": "00bd642c",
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
      "definition_site": "00bd619c",
      "incomplete_value": true,
      "site": "00bd61a8",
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
      "00bd6410",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd6420",
      "DATA",
      [
        "storage",
        "01127b18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6410",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6420",
      "DATA",
      [
        "storage",
        "01127d98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6170.md#insn-00bd6190) · [`00bd618c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6170.md#insn-00bd618c) · [`00bd6198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6170.md#insn-00bd6198)
- 新版 [`00bd6414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd63f4.md#insn-00bd6414) · [`00bd6410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd63f4.md#insn-00bd6410) · [`00bd641c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd63f4.md#insn-00bd641c)

~~~diff
- 00bd6190 ["INT_ADD", "register:40f0:8", ["const:bd6190:8", "const:4:8"]]
- 00bd6190 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6414 ["INT_ADD", "register:40f0:8", ["const:bd6414:8", "const:4:8"]]
+ 00bd6414 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6190 bytes c4170294
+ 00bd6414 bytes c7170294
- 00bd618c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd618c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd618c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd618c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6410 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd6410 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6410 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6410 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd618c bytes 008c1191
+ 00bd6410 bytes 00600f91
- 00bd6198 ["COPY", "tmp:0:8", ["const:b18:8"]]
- 00bd6198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd641c ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 00bd641c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd641c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd641c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6198 bytes 08612c91
+ 00bd641c bytes 08613691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd9be8800ef918c020d165e380077d74"></a>

### [`00bd61ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd61ac.md) → [`00bd6430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md) _ZN8firebase4auth10credential13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6470",
      "incomplete_value": true,
      "site": "00bd6470",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd61ec",
      "incomplete_value": true,
      "site": "00bd61ec",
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
            "const:b08:8"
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
      "definition_site": "00bd644c",
      "incomplete_value": true,
      "site": "00bd644c",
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
      "definition_site": "00bd61c8",
      "incomplete_value": true,
      "site": "00bd61c8",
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
      "definition_site": "00bd6454",
      "incomplete_value": false,
      "site": "00bd6468",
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
            "const:d03:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd61d0",
      "incomplete_value": false,
      "site": "00bd61e4",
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
            "const:da6:8"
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
      "00bd6444",
      "READ",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6454",
      "PARAM",
      [
        "storage",
        "002b9da6",
        null,
        "string"
      ]
    ],
    [
      "00bd6470",
      "WRITE",
      [
        "storage",
        "01127b08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6444",
      "READ",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6454",
      "PARAM",
      [
        "storage",
        "002b9d03",
        null,
        "string"
      ]
    ],
    [
      "00bd6470",
      "WRITE",
      [
        "storage",
        "01127d88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd61e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd61ac.md#insn-00bd61e4) · [`00bd61ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd61ac.md#insn-00bd61ec) · [`00bd61c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd61ac.md#insn-00bd61c0)
- 新版 [`00bd6468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd6468) · [`00bd6470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd6470) · [`00bd6444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6430.md#insn-00bd6444)

~~~diff
- 00bd61e4 ["INT_ADD", "register:40f0:8", ["const:bd61e4:8", "const:4:8"]]
- 00bd61e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6468 ["INT_ADD", "register:40f0:8", ["const:bd6468:8", "const:4:8"]]
+ 00bd6468 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd61e4 bytes 73170294
+ 00bd6468 bytes 76170294
- 00bd61ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00bd61ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6470 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
+ 00bd6470 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd61ec bytes 808605f9
+ 00bd6470 bytes 80c606f9
- 00bd61c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b08:8"]]
- 00bd61c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6444 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d88:8"]]
+ 00bd6444 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd61c0 bytes 818645f9
+ 00bd6444 bytes 81c646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ad5e29cb0547f52f762488b65d85a50"></a>

### [`00bd621c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd621c.md) → [`00bd64a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64a0.md) _ZN8firebase4auth10credential10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd64bc",
      "incomplete_value": false,
      "site": "00bd64c0",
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
      "definition_site": "00bd6238",
      "incomplete_value": false,
      "site": "00bd623c",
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
      "definition_site": "00bd64cc",
      "incomplete_value": true,
      "site": "00bd64d8",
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
      "definition_site": "00bd6248",
      "incomplete_value": true,
      "site": "00bd6254",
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
      "00bd64bc",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd64cc",
      "DATA",
      [
        "storage",
        "01127b20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd64bc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd64cc",
      "DATA",
      [
        "storage",
        "01127da0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd623c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd621c.md#insn-00bd623c) · [`00bd6238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd621c.md#insn-00bd6238) · [`00bd6244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd621c.md#insn-00bd6244)
- 新版 [`00bd64c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64a0.md#insn-00bd64c0) · [`00bd64bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64a0.md#insn-00bd64bc) · [`00bd64c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64a0.md#insn-00bd64c8)

~~~diff
- 00bd623c ["INT_ADD", "register:40f0:8", ["const:bd623c:8", "const:4:8"]]
- 00bd623c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd64c0 ["INT_ADD", "register:40f0:8", ["const:bd64c0:8", "const:4:8"]]
+ 00bd64c0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd623c bytes 99170294
+ 00bd64c0 bytes 9c170294
- 00bd6238 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd6238 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6238 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6238 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd64bc ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd64bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd64bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd64bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6238 bytes 00681891
+ 00bd64bc bytes 003c1691
- 00bd6244 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 00bd6244 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6244 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6244 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd64c8 ["COPY", "tmp:0:8", ["const:da0:8"]]
+ 00bd64c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd64c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd64c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6244 bytes 08812c91
+ 00bd64c8 bytes 08813691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c13566326f84ed09382d96f8b0192f0b"></a>

### [`00bd6258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6258.md) → [`00bd64dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md) _ZN8firebase4auth9emailcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_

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
      "definition_site": "00bd6508",
      "incomplete_value": true,
      "site": "00bd6508",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6284",
      "incomplete_value": true,
      "site": "00bd6284",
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
            "const:b28:8"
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
      "definition_site": "00bd64f0",
      "incomplete_value": true,
      "site": "00bd64f0",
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
      "definition_site": "00bd626c",
      "incomplete_value": true,
      "site": "00bd626c",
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
      "definition_site": "00bd64fc",
      "incomplete_value": true,
      "site": "00bd6500",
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
            "const:3d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6278",
      "incomplete_value": true,
      "site": "00bd627c",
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
            "const:464:8"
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
      "00bd64ec",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd64fc",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd6508",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd64ec",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd64fc",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd6508",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd627c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6258.md#insn-00bd627c) · [`00bd6284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6258.md#insn-00bd6284) · [`00bd6268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6258.md#insn-00bd6268)
- 新版 [`00bd6500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd6500) · [`00bd6508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd6508) · [`00bd64ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd64dc.md#insn-00bd64ec)

~~~diff
- 00bd627c ["INT_ADD", "register:40f0:8", ["const:bd627c:8", "const:4:8"]]
- 00bd627c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6500 ["INT_ADD", "register:40f0:8", ["const:bd6500:8", "const:4:8"]]
+ 00bd6500 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd627c bytes 4d170294
+ 00bd6500 bytes 50170294
- 00bd6284 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd6284 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6508 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd6508 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6284 bytes 609605f9
+ 00bd6508 bytes 60d606f9
- 00bd6268 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd6268 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd64ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd64ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6268 bytes 689645f9
+ 00bd64ec bytes 68d646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11cdedeab25c0156381e08fd43be7688"></a>

### [`00bd6298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6298.md) → [`00bd651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md) _ZN8firebase4auth9emailcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd6548",
      "incomplete_value": true,
      "site": "00bd6548",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd62c4",
      "incomplete_value": true,
      "site": "00bd62c4",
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
            "const:b28:8"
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
      "definition_site": "00bd6530",
      "incomplete_value": true,
      "site": "00bd6530",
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
      "definition_site": "00bd62ac",
      "incomplete_value": true,
      "site": "00bd62ac",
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
        "00bd62ac"
      ],
      [
        "FALL_THROUGH",
        "00bd6530"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6530",
      "incomplete_value": true,
      "site": "00bd6548",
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
      "definition_site": "00bd62ac",
      "incomplete_value": true,
      "site": "00bd62c4",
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
      "00bd652c",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6538",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd6548",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd652c",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6538",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd6548",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd62c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6298.md#insn-00bd62c4) · [`00bd62a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6298.md#insn-00bd62a8) · [`00bd62b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6298.md#insn-00bd62b4)
- 新版 [`00bd6548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd6548) · [`00bd652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd652c) · [`00bd6538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd651c.md#insn-00bd6538)

~~~diff
- 00bd62c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd62c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6548 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd6548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd62c4 bytes 609605f9
+ 00bd6548 bytes 60d606f9
- 00bd62a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd62a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd652c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd652c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd62a8 bytes 689645f9
+ 00bd652c bytes 68d646f9
- 00bd62b4 ["COPY", "tmp:0:8", ["const:464:8"]]
- 00bd62b4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd62b4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd62b4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd6538 ["COPY", "tmp:0:8", ["const:3d9:8"]]
+ 00bd6538 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6538 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6538 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd62b4 bytes 63901191
+ 00bd6538 bytes 63640f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ad035469d2b926d0dcd4805cacae8bc"></a>

### [`00bd62d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd62d8.md) → [`00bd655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd655c.md) _ZN8firebase4auth9emailcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd658c",
      "incomplete_value": true,
      "site": "00bd658c",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6308",
      "incomplete_value": true,
      "site": "00bd6308",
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
            "const:b28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd657c",
      "incomplete_value": false,
      "site": "00bd6584",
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
            "const:3d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd62f8",
      "incomplete_value": false,
      "site": "00bd6300",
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
            "const:464:8"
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
      "00bd656c",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd657c",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd658c",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd656c",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd657c",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd658c",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd62d8.md#insn-00bd6300) · [`00bd6308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd62d8.md#insn-00bd6308) · [`00bd62e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd62d8.md#insn-00bd62e8)
- 新版 [`00bd6584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd655c.md#insn-00bd6584) · [`00bd658c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd655c.md#insn-00bd658c) · [`00bd656c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd655c.md#insn-00bd656c)

~~~diff
- 00bd6300 ["INT_ADD", "register:40f0:8", ["const:bd6300:8", "const:4:8"]]
- 00bd6300 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6584 ["INT_ADD", "register:40f0:8", ["const:bd6584:8", "const:4:8"]]
+ 00bd6584 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6300 bytes 2c170294
+ 00bd6584 bytes 2f170294
- 00bd6308 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd6308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd658c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd658c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6308 bytes 609605f9
+ 00bd658c bytes 60d606f9
- 00bd62e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd62e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd656c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd656c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd62e8 bytes 689645f9
+ 00bd656c bytes 68d646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04e8d2a70b168e3d980a48cbf3ae3df9"></a>

### [`00bd631c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd631c.md) → [`00bd65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md) _ZN8firebase4auth9emailcred10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd65d0",
      "incomplete_value": true,
      "site": "00bd65d0",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd634c",
      "incomplete_value": true,
      "site": "00bd634c",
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
            "const:b28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd65bc",
      "incomplete_value": false,
      "site": "00bd65c8",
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
            "const:3d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6338",
      "incomplete_value": false,
      "site": "00bd6344",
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
            "const:464:8"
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
      "00bd65b0",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd65bc",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd65d0",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd65b0",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd65bc",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd65d0",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd631c.md#insn-00bd6344) · [`00bd634c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd631c.md#insn-00bd634c) · [`00bd632c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd631c.md#insn-00bd632c)
- 新版 [`00bd65c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65c8) · [`00bd65d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65d0) · [`00bd65b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65a0.md#insn-00bd65b0)

~~~diff
- 00bd6344 ["INT_ADD", "register:40f0:8", ["const:bd6344:8", "const:4:8"]]
- 00bd6344 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd65c8 ["INT_ADD", "register:40f0:8", ["const:bd65c8:8", "const:4:8"]]
+ 00bd65c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6344 bytes 1b170294
+ 00bd65c8 bytes 1e170294
- 00bd634c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd634c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd65d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd65d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd634c bytes 609605f9
+ 00bd65d0 bytes 60d606f9
- 00bd632c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00bd632c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd65b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00bd65b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd632c bytes 689645f9
+ 00bd65b0 bytes 68d646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5323a7f82e7b7439df17a97f6f5ee174"></a>

### [`00bd636c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd636c.md) → [`00bd65f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65f0.md) _ZN8firebase4auth9emailcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd6648",
      "incomplete_value": true,
      "site": "00bd6648",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd63c4",
      "incomplete_value": true,
      "site": "00bd63c4",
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
            "const:b30:8"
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
      "00bd6604",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6624",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6648",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6604",
      "READ",
      [
        "storage",
        "01127db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6624",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6648",
      "WRITE",
      [
        "storage",
        "01127db0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd63c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd636c.md#insn-00bd63c4) · [`00bd6380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd636c.md#insn-00bd6380) · [`00bd63a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd636c.md#insn-00bd63a0)
- 新版 [`00bd6648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65f0.md#insn-00bd6648) · [`00bd6604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65f0.md#insn-00bd6604) · [`00bd6624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd65f0.md#insn-00bd6624)

~~~diff
- 00bd63c4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd63c4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b30:8"]]
- 00bd63c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd6648 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd6648 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:db0:8"]]
+ 00bd6648 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd63c4 bytes a0c22c39
+ 00bd6648 bytes a0c23639
- 00bd6380 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b30:8"]]
- 00bd6380 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd6380 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd6604 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:db0:8"]]
+ 00bd6604 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6604 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd6380 bytes a8c26c39
+ 00bd6604 bytes a8c27639
- 00bd63a0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b28:8"]]
- 00bd63a0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6624 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:da8:8"]]
+ 00bd6624 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd63a0 bytes 219545f9
+ 00bd6624 bytes 21d546f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-772d34eb9a8bdd680520454bfb9a9243"></a>

### [`00bd63d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd63d8.md) → [`00bd665c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md) _ZN8firebase4auth9emailcred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd6698",
      "incomplete_value": true,
      "site": "00bd6698",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6414",
      "incomplete_value": true,
      "site": "00bd6414",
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
            "const:b30:8"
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
      "definition_site": "00bd66b8",
      "incomplete_value": true,
      "site": "00bd66b8",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6434",
      "incomplete_value": true,
      "site": "00bd6434",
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
            "const:b28:8"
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
      "definition_site": "00bd6674",
      "incomplete_value": true,
      "site": "00bd6674",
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
      "definition_site": "00bd63f0",
      "incomplete_value": true,
      "site": "00bd63f0",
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
      "00bd6670",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd667c",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6698",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6670",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd667c",
      "READ",
      [
        "storage",
        "01127db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6698",
      "WRITE",
      [
        "storage",
        "01127db0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd63d8.md#insn-00bd6414) · [`00bd6430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd63d8.md#insn-00bd6430) · [`00bd6434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd63d8.md#insn-00bd6434)
- 新版 [`00bd6698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd6698) · [`00bd66b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd66b4) · [`00bd66b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd665c.md#insn-00bd66b8)

~~~diff
- 00bd6414 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd6414 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd6414 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b30:8"]]
- 00bd6414 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd6698 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd6698 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd6698 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db0:8"]]
+ 00bd6698 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd6414 bytes bfc22c39
+ 00bd6698 bytes bfc23639
- 00bd6430 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6430 ["INT_ADD", "register:40f0:8", ["const:bd6430:8", "const:4:8"]]
- 00bd6430 ["CALLIND", null, ["register:0:8"]]
+ 00bd66b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd66b4 ["INT_ADD", "register:40f0:8", ["const:bd66b4:8", "const:4:8"]]
+ 00bd66b4 ["CALLIND", null, ["register:0:8"]]
- 00bd6430 bytes 00013fd6
+ 00bd66b4 bytes 00013fd6
- 00bd6434 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00bd6434 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd6434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd66b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00bd66b8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd66b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd6434 bytes 9f9605f9
+ 00bd66b8 bytes 9fd606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b78f244ef7b5bac25132bd6cc66fe14"></a>

### [`00bd6448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6448.md) → [`00bd66cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md) _ZN8firebase4auth9emailcred14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd670c",
      "incomplete_value": true,
      "site": "00bd670c",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6488",
      "incomplete_value": true,
      "site": "00bd6488",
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
            "const:b28:8"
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
      "definition_site": "00bd66e8",
      "incomplete_value": true,
      "site": "00bd66e8",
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
      "definition_site": "00bd6464",
      "incomplete_value": true,
      "site": "00bd6464",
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
      "definition_site": "00bd66f0",
      "incomplete_value": false,
      "site": "00bd6704",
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
            "const:3d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd646c",
      "incomplete_value": false,
      "site": "00bd6480",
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
            "const:464:8"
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
      "00bd66e0",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd66f0",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd670c",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd66e0",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd66f0",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd670c",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6448.md#insn-00bd6480) · [`00bd6488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6448.md#insn-00bd6488) · [`00bd645c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6448.md#insn-00bd645c)
- 新版 [`00bd6704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd6704) · [`00bd670c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd670c) · [`00bd66e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd66cc.md#insn-00bd66e0)

~~~diff
- 00bd6480 ["INT_ADD", "register:40f0:8", ["const:bd6480:8", "const:4:8"]]
- 00bd6480 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6704 ["INT_ADD", "register:40f0:8", ["const:bd6704:8", "const:4:8"]]
+ 00bd6704 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6480 bytes cc160294
+ 00bd6704 bytes cf160294
- 00bd6488 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00bd6488 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd670c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00bd670c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6488 bytes 809605f9
+ 00bd670c bytes 80d606f9
- 00bd645c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00bd645c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd66e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00bd66e0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd645c bytes 819645f9
+ 00bd66e0 bytes 81d646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cd3f5dc04042cde14307e6bb673e3c6"></a>

### [`00bd64b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64b8.md) → [`00bd673c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd673c.md) _ZN8firebase4auth9emailcred11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00bd6768",
      "incomplete_value": true,
      "site": "00bd6774",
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
      "definition_site": "00bd64e4",
      "incomplete_value": true,
      "site": "00bd64f0",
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
      "00bd6758",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd6768",
      "DATA",
      [
        "storage",
        "01127b38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6758",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6768",
      "DATA",
      [
        "storage",
        "01127db8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd64d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64b8.md#insn-00bd64d4) · [`00bd64d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64b8.md#insn-00bd64d8) · [`00bd64e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64b8.md#insn-00bd64e0)
- 新版 [`00bd6758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd673c.md#insn-00bd6758) · [`00bd675c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd673c.md#insn-00bd675c) · [`00bd6764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd673c.md#insn-00bd6764)

~~~diff
- 00bd64d4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd64d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd64d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd64d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6758 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd6758 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6758 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6758 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd64d4 bytes 008c1191
+ 00bd6758 bytes 00600f91
- 00bd64d8 ["INT_ADD", "register:40f0:8", ["const:bd64d8:8", "const:4:8"]]
- 00bd64d8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd675c ["INT_ADD", "register:40f0:8", ["const:bd675c:8", "const:4:8"]]
+ 00bd675c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd64d8 bytes f2160294
+ 00bd675c bytes f5160294
- 00bd64e0 ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00bd64e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd64e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd64e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6764 ["COPY", "tmp:0:8", ["const:db8:8"]]
+ 00bd6764 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6764 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6764 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd64e0 bytes 08e12c91
+ 00bd6764 bytes 08e13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f201f1d21022ca881b67a3927f191293"></a>

### [`00bd64f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64f4.md) → [`00bd6778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md) _ZN8firebase4auth9emailcred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd67b8",
      "incomplete_value": true,
      "site": "00bd67b8",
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
            "const:da8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6534",
      "incomplete_value": true,
      "site": "00bd6534",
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
            "const:b28:8"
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
      "definition_site": "00bd6794",
      "incomplete_value": true,
      "site": "00bd6794",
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
      "definition_site": "00bd6510",
      "incomplete_value": true,
      "site": "00bd6510",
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
      "definition_site": "00bd679c",
      "incomplete_value": false,
      "site": "00bd67b0",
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
            "const:3d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6518",
      "incomplete_value": false,
      "site": "00bd652c",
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
            "const:464:8"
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
      "00bd678c",
      "READ",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd679c",
      "PARAM",
      [
        "storage",
        "002ac464",
        null,
        "string"
      ]
    ],
    [
      "00bd67b8",
      "WRITE",
      [
        "storage",
        "01127b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd678c",
      "READ",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd679c",
      "PARAM",
      [
        "storage",
        "002ac3d9",
        null,
        "string"
      ]
    ],
    [
      "00bd67b8",
      "WRITE",
      [
        "storage",
        "01127da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd652c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64f4.md#insn-00bd652c) · [`00bd6534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64f4.md#insn-00bd6534) · [`00bd6508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd64f4.md#insn-00bd6508)
- 新版 [`00bd67b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd67b0) · [`00bd67b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd67b8) · [`00bd678c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6778.md#insn-00bd678c)

~~~diff
- 00bd652c ["INT_ADD", "register:40f0:8", ["const:bd652c:8", "const:4:8"]]
- 00bd652c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd67b0 ["INT_ADD", "register:40f0:8", ["const:bd67b0:8", "const:4:8"]]
+ 00bd67b0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd652c bytes a1160294
+ 00bd67b0 bytes a4160294
- 00bd6534 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00bd6534 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd67b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00bd67b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6534 bytes 809605f9
+ 00bd67b8 bytes 80d606f9
- 00bd6508 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00bd6508 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd678c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00bd678c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6508 bytes 819645f9
+ 00bd678c bytes 81d646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38d48798b3b9780d385680037745759e"></a>

### [`00bd6564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6564.md) → [`00bd67e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd67e8.md) _ZN8firebase4auth9emailcred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd6804",
      "incomplete_value": false,
      "site": "00bd6808",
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
      "definition_site": "00bd6580",
      "incomplete_value": false,
      "site": "00bd6584",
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
      "definition_site": "00bd6814",
      "incomplete_value": true,
      "site": "00bd6820",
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
      "definition_site": "00bd6590",
      "incomplete_value": true,
      "site": "00bd659c",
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
      "00bd6804",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd6814",
      "DATA",
      [
        "storage",
        "01127b40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6804",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6814",
      "DATA",
      [
        "storage",
        "01127dc0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6564.md#insn-00bd6584) · [`00bd6580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6564.md#insn-00bd6580) · [`00bd658c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6564.md#insn-00bd658c)
- 新版 [`00bd6808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd67e8.md#insn-00bd6808) · [`00bd6804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd67e8.md#insn-00bd6804) · [`00bd6810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd67e8.md#insn-00bd6810)

~~~diff
- 00bd6584 ["INT_ADD", "register:40f0:8", ["const:bd6584:8", "const:4:8"]]
- 00bd6584 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6808 ["INT_ADD", "register:40f0:8", ["const:bd6808:8", "const:4:8"]]
+ 00bd6808 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6584 bytes c7160294
+ 00bd6808 bytes ca160294
- 00bd6580 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd6580 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6580 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6580 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6804 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd6804 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6804 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6804 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6580 bytes 00681891
+ 00bd6804 bytes 003c1691
- 00bd658c ["COPY", "tmp:0:8", ["const:b40:8"]]
- 00bd658c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd658c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd658c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6810 ["COPY", "tmp:0:8", ["const:dc0:8"]]
+ 00bd6810 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6810 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6810 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd658c bytes 08012d91
+ 00bd6810 bytes 08013791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bad4cf6be5672323b393a564b23769d"></a>

### [`00bd65a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65a0.md) → [`00bd6824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md) _ZN8firebase4auth12facebookcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00bd6850",
      "incomplete_value": true,
      "site": "00bd6850",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd65cc",
      "incomplete_value": true,
      "site": "00bd65cc",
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
            "const:b48:8"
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
      "definition_site": "00bd6838",
      "incomplete_value": true,
      "site": "00bd6838",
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
      "definition_site": "00bd65b4",
      "incomplete_value": true,
      "site": "00bd65b4",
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
      "definition_site": "00bd6844",
      "incomplete_value": false,
      "site": "00bd6848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd65c0",
      "incomplete_value": false,
      "site": "00bd65c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:523:8"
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
      "00bd6834",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6844",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd6850",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6834",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6844",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd6850",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd65c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65a0.md#insn-00bd65c4) · [`00bd65cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65a0.md#insn-00bd65cc) · [`00bd65b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65a0.md#insn-00bd65b0)
- 新版 [`00bd6848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6848) · [`00bd6850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6850) · [`00bd6834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6824.md#insn-00bd6834)

~~~diff
- 00bd65c4 ["INT_ADD", "register:40f0:8", ["const:bd65c4:8", "const:4:8"]]
- 00bd65c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6848 ["INT_ADD", "register:40f0:8", ["const:bd6848:8", "const:4:8"]]
+ 00bd6848 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd65c4 bytes 7b160294
+ 00bd6848 bytes 7e160294
- 00bd65cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd65cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6850 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd6850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd65cc bytes 60a605f9
+ 00bd6850 bytes 60e606f9
- 00bd65b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd65b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6834 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd6834 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd65b0 bytes 68a645f9
+ 00bd6834 bytes 68e646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fb445257474c536175b295628e32117"></a>

### [`00bd65e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65e0.md) → [`00bd6864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md) _ZN8firebase4auth12facebookcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEE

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
      "definition_site": "00bd6890",
      "incomplete_value": true,
      "site": "00bd6890",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd660c",
      "incomplete_value": true,
      "site": "00bd660c",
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
            "const:b48:8"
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
      "definition_site": "00bd6878",
      "incomplete_value": true,
      "site": "00bd6878",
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
      "definition_site": "00bd65f4",
      "incomplete_value": true,
      "site": "00bd65f4",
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
      "definition_site": "00bd6880",
      "incomplete_value": false,
      "site": "00bd6888",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd65fc",
      "incomplete_value": false,
      "site": "00bd6604",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:523:8"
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
      "00bd6874",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6880",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd6890",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6874",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6880",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd6890",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65e0.md#insn-00bd6604) · [`00bd660c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65e0.md#insn-00bd660c) · [`00bd65f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd65e0.md#insn-00bd65f0)
- 新版 [`00bd6888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6888) · [`00bd6890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6890) · [`00bd6874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6864.md#insn-00bd6874)

~~~diff
- 00bd6604 ["INT_ADD", "register:40f0:8", ["const:bd6604:8", "const:4:8"]]
- 00bd6604 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6888 ["INT_ADD", "register:40f0:8", ["const:bd6888:8", "const:4:8"]]
+ 00bd6888 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6604 bytes 6b160294
+ 00bd6888 bytes 6e160294
- 00bd660c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd660c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6890 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd6890 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd660c bytes 60a605f9
+ 00bd6890 bytes 60e606f9
- 00bd65f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd65f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6874 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd6874 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd65f0 bytes 68a645f9
+ 00bd6874 bytes 68e646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56213f8e0a639b4db8e63da980d42459"></a>

### [`00bd6620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6620.md) → [`00bd68a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md) _ZN8firebase4auth12facebookcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd68d4",
      "incomplete_value": true,
      "site": "00bd68d4",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6650",
      "incomplete_value": true,
      "site": "00bd6650",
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
            "const:b48:8"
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
      "definition_site": "00bd68b8",
      "incomplete_value": true,
      "site": "00bd68b8",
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
      "definition_site": "00bd6634",
      "incomplete_value": true,
      "site": "00bd6634",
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
      "definition_site": "00bd68c4",
      "incomplete_value": true,
      "site": "00bd68cc",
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
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6640",
      "incomplete_value": true,
      "site": "00bd6648",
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
            "const:523:8"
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
      "00bd68b4",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd68c4",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd68d4",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd68b4",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd68c4",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd68d4",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6620.md#insn-00bd6648) · [`00bd6650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6620.md#insn-00bd6650) · [`00bd6630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6620.md#insn-00bd6630)
- 新版 [`00bd68cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md#insn-00bd68cc) · [`00bd68d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md#insn-00bd68d4) · [`00bd68b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68a4.md#insn-00bd68b4)

~~~diff
- 00bd6648 ["INT_ADD", "register:40f0:8", ["const:bd6648:8", "const:4:8"]]
- 00bd6648 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd68cc ["INT_ADD", "register:40f0:8", ["const:bd68cc:8", "const:4:8"]]
+ 00bd68cc ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6648 bytes 5a160294
+ 00bd68cc bytes 5d160294
- 00bd6650 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd6650 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd68d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd68d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6650 bytes 60a605f9
+ 00bd68d4 bytes 60e606f9
- 00bd6630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd6630 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd68b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd68b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6630 bytes 68a645f9
+ 00bd68b4 bytes 68e646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6f56bc7f8a5d50e0174da1cc7e25d25"></a>

### [`00bd6664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6664.md) → [`00bd68e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md) _ZN8firebase4auth12facebookcred10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6918",
      "incomplete_value": true,
      "site": "00bd6918",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6694",
      "incomplete_value": true,
      "site": "00bd6694",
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
            "const:b48:8"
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
      "definition_site": "00bd68fc",
      "incomplete_value": true,
      "site": "00bd68fc",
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
      "definition_site": "00bd6678",
      "incomplete_value": true,
      "site": "00bd6678",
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
        "00bd6678"
      ],
      [
        "FALL_THROUGH",
        "00bd68fc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd68fc",
      "incomplete_value": true,
      "site": "00bd6918",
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
      "definition_site": "00bd6678",
      "incomplete_value": true,
      "site": "00bd6694",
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
      "00bd68f8",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6904",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd6918",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd68f8",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6904",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd6918",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6664.md#insn-00bd6694) · [`00bd6674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6664.md#insn-00bd6674) · [`00bd6680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6664.md#insn-00bd6680)
- 新版 [`00bd6918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd6918) · [`00bd68f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd68f8) · [`00bd6904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd68e8.md#insn-00bd6904)

~~~diff
- 00bd6694 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd6694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6918 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd6918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6694 bytes 60a605f9
+ 00bd6918 bytes 60e606f9
- 00bd6674 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b48:8"]]
- 00bd6674 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd68f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc8:8"]]
+ 00bd68f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6674 bytes 68a645f9
+ 00bd68f8 bytes 68e646f9
- 00bd6680 ["COPY", "tmp:0:8", ["const:523:8"]]
- 00bd6680 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd6680 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd6680 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd6904 ["COPY", "tmp:0:8", ["const:48f:8"]]
+ 00bd6904 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6904 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6904 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd6680 bytes 638c1491
+ 00bd6904 bytes 633c1291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1eebe5a384f176bd240b3b7b873801e6"></a>

### [`00bd66b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd66b4.md) → [`00bd6938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md) _ZN8firebase4auth12facebookcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd6990",
      "incomplete_value": true,
      "site": "00bd6990",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd670c",
      "incomplete_value": true,
      "site": "00bd670c",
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
            "const:b50:8"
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
      "definition_site": "00bd696c",
      "incomplete_value": true,
      "site": "00bd6978",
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
                "const:dc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd66e8",
      "incomplete_value": true,
      "site": "00bd66f4",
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
                "const:b48:8"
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
      "00bd694c",
      "READ",
      [
        "storage",
        "01127b50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd696c",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6990",
      "WRITE",
      [
        "storage",
        "01127b50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd694c",
      "READ",
      [
        "storage",
        "01127dd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd696c",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6990",
      "WRITE",
      [
        "storage",
        "01127dd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd66f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd66b4.md#insn-00bd66f4) · [`00bd670c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd66b4.md#insn-00bd670c) · [`00bd66c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd66b4.md#insn-00bd66c8)
- 新版 [`00bd6978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd6978) · [`00bd6990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd6990) · [`00bd694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6938.md#insn-00bd694c)

~~~diff
- 00bd66f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd66f4 ["INT_ADD", "register:40f0:8", ["const:bd66f4:8", "const:4:8"]]
- 00bd66f4 ["CALLIND", null, ["register:0:8"]]
+ 00bd6978 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd6978 ["INT_ADD", "register:40f0:8", ["const:bd6978:8", "const:4:8"]]
+ 00bd6978 ["CALLIND", null, ["register:0:8"]]
- 00bd66f4 bytes 00013fd6
+ 00bd6978 bytes 00013fd6
- 00bd670c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd670c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b50:8"]]
- 00bd670c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd6990 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd6990 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:dd0:8"]]
+ 00bd6990 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd670c bytes a0422d39
+ 00bd6990 bytes a0423739
- 00bd66c8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b50:8"]]
- 00bd66c8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd66c8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd694c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:dd0:8"]]
+ 00bd694c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd694c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd66c8 bytes a8426d39
+ 00bd694c bytes a8427739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4cf189a3b8763bf47514477d96bea05"></a>

### [`00bd6720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6720.md) → [`00bd69a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md) _ZN8firebase4auth12facebookcred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd69e0",
      "incomplete_value": true,
      "site": "00bd69e0",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd675c",
      "incomplete_value": true,
      "site": "00bd675c",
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
            "const:b50:8"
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
      "definition_site": "00bd6a00",
      "incomplete_value": true,
      "site": "00bd6a00",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd677c",
      "incomplete_value": true,
      "site": "00bd677c",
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
            "const:b48:8"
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
      "definition_site": "00bd69bc",
      "incomplete_value": true,
      "site": "00bd69bc",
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
      "definition_site": "00bd6738",
      "incomplete_value": true,
      "site": "00bd6738",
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
      "00bd69b8",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd69c4",
      "READ",
      [
        "storage",
        "01127b50",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd69e0",
      "WRITE",
      [
        "storage",
        "01127b50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd69b8",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd69c4",
      "READ",
      [
        "storage",
        "01127dd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd69e0",
      "WRITE",
      [
        "storage",
        "01127dd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd675c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6720.md#insn-00bd675c) · [`00bd6778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6720.md#insn-00bd6778) · [`00bd677c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6720.md#insn-00bd677c)
- 新版 [`00bd69e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd69e0) · [`00bd69fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd69fc) · [`00bd6a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd69a4.md#insn-00bd6a00)

~~~diff
- 00bd675c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd675c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd675c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b50:8"]]
- 00bd675c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd69e0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd69e0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd69e0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dd0:8"]]
+ 00bd69e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd675c bytes bf422d39
+ 00bd69e0 bytes bf423739
- 00bd6778 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6778 ["INT_ADD", "register:40f0:8", ["const:bd6778:8", "const:4:8"]]
- 00bd6778 ["CALLIND", null, ["register:0:8"]]
+ 00bd69fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd69fc ["INT_ADD", "register:40f0:8", ["const:bd69fc:8", "const:4:8"]]
+ 00bd69fc ["CALLIND", null, ["register:0:8"]]
- 00bd6778 bytes 00013fd6
+ 00bd69fc bytes 00013fd6
- 00bd677c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b48:8"]]
- 00bd677c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd677c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd6a00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
+ 00bd6a00 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd6a00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd677c bytes 9fa605f9
+ 00bd6a00 bytes 9fe606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9758db3b251c7508f6bc40640e149e44"></a>

### [`00bd6790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6790.md) → [`00bd6a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md) _ZN8firebase4auth12facebookcred14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6a54",
      "incomplete_value": true,
      "site": "00bd6a54",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd67d0",
      "incomplete_value": true,
      "site": "00bd67d0",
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
            "const:b48:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd6a28",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a38",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd6a54",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6a28",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6a38",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd6a54",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd67d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6790.md#insn-00bd67d0) · [`00bd67a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6790.md#insn-00bd67a4) · [`00bd67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6790.md#insn-00bd67b4)
- 新版 [`00bd6a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a54) · [`00bd6a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a28) · [`00bd6a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a14.md#insn-00bd6a38)

~~~diff
- 00bd67d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b48:8"]]
- 00bd67d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6a54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
+ 00bd6a54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd67d0 bytes 80a605f9
+ 00bd6a54 bytes 80e606f9
- 00bd67a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b48:8"]]
- 00bd67a4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6a28 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
+ 00bd6a28 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd67a4 bytes 81a645f9
+ 00bd6a28 bytes 81e646f9
- 00bd67b4 ["COPY", "tmp:0:8", ["const:523:8"]]
- 00bd67b4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bd67b4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bd67b4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bd6a38 ["COPY", "tmp:0:8", ["const:48f:8"]]
+ 00bd6a38 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6a38 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bd6a38 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bd67b4 bytes 638c1491
+ 00bd6a38 bytes 633c1291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d254be5165cbd58fe219e6910c0581a5"></a>

### [`00bd6800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6800.md) → [`00bd6a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md) _ZN8firebase4auth12facebookcred11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd6aa0",
      "incomplete_value": false,
      "site": "00bd6aa4",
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
      "definition_site": "00bd681c",
      "incomplete_value": false,
      "site": "00bd6820",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd6aa0",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd6ab0",
      "DATA",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6aa0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6ab0",
      "DATA",
      [
        "storage",
        "01127dd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6800.md#insn-00bd6820) · [`00bd681c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6800.md#insn-00bd681c) · [`00bd6828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6800.md#insn-00bd6828)
- 新版 [`00bd6aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6aa4) · [`00bd6aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6aa0) · [`00bd6aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6a84.md#insn-00bd6aac)

~~~diff
- 00bd6820 ["INT_ADD", "register:40f0:8", ["const:bd6820:8", "const:4:8"]]
- 00bd6820 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6aa4 ["INT_ADD", "register:40f0:8", ["const:bd6aa4:8", "const:4:8"]]
+ 00bd6aa4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6820 bytes 20160294
+ 00bd6aa4 bytes 23160294
- 00bd681c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd681c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd681c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd681c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6aa0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd6aa0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6aa0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6aa0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd681c bytes 008c1191
+ 00bd6aa0 bytes 00600f91
- 00bd6828 ["COPY", "tmp:0:8", ["const:b58:8"]]
- 00bd6828 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6828 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6828 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6aac ["COPY", "tmp:0:8", ["const:dd8:8"]]
+ 00bd6aac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6aac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6aac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6828 bytes 08612d91
+ 00bd6aac bytes 08613791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5df6ffefe22aa6ccf2851d0215d9fda"></a>

### [`00bd683c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd683c.md) → [`00bd6ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md) _ZN8firebase4auth12facebookcred13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6b00",
      "incomplete_value": true,
      "site": "00bd6b00",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd687c",
      "incomplete_value": true,
      "site": "00bd687c",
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
            "const:b48:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd6ae4",
      "incomplete_value": false,
      "site": "00bd6af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6860",
      "incomplete_value": false,
      "site": "00bd6874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:523:8"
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
      "00bd6ad4",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ae4",
      "PARAM",
      [
        "storage",
        "002bd523",
        null,
        "string"
      ]
    ],
    [
      "00bd6b00",
      "WRITE",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6ad4",
      "READ",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ae4",
      "PARAM",
      [
        "storage",
        "002bd48f",
        null,
        "string"
      ]
    ],
    [
      "00bd6b00",
      "WRITE",
      [
        "storage",
        "01127dc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd683c.md#insn-00bd6874) · [`00bd687c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd683c.md#insn-00bd687c) · [`00bd6850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd683c.md#insn-00bd6850)
- 新版 [`00bd6af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6af8) · [`00bd6b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6b00) · [`00bd6ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ac0.md#insn-00bd6ad4)

~~~diff
- 00bd6874 ["INT_ADD", "register:40f0:8", ["const:bd6874:8", "const:4:8"]]
- 00bd6874 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6af8 ["INT_ADD", "register:40f0:8", ["const:bd6af8:8", "const:4:8"]]
+ 00bd6af8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6874 bytes cf150294
+ 00bd6af8 bytes d2150294
- 00bd687c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b48:8"]]
- 00bd687c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6b00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
+ 00bd6b00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd687c bytes 80a605f9
+ 00bd6b00 bytes 80e606f9
- 00bd6850 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b48:8"]]
- 00bd6850 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6ad4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc8:8"]]
+ 00bd6ad4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6850 bytes 81a645f9
+ 00bd6ad4 bytes 81e646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a0fefe1f6b43a34a7bb52ab3033ae1c"></a>

### [`00bd68ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68ac.md) → [`00bd6b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md) _ZN8firebase4auth12facebookcred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd6b4c",
      "incomplete_value": false,
      "site": "00bd6b50",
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
      "definition_site": "00bd68c8",
      "incomplete_value": false,
      "site": "00bd68cc",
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
      "definition_site": "00bd6b5c",
      "incomplete_value": true,
      "site": "00bd6b68",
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
      "definition_site": "00bd68d8",
      "incomplete_value": true,
      "site": "00bd68e4",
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
      "00bd6b4c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd6b5c",
      "DATA",
      [
        "storage",
        "01127b60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6b4c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6b5c",
      "DATA",
      [
        "storage",
        "01127de0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd68cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68ac.md#insn-00bd68cc) · [`00bd68c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68ac.md#insn-00bd68c8) · [`00bd68d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68ac.md#insn-00bd68d4)
- 新版 [`00bd6b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b50) · [`00bd6b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b4c) · [`00bd6b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b30.md#insn-00bd6b58)

~~~diff
- 00bd68cc ["INT_ADD", "register:40f0:8", ["const:bd68cc:8", "const:4:8"]]
- 00bd68cc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6b50 ["INT_ADD", "register:40f0:8", ["const:bd6b50:8", "const:4:8"]]
+ 00bd6b50 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd68cc bytes f5150294
+ 00bd6b50 bytes f8150294
- 00bd68c8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd68c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd68c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd68c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6b4c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd6b4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6b4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6b4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd68c8 bytes 00681891
+ 00bd6b4c bytes 003c1691
- 00bd68d4 ["COPY", "tmp:0:8", ["const:b60:8"]]
- 00bd68d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd68d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd68d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6b58 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 00bd6b58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6b58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6b58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd68d4 bytes 08812d91
+ 00bd6b58 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4730364235773c28b3927c5f5ce44070"></a>

### [`00bd68e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68e8.md) → [`00bd6b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md) _ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00bd6b98",
      "incomplete_value": true,
      "site": "00bd6b98",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6914",
      "incomplete_value": true,
      "site": "00bd6914",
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
            "const:b68:8"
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
      "definition_site": "00bd6b80",
      "incomplete_value": true,
      "site": "00bd6b80",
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
      "definition_site": "00bd68fc",
      "incomplete_value": true,
      "site": "00bd68fc",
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
        "00bd68fc"
      ],
      [
        "FALL_THROUGH",
        "00bd6b80"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6b80",
      "incomplete_value": true,
      "site": "00bd6b98",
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
      "definition_site": "00bd68fc",
      "incomplete_value": true,
      "site": "00bd6914",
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
      "00bd6b7c",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6b98",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6b7c",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6b98",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68e8.md#insn-00bd6914) · [`00bd68f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68e8.md#insn-00bd68f8) · [`00bd690c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd68e8.md#insn-00bd690c)
- 新版 [`00bd6b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b98) · [`00bd6b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b7c) · [`00bd6b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6b6c.md#insn-00bd6b90)

~~~diff
- 00bd6914 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd6914 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6b98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6914 bytes 60b605f9
+ 00bd6b98 bytes 60f606f9
- 00bd68f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd68f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6b7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6b7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd68f8 bytes 68b645f9
+ 00bd6b7c bytes 68f646f9
- 00bd690c ["INT_ADD", "register:40f0:8", ["const:bd690c:8", "const:4:8"]]
- 00bd690c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6b90 ["INT_ADD", "register:40f0:8", ["const:bd6b90:8", "const:4:8"]]
+ 00bd6b90 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd690c bytes a9150294
+ 00bd6b90 bytes ac150294
~~~


<a id="compare-724400fd85da090df3680282ececd634"></a>

### [`00bd6928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6928.md) → [`00bd6bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md) _ZN8firebase4auth10githubcred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd6bd8",
      "incomplete_value": true,
      "site": "00bd6bd8",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6954",
      "incomplete_value": true,
      "site": "00bd6954",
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
            "const:b68:8"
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
      "definition_site": "00bd6bc0",
      "incomplete_value": true,
      "site": "00bd6bc0",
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
      "definition_site": "00bd693c",
      "incomplete_value": true,
      "site": "00bd693c",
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
        "00bd693c"
      ],
      [
        "FALL_THROUGH",
        "00bd6bc0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6bc0",
      "incomplete_value": true,
      "site": "00bd6bd8",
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
      "definition_site": "00bd693c",
      "incomplete_value": true,
      "site": "00bd6954",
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
      "00bd6bbc",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6bd8",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6bbc",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6bd8",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6928.md#insn-00bd6954) · [`00bd6938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6928.md#insn-00bd6938) · [`00bd694c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6928.md#insn-00bd694c)
- 新版 [`00bd6bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bd8) · [`00bd6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bbc) · [`00bd6bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bac.md#insn-00bd6bd0)

~~~diff
- 00bd6954 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd6954 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6bd8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6bd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6954 bytes 60b605f9
+ 00bd6bd8 bytes 60f606f9
- 00bd6938 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd6938 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6bbc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6bbc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6938 bytes 68b645f9
+ 00bd6bbc bytes 68f646f9
- 00bd694c ["INT_ADD", "register:40f0:8", ["const:bd694c:8", "const:4:8"]]
- 00bd694c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6bd0 ["INT_ADD", "register:40f0:8", ["const:bd6bd0:8", "const:4:8"]]
+ 00bd6bd0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd694c bytes 99150294
+ 00bd6bd0 bytes 9c150294
~~~


<a id="compare-53e5c6a8a7b14583b78016803d222b7a"></a>

### [`00bd6968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6968.md) → [`00bd6bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md) _ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6c1c",
      "incomplete_value": true,
      "site": "00bd6c1c",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6998",
      "incomplete_value": true,
      "site": "00bd6998",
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
            "const:b68:8"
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
      "definition_site": "00bd6c00",
      "incomplete_value": true,
      "site": "00bd6c00",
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
      "definition_site": "00bd697c",
      "incomplete_value": true,
      "site": "00bd697c",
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
        "00bd697c"
      ],
      [
        "FALL_THROUGH",
        "00bd6c00"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6c00",
      "incomplete_value": true,
      "site": "00bd6c1c",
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
      "definition_site": "00bd697c",
      "incomplete_value": true,
      "site": "00bd6998",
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
      "00bd6bfc",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6c1c",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6bfc",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6c1c",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6968.md#insn-00bd6998) · [`00bd6978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6968.md#insn-00bd6978) · [`00bd6990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6968.md#insn-00bd6990)
- 新版 [`00bd6c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6c1c) · [`00bd6bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6bfc) · [`00bd6c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6bec.md#insn-00bd6c14)

~~~diff
- 00bd6998 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd6998 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6c1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6c1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6998 bytes 60b605f9
+ 00bd6c1c bytes 60f606f9
- 00bd6978 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd6978 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6bfc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6bfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6978 bytes 68b645f9
+ 00bd6bfc bytes 68f646f9
- 00bd6990 ["INT_ADD", "register:40f0:8", ["const:bd6990:8", "const:4:8"]]
- 00bd6990 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6c14 ["INT_ADD", "register:40f0:8", ["const:bd6c14:8", "const:4:8"]]
+ 00bd6c14 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6990 bytes 88150294
+ 00bd6c14 bytes 8b150294
~~~


<a id="compare-5aff241302159a0c45676e0772a0df89"></a>

### [`00bd69ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69ac.md) → [`00bd6c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md) _ZN8firebase4auth10githubcred10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6c60",
      "incomplete_value": true,
      "site": "00bd6c60",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd69dc",
      "incomplete_value": true,
      "site": "00bd69dc",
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
            "const:b68:8"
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
      "definition_site": "00bd6c44",
      "incomplete_value": true,
      "site": "00bd6c44",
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
      "definition_site": "00bd69c0",
      "incomplete_value": true,
      "site": "00bd69c0",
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
        "00bd69c0"
      ],
      [
        "FALL_THROUGH",
        "00bd6c44"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6c44",
      "incomplete_value": true,
      "site": "00bd6c60",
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
      "definition_site": "00bd69c0",
      "incomplete_value": true,
      "site": "00bd69dc",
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
      "00bd6c40",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6c60",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6c40",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6c60",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd69dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69ac.md#insn-00bd69dc) · [`00bd69bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69ac.md#insn-00bd69bc) · [`00bd69d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69ac.md#insn-00bd69d4)
- 新版 [`00bd6c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c60) · [`00bd6c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c40) · [`00bd6c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c30.md#insn-00bd6c58)

~~~diff
- 00bd69dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd69dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6c60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6c60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd69dc bytes 60b605f9
+ 00bd6c60 bytes 60f606f9
- 00bd69bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b68:8"]]
- 00bd69bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6c40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00bd6c40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd69bc bytes 68b645f9
+ 00bd6c40 bytes 68f646f9
- 00bd69d4 ["INT_ADD", "register:40f0:8", ["const:bd69d4:8", "const:4:8"]]
- 00bd69d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6c58 ["INT_ADD", "register:40f0:8", ["const:bd6c58:8", "const:4:8"]]
+ 00bd6c58 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd69d4 bytes 77150294
+ 00bd6c58 bytes 7a150294
~~~


<a id="compare-6b737f12c222cb57d62d188cb472afda"></a>

### [`00bd69fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69fc.md) → [`00bd6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md) _ZN8firebase4auth10githubcred15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bd6cd8",
      "incomplete_value": true,
      "site": "00bd6cd8",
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
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6a54",
      "incomplete_value": true,
      "site": "00bd6a54",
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
            "const:b70:8"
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
      "definition_site": "00bd6cb4",
      "incomplete_value": true,
      "site": "00bd6cc0",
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6a30",
      "incomplete_value": true,
      "site": "00bd6a3c",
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
                "const:b68:8"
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
      "00bd6c94",
      "READ",
      [
        "storage",
        "01127b70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6cb4",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6cd8",
      "WRITE",
      [
        "storage",
        "01127b70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6c94",
      "READ",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6cb4",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6cd8",
      "WRITE",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69fc.md#insn-00bd6a3c) · [`00bd6a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69fc.md#insn-00bd6a54) · [`00bd6a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd69fc.md#insn-00bd6a10)
- 新版 [`00bd6cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6cc0) · [`00bd6cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6cd8) · [`00bd6c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6c80.md#insn-00bd6c94)

~~~diff
- 00bd6a3c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6a3c ["INT_ADD", "register:40f0:8", ["const:bd6a3c:8", "const:4:8"]]
- 00bd6a3c ["CALLIND", null, ["register:0:8"]]
+ 00bd6cc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd6cc0 ["INT_ADD", "register:40f0:8", ["const:bd6cc0:8", "const:4:8"]]
+ 00bd6cc0 ["CALLIND", null, ["register:0:8"]]
- 00bd6a3c bytes 00013fd6
+ 00bd6cc0 bytes 00013fd6
- 00bd6a54 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bd6a54 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b70:8"]]
- 00bd6a54 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bd6cd8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bd6cd8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:df0:8"]]
+ 00bd6cd8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bd6a54 bytes a0c22d39
+ 00bd6cd8 bytes a0c23739
- 00bd6a10 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b70:8"]]
- 00bd6a10 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bd6a10 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bd6c94 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:df0:8"]]
+ 00bd6c94 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6c94 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bd6a10 bytes a8c26d39
+ 00bd6c94 bytes a8c27739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb4e80ef78644a593174b6b6bf63b04d"></a>

### [`00bd6a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6a68.md) → [`00bd6cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md) _ZN8firebase4auth10githubcred12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bd6d28",
      "incomplete_value": true,
      "site": "00bd6d28",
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
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6aa4",
      "incomplete_value": true,
      "site": "00bd6aa4",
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
            "const:b70:8"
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
      "definition_site": "00bd6d48",
      "incomplete_value": true,
      "site": "00bd6d48",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6ac4",
      "incomplete_value": true,
      "site": "00bd6ac4",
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
            "const:b68:8"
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
      "definition_site": "00bd6d04",
      "incomplete_value": true,
      "site": "00bd6d04",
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
      "definition_site": "00bd6a80",
      "incomplete_value": true,
      "site": "00bd6a80",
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
      "00bd6d00",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6d0c",
      "READ",
      [
        "storage",
        "01127b70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6d28",
      "WRITE",
      [
        "storage",
        "01127b70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bd6d00",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6d0c",
      "READ",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bd6d28",
      "WRITE",
      [
        "storage",
        "01127df0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6a68.md#insn-00bd6aa4) · [`00bd6ac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6a68.md#insn-00bd6ac0) · [`00bd6ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6a68.md#insn-00bd6ac4)
- 新版 [`00bd6d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d28) · [`00bd6d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d44) · [`00bd6d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6cec.md#insn-00bd6d48)

~~~diff
- 00bd6aa4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bd6aa4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bd6aa4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b70:8"]]
- 00bd6aa4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bd6d28 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bd6d28 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bd6d28 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:df0:8"]]
+ 00bd6d28 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bd6aa4 bytes bfc22d39
+ 00bd6d28 bytes bfc23739
- 00bd6ac0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd6ac0 ["INT_ADD", "register:40f0:8", ["const:bd6ac0:8", "const:4:8"]]
- 00bd6ac0 ["CALLIND", null, ["register:0:8"]]
+ 00bd6d44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd6d44 ["INT_ADD", "register:40f0:8", ["const:bd6d44:8", "const:4:8"]]
+ 00bd6d44 ["CALLIND", null, ["register:0:8"]]
- 00bd6ac0 bytes 00013fd6
+ 00bd6d44 bytes 00013fd6
- 00bd6ac4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00bd6ac4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bd6ac4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bd6d48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00bd6d48 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bd6d48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bd6ac4 bytes 9fb605f9
+ 00bd6d48 bytes 9ff606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dae87283e269c86ae797e452d1799fc1"></a>

### [`00bd6ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ad8.md) → [`00bd6d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md) _ZN8firebase4auth10githubcred14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6d9c",
      "incomplete_value": true,
      "site": "00bd6d9c",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6b18",
      "incomplete_value": true,
      "site": "00bd6b18",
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
            "const:b68:8"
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
      "definition_site": "00bd6d78",
      "incomplete_value": true,
      "site": "00bd6d78",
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
      "definition_site": "00bd6af4",
      "incomplete_value": true,
      "site": "00bd6af4",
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
        "00bd6af4"
      ],
      [
        "FALL_THROUGH",
        "00bd6d78"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6d78",
      "incomplete_value": true,
      "site": "00bd6d9c",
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
      "definition_site": "00bd6af4",
      "incomplete_value": true,
      "site": "00bd6b18",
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
      "00bd6d70",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6d9c",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6db0",
      "PARAM",
      [
        "storage",
        "00c93258",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd6d70",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6d9c",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6db0",
      "PARAM",
      [
        "storage",
        "00c934e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ad8.md#insn-00bd6b18) · [`00bd6aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ad8.md#insn-00bd6aec) · [`00bd6b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6ad8.md#insn-00bd6b10)
- 新版 [`00bd6d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d9c) · [`00bd6d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d70) · [`00bd6d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6d5c.md#insn-00bd6d94)

~~~diff
- 00bd6b18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00bd6b18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6d9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00bd6d9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6b18 bytes 80b605f9
+ 00bd6d9c bytes 80f606f9
- 00bd6aec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00bd6aec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6d70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00bd6d70 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6aec bytes 81b645f9
+ 00bd6d70 bytes 81f646f9
- 00bd6b10 ["INT_ADD", "register:40f0:8", ["const:bd6b10:8", "const:4:8"]]
- 00bd6b10 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6d94 ["INT_ADD", "register:40f0:8", ["const:bd6d94:8", "const:4:8"]]
+ 00bd6d94 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6b10 bytes 28150294
+ 00bd6d94 bytes 2b150294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cad14b5945a810a56a323f92aafec5c1"></a>

### [`00bd6b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b48.md) → [`00bd6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md) _ZN8firebase4auth10githubcred11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bd6de8",
      "incomplete_value": false,
      "site": "00bd6dec",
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
      "definition_site": "00bd6b64",
      "incomplete_value": false,
      "site": "00bd6b68",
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
      "definition_site": "00bd6df8",
      "incomplete_value": true,
      "site": "00bd6e04",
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
      "definition_site": "00bd6b74",
      "incomplete_value": true,
      "site": "00bd6b80",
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
      "00bd6de8",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bd6df8",
      "DATA",
      [
        "storage",
        "01127b78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6de8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bd6df8",
      "DATA",
      [
        "storage",
        "01127df8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b48.md#insn-00bd6b68) · [`00bd6b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b48.md#insn-00bd6b64) · [`00bd6b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b48.md#insn-00bd6b70)
- 新版 [`00bd6dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6dec) · [`00bd6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6de8) · [`00bd6df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6dcc.md#insn-00bd6df4)

~~~diff
- 00bd6b68 ["INT_ADD", "register:40f0:8", ["const:bd6b68:8", "const:4:8"]]
- 00bd6b68 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6dec ["INT_ADD", "register:40f0:8", ["const:bd6dec:8", "const:4:8"]]
+ 00bd6dec ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6b68 bytes 4e150294
+ 00bd6dec bytes 51150294
- 00bd6b64 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bd6b64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6b64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6b64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6de8 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bd6de8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6de8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6de8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6b64 bytes 008c1191
+ 00bd6de8 bytes 00600f91
- 00bd6b70 ["COPY", "tmp:0:8", ["const:b78:8"]]
- 00bd6b70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6b70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6b70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6df4 ["COPY", "tmp:0:8", ["const:df8:8"]]
+ 00bd6df4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6df4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6df4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6b70 bytes 08e12d91
+ 00bd6df4 bytes 08e13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02337a7b340d890b635d2720eb4055f6"></a>

### [`00bd6b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b84.md) → [`00bd6e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md) _ZN8firebase4auth10githubcred13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bd6e48",
      "incomplete_value": true,
      "site": "00bd6e48",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6bc4",
      "incomplete_value": true,
      "site": "00bd6bc4",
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
            "const:b68:8"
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
      "definition_site": "00bd6e24",
      "incomplete_value": true,
      "site": "00bd6e24",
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
      "definition_site": "00bd6ba0",
      "incomplete_value": true,
      "site": "00bd6ba0",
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
        "00bd6ba0"
      ],
      [
        "FALL_THROUGH",
        "00bd6e24"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6e24",
      "incomplete_value": true,
      "site": "00bd6e48",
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
      "definition_site": "00bd6ba0",
      "incomplete_value": true,
      "site": "00bd6bc4",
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
      "00bd6e1c",
      "READ",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e48",
      "WRITE",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e60",
      "PARAM",
      [
        "storage",
        "01127b80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6e1c",
      "READ",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e48",
      "WRITE",
      [
        "storage",
        "01127de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6e60",
      "PARAM",
      [
        "storage",
        "01127e00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b84.md#insn-00bd6bc4) · [`00bd6b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b84.md#insn-00bd6b98) · [`00bd6bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6b84.md#insn-00bd6bbc)
- 新版 [`00bd6e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e48) · [`00bd6e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e1c) · [`00bd6e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e08.md#insn-00bd6e40)

~~~diff
- 00bd6bc4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00bd6bc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6e48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00bd6e48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6bc4 bytes 80b605f9
+ 00bd6e48 bytes 80f606f9
- 00bd6b98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00bd6b98 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6e1c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00bd6e1c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6b98 bytes 81b645f9
+ 00bd6e1c bytes 81f646f9
- 00bd6bbc ["INT_ADD", "register:40f0:8", ["const:bd6bbc:8", "const:4:8"]]
- 00bd6bbc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6e40 ["INT_ADD", "register:40f0:8", ["const:bd6e40:8", "const:4:8"]]
+ 00bd6e40 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6bbc bytes fd140294
+ 00bd6e40 bytes 00150294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-438ceb9ba62459c7e96c116f1c759d40"></a>

### [`00bd6bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6bf4.md) → [`00bd6e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md) _ZN8firebase4auth10githubcred10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bd6e94",
      "incomplete_value": false,
      "site": "00bd6e98",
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
      "definition_site": "00bd6c10",
      "incomplete_value": false,
      "site": "00bd6c14",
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
      "definition_site": "00bd6ea4",
      "incomplete_value": true,
      "site": "00bd6eb0",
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
      "definition_site": "00bd6c20",
      "incomplete_value": true,
      "site": "00bd6c2c",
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
      "00bd6e94",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bd6ea4",
      "DATA",
      [
        "storage",
        "01127b80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd6e94",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bd6ea4",
      "DATA",
      [
        "storage",
        "01127e00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6bf4.md#insn-00bd6c14) · [`00bd6c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6bf4.md#insn-00bd6c10) · [`00bd6c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6bf4.md#insn-00bd6c1c)
- 新版 [`00bd6e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6e98) · [`00bd6e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6e94) · [`00bd6ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6e78.md#insn-00bd6ea0)

~~~diff
- 00bd6c14 ["INT_ADD", "register:40f0:8", ["const:bd6c14:8", "const:4:8"]]
- 00bd6c14 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd6e98 ["INT_ADD", "register:40f0:8", ["const:bd6e98:8", "const:4:8"]]
+ 00bd6e98 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd6c14 bytes 23150294
+ 00bd6e98 bytes 26150294
- 00bd6c10 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bd6c10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6c10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bd6c10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bd6e94 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bd6e94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6e94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bd6e94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bd6c10 bytes 00681891
+ 00bd6e94 bytes 003c1691
- 00bd6c1c ["COPY", "tmp:0:8", ["const:b80:8"]]
- 00bd6c1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6c1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bd6c1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bd6ea0 ["COPY", "tmp:0:8", ["const:e00:8"]]
+ 00bd6ea0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6ea0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bd6ea0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bd6c1c bytes 08012e91
+ 00bd6ea0 bytes 08013891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36c7ee1f6ec86aec9f9de037718b64a4"></a>

### [`00bd6c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c30.md) → [`00bd6eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6eb4.md) _ZN8firebase4auth10googlecred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bd6ee0",
      "incomplete_value": true,
      "site": "00bd6ee0",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6c5c",
      "incomplete_value": true,
      "site": "00bd6c5c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd6ec8",
      "incomplete_value": true,
      "site": "00bd6ec8",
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
      "definition_site": "00bd6c44",
      "incomplete_value": true,
      "site": "00bd6c44",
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
        "00bd6c44"
      ],
      [
        "FALL_THROUGH",
        "00bd6ec8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6ec8",
      "incomplete_value": true,
      "site": "00bd6ee0",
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
      "definition_site": "00bd6c44",
      "incomplete_value": true,
      "site": "00bd6c5c",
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
      "00bd6ec4",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ee0",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6ec4",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6ee0",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c30.md#insn-00bd6c5c) · [`00bd6c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c30.md#insn-00bd6c40) · [`00bd6c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c30.md#insn-00bd6c54)
- 新版 [`00bd6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6eb4.md#insn-00bd6ee0) · [`00bd6ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6eb4.md#insn-00bd6ec4) · [`00bd6ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6eb4.md#insn-00bd6ed8)

~~~diff
- 00bd6c5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6c5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6ee0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6ee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6c5c bytes 60c605f9
+ 00bd6ee0 bytes 600607f9
- 00bd6c40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6c40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6ec4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6ec4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6c40 bytes 68c645f9
+ 00bd6ec4 bytes 680647f9
- 00bd6c54 ["INT_ADD", "register:40f0:8", ["const:bd6c54:8", "const:4:8"]]
- 00bd6c54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6ed8 ["INT_ADD", "register:40f0:8", ["const:bd6ed8:8", "const:4:8"]]
+ 00bd6ed8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6c54 bytes d7140294
+ 00bd6ed8 bytes da140294
~~~


<a id="compare-99e04818440ee9d64d6d513d3f4b8e69"></a>

### [`00bd6c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c70.md) → [`00bd6ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md) _ZN8firebase4auth10googlecred19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bd6f20",
      "incomplete_value": true,
      "site": "00bd6f20",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6c9c",
      "incomplete_value": true,
      "site": "00bd6c9c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd6f08",
      "incomplete_value": true,
      "site": "00bd6f08",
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
      "definition_site": "00bd6c84",
      "incomplete_value": true,
      "site": "00bd6c84",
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
        "00bd6c84"
      ],
      [
        "FALL_THROUGH",
        "00bd6f08"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6f08",
      "incomplete_value": true,
      "site": "00bd6f20",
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
      "definition_site": "00bd6c84",
      "incomplete_value": true,
      "site": "00bd6c9c",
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
      "00bd6f04",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6f20",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6f04",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6f20",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c70.md#insn-00bd6c9c) · [`00bd6c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c70.md#insn-00bd6c80) · [`00bd6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6c70.md#insn-00bd6c94)
- 新版 [`00bd6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f20) · [`00bd6f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f04) · [`00bd6f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6ef4.md#insn-00bd6f18)

~~~diff
- 00bd6c9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6c9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6f20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6f20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6c9c bytes 60c605f9
+ 00bd6f20 bytes 600607f9
- 00bd6c80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6c80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6f04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6f04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6c80 bytes 68c645f9
+ 00bd6f04 bytes 680647f9
- 00bd6c94 ["INT_ADD", "register:40f0:8", ["const:bd6c94:8", "const:4:8"]]
- 00bd6c94 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6f18 ["INT_ADD", "register:40f0:8", ["const:bd6f18:8", "const:4:8"]]
+ 00bd6f18 ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6c94 bytes c7140294
+ 00bd6f18 bytes ca140294
~~~


<a id="compare-c50f358006dca47cfbb13d13e22b2229"></a>

### [`00bd6cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cb0.md) → [`00bd6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md) _ZN8firebase4auth10googlecred10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bd6f64",
      "incomplete_value": true,
      "site": "00bd6f64",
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
            "const:e08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd6ce0",
      "incomplete_value": true,
      "site": "00bd6ce0",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bd6f48",
      "incomplete_value": true,
      "site": "00bd6f48",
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
      "definition_site": "00bd6cc4",
      "incomplete_value": true,
      "site": "00bd6cc4",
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
        "00bd6cc4"
      ],
      [
        "FALL_THROUGH",
        "00bd6f48"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bd6f48",
      "incomplete_value": true,
      "site": "00bd6f64",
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
      "definition_site": "00bd6cc4",
      "incomplete_value": true,
      "site": "00bd6ce0",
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
      "00bd6f44",
      "READ",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6f64",
      "WRITE",
      [
        "storage",
        "01127b88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd6f44",
      "READ",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd6f64",
      "WRITE",
      [
        "storage",
        "01127e08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd6ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cb0.md#insn-00bd6ce0) · [`00bd6cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cb0.md#insn-00bd6cc0) · [`00bd6cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd6/00bd6cb0.md#insn-00bd6cd8)
- 新版 [`00bd6f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f64) · [`00bd6f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f44) · [`00bd6f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd6f34.md#insn-00bd6f5c)

~~~diff
- 00bd6ce0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6ce0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bd6f64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6f64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bd6ce0 bytes 60c605f9
+ 00bd6f64 bytes 600607f9
- 00bd6cc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b88:8"]]
- 00bd6cc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bd6f44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
+ 00bd6f44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bd6cc0 bytes 68c645f9
+ 00bd6f44 bytes 680647f9
- 00bd6cd8 ["INT_ADD", "register:40f0:8", ["const:bd6cd8:8", "const:4:8"]]
- 00bd6cd8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bd6f5c ["INT_ADD", "register:40f0:8", ["const:bd6f5c:8", "const:4:8"]]
+ 00bd6f5c ["CALL", null, ["callee:00c5c240:8"]]
- 00bd6cd8 bytes b6140294
+ 00bd6f5c bytes b9140294
~~~


