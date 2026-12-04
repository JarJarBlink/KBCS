# v16.0.3 → v16.0.4 · 最優先の変更候補 (73)

[一覧の目次](README.md)

<a id="compare-381159c090f8241310387eca3d60f537"></a>

### [`00b4b20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b20c.md) → [`00b4b490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md) _ZN8firebase4util12double_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4b4cc",
      "incomplete_value": true,
      "site": "00b4b4cc",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b248",
      "incomplete_value": true,
      "site": "00b4b248",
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
            "const:b08:8"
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
      "definition_site": "00b4b51c",
      "incomplete_value": true,
      "site": "00b4b51c",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b298",
      "incomplete_value": true,
      "site": "00b4b298",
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
            "const:b00:8"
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
      "definition_site": "00b4b4a8",
      "incomplete_value": true,
      "site": "00b4b4a8",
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
      "definition_site": "00b4b224",
      "incomplete_value": true,
      "site": "00b4b224",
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
      "00b4b4a4",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b4b0",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b4cc",
      "WRITE",
      [
        "storage",
        "01126b08",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b4a4",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b4b0",
      "READ",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b4cc",
      "WRITE",
      [
        "storage",
        "01126d88",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b20c.md#insn-00b4b248) · [`00b4b294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b20c.md#insn-00b4b294) · [`00b4b298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b20c.md#insn-00b4b298)
- 新版 [`00b4b4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b4cc) · [`00b4b518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b518) · [`00b4b51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b490.md#insn-00b4b51c)

~~~diff
- 00b4b248 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b248 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b248 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b08:8"]]
- 00b4b248 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4b4cc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4b4cc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4b4cc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d88:8"]]
+ 00b4b4cc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b248 bytes bf222c39
+ 00b4b4cc bytes bf223639
- 00b4b294 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b294 ["INT_ADD", "register:40f0:8", ["const:b4b294:8", "const:4:8"]]
- 00b4b294 ["CALLIND", null, ["register:0:8"]]
+ 00b4b518 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b518 ["INT_ADD", "register:40f0:8", ["const:b4b518:8", "const:4:8"]]
+ 00b4b518 ["CALLIND", null, ["register:0:8"]]
- 00b4b294 bytes 00013fd6
+ 00b4b518 bytes 00013fd6
- 00b4b298 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b00:8"]]
- 00b4b298 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4b298 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4b51c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00b4b51c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4b51c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4b298 bytes 9f8205f9
+ 00b4b51c bytes 9fc206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38e1e4d2a9e0f893ba26c2156532f299"></a>

### [`00b4b2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b2ac.md) → [`00b4b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md) _ZN8firebase4util12double_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b570",
      "incomplete_value": true,
      "site": "00b4b570",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b2ec",
      "incomplete_value": true,
      "site": "00b4b2ec",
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
            "const:b00:8"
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
      "definition_site": "00b4b54c",
      "incomplete_value": true,
      "site": "00b4b54c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b2c8",
      "incomplete_value": true,
      "site": "00b4b2c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b554",
      "incomplete_value": false,
      "site": "00b4b568",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:cef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b2d0",
      "incomplete_value": false,
      "site": "00b4b2e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:d83:8"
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
      "00b4b544",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b554",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "00b4b570",
      "WRITE",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b544",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b554",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b570",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b2ac.md#insn-00b4b2e4) · [`00b4b2ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b2ac.md#insn-00b4b2ec) · [`00b4b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b2ac.md#insn-00b4b2c0)
- 新版 [`00b4b568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b568) · [`00b4b570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b570) · [`00b4b544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b530.md#insn-00b4b544)

~~~diff
- 00b4b2e4 ["INT_ADD", "register:40f0:8", ["const:b4b2e4:8", "const:4:8"]]
- 00b4b2e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b568 ["INT_ADD", "register:40f0:8", ["const:b4b568:8", "const:4:8"]]
+ 00b4b568 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b2e4 bytes 33430494
+ 00b4b568 bytes 36430494
- 00b4b2ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b00:8"]]
- 00b4b2ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b570 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00b4b570 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b2ec bytes 808205f9
+ 00b4b570 bytes 80c206f9
- 00b4b2c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b00:8"]]
- 00b4b2c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b544 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00b4b544 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b2c0 bytes 818245f9
+ 00b4b544 bytes 81c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1c2ff4fa43d7d6196b16818dc9ba00c"></a>

### [`00b4b31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b31c.md) → [`00b4b5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md) _ZN8firebase4util12double_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c330.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5c0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4b5bc",
      "incomplete_value": false,
      "site": "00b4b5c0",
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
      "definition_site": "00b4b338",
      "incomplete_value": false,
      "site": "00b4b33c",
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
      "definition_site": "00b4b5cc",
      "incomplete_value": true,
      "site": "00b4b5d8",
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
      "definition_site": "00b4b348",
      "incomplete_value": true,
      "site": "00b4b354",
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
      "00b4b5bc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4b5cc",
      "DATA",
      [
        "storage",
        "01126b10",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b5bc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4b5cc",
      "DATA",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b31c.md#insn-00b4b33c) · [`00b4b338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b31c.md#insn-00b4b338) · [`00b4b344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b31c.md#insn-00b4b344)
- 新版 [`00b4b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5c0) · [`00b4b5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5bc) · [`00b4b5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5a0.md#insn-00b4b5c8)

~~~diff
- 00b4b33c ["INT_ADD", "register:40f0:8", ["const:b4b33c:8", "const:4:8"]]
- 00b4b33c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4b5c0 ["INT_ADD", "register:40f0:8", ["const:b4b5c0:8", "const:4:8"]]
+ 00b4b5c0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4b33c bytes 59430494
+ 00b4b5c0 bytes 5c430494
- 00b4b338 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4b338 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b338 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b338 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b5bc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4b5bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b5bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b5bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b338 bytes 008c1191
+ 00b4b5bc bytes 00600f91
- 00b4b344 ["COPY", "tmp:0:8", ["const:b10:8"]]
- 00b4b344 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b344 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b344 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4b5c8 ["COPY", "tmp:0:8", ["const:d90:8"]]
+ 00b4b5c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b5c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b5c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4b344 bytes 08412c91
+ 00b4b5c8 bytes 08413691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b7c98e906e82c6d44e22df1f195a427"></a>

### [`00b4b358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b358.md) → [`00b4b5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md) _ZN8firebase4util12double_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b61c",
      "incomplete_value": true,
      "site": "00b4b61c",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b398",
      "incomplete_value": true,
      "site": "00b4b398",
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
            "const:b00:8"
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
      "definition_site": "00b4b5f8",
      "incomplete_value": true,
      "site": "00b4b5f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b374",
      "incomplete_value": true,
      "site": "00b4b374",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b600",
      "incomplete_value": false,
      "site": "00b4b614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:cef:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b37c",
      "incomplete_value": false,
      "site": "00b4b390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:d83:8"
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
      "00b4b5f0",
      "READ",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b600",
      "PARAM",
      [
        "storage",
        "002b7d83",
        null,
        "string"
      ]
    ],
    [
      "00b4b61c",
      "WRITE",
      [
        "storage",
        "01126b00",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b5f0",
      "READ",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b600",
      "PARAM",
      [
        "storage",
        "002b7cef",
        null,
        "string"
      ]
    ],
    [
      "00b4b61c",
      "WRITE",
      [
        "storage",
        "01126d80",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b358.md#insn-00b4b390) · [`00b4b398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b358.md#insn-00b4b398) · [`00b4b36c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b358.md#insn-00b4b36c)
- 新版 [`00b4b614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b614) · [`00b4b61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b61c) · [`00b4b5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b5dc.md#insn-00b4b5f0)

~~~diff
- 00b4b390 ["INT_ADD", "register:40f0:8", ["const:b4b390:8", "const:4:8"]]
- 00b4b390 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b614 ["INT_ADD", "register:40f0:8", ["const:b4b614:8", "const:4:8"]]
+ 00b4b614 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b390 bytes 08430494
+ 00b4b614 bytes 0b430494
- 00b4b398 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b00:8"]]
- 00b4b398 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b61c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00b4b61c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b398 bytes 808205f9
+ 00b4b61c bytes 80c206f9
- 00b4b36c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b00:8"]]
- 00b4b36c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b5f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00b4b5f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b36c bytes 818245f9
+ 00b4b5f0 bytes 81c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2862ba01860f7670cf1403450086310"></a>

### [`00b4b3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b3c8.md) → [`00b4b64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md) _ZN8firebase4util12double_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4b668",
      "incomplete_value": false,
      "site": "00b4b66c",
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
      "definition_site": "00b4b3e4",
      "incomplete_value": false,
      "site": "00b4b3e8",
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
      "definition_site": "00b4b678",
      "incomplete_value": true,
      "site": "00b4b684",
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
      "definition_site": "00b4b3f4",
      "incomplete_value": true,
      "site": "00b4b400",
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
      "00b4b668",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4b678",
      "DATA",
      [
        "storage",
        "01126b20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b668",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4b678",
      "DATA",
      [
        "storage",
        "01126da0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b3c8.md#insn-00b4b3e8) · [`00b4b3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b3c8.md#insn-00b4b3e4) · [`00b4b3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b3c8.md#insn-00b4b3f0)
- 新版 [`00b4b66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b66c) · [`00b4b668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b668) · [`00b4b674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b64c.md#insn-00b4b674)

~~~diff
- 00b4b3e8 ["INT_ADD", "register:40f0:8", ["const:b4b3e8:8", "const:4:8"]]
- 00b4b3e8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4b66c ["INT_ADD", "register:40f0:8", ["const:b4b66c:8", "const:4:8"]]
+ 00b4b66c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4b3e8 bytes 2e430494
+ 00b4b66c bytes 31430494
- 00b4b3e4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4b3e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b3e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b3e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b668 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4b668 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b668 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b668 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b3e4 bytes 00681891
+ 00b4b668 bytes 003c1691
- 00b4b3f0 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 00b4b3f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b3f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b3f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4b674 ["COPY", "tmp:0:8", ["const:da0:8"]]
+ 00b4b674 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b674 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b674 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4b3f0 bytes 08812c91
+ 00b4b674 bytes 08813691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82f33570c238fccce7d34f7ca3f9c748"></a>

### [`00b4b404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b404.md) → [`00b4b688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md) _ZN8firebase4util10enum_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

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
      "definition_site": "00b4b6b4",
      "incomplete_value": true,
      "site": "00b4b6b4",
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
      "definition_site": "00b4b430",
      "incomplete_value": true,
      "site": "00b4b430",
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
      "definition_site": "00b4b69c",
      "incomplete_value": true,
      "site": "00b4b69c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b418",
      "incomplete_value": true,
      "site": "00b4b418",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b418"
      ],
      [
        "FALL_THROUGH",
        "00b4b69c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b69c",
      "incomplete_value": true,
      "site": "00b4b6b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b418",
      "incomplete_value": true,
      "site": "00b4b430",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b698",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6b4",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b698",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6b4",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b404.md#insn-00b4b430) · [`00b4b414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b404.md#insn-00b4b414) · [`00b4b428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b404.md#insn-00b4b428)
- 新版 [`00b4b6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b6b4) · [`00b4b698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b698) · [`00b4b6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b688.md#insn-00b4b6ac)

~~~diff
- 00b4b430 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b430 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b6b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b6b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b430 bytes 609605f9
+ 00b4b6b4 bytes 60d606f9
- 00b4b414 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b414 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b698 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b698 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b414 bytes 689645f9
+ 00b4b698 bytes 68d646f9
- 00b4b428 ["INT_ADD", "register:40f0:8", ["const:b4b428:8", "const:4:8"]]
- 00b4b428 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b6ac ["INT_ADD", "register:40f0:8", ["const:b4b6ac:8", "const:4:8"]]
+ 00b4b6ac ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b428 bytes e2420494
+ 00b4b6ac bytes e5420494
~~~


<a id="compare-2726d73f85844f2b1f349f7c816f73b5"></a>

### [`00b4b444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b444.md) → [`00b4b6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md) _ZN8firebase4util10enum_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4b6f4",
      "incomplete_value": true,
      "site": "00b4b6f4",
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
      "definition_site": "00b4b470",
      "incomplete_value": true,
      "site": "00b4b470",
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
      "definition_site": "00b4b6dc",
      "incomplete_value": true,
      "site": "00b4b6dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b458",
      "incomplete_value": true,
      "site": "00b4b458",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b458"
      ],
      [
        "FALL_THROUGH",
        "00b4b6dc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b6dc",
      "incomplete_value": true,
      "site": "00b4b6f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b458",
      "incomplete_value": true,
      "site": "00b4b470",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b6d8",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6f4",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b6d8",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b6f4",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b444.md#insn-00b4b470) · [`00b4b454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b444.md#insn-00b4b454) · [`00b4b468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b444.md#insn-00b4b468)
- 新版 [`00b4b6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6f4) · [`00b4b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6d8) · [`00b4b6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b6c8.md#insn-00b4b6ec)

~~~diff
- 00b4b470 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b470 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b6f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b6f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b470 bytes 609605f9
+ 00b4b6f4 bytes 60d606f9
- 00b4b454 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b454 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b6d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b6d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b454 bytes 689645f9
+ 00b4b6d8 bytes 68d646f9
- 00b4b468 ["INT_ADD", "register:40f0:8", ["const:b4b468:8", "const:4:8"]]
- 00b4b468 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b6ec ["INT_ADD", "register:40f0:8", ["const:b4b6ec:8", "const:4:8"]]
+ 00b4b6ec ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b468 bytes d2420494
+ 00b4b6ec bytes d5420494
~~~


<a id="compare-1a949fd13522006409170d98069db9cd"></a>

### [`00b4b484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b484.md) → [`00b4b708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md) _ZN8firebase4util10enum_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4b738",
      "incomplete_value": true,
      "site": "00b4b738",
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
      "definition_site": "00b4b4b4",
      "incomplete_value": true,
      "site": "00b4b4b4",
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
      "definition_site": "00b4b71c",
      "incomplete_value": true,
      "site": "00b4b71c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b498",
      "incomplete_value": true,
      "site": "00b4b498",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b498"
      ],
      [
        "FALL_THROUGH",
        "00b4b71c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b71c",
      "incomplete_value": true,
      "site": "00b4b738",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b498",
      "incomplete_value": true,
      "site": "00b4b4b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b718",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b738",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b718",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b738",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b484.md#insn-00b4b4b4) · [`00b4b494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b484.md#insn-00b4b494) · [`00b4b4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b484.md#insn-00b4b4ac)
- 新版 [`00b4b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b738) · [`00b4b718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b718) · [`00b4b730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b708.md#insn-00b4b730)

~~~diff
- 00b4b4b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b4b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b738 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b738 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b4b4 bytes 609605f9
+ 00b4b738 bytes 60d606f9
- 00b4b494 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b494 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b718 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b718 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b494 bytes 689645f9
+ 00b4b718 bytes 68d646f9
- 00b4b4ac ["INT_ADD", "register:40f0:8", ["const:b4b4ac:8", "const:4:8"]]
- 00b4b4ac ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b730 ["INT_ADD", "register:40f0:8", ["const:b4b730:8", "const:4:8"]]
+ 00b4b730 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b4ac bytes c1420494
+ 00b4b730 bytes c4420494
~~~


<a id="compare-4bb771838452fad860abce343f83f4c6"></a>

### [`00b4b4c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b4c8.md) → [`00b4b74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md) _ZN8firebase4util10enum_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b77c",
      "incomplete_value": true,
      "site": "00b4b77c",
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
      "definition_site": "00b4b4f8",
      "incomplete_value": true,
      "site": "00b4b4f8",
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
      "definition_site": "00b4b760",
      "incomplete_value": true,
      "site": "00b4b760",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b4dc",
      "incomplete_value": true,
      "site": "00b4b4dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b4dc"
      ],
      [
        "FALL_THROUGH",
        "00b4b760"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b760",
      "incomplete_value": true,
      "site": "00b4b77c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b4dc",
      "incomplete_value": true,
      "site": "00b4b4f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b75c",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b77c",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4b75c",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b77c",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b4c8.md#insn-00b4b4f8) · [`00b4b4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b4c8.md#insn-00b4b4d8) · [`00b4b4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b4c8.md#insn-00b4b4f0)
- 新版 [`00b4b77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b77c) · [`00b4b75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b75c) · [`00b4b774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b74c.md#insn-00b4b774)

~~~diff
- 00b4b4f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b4f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b77c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b77c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b4f8 bytes 609605f9
+ 00b4b77c bytes 60d606f9
- 00b4b4d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b28:8"]]
- 00b4b4d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b75c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:da8:8"]]
+ 00b4b75c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b4d8 bytes 689645f9
+ 00b4b75c bytes 68d646f9
- 00b4b4f0 ["INT_ADD", "register:40f0:8", ["const:b4b4f0:8", "const:4:8"]]
- 00b4b4f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b774 ["INT_ADD", "register:40f0:8", ["const:b4b774:8", "const:4:8"]]
+ 00b4b774 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b4f0 bytes b0420494
+ 00b4b774 bytes b3420494
~~~


<a id="compare-5dca7c05969b11c9baabb171bab25cfe"></a>

### [`00b4b518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b518.md) → [`00b4b79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md) _ZN8firebase4util10enum_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4b824",
      "incomplete_value": true,
      "site": "00b4b824",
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
      "definition_site": "00b4b5a0",
      "incomplete_value": true,
      "site": "00b4b5a0",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4b7d0",
      "incomplete_value": true,
      "site": "00b4b7dc",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:da8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b54c",
      "incomplete_value": true,
      "site": "00b4b558",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:b28:8"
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
      "00b4b7b0",
      "READ",
      [
        "storage",
        "01126b30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b7d0",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b824",
      "WRITE",
      [
        "storage",
        "01126b30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b7b0",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b7d0",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b824",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b518.md#insn-00b4b558) · [`00b4b5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b518.md#insn-00b4b5a0) · [`00b4b52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b518.md#insn-00b4b52c)
- 新版 [`00b4b7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b7dc) · [`00b4b824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b824) · [`00b4b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b79c.md#insn-00b4b7b0)

~~~diff
- 00b4b558 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b558 ["INT_ADD", "register:40f0:8", ["const:b4b558:8", "const:4:8"]]
- 00b4b558 ["CALLIND", null, ["register:0:8"]]
+ 00b4b7dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b7dc ["INT_ADD", "register:40f0:8", ["const:b4b7dc:8", "const:4:8"]]
+ 00b4b7dc ["CALLIND", null, ["register:0:8"]]
- 00b4b558 bytes 00013fd6
+ 00b4b7dc bytes 00013fd6
- 00b4b5a0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b5a0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b30:8"]]
- 00b4b5a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4b824 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4b824 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:db0:8"]]
+ 00b4b824 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b5a0 bytes a0c22c39
+ 00b4b824 bytes a0c23639
- 00b4b52c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b30:8"]]
- 00b4b52c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4b52c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4b7b0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:db0:8"]]
+ 00b4b7b0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b7b0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4b52c bytes a8c26c39
+ 00b4b7b0 bytes a8c27639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c94b54cfc7ea4d5c9a4cfa1f179fdf8"></a>

### [`00b4b5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b5b4.md) → [`00b4b838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md) _ZN8firebase4util10enum_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4b874",
      "incomplete_value": true,
      "site": "00b4b874",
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
      "definition_site": "00b4b5f0",
      "incomplete_value": true,
      "site": "00b4b5f0",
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
      "definition_site": "00b4b8c4",
      "incomplete_value": true,
      "site": "00b4b8c4",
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
      "definition_site": "00b4b640",
      "incomplete_value": true,
      "site": "00b4b640",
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
      "definition_site": "00b4b850",
      "incomplete_value": true,
      "site": "00b4b850",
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
      "definition_site": "00b4b5cc",
      "incomplete_value": true,
      "site": "00b4b5cc",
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
      "00b4b84c",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b858",
      "READ",
      [
        "storage",
        "01126b30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b874",
      "WRITE",
      [
        "storage",
        "01126b30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4b84c",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b858",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4b874",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b5b4.md#insn-00b4b5f0) · [`00b4b63c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b5b4.md#insn-00b4b63c) · [`00b4b640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b5b4.md#insn-00b4b640)
- 新版 [`00b4b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b874) · [`00b4b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b8c0) · [`00b4b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b838.md#insn-00b4b8c4)

~~~diff
- 00b4b5f0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b5f0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b5f0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b30:8"]]
- 00b4b5f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4b874 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4b874 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4b874 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db0:8"]]
+ 00b4b874 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b5f0 bytes bfc22c39
+ 00b4b874 bytes bfc23639
- 00b4b63c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b63c ["INT_ADD", "register:40f0:8", ["const:b4b63c:8", "const:4:8"]]
- 00b4b63c ["CALLIND", null, ["register:0:8"]]
+ 00b4b8c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4b8c0 ["INT_ADD", "register:40f0:8", ["const:b4b8c0:8", "const:4:8"]]
+ 00b4b8c0 ["CALLIND", null, ["register:0:8"]]
- 00b4b63c bytes 00013fd6
+ 00b4b8c0 bytes 00013fd6
- 00b4b640 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00b4b640 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4b640 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4b8c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00b4b8c4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4b8c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4b640 bytes 9f9605f9
+ 00b4b8c4 bytes 9fd606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2527ad4766fd73518563260ef3dd42e9"></a>

### [`00b4b654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b654.md) → [`00b4b8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md) _ZN8firebase4util10enum_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b918",
      "incomplete_value": true,
      "site": "00b4b918",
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
      "definition_site": "00b4b694",
      "incomplete_value": true,
      "site": "00b4b694",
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
      "definition_site": "00b4b8f4",
      "incomplete_value": true,
      "site": "00b4b8f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b670",
      "incomplete_value": true,
      "site": "00b4b670",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b670"
      ],
      [
        "FALL_THROUGH",
        "00b4b8f4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b8f4",
      "incomplete_value": true,
      "site": "00b4b918",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b670",
      "incomplete_value": true,
      "site": "00b4b694",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b8ec",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b918",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b92c",
      "PARAM",
      [
        "storage",
        "00c90e58",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b4b8ec",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b918",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b92c",
      "PARAM",
      [
        "storage",
        "00c910e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b654.md#insn-00b4b694) · [`00b4b668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b654.md#insn-00b4b668) · [`00b4b68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b654.md#insn-00b4b68c)
- 新版 [`00b4b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b918) · [`00b4b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b8ec) · [`00b4b910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b8d8.md#insn-00b4b910)

~~~diff
- 00b4b694 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00b4b694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b918 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00b4b918 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b694 bytes 809605f9
+ 00b4b918 bytes 80d606f9
- 00b4b668 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00b4b668 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b8ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00b4b8ec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b668 bytes 819645f9
+ 00b4b8ec bytes 81d646f9
- 00b4b68c ["INT_ADD", "register:40f0:8", ["const:b4b68c:8", "const:4:8"]]
- 00b4b68c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b910 ["INT_ADD", "register:40f0:8", ["const:b4b910:8", "const:4:8"]]
+ 00b4b910 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b68c bytes 49420494
+ 00b4b910 bytes 4c420494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5df24e3eb55a582a3ecea48279c79a6"></a>

### [`00b4b6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b6c4.md) → [`00b4b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md) _ZN8firebase4util10enum_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4b964",
      "incomplete_value": false,
      "site": "00b4b968",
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
      "definition_site": "00b4b6e0",
      "incomplete_value": false,
      "site": "00b4b6e4",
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
      "definition_site": "00b4b974",
      "incomplete_value": true,
      "site": "00b4b980",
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
      "definition_site": "00b4b6f0",
      "incomplete_value": true,
      "site": "00b4b6fc",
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
      "00b4b964",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4b974",
      "DATA",
      [
        "storage",
        "01126b38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b964",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4b974",
      "DATA",
      [
        "storage",
        "01126db8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b6c4.md#insn-00b4b6e4) · [`00b4b6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b6c4.md#insn-00b4b6e0) · [`00b4b6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b6c4.md#insn-00b4b6ec)
- 新版 [`00b4b968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b968) · [`00b4b964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b964) · [`00b4b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b948.md#insn-00b4b970)

~~~diff
- 00b4b6e4 ["INT_ADD", "register:40f0:8", ["const:b4b6e4:8", "const:4:8"]]
- 00b4b6e4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4b968 ["INT_ADD", "register:40f0:8", ["const:b4b968:8", "const:4:8"]]
+ 00b4b968 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4b6e4 bytes 6f420494
+ 00b4b968 bytes 72420494
- 00b4b6e0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4b6e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b6e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b6e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4b964 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4b964 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b964 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4b964 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b6e0 bytes 008c1191
+ 00b4b964 bytes 00600f91
- 00b4b6ec ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00b4b6ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b6ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b6ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4b970 ["COPY", "tmp:0:8", ["const:db8:8"]]
+ 00b4b970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4b970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4b6ec bytes 08e12c91
+ 00b4b970 bytes 08e13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9934747fd3514574acdd371aa145ad21"></a>

### [`00b4b700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b700.md) → [`00b4b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md) _ZN8firebase4util10enum_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4b9c4",
      "incomplete_value": true,
      "site": "00b4b9c4",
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
      "definition_site": "00b4b740",
      "incomplete_value": true,
      "site": "00b4b740",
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
      "definition_site": "00b4b9a0",
      "incomplete_value": true,
      "site": "00b4b9a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b71c",
      "incomplete_value": true,
      "site": "00b4b71c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4b71c"
      ],
      [
        "FALL_THROUGH",
        "00b4b9a0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4b9a0",
      "incomplete_value": true,
      "site": "00b4b9c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b71c",
      "incomplete_value": true,
      "site": "00b4b740",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4b998",
      "READ",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b9c4",
      "WRITE",
      [
        "storage",
        "01126b28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b9dc",
      "PARAM",
      [
        "storage",
        "01126b48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4b998",
      "READ",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b9c4",
      "WRITE",
      [
        "storage",
        "01126da8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4b9dc",
      "PARAM",
      [
        "storage",
        "01126dc8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b700.md#insn-00b4b740) · [`00b4b714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b700.md#insn-00b4b714) · [`00b4b738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b700.md#insn-00b4b738)
- 新版 [`00b4b9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b9c4) · [`00b4b998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b998) · [`00b4b9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b984.md#insn-00b4b9bc)

~~~diff
- 00b4b740 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00b4b740 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4b9c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00b4b9c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b740 bytes 809605f9
+ 00b4b9c4 bytes 80d606f9
- 00b4b714 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b28:8"]]
- 00b4b714 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4b998 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:da8:8"]]
+ 00b4b998 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b714 bytes 819645f9
+ 00b4b998 bytes 81d646f9
- 00b4b738 ["INT_ADD", "register:40f0:8", ["const:b4b738:8", "const:4:8"]]
- 00b4b738 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4b9bc ["INT_ADD", "register:40f0:8", ["const:b4b9bc:8", "const:4:8"]]
+ 00b4b9bc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b738 bytes 1e420494
+ 00b4b9bc bytes 21420494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8515a83a7098b9ac606d78725a7b564c"></a>

### [`00b4b770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b770.md) → [`00b4b9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md) _ZN8firebase4util10enum_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4ba10",
      "incomplete_value": false,
      "site": "00b4ba14",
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
      "definition_site": "00b4b78c",
      "incomplete_value": false,
      "site": "00b4b790",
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
      "definition_site": "00b4ba20",
      "incomplete_value": true,
      "site": "00b4ba2c",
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
      "definition_site": "00b4b79c",
      "incomplete_value": true,
      "site": "00b4b7a8",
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
      "00b4ba10",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4ba20",
      "DATA",
      [
        "storage",
        "01126b48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4ba10",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4ba20",
      "DATA",
      [
        "storage",
        "01126dc8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b770.md#insn-00b4b790) · [`00b4b78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b770.md#insn-00b4b78c) · [`00b4b798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b770.md#insn-00b4b798)
- 新版 [`00b4ba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba14) · [`00b4ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba10) · [`00b4ba1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4b9f4.md#insn-00b4ba1c)

~~~diff
- 00b4b790 ["INT_ADD", "register:40f0:8", ["const:b4b790:8", "const:4:8"]]
- 00b4b790 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4ba14 ["INT_ADD", "register:40f0:8", ["const:b4ba14:8", "const:4:8"]]
+ 00b4ba14 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4b790 bytes 44420494
+ 00b4ba14 bytes 47420494
- 00b4b78c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4b78c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b78c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4b78c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ba10 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4ba10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ba10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ba10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4b78c bytes 00681891
+ 00b4ba10 bytes 003c1691
- 00b4b798 ["COPY", "tmp:0:8", ["const:b48:8"]]
- 00b4b798 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b798 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4b798 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4ba1c ["COPY", "tmp:0:8", ["const:dc8:8"]]
+ 00b4ba1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4ba1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4ba1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4b798 bytes 08212d91
+ 00b4ba1c bytes 08213791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57a9f47dd591229e2791fd0d0d24a0c9"></a>

### [`00b4b7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ac.md) → [`00b4ba30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md) _ZN8firebase4util4file19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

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
      "definition_site": "00b4ba5c",
      "incomplete_value": true,
      "site": "00b4ba5c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b7d8",
      "incomplete_value": true,
      "site": "00b4b7d8",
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
            "const:b50:8"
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
      "definition_site": "00b4ba44",
      "incomplete_value": true,
      "site": "00b4ba44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b7c0",
      "incomplete_value": true,
      "site": "00b4b7c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ba50",
      "incomplete_value": false,
      "site": "00b4ba54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b7cc",
      "incomplete_value": false,
      "site": "00b4b7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4ba40",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ba50",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4ba5c",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ba40",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ba50",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4ba5c",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ac.md#insn-00b4b7d0) · [`00b4b7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ac.md#insn-00b4b7d8) · [`00b4b7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ac.md#insn-00b4b7bc)
- 新版 [`00b4ba54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba54) · [`00b4ba5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba5c) · [`00b4ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba30.md#insn-00b4ba40)

~~~diff
- 00b4b7d0 ["INT_ADD", "register:40f0:8", ["const:b4b7d0:8", "const:4:8"]]
- 00b4b7d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ba54 ["INT_ADD", "register:40f0:8", ["const:b4ba54:8", "const:4:8"]]
+ 00b4ba54 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b7d0 bytes f8410494
+ 00b4ba54 bytes fb410494
- 00b4b7d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b7d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ba5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4ba5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b7d8 bytes 60aa05f9
+ 00b4ba5c bytes 60ea06f9
- 00b4b7bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b7bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4ba40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4ba40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b7bc bytes 68aa45f9
+ 00b4ba40 bytes 68ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4af8fd37fc8fc0747b3990661f7f16d7"></a>

### [`00b4b7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ec.md) → [`00b4ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md) _ZN8firebase4util4file19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4ba9c",
      "incomplete_value": true,
      "site": "00b4ba9c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b818",
      "incomplete_value": true,
      "site": "00b4b818",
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
            "const:b50:8"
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
      "definition_site": "00b4ba84",
      "incomplete_value": true,
      "site": "00b4ba84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b800",
      "incomplete_value": true,
      "site": "00b4b800",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ba8c",
      "incomplete_value": false,
      "site": "00b4ba94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b808",
      "incomplete_value": false,
      "site": "00b4b810",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4ba80",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ba8c",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4ba9c",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ba80",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ba8c",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4ba9c",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ec.md#insn-00b4b810) · [`00b4b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ec.md#insn-00b4b818) · [`00b4b7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b7ec.md#insn-00b4b7fc)
- 新版 [`00b4ba94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba94) · [`00b4ba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba9c) · [`00b4ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4ba70.md#insn-00b4ba80)

~~~diff
- 00b4b810 ["INT_ADD", "register:40f0:8", ["const:b4b810:8", "const:4:8"]]
- 00b4b810 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ba94 ["INT_ADD", "register:40f0:8", ["const:b4ba94:8", "const:4:8"]]
+ 00b4ba94 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b810 bytes e8410494
+ 00b4ba94 bytes eb410494
- 00b4b818 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b818 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ba9c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4ba9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b818 bytes 60aa05f9
+ 00b4ba9c bytes 60ea06f9
- 00b4b7fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b7fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4ba80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4ba80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b7fc bytes 68aa45f9
+ 00b4ba80 bytes 68ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5068b2092f0cbd0993c8100f68d74a78"></a>

### [`00b4b82c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b82c.md) → [`00b4bab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md) _ZN8firebase4util4file10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4bae0",
      "incomplete_value": true,
      "site": "00b4bae0",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b85c",
      "incomplete_value": true,
      "site": "00b4b85c",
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
            "const:b50:8"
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
      "definition_site": "00b4bac4",
      "incomplete_value": true,
      "site": "00b4bac4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b840",
      "incomplete_value": true,
      "site": "00b4b840",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bad0",
      "incomplete_value": false,
      "site": "00b4bad8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b84c",
      "incomplete_value": false,
      "site": "00b4b854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4bac0",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bad0",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4bae0",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bac0",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bad0",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4bae0",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b82c.md#insn-00b4b854) · [`00b4b85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b82c.md#insn-00b4b85c) · [`00b4b83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b82c.md#insn-00b4b83c)
- 新版 [`00b4bad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4bad8) · [`00b4bae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4bae0) · [`00b4bac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4bac0)

~~~diff
- 00b4b854 ["INT_ADD", "register:40f0:8", ["const:b4b854:8", "const:4:8"]]
- 00b4b854 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bad8 ["INT_ADD", "register:40f0:8", ["const:b4bad8:8", "const:4:8"]]
+ 00b4bad8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b854 bytes d7410494
+ 00b4bad8 bytes da410494
- 00b4b85c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b85c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bae0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4bae0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b85c bytes 60aa05f9
+ 00b4bae0 bytes 60ea06f9
- 00b4b83c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b83c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bac0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4bac0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b83c bytes 68aa45f9
+ 00b4bac0 bytes 68ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48cd9121e61a8aca7225210a8e6fac40"></a>

### [`00b4b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b870.md) → [`00b4baf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md) _ZN8firebase4util4file10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bb24",
      "incomplete_value": true,
      "site": "00b4bb24",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b8a0",
      "incomplete_value": true,
      "site": "00b4b8a0",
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
            "const:b50:8"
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
      "definition_site": "00b4bb08",
      "incomplete_value": true,
      "site": "00b4bb08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4b884",
      "incomplete_value": true,
      "site": "00b4b884",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bb10",
      "incomplete_value": false,
      "site": "00b4bb1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b88c",
      "incomplete_value": false,
      "site": "00b4b898",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4bb04",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bb10",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4bb24",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bb04",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bb10",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4bb24",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b870.md#insn-00b4b898) · [`00b4b8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b870.md#insn-00b4b8a0) · [`00b4b880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b870.md#insn-00b4b880)
- 新版 [`00b4bb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb1c) · [`00b4bb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb24) · [`00b4bb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb04)

~~~diff
- 00b4b898 ["INT_ADD", "register:40f0:8", ["const:b4b898:8", "const:4:8"]]
- 00b4b898 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bb1c ["INT_ADD", "register:40f0:8", ["const:b4bb1c:8", "const:4:8"]]
+ 00b4bb1c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4b898 bytes c6410494
+ 00b4bb1c bytes c9410494
- 00b4b8a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bb24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4bb24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4b8a0 bytes 60aa05f9
+ 00b4bb24 bytes 60ea06f9
- 00b4b880 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b50:8"]]
- 00b4b880 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bb04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
+ 00b4bb04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4b880 bytes 68aa45f9
+ 00b4bb04 bytes 68ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e701577ed36aec561088c758ea50ac3f"></a>

### [`00b4b8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b8c0.md) → [`00b4bb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md) _ZN8firebase4util4file15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4bbcc",
      "incomplete_value": true,
      "site": "00b4bbcc",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b948",
      "incomplete_value": true,
      "site": "00b4b948",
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
            "const:b58:8"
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
      "definition_site": "00b4bb78",
      "incomplete_value": true,
      "site": "00b4bb84",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:dd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b8f4",
      "incomplete_value": true,
      "site": "00b4b900",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:b50:8"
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
      "00b4bb58",
      "READ",
      [
        "storage",
        "01126b58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bb78",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bbcc",
      "WRITE",
      [
        "storage",
        "01126b58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bb58",
      "READ",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bb78",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bbcc",
      "WRITE",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b8c0.md#insn-00b4b900) · [`00b4b948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b8c0.md#insn-00b4b948) · [`00b4b8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b8c0.md#insn-00b4b8d4)
- 新版 [`00b4bb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bb84) · [`00b4bbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bbcc) · [`00b4bb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bb58)

~~~diff
- 00b4b900 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b900 ["INT_ADD", "register:40f0:8", ["const:b4b900:8", "const:4:8"]]
- 00b4b900 ["CALLIND", null, ["register:0:8"]]
+ 00b4bb84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4bb84 ["INT_ADD", "register:40f0:8", ["const:b4bb84:8", "const:4:8"]]
+ 00b4bb84 ["CALLIND", null, ["register:0:8"]]
- 00b4b900 bytes 00013fd6
+ 00b4bb84 bytes 00013fd6
- 00b4b948 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4b948 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b58:8"]]
- 00b4b948 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4bbcc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4bbcc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:dd8:8"]]
+ 00b4bbcc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4b948 bytes a0622d39
+ 00b4bbcc bytes a0623739
- 00b4b8d4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b58:8"]]
- 00b4b8d4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4b8d4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4bb58 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:dd8:8"]]
+ 00b4bb58 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bb58 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4b8d4 bytes a8626d39
+ 00b4bb58 bytes a8627739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74dae16d617bc8d95ee86f52a84a135a"></a>

### [`00b4b95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b95c.md) → [`00b4bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md) _ZN8firebase4util4file12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4bc1c",
      "incomplete_value": true,
      "site": "00b4bc1c",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b998",
      "incomplete_value": true,
      "site": "00b4b998",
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
            "const:b58:8"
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
      "definition_site": "00b4bc6c",
      "incomplete_value": true,
      "site": "00b4bc6c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4b9e8",
      "incomplete_value": true,
      "site": "00b4b9e8",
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
            "const:b50:8"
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
      "definition_site": "00b4bbf8",
      "incomplete_value": true,
      "site": "00b4bbf8",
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
      "definition_site": "00b4b974",
      "incomplete_value": true,
      "site": "00b4b974",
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
      "00b4bbf4",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bc00",
      "READ",
      [
        "storage",
        "01126b58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bc1c",
      "WRITE",
      [
        "storage",
        "01126b58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bbf4",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bc00",
      "READ",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bc1c",
      "WRITE",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4b998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b95c.md#insn-00b4b998) · [`00b4b9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b95c.md#insn-00b4b9e4) · [`00b4b9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b95c.md#insn-00b4b9e8)
- 新版 [`00b4bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc1c) · [`00b4bc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc68) · [`00b4bc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc6c)

~~~diff
- 00b4b998 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4b998 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4b998 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b58:8"]]
- 00b4b998 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4bc1c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4bc1c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4bc1c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dd8:8"]]
+ 00b4bc1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4b998 bytes bf622d39
+ 00b4bc1c bytes bf623739
- 00b4b9e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4b9e4 ["INT_ADD", "register:40f0:8", ["const:b4b9e4:8", "const:4:8"]]
- 00b4b9e4 ["CALLIND", null, ["register:0:8"]]
+ 00b4bc68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4bc68 ["INT_ADD", "register:40f0:8", ["const:b4bc68:8", "const:4:8"]]
+ 00b4bc68 ["CALLIND", null, ["register:0:8"]]
- 00b4b9e4 bytes 00013fd6
+ 00b4bc68 bytes 00013fd6
- 00b4b9e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b50:8"]]
- 00b4b9e8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4b9e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4bc6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
+ 00b4bc6c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4bc6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4b9e8 bytes 9faa05f9
+ 00b4bc6c bytes 9fea06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd38258a06582bc02bc9caaab41762b4"></a>

### [`00b4b9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b9fc.md) → [`00b4bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md) _ZN8firebase4util4file14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bcc0",
      "incomplete_value": true,
      "site": "00b4bcc0",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba3c",
      "incomplete_value": true,
      "site": "00b4ba3c",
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
            "const:b50:8"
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
      "definition_site": "00b4bc9c",
      "incomplete_value": true,
      "site": "00b4bc9c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ba18",
      "incomplete_value": true,
      "site": "00b4ba18",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bca4",
      "incomplete_value": false,
      "site": "00b4bcb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ba20",
      "incomplete_value": false,
      "site": "00b4ba34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4bc94",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bca4",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4bcc0",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bc94",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bca4",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4bcc0",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ba34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b9fc.md#insn-00b4ba34) · [`00b4ba3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b9fc.md#insn-00b4ba3c) · [`00b4ba10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4b9fc.md#insn-00b4ba10)
- 新版 [`00b4bcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bcb8) · [`00b4bcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bcc0) · [`00b4bc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bc94)

~~~diff
- 00b4ba34 ["INT_ADD", "register:40f0:8", ["const:b4ba34:8", "const:4:8"]]
- 00b4ba34 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bcb8 ["INT_ADD", "register:40f0:8", ["const:b4bcb8:8", "const:4:8"]]
+ 00b4bcb8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ba34 bytes 5f410494
+ 00b4bcb8 bytes 62410494
- 00b4ba3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b50:8"]]
- 00b4ba3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bcc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
+ 00b4bcc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ba3c bytes 80aa05f9
+ 00b4bcc0 bytes 80ea06f9
- 00b4ba10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b50:8"]]
- 00b4ba10 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bc94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
+ 00b4bc94 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ba10 bytes 81aa45f9
+ 00b4bc94 bytes 81ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-772fd38e1cc1bf63968b9b477429a007"></a>

### [`00b4ba6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4ba6c.md) → [`00b4bcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md) _ZN8firebase4util4file11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5b0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c840.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4bd0c",
      "incomplete_value": false,
      "site": "00b4bd10",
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
      "definition_site": "00b4ba88",
      "incomplete_value": false,
      "site": "00b4ba8c",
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
      "definition_site": "00b4bd1c",
      "incomplete_value": true,
      "site": "00b4bd28",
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
      "definition_site": "00b4ba98",
      "incomplete_value": true,
      "site": "00b4baa4",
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
      "00b4bd0c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4bd1c",
      "DATA",
      [
        "storage",
        "01126b60",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bd0c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4bd1c",
      "DATA",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ba8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4ba6c.md#insn-00b4ba8c) · [`00b4ba88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4ba6c.md#insn-00b4ba88) · [`00b4ba94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4ba6c.md#insn-00b4ba94)
- 新版 [`00b4bd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd10) · [`00b4bd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd0c) · [`00b4bd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd18)

~~~diff
- 00b4ba8c ["INT_ADD", "register:40f0:8", ["const:b4ba8c:8", "const:4:8"]]
- 00b4ba8c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4bd10 ["INT_ADD", "register:40f0:8", ["const:b4bd10:8", "const:4:8"]]
+ 00b4bd10 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4ba8c bytes 85410494
+ 00b4bd10 bytes 88410494
- 00b4ba88 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4ba88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ba88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ba88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4bd0c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4bd0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bd0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bd0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ba88 bytes 008c1191
+ 00b4bd0c bytes 00600f91
- 00b4ba94 ["COPY", "tmp:0:8", ["const:b60:8"]]
- 00b4ba94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4ba94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4ba94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4bd18 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 00b4bd18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4bd18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4bd18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4ba94 bytes 08812d91
+ 00b4bd18 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cf805b5ebdcefba0cb7185f9183545c"></a>

### [`00b4baa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4baa8.md) → [`00b4bd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md) _ZN8firebase4util4file13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4bd6c",
      "incomplete_value": true,
      "site": "00b4bd6c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bae8",
      "incomplete_value": true,
      "site": "00b4bae8",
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
            "const:b50:8"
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
      "definition_site": "00b4bd48",
      "incomplete_value": true,
      "site": "00b4bd48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bac4",
      "incomplete_value": true,
      "site": "00b4bac4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bd50",
      "incomplete_value": false,
      "site": "00b4bd64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:c66:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bacc",
      "incomplete_value": false,
      "site": "00b4bae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:d85:8"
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
      "00b4bd40",
      "READ",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd50",
      "PARAM",
      [
        "storage",
        "002b6d85",
        null,
        "string"
      ]
    ],
    [
      "00b4bd6c",
      "WRITE",
      [
        "storage",
        "01126b50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bd40",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bd50",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4bd6c",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4baa8.md#insn-00b4bae0) · [`00b4bae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4baa8.md#insn-00b4bae8) · [`00b4babc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4baa8.md#insn-00b4babc)
- 新版 [`00b4bd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd64) · [`00b4bd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd6c) · [`00b4bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd40)

~~~diff
- 00b4bae0 ["INT_ADD", "register:40f0:8", ["const:b4bae0:8", "const:4:8"]]
- 00b4bae0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bd64 ["INT_ADD", "register:40f0:8", ["const:b4bd64:8", "const:4:8"]]
+ 00b4bd64 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bae0 bytes 34410494
+ 00b4bd64 bytes 37410494
- 00b4bae8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b50:8"]]
- 00b4bae8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4bd6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
+ 00b4bd6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bae8 bytes 80aa05f9
+ 00b4bd6c bytes 80ea06f9
- 00b4babc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b50:8"]]
- 00b4babc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bd40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
+ 00b4bd40 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4babc bytes 81aa45f9
+ 00b4bd40 bytes 81ea46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47d50d5bafa6ec6f63b47906cf786624"></a>

### [`00b4bb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb18.md) → [`00b4bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md) _ZN8firebase4util4file10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4bdb8",
      "incomplete_value": false,
      "site": "00b4bdbc",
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
      "definition_site": "00b4bb34",
      "incomplete_value": false,
      "site": "00b4bb38",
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
      "definition_site": "00b4bdc8",
      "incomplete_value": true,
      "site": "00b4bdd4",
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
      "definition_site": "00b4bb44",
      "incomplete_value": true,
      "site": "00b4bb50",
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
      "00b4bdb8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4bdc8",
      "DATA",
      [
        "storage",
        "01126ba0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4bdb8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4bdc8",
      "DATA",
      [
        "storage",
        "01126e20",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb18.md#insn-00b4bb38) · [`00b4bb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb18.md#insn-00b4bb34) · [`00b4bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb18.md#insn-00b4bb40)
- 新版 [`00b4bdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdbc) · [`00b4bdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdb8) · [`00b4bdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdc4)

~~~diff
- 00b4bb38 ["INT_ADD", "register:40f0:8", ["const:b4bb38:8", "const:4:8"]]
- 00b4bb38 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4bdbc ["INT_ADD", "register:40f0:8", ["const:b4bdbc:8", "const:4:8"]]
+ 00b4bdbc ["CALL", null, ["callee:00c5c330:8"]]
- 00b4bb38 bytes 5a410494
+ 00b4bdbc bytes 5d410494
- 00b4bb34 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4bb34 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bb34 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bb34 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4bdb8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4bdb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bdb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4bdb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4bb34 bytes 00681891
+ 00b4bdb8 bytes 003c1691
- 00b4bb40 ["COPY", "tmp:0:8", ["const:ba0:8"]]
- 00b4bb40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4bb40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4bb40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4bdc4 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00b4bdc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4bdc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4bdc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4bb40 bytes 08812e91
+ 00b4bdc4 bytes 08813891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d45a6f42d81a374abad6315daf3ddac"></a>

### [`00b4bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb54.md) → [`00b4bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md) _ZN8firebase4util11float_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4be04",
      "incomplete_value": true,
      "site": "00b4be04",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bb80",
      "incomplete_value": true,
      "site": "00b4bb80",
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
            "const:ba8:8"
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
      "definition_site": "00b4bdec",
      "incomplete_value": true,
      "site": "00b4bdec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bb68",
      "incomplete_value": true,
      "site": "00b4bb68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bdf8",
      "incomplete_value": false,
      "site": "00b4bdfc",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bb74",
      "incomplete_value": false,
      "site": "00b4bb78",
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
            "const:67c:8"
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
      "00b4bde8",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bdf8",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4be04",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4bde8",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bdf8",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4be04",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb54.md#insn-00b4bb78) · [`00b4bb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb54.md#insn-00b4bb80) · [`00b4bb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb54.md#insn-00b4bb64)
- 新版 [`00b4bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4bdfc) · [`00b4be04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4be04) · [`00b4bde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4bde8)

~~~diff
- 00b4bb78 ["INT_ADD", "register:40f0:8", ["const:b4bb78:8", "const:4:8"]]
- 00b4bb78 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bdfc ["INT_ADD", "register:40f0:8", ["const:b4bdfc:8", "const:4:8"]]
+ 00b4bdfc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bb78 bytes 0e410494
+ 00b4bdfc bytes 11410494
- 00b4bb80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bb80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4be04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4be04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bb80 bytes 60d605f9
+ 00b4be04 bytes 601607f9
- 00b4bb64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bb64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bde8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4bde8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bb64 bytes 68d645f9
+ 00b4bde8 bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f6b75e7caf5fef3343175c187fc37c9"></a>

### [`00b4bb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb94.md) → [`00b4be18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md) _ZN8firebase4util11float_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4be44",
      "incomplete_value": true,
      "site": "00b4be44",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bbc0",
      "incomplete_value": true,
      "site": "00b4bbc0",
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
            "const:ba8:8"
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
      "definition_site": "00b4be2c",
      "incomplete_value": true,
      "site": "00b4be2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bba8",
      "incomplete_value": true,
      "site": "00b4bba8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4be34",
      "incomplete_value": false,
      "site": "00b4be3c",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bbb0",
      "incomplete_value": false,
      "site": "00b4bbb8",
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
            "const:67c:8"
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
      "00b4be28",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be34",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4be44",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4be28",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be34",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4be44",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bbb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb94.md#insn-00b4bbb8) · [`00b4bbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb94.md#insn-00b4bbc0) · [`00b4bba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bb94.md#insn-00b4bba4)
- 新版 [`00b4be3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be3c) · [`00b4be44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be44) · [`00b4be28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be28)

~~~diff
- 00b4bbb8 ["INT_ADD", "register:40f0:8", ["const:b4bbb8:8", "const:4:8"]]
- 00b4bbb8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4be3c ["INT_ADD", "register:40f0:8", ["const:b4be3c:8", "const:4:8"]]
+ 00b4be3c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bbb8 bytes fe400494
+ 00b4be3c bytes 01410494
- 00b4bbc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bbc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4be44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4be44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bbc0 bytes 60d605f9
+ 00b4be44 bytes 601607f9
- 00b4bba4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bba4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4be28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4be28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bba4 bytes 68d645f9
+ 00b4be28 bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbfe59dd83e5e958880630d115224c8d"></a>

### [`00b4bbd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bbd4.md) → [`00b4be58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md) _ZN8firebase4util11float_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4be88",
      "incomplete_value": true,
      "site": "00b4be88",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc04",
      "incomplete_value": true,
      "site": "00b4bc04",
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
            "const:ba8:8"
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
      "definition_site": "00b4be6c",
      "incomplete_value": true,
      "site": "00b4be6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bbe8",
      "incomplete_value": true,
      "site": "00b4bbe8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4be78",
      "incomplete_value": false,
      "site": "00b4be80",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bbf4",
      "incomplete_value": false,
      "site": "00b4bbfc",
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
            "const:67c:8"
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
      "00b4be68",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be78",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4be88",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4be68",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4be78",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4be88",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bbd4.md#insn-00b4bbfc) · [`00b4bc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bbd4.md#insn-00b4bc04) · [`00b4bbe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bbd4.md#insn-00b4bbe4)
- 新版 [`00b4be80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be80) · [`00b4be88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be88) · [`00b4be68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be68)

~~~diff
- 00b4bbfc ["INT_ADD", "register:40f0:8", ["const:b4bbfc:8", "const:4:8"]]
- 00b4bbfc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4be80 ["INT_ADD", "register:40f0:8", ["const:b4be80:8", "const:4:8"]]
+ 00b4be80 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bbfc bytes ed400494
+ 00b4be80 bytes f0400494
- 00b4bc04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bc04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4be88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4be88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bc04 bytes 60d605f9
+ 00b4be88 bytes 601607f9
- 00b4bbe4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bbe4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4be68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4be68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bbe4 bytes 68d645f9
+ 00b4be68 bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44e9c3109063b508607f7a50035d56a7"></a>

### [`00b4bc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc18.md) → [`00b4be9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md) _ZN8firebase4util11float_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4becc",
      "incomplete_value": true,
      "site": "00b4becc",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc48",
      "incomplete_value": true,
      "site": "00b4bc48",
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
            "const:ba8:8"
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
      "definition_site": "00b4beb0",
      "incomplete_value": true,
      "site": "00b4beb0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bc2c",
      "incomplete_value": true,
      "site": "00b4bc2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4beb8",
      "incomplete_value": false,
      "site": "00b4bec4",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc34",
      "incomplete_value": false,
      "site": "00b4bc40",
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
            "const:67c:8"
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
      "00b4beac",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4beb8",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4becc",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4beac",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4beb8",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4becc",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc18.md#insn-00b4bc40) · [`00b4bc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc18.md#insn-00b4bc48) · [`00b4bc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc18.md#insn-00b4bc28)
- 新版 [`00b4bec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4bec4) · [`00b4becc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4becc) · [`00b4beac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4beac)

~~~diff
- 00b4bc40 ["INT_ADD", "register:40f0:8", ["const:b4bc40:8", "const:4:8"]]
- 00b4bc40 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4bec4 ["INT_ADD", "register:40f0:8", ["const:b4bec4:8", "const:4:8"]]
+ 00b4bec4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bc40 bytes dc400494
+ 00b4bec4 bytes df400494
- 00b4bc48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bc48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4becc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4becc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bc48 bytes 60d605f9
+ 00b4becc bytes 601607f9
- 00b4bc28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ba8:8"]]
- 00b4bc28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4beac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
+ 00b4beac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bc28 bytes 68d645f9
+ 00b4beac bytes 681647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9226a1cc33eeef60a8ec648546e0c12c"></a>

### [`00b4bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc68.md) → [`00b4beec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md) _ZN8firebase4util11float_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4bf74",
      "incomplete_value": true,
      "site": "00b4bf74",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bcf0",
      "incomplete_value": true,
      "site": "00b4bcf0",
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
            "const:bb0:8"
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
      "definition_site": "00b4bf20",
      "incomplete_value": true,
      "site": "00b4bf2c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc9c",
      "incomplete_value": true,
      "site": "00b4bca8",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ba8:8"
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
      "00b4bf00",
      "READ",
      [
        "storage",
        "01126bb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bf20",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bf74",
      "WRITE",
      [
        "storage",
        "01126bb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bf00",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bf20",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bf74",
      "WRITE",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc68.md#insn-00b4bca8) · [`00b4bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc68.md#insn-00b4bcf0) · [`00b4bc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bc68.md#insn-00b4bc7c)
- 新版 [`00b4bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4bf2c) · [`00b4bf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4bf74) · [`00b4bf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4bf00)

~~~diff
- 00b4bca8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4bca8 ["INT_ADD", "register:40f0:8", ["const:b4bca8:8", "const:4:8"]]
- 00b4bca8 ["CALLIND", null, ["register:0:8"]]
+ 00b4bf2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4bf2c ["INT_ADD", "register:40f0:8", ["const:b4bf2c:8", "const:4:8"]]
+ 00b4bf2c ["CALLIND", null, ["register:0:8"]]
- 00b4bca8 bytes 00013fd6
+ 00b4bf2c bytes 00013fd6
- 00b4bcf0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4bcf0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bb0:8"]]
- 00b4bcf0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4bf74 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4bf74 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e30:8"]]
+ 00b4bf74 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4bcf0 bytes a0c22e39
+ 00b4bf74 bytes a0c23839
- 00b4bc7c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bb0:8"]]
- 00b4bc7c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4bc7c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4bf00 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e30:8"]]
+ 00b4bf00 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4bf00 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4bc7c bytes a8c26e39
+ 00b4bf00 bytes a8c27839
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-937b54c72105868fd642d5d37481b7b5"></a>

### [`00b4bd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bd04.md) → [`00b4bf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md) _ZN8firebase4util11float_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4bfc4",
      "incomplete_value": true,
      "site": "00b4bfc4",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd40",
      "incomplete_value": true,
      "site": "00b4bd40",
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
            "const:bb0:8"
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
      "definition_site": "00b4c014",
      "incomplete_value": true,
      "site": "00b4c014",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd90",
      "incomplete_value": true,
      "site": "00b4bd90",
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
            "const:ba8:8"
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
      "definition_site": "00b4bfa0",
      "incomplete_value": true,
      "site": "00b4bfa0",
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
      "definition_site": "00b4bd1c",
      "incomplete_value": true,
      "site": "00b4bd1c",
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
      "00b4bf9c",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bfa8",
      "READ",
      [
        "storage",
        "01126bb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bfc4",
      "WRITE",
      [
        "storage",
        "01126bb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4bf9c",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4bfa8",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4bfc4",
      "WRITE",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bd04.md#insn-00b4bd40) · [`00b4bd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bd04.md#insn-00b4bd8c) · [`00b4bd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bd04.md#insn-00b4bd90)
- 新版 [`00b4bfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4bfc4) · [`00b4c010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4c010) · [`00b4c014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4c014)

~~~diff
- 00b4bd40 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4bd40 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4bd40 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bb0:8"]]
- 00b4bd40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4bfc4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4bfc4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4bfc4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e30:8"]]
+ 00b4bfc4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4bd40 bytes bfc22e39
+ 00b4bfc4 bytes bfc23839
- 00b4bd8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4bd8c ["INT_ADD", "register:40f0:8", ["const:b4bd8c:8", "const:4:8"]]
- 00b4bd8c ["CALLIND", null, ["register:0:8"]]
+ 00b4c010 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c010 ["INT_ADD", "register:40f0:8", ["const:b4c010:8", "const:4:8"]]
+ 00b4c010 ["CALLIND", null, ["register:0:8"]]
- 00b4bd8c bytes 00013fd6
+ 00b4c010 bytes 00013fd6
- 00b4bd90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00b4bd90 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4bd90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4c014 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00b4c014 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4c014 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4bd90 bytes 9fd605f9
+ 00b4c014 bytes 9f1607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5ed6b730c4868bba3c8b4de5a72226b"></a>

### [`00b4bda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bda4.md) → [`00b4c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md) _ZN8firebase4util11float_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c068",
      "incomplete_value": true,
      "site": "00b4c068",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bde4",
      "incomplete_value": true,
      "site": "00b4bde4",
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
            "const:ba8:8"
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
      "definition_site": "00b4c044",
      "incomplete_value": true,
      "site": "00b4c044",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bdc0",
      "incomplete_value": true,
      "site": "00b4bdc0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c04c",
      "incomplete_value": false,
      "site": "00b4c060",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bdc8",
      "incomplete_value": false,
      "site": "00b4bddc",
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
            "const:67c:8"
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
      "00b4c03c",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c04c",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4c068",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c03c",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c04c",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4c068",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bda4.md#insn-00b4bddc) · [`00b4bde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bda4.md#insn-00b4bde4) · [`00b4bdb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bda4.md#insn-00b4bdb8)
- 新版 [`00b4c060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c060) · [`00b4c068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c068) · [`00b4c03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c03c)

~~~diff
- 00b4bddc ["INT_ADD", "register:40f0:8", ["const:b4bddc:8", "const:4:8"]]
- 00b4bddc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c060 ["INT_ADD", "register:40f0:8", ["const:b4c060:8", "const:4:8"]]
+ 00b4c060 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bddc bytes 75400494
+ 00b4c060 bytes 78400494
- 00b4bde4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00b4bde4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c068 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00b4c068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bde4 bytes 80d605f9
+ 00b4c068 bytes 801607f9
- 00b4bdb8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00b4bdb8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c03c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00b4c03c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bdb8 bytes 81d645f9
+ 00b4c03c bytes 811647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a14b9302650f1a046ac2d0c73530777b"></a>

### [`00b4be14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be14.md) → [`00b4c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md) _ZN8firebase4util11float_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4c0b4",
      "incomplete_value": false,
      "site": "00b4c0b8",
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
      "definition_site": "00b4be30",
      "incomplete_value": false,
      "site": "00b4be34",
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
      "definition_site": "00b4c0c4",
      "incomplete_value": true,
      "site": "00b4c0d0",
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
      "definition_site": "00b4be40",
      "incomplete_value": true,
      "site": "00b4be4c",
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
      "00b4c0b4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4c0c4",
      "DATA",
      [
        "storage",
        "01126bb8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c0b4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4c0c4",
      "DATA",
      [
        "storage",
        "01126e38",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4be34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be14.md#insn-00b4be34) · [`00b4be30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be14.md#insn-00b4be30) · [`00b4be3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be14.md#insn-00b4be3c)
- 新版 [`00b4c0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0b8) · [`00b4c0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0b4) · [`00b4c0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0c0)

~~~diff
- 00b4be34 ["INT_ADD", "register:40f0:8", ["const:b4be34:8", "const:4:8"]]
- 00b4be34 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4c0b8 ["INT_ADD", "register:40f0:8", ["const:b4c0b8:8", "const:4:8"]]
+ 00b4c0b8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4be34 bytes 9b400494
+ 00b4c0b8 bytes 9e400494
- 00b4be30 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4be30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4be30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4be30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c0b4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4c0b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c0b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c0b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4be30 bytes 008c1191
+ 00b4c0b4 bytes 00600f91
- 00b4be3c ["COPY", "tmp:0:8", ["const:bb8:8"]]
- 00b4be3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4be3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4be3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4c0c0 ["COPY", "tmp:0:8", ["const:e38:8"]]
+ 00b4c0c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c0c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c0c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4be3c bytes 08e12e91
+ 00b4c0c0 bytes 08e13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f65dd139393ea7cb44f864f409c15b5"></a>

### [`00b4be50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be50.md) → [`00b4c0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md) _ZN8firebase4util11float_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c114",
      "incomplete_value": true,
      "site": "00b4c114",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be90",
      "incomplete_value": true,
      "site": "00b4be90",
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
            "const:ba8:8"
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
      "definition_site": "00b4c0f0",
      "incomplete_value": true,
      "site": "00b4c0f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4be6c",
      "incomplete_value": true,
      "site": "00b4be6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c0f8",
      "incomplete_value": false,
      "site": "00b4c10c",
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
            "const:5f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be74",
      "incomplete_value": false,
      "site": "00b4be88",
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
            "const:67c:8"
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
      "00b4c0e8",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c0f8",
      "PARAM",
      [
        "storage",
        "002a967c",
        null,
        "string"
      ]
    ],
    [
      "00b4c114",
      "WRITE",
      [
        "storage",
        "01126ba8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c0e8",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c0f8",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4c114",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4be88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be50.md#insn-00b4be88) · [`00b4be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be50.md#insn-00b4be90) · [`00b4be64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4be50.md#insn-00b4be64)
- 新版 [`00b4c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c10c) · [`00b4c114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c114) · [`00b4c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c0e8)

~~~diff
- 00b4be88 ["INT_ADD", "register:40f0:8", ["const:b4be88:8", "const:4:8"]]
- 00b4be88 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c10c ["INT_ADD", "register:40f0:8", ["const:b4c10c:8", "const:4:8"]]
+ 00b4c10c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4be88 bytes 4a400494
+ 00b4c10c bytes 4d400494
- 00b4be90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00b4be90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c114 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00b4c114 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4be90 bytes 80d605f9
+ 00b4c114 bytes 801607f9
- 00b4be64 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
- 00b4be64 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c0e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
+ 00b4c0e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4be64 bytes 81d645f9
+ 00b4c0e8 bytes 811647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f0a0fc3f9ab2367dee49cb7dc932279"></a>

### [`00b4bf3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf3c.md) → [`00b4c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md) _ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4c1ec",
      "incomplete_value": true,
      "site": "00b4c1ec",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bf68",
      "incomplete_value": true,
      "site": "00b4bf68",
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
            "const:bd0:8"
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
      "definition_site": "00b4c1d4",
      "incomplete_value": true,
      "site": "00b4c1d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bf50",
      "incomplete_value": true,
      "site": "00b4bf50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c1dc",
      "incomplete_value": false,
      "site": "00b4c1e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:7ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bf58",
      "incomplete_value": false,
      "site": "00b4bf60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00b4c1d0",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c1dc",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "00b4c1ec",
      "WRITE",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c1d0",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c1dc",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4c1ec",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bf60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf3c.md#insn-00b4bf60) · [`00b4bf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf3c.md#insn-00b4bf68) · [`00b4bf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf3c.md#insn-00b4bf4c)
- 新版 [`00b4c1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1e4) · [`00b4c1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1ec) · [`00b4c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1d0)

~~~diff
- 00b4bf60 ["INT_ADD", "register:40f0:8", ["const:b4bf60:8", "const:4:8"]]
- 00b4bf60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c1e4 ["INT_ADD", "register:40f0:8", ["const:b4c1e4:8", "const:4:8"]]
+ 00b4c1e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bf60 bytes 14400494
+ 00b4c1e4 bytes 17400494
- 00b4bf68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bf68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c1ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c1ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bf68 bytes 60ea05f9
+ 00b4c1ec bytes 602a07f9
- 00b4bf4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bf4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c1d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c1d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bf4c bytes 68ea45f9
+ 00b4c1d0 bytes 682a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b14096d821a24cbab31f8b9a56c5b5e"></a>

### [`00b4bf7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf7c.md) → [`00b4c200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md) _ZN8firebase4util8hash_map10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4c230",
      "incomplete_value": true,
      "site": "00b4c230",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bfac",
      "incomplete_value": true,
      "site": "00b4bfac",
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
            "const:bd0:8"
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
      "definition_site": "00b4c214",
      "incomplete_value": true,
      "site": "00b4c214",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bf90",
      "incomplete_value": true,
      "site": "00b4bf90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c220",
      "incomplete_value": false,
      "site": "00b4c228",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:7ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bf9c",
      "incomplete_value": false,
      "site": "00b4bfa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00b4c210",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c220",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "00b4c230",
      "WRITE",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c210",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c220",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4c230",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf7c.md#insn-00b4bfa4) · [`00b4bfac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf7c.md#insn-00b4bfac) · [`00b4bf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bf7c.md#insn-00b4bf8c)
- 新版 [`00b4c228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c228) · [`00b4c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c230) · [`00b4c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c210)

~~~diff
- 00b4bfa4 ["INT_ADD", "register:40f0:8", ["const:b4bfa4:8", "const:4:8"]]
- 00b4bfa4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c228 ["INT_ADD", "register:40f0:8", ["const:b4c228:8", "const:4:8"]]
+ 00b4c228 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bfa4 bytes 03400494
+ 00b4c228 bytes 06400494
- 00b4bfac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bfac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c230 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bfac bytes 60ea05f9
+ 00b4c230 bytes 602a07f9
- 00b4bf8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bf8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c210 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c210 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bf8c bytes 68ea45f9
+ 00b4c210 bytes 682a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51565b310dbfe141825096e45b86b80a"></a>

### [`00b4bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bfc0.md) → [`00b4c244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md) _ZN8firebase4util8hash_map10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c274",
      "incomplete_value": true,
      "site": "00b4c274",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bff0",
      "incomplete_value": true,
      "site": "00b4bff0",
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
            "const:bd0:8"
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
      "definition_site": "00b4c258",
      "incomplete_value": true,
      "site": "00b4c258",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4bfd4",
      "incomplete_value": true,
      "site": "00b4bfd4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c260",
      "incomplete_value": false,
      "site": "00b4c26c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:7ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bfdc",
      "incomplete_value": false,
      "site": "00b4bfe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00b4c254",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c260",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "00b4c274",
      "WRITE",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c254",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c260",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4c274",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bfe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bfc0.md#insn-00b4bfe8) · [`00b4bff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bfc0.md#insn-00b4bff0) · [`00b4bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4b/00b4bfc0.md#insn-00b4bfd0)
- 新版 [`00b4c26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c26c) · [`00b4c274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c274) · [`00b4c254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c254)

~~~diff
- 00b4bfe8 ["INT_ADD", "register:40f0:8", ["const:b4bfe8:8", "const:4:8"]]
- 00b4bfe8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c26c ["INT_ADD", "register:40f0:8", ["const:b4c26c:8", "const:4:8"]]
+ 00b4c26c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4bfe8 bytes f23f0494
+ 00b4c26c bytes f53f0494
- 00b4bff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c274 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bff0 bytes 60ea05f9
+ 00b4c274 bytes 602a07f9
- 00b4bfd0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bd0:8"]]
- 00b4bfd0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c254 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
+ 00b4c254 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4bfd0 bytes 68ea45f9
+ 00b4c254 bytes 682a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39e13edf09e633b4d5107a82115e7735"></a>

### [`00b4c010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c010.md) → [`00b4c294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md) _ZN8firebase4util8hash_map15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4c31c",
      "incomplete_value": true,
      "site": "00b4c31c",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c098",
      "incomplete_value": true,
      "site": "00b4c098",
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
            "const:bd8:8"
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
      "definition_site": "00b4c2c8",
      "incomplete_value": true,
      "site": "00b4c2d4",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c044",
      "incomplete_value": true,
      "site": "00b4c050",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:bd0:8"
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
      "00b4c2a8",
      "READ",
      [
        "storage",
        "01126bd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c2c8",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c31c",
      "WRITE",
      [
        "storage",
        "01126bd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c2a8",
      "READ",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c2c8",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c31c",
      "WRITE",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c010.md#insn-00b4c050) · [`00b4c098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c010.md#insn-00b4c098) · [`00b4c024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c010.md#insn-00b4c024)
- 新版 [`00b4c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c2d4) · [`00b4c31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c31c) · [`00b4c2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c2a8)

~~~diff
- 00b4c050 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c050 ["INT_ADD", "register:40f0:8", ["const:b4c050:8", "const:4:8"]]
- 00b4c050 ["CALLIND", null, ["register:0:8"]]
+ 00b4c2d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c2d4 ["INT_ADD", "register:40f0:8", ["const:b4c2d4:8", "const:4:8"]]
+ 00b4c2d4 ["CALLIND", null, ["register:0:8"]]
- 00b4c050 bytes 00013fd6
+ 00b4c2d4 bytes 00013fd6
- 00b4c098 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4c098 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bd8:8"]]
- 00b4c098 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4c31c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4c31c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e58:8"]]
+ 00b4c31c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4c098 bytes a0622f39
+ 00b4c31c bytes a0623939
- 00b4c024 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bd8:8"]]
- 00b4c024 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4c024 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4c2a8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e58:8"]]
+ 00b4c2a8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c2a8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4c024 bytes a8626f39
+ 00b4c2a8 bytes a8627939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fe682c2f1d7ec235384d376df844a24"></a>

### [`00b4c0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c0ac.md) → [`00b4c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md) _ZN8firebase4util8hash_map12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4c36c",
      "incomplete_value": true,
      "site": "00b4c36c",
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
            "const:e58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c0e8",
      "incomplete_value": true,
      "site": "00b4c0e8",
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
            "const:bd8:8"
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
      "definition_site": "00b4c3bc",
      "incomplete_value": true,
      "site": "00b4c3bc",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c138",
      "incomplete_value": true,
      "site": "00b4c138",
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
            "const:bd0:8"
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
      "definition_site": "00b4c348",
      "incomplete_value": true,
      "site": "00b4c348",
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
      "definition_site": "00b4c0c4",
      "incomplete_value": true,
      "site": "00b4c0c4",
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
      "00b4c344",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c350",
      "READ",
      [
        "storage",
        "01126bd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c36c",
      "WRITE",
      [
        "storage",
        "01126bd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c344",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c350",
      "READ",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c36c",
      "WRITE",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c0ac.md#insn-00b4c0e8) · [`00b4c134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c0ac.md#insn-00b4c134) · [`00b4c138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c0ac.md#insn-00b4c138)
- 新版 [`00b4c36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c36c) · [`00b4c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c3b8) · [`00b4c3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c3bc)

~~~diff
- 00b4c0e8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4c0e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4c0e8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bd8:8"]]
- 00b4c0e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4c36c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4c36c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4c36c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e58:8"]]
+ 00b4c36c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4c0e8 bytes bf622f39
+ 00b4c36c bytes bf623939
- 00b4c134 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c134 ["INT_ADD", "register:40f0:8", ["const:b4c134:8", "const:4:8"]]
- 00b4c134 ["CALLIND", null, ["register:0:8"]]
+ 00b4c3b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c3b8 ["INT_ADD", "register:40f0:8", ["const:b4c3b8:8", "const:4:8"]]
+ 00b4c3b8 ["CALLIND", null, ["register:0:8"]]
- 00b4c134 bytes 00013fd6
+ 00b4c3b8 bytes 00013fd6
- 00b4c138 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bd0:8"]]
- 00b4c138 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c138 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4c3bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
+ 00b4c3bc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4c3bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c138 bytes 9fea05f9
+ 00b4c3bc bytes 9f2a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf190fea5c488aa4242ada8895f4cfc4"></a>

### [`00b4c14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c14c.md) → [`00b4c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md) _ZN8firebase4util8hash_map14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c410",
      "incomplete_value": true,
      "site": "00b4c410",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c18c",
      "incomplete_value": true,
      "site": "00b4c18c",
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
            "const:bd0:8"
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
      "definition_site": "00b4c3ec",
      "incomplete_value": true,
      "site": "00b4c3ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c168",
      "incomplete_value": true,
      "site": "00b4c168",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c3f4",
      "incomplete_value": false,
      "site": "00b4c408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:7ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c170",
      "incomplete_value": false,
      "site": "00b4c184",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00b4c3e4",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c3f4",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "00b4c410",
      "WRITE",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c3e4",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c3f4",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4c410",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c14c.md#insn-00b4c184) · [`00b4c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c14c.md#insn-00b4c18c) · [`00b4c160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c14c.md#insn-00b4c160)
- 新版 [`00b4c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c408) · [`00b4c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c410) · [`00b4c3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c3e4)

~~~diff
- 00b4c184 ["INT_ADD", "register:40f0:8", ["const:b4c184:8", "const:4:8"]]
- 00b4c184 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c408 ["INT_ADD", "register:40f0:8", ["const:b4c408:8", "const:4:8"]]
+ 00b4c408 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c184 bytes 8b3f0494
+ 00b4c408 bytes 8e3f0494
- 00b4c18c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bd0:8"]]
- 00b4c18c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c410 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
+ 00b4c410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c18c bytes 80ea05f9
+ 00b4c410 bytes 802a07f9
- 00b4c160 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bd0:8"]]
- 00b4c160 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c3e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
+ 00b4c3e4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c160 bytes 81ea45f9
+ 00b4c3e4 bytes 812a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-add2fef15c3eb55714377380c6150792"></a>

### [`00b4c1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1bc.md) → [`00b4c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md) _ZN8firebase4util8hash_map11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c050.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2e0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4c45c",
      "incomplete_value": false,
      "site": "00b4c460",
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
      "definition_site": "00b4c1d8",
      "incomplete_value": false,
      "site": "00b4c1dc",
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
      "definition_site": "00b4c46c",
      "incomplete_value": true,
      "site": "00b4c478",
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
      "definition_site": "00b4c1e8",
      "incomplete_value": true,
      "site": "00b4c1f4",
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
      "00b4c45c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4c46c",
      "DATA",
      [
        "storage",
        "01126be0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c45c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4c46c",
      "DATA",
      [
        "storage",
        "01126e60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c1dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1bc.md#insn-00b4c1dc) · [`00b4c1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1bc.md#insn-00b4c1d8) · [`00b4c1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1bc.md#insn-00b4c1e4)
- 新版 [`00b4c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c460) · [`00b4c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c45c) · [`00b4c468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c468)

~~~diff
- 00b4c1dc ["INT_ADD", "register:40f0:8", ["const:b4c1dc:8", "const:4:8"]]
- 00b4c1dc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4c460 ["INT_ADD", "register:40f0:8", ["const:b4c460:8", "const:4:8"]]
+ 00b4c460 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c1dc bytes b13f0494
+ 00b4c460 bytes b43f0494
- 00b4c1d8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4c1d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c1d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c1d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c45c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4c45c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c45c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c45c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c1d8 bytes 008c1191
+ 00b4c45c bytes 00600f91
- 00b4c1e4 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 00b4c1e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c1e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c1e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4c468 ["COPY", "tmp:0:8", ["const:e60:8"]]
+ 00b4c468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c1e4 bytes 08812f91
+ 00b4c468 bytes 08813991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-443a68860d4d6061aed049b9dbae8af4"></a>

### [`00b4c1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1f8.md) → [`00b4c47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md) _ZN8firebase4util8hash_map13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c4bc",
      "incomplete_value": true,
      "site": "00b4c4bc",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c238",
      "incomplete_value": true,
      "site": "00b4c238",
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
            "const:bd0:8"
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
      "definition_site": "00b4c498",
      "incomplete_value": true,
      "site": "00b4c498",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c214",
      "incomplete_value": true,
      "site": "00b4c214",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c4a0",
      "incomplete_value": false,
      "site": "00b4c4b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:7ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c21c",
      "incomplete_value": false,
      "site": "00b4c230",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:8e2:8"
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
      "00b4c490",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c4a0",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "00b4c4bc",
      "WRITE",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c490",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c4a0",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4c4bc",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1f8.md#insn-00b4c230) · [`00b4c238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1f8.md#insn-00b4c238) · [`00b4c20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c1f8.md#insn-00b4c20c)
- 新版 [`00b4c4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c4b4) · [`00b4c4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c4bc) · [`00b4c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c490)

~~~diff
- 00b4c230 ["INT_ADD", "register:40f0:8", ["const:b4c230:8", "const:4:8"]]
- 00b4c230 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c4b4 ["INT_ADD", "register:40f0:8", ["const:b4c4b4:8", "const:4:8"]]
+ 00b4c4b4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c230 bytes 603f0494
+ 00b4c4b4 bytes 633f0494
- 00b4c238 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bd0:8"]]
- 00b4c238 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c4bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
+ 00b4c4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c238 bytes 80ea05f9
+ 00b4c4bc bytes 802a07f9
- 00b4c20c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bd0:8"]]
- 00b4c20c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c490 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
+ 00b4c490 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c20c bytes 81ea45f9
+ 00b4c490 bytes 812a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cb35722a3f4eebf8e7e38a6d5e6dc61"></a>

### [`00b4c268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c268.md) → [`00b4c4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md) _ZN8firebase4util8hash_map10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4c508",
      "incomplete_value": false,
      "site": "00b4c50c",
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
      "definition_site": "00b4c284",
      "incomplete_value": false,
      "site": "00b4c288",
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
      "definition_site": "00b4c518",
      "incomplete_value": true,
      "site": "00b4c524",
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
      "definition_site": "00b4c294",
      "incomplete_value": true,
      "site": "00b4c2a0",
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
      "00b4c508",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4c518",
      "DATA",
      [
        "storage",
        "01126be8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c508",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4c518",
      "DATA",
      [
        "storage",
        "01126e68",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c268.md#insn-00b4c288) · [`00b4c284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c268.md#insn-00b4c284) · [`00b4c290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c268.md#insn-00b4c290)
- 新版 [`00b4c50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c50c) · [`00b4c508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c508) · [`00b4c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c514)

~~~diff
- 00b4c288 ["INT_ADD", "register:40f0:8", ["const:b4c288:8", "const:4:8"]]
- 00b4c288 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4c50c ["INT_ADD", "register:40f0:8", ["const:b4c50c:8", "const:4:8"]]
+ 00b4c50c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c288 bytes 863f0494
+ 00b4c50c bytes 893f0494
- 00b4c284 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4c284 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c284 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c284 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c508 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4c508 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c508 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c508 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c284 bytes 00681891
+ 00b4c508 bytes 003c1691
- 00b4c290 ["COPY", "tmp:0:8", ["const:be8:8"]]
- 00b4c290 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c290 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c290 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4c514 ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00b4c514 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c514 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c514 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c290 bytes 08a12f91
+ 00b4c514 bytes 08a13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a85f6f9af7291f79cc8e291c1e08930"></a>

### [`00b4c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2a4.md) → [`00b4c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md) _ZN8firebase4util13integer_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00b4c554",
      "incomplete_value": true,
      "site": "00b4c554",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c2d0",
      "incomplete_value": true,
      "site": "00b4c2d0",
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
            "const:bf0:8"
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
      "definition_site": "00b4c53c",
      "incomplete_value": true,
      "site": "00b4c53c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c2b8",
      "incomplete_value": true,
      "site": "00b4c2b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c548",
      "incomplete_value": false,
      "site": "00b4c54c",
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
            "const:4a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c2c4",
      "incomplete_value": false,
      "site": "00b4c2c8",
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
            "const:52e:8"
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
      "00b4c538",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c548",
      "PARAM",
      [
        "storage",
        "002a852e",
        null,
        "string"
      ]
    ],
    [
      "00b4c554",
      "WRITE",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c538",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c548",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4c554",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2a4.md#insn-00b4c2c8) · [`00b4c2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2a4.md#insn-00b4c2d0) · [`00b4c2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2a4.md#insn-00b4c2b4)
- 新版 [`00b4c54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c54c) · [`00b4c554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c554) · [`00b4c538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c538)

~~~diff
- 00b4c2c8 ["INT_ADD", "register:40f0:8", ["const:b4c2c8:8", "const:4:8"]]
- 00b4c2c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c54c ["INT_ADD", "register:40f0:8", ["const:b4c54c:8", "const:4:8"]]
+ 00b4c54c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c2c8 bytes 3a3f0494
+ 00b4c54c bytes 3d3f0494
- 00b4c2d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
- 00b4c2d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
+ 00b4c554 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c2d0 bytes 60fa05f9
+ 00b4c554 bytes 603a07f9
- 00b4c2b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
- 00b4c2b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c538 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
+ 00b4c538 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c2b4 bytes 68fa45f9
+ 00b4c538 bytes 683a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2771906a568d21ae21122d5713c7197d"></a>

### [`00b4c2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2e4.md) → [`00b4c568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md) _ZN8firebase4util13integer_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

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
      "definition_site": "00b4c594",
      "incomplete_value": true,
      "site": "00b4c594",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c310",
      "incomplete_value": true,
      "site": "00b4c310",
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
            "const:bf0:8"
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
      "definition_site": "00b4c57c",
      "incomplete_value": true,
      "site": "00b4c57c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c2f8",
      "incomplete_value": true,
      "site": "00b4c2f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c584",
      "incomplete_value": false,
      "site": "00b4c58c",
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
            "const:4a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c300",
      "incomplete_value": false,
      "site": "00b4c308",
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
            "const:52e:8"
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
      "00b4c578",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c584",
      "PARAM",
      [
        "storage",
        "002a852e",
        null,
        "string"
      ]
    ],
    [
      "00b4c594",
      "WRITE",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c578",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c584",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4c594",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2e4.md#insn-00b4c308) · [`00b4c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2e4.md#insn-00b4c310) · [`00b4c2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c2e4.md#insn-00b4c2f4)
- 新版 [`00b4c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c58c) · [`00b4c594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c594) · [`00b4c578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c578)

~~~diff
- 00b4c308 ["INT_ADD", "register:40f0:8", ["const:b4c308:8", "const:4:8"]]
- 00b4c308 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c58c ["INT_ADD", "register:40f0:8", ["const:b4c58c:8", "const:4:8"]]
+ 00b4c58c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c308 bytes 2a3f0494
+ 00b4c58c bytes 2d3f0494
- 00b4c310 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
- 00b4c310 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c594 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
+ 00b4c594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c310 bytes 60fa05f9
+ 00b4c594 bytes 603a07f9
- 00b4c2f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
- 00b4c2f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c578 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
+ 00b4c578 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c2f4 bytes 68fa45f9
+ 00b4c578 bytes 683a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73e52cc7551625c0f56e781bca750bb9"></a>

### [`00b4c368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c368.md) → [`00b4c5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md) _ZN8firebase4util13integer_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c398"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4c61c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c37c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4c378",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4c37c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c620"
      ]
    ],
    [
      "unmatched:00b4c384",
      "PARAM",
      [
        "storage",
        "002a852e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4c5fc",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c600",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4c620"
      ]
    ],
    [
      "00b4c608",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c368.md#insn-00b4c37c) · [`00b4c390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c368.md#insn-00b4c390) · [`00b4c398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c368.md#insn-00b4c398)
- 新版 [`00b4c614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md#insn-00b4c614)

~~~diff
- 00b4c37c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4c37c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4c37c bytes 080100b5
- 00b4c390 ["INT_ADD", "register:40f0:8", ["const:b4c390:8", "const:4:8"]]
- 00b4c390 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c614 ["INT_ADD", "register:40f0:8", ["const:b4c614:8", "const:4:8"]]
+ 00b4c614 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c390 bytes 083f0494
+ 00b4c614 bytes 0b3f0494
- 00b4c398 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:bf0:8"]]
- 00b4c398 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c398 bytes 60fa05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-202634225df9530dac914f22d040283b"></a>

### [`00b4c3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c3b8.md) → [`00b4c63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md) _ZN8firebase4util13integer_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 50.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4c6c4",
      "incomplete_value": true,
      "site": "00b4c6c4",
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
            "const:e78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c440",
      "incomplete_value": true,
      "site": "00b4c440",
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
            "const:bf8:8"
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
      "definition_site": "00b4c670",
      "incomplete_value": true,
      "site": "00b4c67c",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c3ec",
      "incomplete_value": true,
      "site": "00b4c3f8",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:bf0:8"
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
      "unmatched:00b4c3cc",
      "READ",
      [
        "storage",
        "01126bf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c670",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c6c4",
      "WRITE",
      [
        "storage",
        "01126bf8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c650",
      "READ",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c670",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c6c4",
      "WRITE",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c3b8.md#insn-00b4c3f8) · [`00b4c440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c3b8.md#insn-00b4c440) · [`00b4c3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c3b8.md#insn-00b4c3cc)
- 新版 [`00b4c67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md#insn-00b4c67c) · [`00b4c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md#insn-00b4c6c4)

~~~diff
- 00b4c3f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c3f8 ["INT_ADD", "register:40f0:8", ["const:b4c3f8:8", "const:4:8"]]
- 00b4c3f8 ["CALLIND", null, ["register:0:8"]]
+ 00b4c67c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c67c ["INT_ADD", "register:40f0:8", ["const:b4c67c:8", "const:4:8"]]
+ 00b4c67c ["CALLIND", null, ["register:0:8"]]
- 00b4c3f8 bytes 00013fd6
+ 00b4c67c bytes 00013fd6
- 00b4c440 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4c440 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:bf8:8"]]
- 00b4c440 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4c6c4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4c6c4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e78:8"]]
+ 00b4c6c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4c440 bytes a0e22f39
+ 00b4c6c4 bytes a0e23939
- 00b4c3cc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:bf8:8"]]
- 00b4c3cc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4c3cc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4c3cc bytes a8e26f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c38eb2301ddb7616c945662822c5af4b"></a>

### [`00b4c454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c454.md) → [`00b4c6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md) _ZN8firebase4util13integer_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4c714",
      "incomplete_value": true,
      "site": "00b4c714",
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
            "const:e78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c490",
      "incomplete_value": true,
      "site": "00b4c490",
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
            "const:bf8:8"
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
      "definition_site": "00b4c764",
      "incomplete_value": true,
      "site": "00b4c764",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c4e0",
      "incomplete_value": true,
      "site": "00b4c4e0",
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
            "const:bf0:8"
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
      "definition_site": "00b4c6f0",
      "incomplete_value": true,
      "site": "00b4c6f0",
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
      "definition_site": "00b4c46c",
      "incomplete_value": true,
      "site": "00b4c46c",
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
      "00b4c6ec",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c6f8",
      "READ",
      [
        "storage",
        "01126bf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c714",
      "WRITE",
      [
        "storage",
        "01126bf8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c6ec",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c6f8",
      "READ",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4c714",
      "WRITE",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c454.md#insn-00b4c490) · [`00b4c4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c454.md#insn-00b4c4dc) · [`00b4c4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c454.md#insn-00b4c4e0)
- 新版 [`00b4c714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c714) · [`00b4c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c760) · [`00b4c764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c764)

~~~diff
- 00b4c490 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4c490 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4c490 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:bf8:8"]]
- 00b4c490 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4c714 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4c714 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4c714 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e78:8"]]
+ 00b4c714 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4c490 bytes bfe22f39
+ 00b4c714 bytes bfe23939
- 00b4c4dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c4dc ["INT_ADD", "register:40f0:8", ["const:b4c4dc:8", "const:4:8"]]
- 00b4c4dc ["CALLIND", null, ["register:0:8"]]
+ 00b4c760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4c760 ["INT_ADD", "register:40f0:8", ["const:b4c760:8", "const:4:8"]]
+ 00b4c760 ["CALLIND", null, ["register:0:8"]]
- 00b4c4dc bytes 00013fd6
+ 00b4c760 bytes 00013fd6
- 00b4c4e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
- 00b4c4e0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c4e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4c764 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
+ 00b4c764 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4c764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c4e0 bytes 9ffa05f9
+ 00b4c764 bytes 9f3a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ff026b5bfb90afce087b2a46f655675"></a>

### [`00b4c4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c4f4.md) → [`00b4c778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md) _ZN8firebase4util13integer_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c7b8",
      "incomplete_value": true,
      "site": "00b4c7b8",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c534",
      "incomplete_value": true,
      "site": "00b4c534",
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
            "const:bf0:8"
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
      "definition_site": "00b4c794",
      "incomplete_value": true,
      "site": "00b4c794",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c510",
      "incomplete_value": true,
      "site": "00b4c510",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c79c",
      "incomplete_value": false,
      "site": "00b4c7b0",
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
            "const:4a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c518",
      "incomplete_value": false,
      "site": "00b4c52c",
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
            "const:52e:8"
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
      "00b4c78c",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c79c",
      "PARAM",
      [
        "storage",
        "002a852e",
        null,
        "string"
      ]
    ],
    [
      "00b4c7b8",
      "WRITE",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c78c",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c79c",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4c7b8",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c4f4.md#insn-00b4c52c) · [`00b4c534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c4f4.md#insn-00b4c534) · [`00b4c508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c4f4.md#insn-00b4c508)
- 新版 [`00b4c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c7b0) · [`00b4c7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c7b8) · [`00b4c78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c78c)

~~~diff
- 00b4c52c ["INT_ADD", "register:40f0:8", ["const:b4c52c:8", "const:4:8"]]
- 00b4c52c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c7b0 ["INT_ADD", "register:40f0:8", ["const:b4c7b0:8", "const:4:8"]]
+ 00b4c7b0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c52c bytes a13e0494
+ 00b4c7b0 bytes a43e0494
- 00b4c534 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
- 00b4c534 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c7b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
+ 00b4c7b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c534 bytes 80fa05f9
+ 00b4c7b8 bytes 803a07f9
- 00b4c508 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
- 00b4c508 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c78c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
+ 00b4c78c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c508 bytes 81fa45f9
+ 00b4c78c bytes 813a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca648a1cdd5ac04bbe53aa4aff83be16"></a>

### [`00b4c564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c564.md) → [`00b4c7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md) _ZN8firebase4util13integer_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4c804",
      "incomplete_value": false,
      "site": "00b4c808",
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
      "definition_site": "00b4c580",
      "incomplete_value": false,
      "site": "00b4c584",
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
      "definition_site": "00b4c814",
      "incomplete_value": true,
      "site": "00b4c820",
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
      "definition_site": "00b4c590",
      "incomplete_value": true,
      "site": "00b4c59c",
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
      "00b4c804",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4c814",
      "DATA",
      [
        "storage",
        "01126c00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c804",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4c814",
      "DATA",
      [
        "storage",
        "01126e80",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c564.md#insn-00b4c584) · [`00b4c580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c564.md#insn-00b4c580) · [`00b4c58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c564.md#insn-00b4c58c)
- 新版 [`00b4c808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c808) · [`00b4c804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c804) · [`00b4c810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c810)

~~~diff
- 00b4c584 ["INT_ADD", "register:40f0:8", ["const:b4c584:8", "const:4:8"]]
- 00b4c584 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4c808 ["INT_ADD", "register:40f0:8", ["const:b4c808:8", "const:4:8"]]
+ 00b4c808 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c584 bytes c73e0494
+ 00b4c808 bytes ca3e0494
- 00b4c580 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4c580 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c580 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c580 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c804 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4c804 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c804 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c804 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c580 bytes 008c1191
+ 00b4c804 bytes 00600f91
- 00b4c58c ["COPY", "tmp:0:8", ["const:c00:8"]]
- 00b4c58c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c58c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c58c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4c810 ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 00b4c810 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c810 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c810 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c58c bytes 08013091
+ 00b4c810 bytes 08013a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5df3f398fc341dd0f6537241a0be8b7a"></a>

### [`00b4c5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c5a0.md) → [`00b4c824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md) _ZN8firebase4util13integer_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c864",
      "incomplete_value": true,
      "site": "00b4c864",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c5e0",
      "incomplete_value": true,
      "site": "00b4c5e0",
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
            "const:bf0:8"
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
      "definition_site": "00b4c840",
      "incomplete_value": true,
      "site": "00b4c840",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c5bc",
      "incomplete_value": true,
      "site": "00b4c5bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c848",
      "incomplete_value": false,
      "site": "00b4c85c",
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
            "const:4a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c5c4",
      "incomplete_value": false,
      "site": "00b4c5d8",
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
            "const:52e:8"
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
      "00b4c838",
      "READ",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c848",
      "PARAM",
      [
        "storage",
        "002a852e",
        null,
        "string"
      ]
    ],
    [
      "00b4c864",
      "WRITE",
      [
        "storage",
        "01126bf0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c838",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c848",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4c864",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c5a0.md#insn-00b4c5d8) · [`00b4c5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c5a0.md#insn-00b4c5e0) · [`00b4c5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c5a0.md#insn-00b4c5b4)
- 新版 [`00b4c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c85c) · [`00b4c864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c864) · [`00b4c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c838)

~~~diff
- 00b4c5d8 ["INT_ADD", "register:40f0:8", ["const:b4c5d8:8", "const:4:8"]]
- 00b4c5d8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c85c ["INT_ADD", "register:40f0:8", ["const:b4c85c:8", "const:4:8"]]
+ 00b4c85c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c5d8 bytes 763e0494
+ 00b4c85c bytes 793e0494
- 00b4c5e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
- 00b4c5e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c864 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
+ 00b4c864 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c5e0 bytes 80fa05f9
+ 00b4c864 bytes 803a07f9
- 00b4c5b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf0:8"]]
- 00b4c5b4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c838 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
+ 00b4c838 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c5b4 bytes 81fa45f9
+ 00b4c838 bytes 813a47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb5c0d5dfe054b84bc1482938ec9ccc9"></a>

### [`00b4c610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c610.md) → [`00b4c894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md) _ZN8firebase4util13integer_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4c8b0",
      "incomplete_value": false,
      "site": "00b4c8b4",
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
      "definition_site": "00b4c62c",
      "incomplete_value": false,
      "site": "00b4c630",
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
      "definition_site": "00b4c8c0",
      "incomplete_value": true,
      "site": "00b4c8cc",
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
      "definition_site": "00b4c63c",
      "incomplete_value": true,
      "site": "00b4c648",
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
      "00b4c8b0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4c8c0",
      "DATA",
      [
        "storage",
        "01126c10",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4c8b0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4c8c0",
      "DATA",
      [
        "storage",
        "01126e90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c610.md#insn-00b4c630) · [`00b4c62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c610.md#insn-00b4c62c) · [`00b4c638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c610.md#insn-00b4c638)
- 新版 [`00b4c8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8b4) · [`00b4c8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8b0) · [`00b4c8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8bc)

~~~diff
- 00b4c630 ["INT_ADD", "register:40f0:8", ["const:b4c630:8", "const:4:8"]]
- 00b4c630 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4c8b4 ["INT_ADD", "register:40f0:8", ["const:b4c8b4:8", "const:4:8"]]
+ 00b4c8b4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c630 bytes 9c3e0494
+ 00b4c8b4 bytes 9f3e0494
- 00b4c62c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4c62c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c62c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c62c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4c8b0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4c8b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c8b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4c8b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c62c bytes 00681891
+ 00b4c8b0 bytes 003c1691
- 00b4c638 ["COPY", "tmp:0:8", ["const:c10:8"]]
- 00b4c638 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c638 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c638 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4c8bc ["COPY", "tmp:0:8", ["const:e90:8"]]
+ 00b4c8bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c8bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4c8bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c638 bytes 08413091
+ 00b4c8bc bytes 08413a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cef5c427e3542af83b8813a035129cb2"></a>

### [`00b4c64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c64c.md) → [`00b4c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md) _ZN8firebase4util6intent19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4c8fc",
      "incomplete_value": true,
      "site": "00b4c8fc",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c678",
      "incomplete_value": true,
      "site": "00b4c678",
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
            "const:c18:8"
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
      "definition_site": "00b4c8e4",
      "incomplete_value": true,
      "site": "00b4c8e4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c660",
      "incomplete_value": true,
      "site": "00b4c660",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c8f0",
      "incomplete_value": false,
      "site": "00b4c8f4",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c66c",
      "incomplete_value": false,
      "site": "00b4c670",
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
            "const:aaf:8"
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
      "00b4c8e0",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c8f0",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4c8fc",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c8e0",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c8f0",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4c8fc",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c64c.md#insn-00b4c670) · [`00b4c678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c64c.md#insn-00b4c678) · [`00b4c65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c64c.md#insn-00b4c65c)
- 新版 [`00b4c8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8f4) · [`00b4c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8fc) · [`00b4c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8e0)

~~~diff
- 00b4c670 ["INT_ADD", "register:40f0:8", ["const:b4c670:8", "const:4:8"]]
- 00b4c670 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c8f4 ["INT_ADD", "register:40f0:8", ["const:b4c8f4:8", "const:4:8"]]
+ 00b4c8f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c670 bytes 503e0494
+ 00b4c8f4 bytes 533e0494
- 00b4c678 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c678 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c8fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c8fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c678 bytes 600e06f9
+ 00b4c8fc bytes 604e07f9
- 00b4c65c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c65c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c8e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c8e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c65c bytes 680e46f9
+ 00b4c8e0 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3eebaff397d030adc29769b58ce4082b"></a>

### [`00b4c68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c68c.md) → [`00b4c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md) _ZN8firebase4util6intent19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4c93c",
      "incomplete_value": true,
      "site": "00b4c93c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c6b8",
      "incomplete_value": true,
      "site": "00b4c6b8",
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
            "const:c18:8"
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
      "definition_site": "00b4c924",
      "incomplete_value": true,
      "site": "00b4c924",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c6a0",
      "incomplete_value": true,
      "site": "00b4c6a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c92c",
      "incomplete_value": false,
      "site": "00b4c934",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c6a8",
      "incomplete_value": false,
      "site": "00b4c6b0",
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
            "const:aaf:8"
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
      "00b4c920",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c92c",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4c93c",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c920",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c92c",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4c93c",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c68c.md#insn-00b4c6b0) · [`00b4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c68c.md#insn-00b4c6b8) · [`00b4c69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c68c.md#insn-00b4c69c)
- 新版 [`00b4c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c934) · [`00b4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c93c) · [`00b4c920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c920)

~~~diff
- 00b4c6b0 ["INT_ADD", "register:40f0:8", ["const:b4c6b0:8", "const:4:8"]]
- 00b4c6b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c934 ["INT_ADD", "register:40f0:8", ["const:b4c934:8", "const:4:8"]]
+ 00b4c934 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c6b0 bytes 403e0494
+ 00b4c934 bytes 433e0494
- 00b4c6b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c6b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c93c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c93c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c6b8 bytes 600e06f9
+ 00b4c93c bytes 604e07f9
- 00b4c69c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c69c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c920 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c69c bytes 680e46f9
+ 00b4c920 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56bf7322a126e99badff0fc6b3f3ace9"></a>

### [`00b4c6cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c6cc.md) → [`00b4c950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md) _ZN8firebase4util6intent10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4c980",
      "incomplete_value": true,
      "site": "00b4c980",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c6fc",
      "incomplete_value": true,
      "site": "00b4c6fc",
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
            "const:c18:8"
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
      "definition_site": "00b4c964",
      "incomplete_value": true,
      "site": "00b4c964",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c6e0",
      "incomplete_value": true,
      "site": "00b4c6e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c970",
      "incomplete_value": false,
      "site": "00b4c978",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c6ec",
      "incomplete_value": false,
      "site": "00b4c6f4",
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
            "const:aaf:8"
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
      "00b4c960",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c970",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4c980",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c960",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c970",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4c980",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c6cc.md#insn-00b4c6f4) · [`00b4c6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c6cc.md#insn-00b4c6fc) · [`00b4c6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c6cc.md#insn-00b4c6dc)
- 新版 [`00b4c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c978) · [`00b4c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c980) · [`00b4c960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c960)

~~~diff
- 00b4c6f4 ["INT_ADD", "register:40f0:8", ["const:b4c6f4:8", "const:4:8"]]
- 00b4c6f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c978 ["INT_ADD", "register:40f0:8", ["const:b4c978:8", "const:4:8"]]
+ 00b4c978 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c6f4 bytes 2f3e0494
+ 00b4c978 bytes 323e0494
- 00b4c6fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c6fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c980 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c6fc bytes 600e06f9
+ 00b4c980 bytes 604e07f9
- 00b4c6dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c6dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c960 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c6dc bytes 680e46f9
+ 00b4c960 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62b6cfcf5a268abac40cb3f6f04de805"></a>

### [`00b4c710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c710.md) → [`00b4c994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md) _ZN8firebase4util6intent10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4c9c4",
      "incomplete_value": true,
      "site": "00b4c9c4",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c740",
      "incomplete_value": true,
      "site": "00b4c740",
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
            "const:c18:8"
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
      "definition_site": "00b4c9a8",
      "incomplete_value": true,
      "site": "00b4c9a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c724",
      "incomplete_value": true,
      "site": "00b4c724",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c9b0",
      "incomplete_value": false,
      "site": "00b4c9bc",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c72c",
      "incomplete_value": false,
      "site": "00b4c738",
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
            "const:aaf:8"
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
      "00b4c9a4",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c9b0",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4c9c4",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4c9a4",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4c9b0",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4c9c4",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c710.md#insn-00b4c738) · [`00b4c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c710.md#insn-00b4c740) · [`00b4c720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c710.md#insn-00b4c720)
- 新版 [`00b4c9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9bc) · [`00b4c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9c4) · [`00b4c9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9a4)

~~~diff
- 00b4c738 ["INT_ADD", "register:40f0:8", ["const:b4c738:8", "const:4:8"]]
- 00b4c738 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4c9bc ["INT_ADD", "register:40f0:8", ["const:b4c9bc:8", "const:4:8"]]
+ 00b4c9bc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c738 bytes 1e3e0494
+ 00b4c9bc bytes 213e0494
- 00b4c740 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c740 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4c9c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c9c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c740 bytes 600e06f9
+ 00b4c9c4 bytes 604e07f9
- 00b4c720 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c18:8"]]
- 00b4c720 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c9a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
+ 00b4c9a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c720 bytes 680e46f9
+ 00b4c9a4 bytes 684e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea177ddf31454341d17d5e64e5c126e0"></a>

### [`00b4c760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c760.md) → [`00b4c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md) _ZN8firebase4util6intent15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ca6c",
      "incomplete_value": true,
      "site": "00b4ca6c",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c7e8",
      "incomplete_value": true,
      "site": "00b4c7e8",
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
            "const:c20:8"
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
      "definition_site": "00b4ca18",
      "incomplete_value": true,
      "site": "00b4ca24",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c794",
      "incomplete_value": true,
      "site": "00b4c7a0",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:c18:8"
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
      "00b4c9f8",
      "READ",
      [
        "storage",
        "01126c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ca18",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ca6c",
      "WRITE",
      [
        "storage",
        "01126c20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4c9f8",
      "READ",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ca18",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ca6c",
      "WRITE",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c760.md#insn-00b4c7a0) · [`00b4c7e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c760.md#insn-00b4c7e8) · [`00b4c774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c760.md#insn-00b4c774)
- 新版 [`00b4ca24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4ca24) · [`00b4ca6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4ca6c) · [`00b4c9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4c9f8)

~~~diff
- 00b4c7a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c7a0 ["INT_ADD", "register:40f0:8", ["const:b4c7a0:8", "const:4:8"]]
- 00b4c7a0 ["CALLIND", null, ["register:0:8"]]
+ 00b4ca24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ca24 ["INT_ADD", "register:40f0:8", ["const:b4ca24:8", "const:4:8"]]
+ 00b4ca24 ["CALLIND", null, ["register:0:8"]]
- 00b4c7a0 bytes 00013fd6
+ 00b4ca24 bytes 00013fd6
- 00b4c7e8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4c7e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c20:8"]]
- 00b4c7e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ca6c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ca6c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ea0:8"]]
+ 00b4ca6c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4c7e8 bytes a0823039
+ 00b4ca6c bytes a0823a39
- 00b4c774 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c20:8"]]
- 00b4c774 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4c774 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4c9f8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ea0:8"]]
+ 00b4c9f8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4c9f8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4c774 bytes a8827039
+ 00b4c9f8 bytes a8827a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-548cb72b478a3b49d0c2f4fe5e52a02f"></a>

### [`00b4c7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c7fc.md) → [`00b4ca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md) _ZN8firebase4util6intent12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4cabc",
      "incomplete_value": true,
      "site": "00b4cabc",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c838",
      "incomplete_value": true,
      "site": "00b4c838",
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
            "const:c20:8"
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
      "definition_site": "00b4cb0c",
      "incomplete_value": true,
      "site": "00b4cb0c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c888",
      "incomplete_value": true,
      "site": "00b4c888",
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
            "const:c18:8"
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
      "definition_site": "00b4ca98",
      "incomplete_value": true,
      "site": "00b4ca98",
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
      "definition_site": "00b4c814",
      "incomplete_value": true,
      "site": "00b4c814",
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
      "00b4ca94",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4caa0",
      "READ",
      [
        "storage",
        "01126c20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cabc",
      "WRITE",
      [
        "storage",
        "01126c20",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ca94",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4caa0",
      "READ",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cabc",
      "WRITE",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c7fc.md#insn-00b4c838) · [`00b4c884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c7fc.md#insn-00b4c884) · [`00b4c888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c7fc.md#insn-00b4c888)
- 新版 [`00b4cabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cabc) · [`00b4cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cb08) · [`00b4cb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cb0c)

~~~diff
- 00b4c838 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4c838 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4c838 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c20:8"]]
- 00b4c838 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4cabc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4cabc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4cabc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ea0:8"]]
+ 00b4cabc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4c838 bytes bf823039
+ 00b4cabc bytes bf823a39
- 00b4c884 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c884 ["INT_ADD", "register:40f0:8", ["const:b4c884:8", "const:4:8"]]
- 00b4c884 ["CALLIND", null, ["register:0:8"]]
+ 00b4cb08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4cb08 ["INT_ADD", "register:40f0:8", ["const:b4cb08:8", "const:4:8"]]
+ 00b4cb08 ["CALLIND", null, ["register:0:8"]]
- 00b4c884 bytes 00013fd6
+ 00b4cb08 bytes 00013fd6
- 00b4c888 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00b4c888 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4cb0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00b4cb0c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4cb0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c888 bytes 9f0e06f9
+ 00b4cb0c bytes 9f4e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd483c6352b1e5e1d2814b2a139566f0"></a>

### [`00b4c89c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c89c.md) → [`00b4cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md) _ZN8firebase4util6intent14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cb60",
      "incomplete_value": true,
      "site": "00b4cb60",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8dc",
      "incomplete_value": true,
      "site": "00b4c8dc",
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
            "const:c18:8"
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
      "definition_site": "00b4cb3c",
      "incomplete_value": true,
      "site": "00b4cb3c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c8b8",
      "incomplete_value": true,
      "site": "00b4c8b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cb44",
      "incomplete_value": false,
      "site": "00b4cb58",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8c0",
      "incomplete_value": false,
      "site": "00b4c8d4",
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
            "const:aaf:8"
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
      "00b4cb34",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cb44",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4cb60",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cb34",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cb44",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4cb60",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c89c.md#insn-00b4c8d4) · [`00b4c8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c89c.md#insn-00b4c8dc) · [`00b4c8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c89c.md#insn-00b4c8b0)
- 新版 [`00b4cb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb58) · [`00b4cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb60) · [`00b4cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb34)

~~~diff
- 00b4c8d4 ["INT_ADD", "register:40f0:8", ["const:b4c8d4:8", "const:4:8"]]
- 00b4c8d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cb58 ["INT_ADD", "register:40f0:8", ["const:b4cb58:8", "const:4:8"]]
+ 00b4cb58 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c8d4 bytes b73d0494
+ 00b4cb58 bytes ba3d0494
- 00b4c8dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00b4c8dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cb60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00b4cb60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c8dc bytes 800e06f9
+ 00b4cb60 bytes 804e07f9
- 00b4c8b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00b4c8b0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cb34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00b4cb34 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c8b0 bytes 810e46f9
+ 00b4cb34 bytes 814e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e34ebcd181a7cf526f313d5ae1cafb5"></a>

### [`00b4c90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c90c.md) → [`00b4cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md) _ZN8firebase4util6intent11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5d0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c860.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4cbac",
      "incomplete_value": false,
      "site": "00b4cbb0",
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
      "definition_site": "00b4c928",
      "incomplete_value": false,
      "site": "00b4c92c",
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
      "definition_site": "00b4cbbc",
      "incomplete_value": true,
      "site": "00b4cbc8",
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
      "definition_site": "00b4c938",
      "incomplete_value": true,
      "site": "00b4c944",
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
      "00b4cbac",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4cbbc",
      "DATA",
      [
        "storage",
        "01126c28",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cbac",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4cbbc",
      "DATA",
      [
        "storage",
        "01126ea8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c90c.md#insn-00b4c92c) · [`00b4c928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c90c.md#insn-00b4c928) · [`00b4c934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c90c.md#insn-00b4c934)
- 新版 [`00b4cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cbb0) · [`00b4cbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cbac) · [`00b4cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cbb8)

~~~diff
- 00b4c92c ["INT_ADD", "register:40f0:8", ["const:b4c92c:8", "const:4:8"]]
- 00b4c92c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4cbb0 ["INT_ADD", "register:40f0:8", ["const:b4cbb0:8", "const:4:8"]]
+ 00b4cbb0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c92c bytes dd3d0494
+ 00b4cbb0 bytes e03d0494
- 00b4c928 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4c928 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c928 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c928 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4cbac ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4cbac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cbac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cbac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c928 bytes 008c1191
+ 00b4cbac bytes 00600f91
- 00b4c934 ["COPY", "tmp:0:8", ["const:c28:8"]]
- 00b4c934 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c934 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c934 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4cbb8 ["COPY", "tmp:0:8", ["const:ea8:8"]]
+ 00b4cbb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cbb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cbb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c934 bytes 08a13091
+ 00b4cbb8 bytes 08a13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2702f23df6538d0064c0443a5a5cae39"></a>

### [`00b4c948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c948.md) → [`00b4cbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md) _ZN8firebase4util6intent13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cc0c",
      "incomplete_value": true,
      "site": "00b4cc0c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c988",
      "incomplete_value": true,
      "site": "00b4c988",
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
            "const:c18:8"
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
      "definition_site": "00b4cbe8",
      "incomplete_value": true,
      "site": "00b4cbe8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4c964",
      "incomplete_value": true,
      "site": "00b4c964",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cbf0",
      "incomplete_value": false,
      "site": "00b4cc04",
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
            "const:a24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c96c",
      "incomplete_value": false,
      "site": "00b4c980",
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
            "const:aaf:8"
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
      "00b4cbe0",
      "READ",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cbf0",
      "PARAM",
      [
        "storage",
        "002a2aaf",
        null,
        "string"
      ]
    ],
    [
      "00b4cc0c",
      "WRITE",
      [
        "storage",
        "01126c18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cbe0",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cbf0",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b4cc0c",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c948.md#insn-00b4c980) · [`00b4c988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c948.md#insn-00b4c988) · [`00b4c95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c948.md#insn-00b4c95c)
- 新版 [`00b4cc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cc04) · [`00b4cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cc0c) · [`00b4cbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cbe0)

~~~diff
- 00b4c980 ["INT_ADD", "register:40f0:8", ["const:b4c980:8", "const:4:8"]]
- 00b4c980 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cc04 ["INT_ADD", "register:40f0:8", ["const:b4cc04:8", "const:4:8"]]
+ 00b4cc04 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4c980 bytes 8c3d0494
+ 00b4cc04 bytes 8f3d0494
- 00b4c988 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00b4c988 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cc0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00b4cc0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c988 bytes 800e06f9
+ 00b4cc0c bytes 804e07f9
- 00b4c95c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00b4c95c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cbe0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
+ 00b4cbe0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4c95c bytes 810e46f9
+ 00b4cbe0 bytes 814e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ddd52902e6ac3dd234a12aed38bae22"></a>

### [`00b4c9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9b8.md) → [`00b4cc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md) _ZN8firebase4util6intent10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4cc58",
      "incomplete_value": false,
      "site": "00b4cc5c",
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
      "definition_site": "00b4c9d4",
      "incomplete_value": false,
      "site": "00b4c9d8",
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
      "definition_site": "00b4cc68",
      "incomplete_value": true,
      "site": "00b4cc74",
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
      "definition_site": "00b4c9e4",
      "incomplete_value": true,
      "site": "00b4c9f0",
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
      "00b4cc58",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4cc68",
      "DATA",
      [
        "storage",
        "01126c50",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cc58",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4cc68",
      "DATA",
      [
        "storage",
        "01126ed0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9b8.md#insn-00b4c9d8) · [`00b4c9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9b8.md#insn-00b4c9d4) · [`00b4c9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9b8.md#insn-00b4c9e0)
- 新版 [`00b4cc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc5c) · [`00b4cc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc58) · [`00b4cc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc64)

~~~diff
- 00b4c9d8 ["INT_ADD", "register:40f0:8", ["const:b4c9d8:8", "const:4:8"]]
- 00b4c9d8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4cc5c ["INT_ADD", "register:40f0:8", ["const:b4cc5c:8", "const:4:8"]]
+ 00b4cc5c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4c9d8 bytes b23d0494
+ 00b4cc5c bytes b53d0494
- 00b4c9d4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4c9d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c9d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c9d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4cc58 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4cc58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cc58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cc58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c9d4 bytes 00681891
+ 00b4cc58 bytes 003c1691
- 00b4c9e0 ["COPY", "tmp:0:8", ["const:c50:8"]]
- 00b4c9e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c9e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4c9e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4cc64 ["COPY", "tmp:0:8", ["const:ed0:8"]]
+ 00b4cc64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cc64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cc64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4c9e0 bytes 08413191
+ 00b4cc64 bytes 08413b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-beae8e670cf0dd4f2e711334672be517"></a>

### [`00b4c9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9f4.md) → [`00b4cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md) _ZN8firebase4util8iterable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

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
      "definition_site": "00b4cca4",
      "incomplete_value": true,
      "site": "00b4cca4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ca20",
      "incomplete_value": true,
      "site": "00b4ca20",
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
            "const:c58:8"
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
      "definition_site": "00b4cc8c",
      "incomplete_value": true,
      "site": "00b4cc8c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca08",
      "incomplete_value": true,
      "site": "00b4ca08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4ca08"
      ],
      [
        "FALL_THROUGH",
        "00b4cc8c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cc8c",
      "incomplete_value": true,
      "site": "00b4cca4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca08",
      "incomplete_value": true,
      "site": "00b4ca20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4cc88",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cca4",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cc88",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cca4",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ca20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9f4.md#insn-00b4ca20) · [`00b4ca04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9f4.md#insn-00b4ca04) · [`00b4ca18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4c9f4.md#insn-00b4ca18)
- 新版 [`00b4cca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cca4) · [`00b4cc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cc88) · [`00b4cc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cc9c)

~~~diff
- 00b4ca20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4ca20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cca4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cca4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ca20 bytes 602e06f9
+ 00b4cca4 bytes 606e07f9
- 00b4ca04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4ca04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cc88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cc88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ca04 bytes 682e46f9
+ 00b4cc88 bytes 686e47f9
- 00b4ca18 ["INT_ADD", "register:40f0:8", ["const:b4ca18:8", "const:4:8"]]
- 00b4ca18 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cc9c ["INT_ADD", "register:40f0:8", ["const:b4cc9c:8", "const:4:8"]]
+ 00b4cc9c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ca18 bytes 663d0494
+ 00b4cc9c bytes 693d0494
~~~


<a id="compare-008cd092533217ecee812def994f19c5"></a>

### [`00b4ca34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca34.md) → [`00b4ccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md) _ZN8firebase4util8iterable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4cce4",
      "incomplete_value": true,
      "site": "00b4cce4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ca60",
      "incomplete_value": true,
      "site": "00b4ca60",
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
            "const:c58:8"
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
      "definition_site": "00b4cccc",
      "incomplete_value": true,
      "site": "00b4cccc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca48",
      "incomplete_value": true,
      "site": "00b4ca48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4ca48"
      ],
      [
        "FALL_THROUGH",
        "00b4cccc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cccc",
      "incomplete_value": true,
      "site": "00b4cce4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca48",
      "incomplete_value": true,
      "site": "00b4ca60",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4ccc8",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cce4",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ccc8",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cce4",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ca60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca34.md#insn-00b4ca60) · [`00b4ca44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca34.md#insn-00b4ca44) · [`00b4ca58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca34.md#insn-00b4ca58)
- 新版 [`00b4cce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4cce4) · [`00b4ccc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4ccc8) · [`00b4ccdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4ccdc)

~~~diff
- 00b4ca60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4ca60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cce4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cce4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ca60 bytes 602e06f9
+ 00b4cce4 bytes 606e07f9
- 00b4ca44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4ca44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4ccc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4ccc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ca44 bytes 682e46f9
+ 00b4ccc8 bytes 686e47f9
- 00b4ca58 ["INT_ADD", "register:40f0:8", ["const:b4ca58:8", "const:4:8"]]
- 00b4ca58 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ccdc ["INT_ADD", "register:40f0:8", ["const:b4ccdc:8", "const:4:8"]]
+ 00b4ccdc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ca58 bytes 563d0494
+ 00b4ccdc bytes 593d0494
~~~


<a id="compare-bfc8873ec44c2a92cd80030e57beb847"></a>

### [`00b4ca74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca74.md) → [`00b4ccf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md) _ZN8firebase4util8iterable10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4cd28",
      "incomplete_value": true,
      "site": "00b4cd28",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4caa4",
      "incomplete_value": true,
      "site": "00b4caa4",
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
            "const:c58:8"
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
      "definition_site": "00b4cd0c",
      "incomplete_value": true,
      "site": "00b4cd0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca88",
      "incomplete_value": true,
      "site": "00b4ca88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4ca88"
      ],
      [
        "FALL_THROUGH",
        "00b4cd0c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cd0c",
      "incomplete_value": true,
      "site": "00b4cd28",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ca88",
      "incomplete_value": true,
      "site": "00b4caa4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4cd08",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd28",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cd08",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd28",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4caa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca74.md#insn-00b4caa4) · [`00b4ca84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca74.md#insn-00b4ca84) · [`00b4ca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ca74.md#insn-00b4ca9c)
- 新版 [`00b4cd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd28) · [`00b4cd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd08) · [`00b4cd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd20)

~~~diff
- 00b4caa4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4caa4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cd28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cd28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4caa4 bytes 602e06f9
+ 00b4cd28 bytes 606e07f9
- 00b4ca84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4ca84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cd08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cd08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ca84 bytes 682e46f9
+ 00b4cd08 bytes 686e47f9
- 00b4ca9c ["INT_ADD", "register:40f0:8", ["const:b4ca9c:8", "const:4:8"]]
- 00b4ca9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cd20 ["INT_ADD", "register:40f0:8", ["const:b4cd20:8", "const:4:8"]]
+ 00b4cd20 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ca9c bytes 453d0494
+ 00b4cd20 bytes 483d0494
~~~


<a id="compare-9f6591c0e6fd64191197af341bab6117"></a>

### [`00b4cab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cab8.md) → [`00b4cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md) _ZN8firebase4util8iterable10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cd6c",
      "incomplete_value": true,
      "site": "00b4cd6c",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cae8",
      "incomplete_value": true,
      "site": "00b4cae8",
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
            "const:c58:8"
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
      "definition_site": "00b4cd50",
      "incomplete_value": true,
      "site": "00b4cd50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cacc",
      "incomplete_value": true,
      "site": "00b4cacc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4cacc"
      ],
      [
        "FALL_THROUGH",
        "00b4cd50"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cd50",
      "incomplete_value": true,
      "site": "00b4cd6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cacc",
      "incomplete_value": true,
      "site": "00b4cae8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4cd4c",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd6c",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4cd4c",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cd6c",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cab8.md#insn-00b4cae8) · [`00b4cac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cab8.md#insn-00b4cac8) · [`00b4cae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cab8.md#insn-00b4cae0)
- 新版 [`00b4cd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd6c) · [`00b4cd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd4c) · [`00b4cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd64)

~~~diff
- 00b4cae8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4cae8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cd6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cd6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cae8 bytes 602e06f9
+ 00b4cd6c bytes 606e07f9
- 00b4cac8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c58:8"]]
- 00b4cac8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cd4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
+ 00b4cd4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4cac8 bytes 682e46f9
+ 00b4cd4c bytes 686e47f9
- 00b4cae0 ["INT_ADD", "register:40f0:8", ["const:b4cae0:8", "const:4:8"]]
- 00b4cae0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cd64 ["INT_ADD", "register:40f0:8", ["const:b4cd64:8", "const:4:8"]]
+ 00b4cd64 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4cae0 bytes 343d0494
+ 00b4cd64 bytes 373d0494
~~~


<a id="compare-c8819211977b25ce709c47788cb97913"></a>

### [`00b4cb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cb08.md) → [`00b4cd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md) _ZN8firebase4util8iterable15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ce14",
      "incomplete_value": true,
      "site": "00b4ce14",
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
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cb90",
      "incomplete_value": true,
      "site": "00b4cb90",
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
            "const:c60:8"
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
      "definition_site": "00b4cdc0",
      "incomplete_value": true,
      "site": "00b4cdcc",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ed8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cb3c",
      "incomplete_value": true,
      "site": "00b4cb48",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:c58:8"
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
      "00b4cda0",
      "READ",
      [
        "storage",
        "01126c60",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cdc0",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce14",
      "WRITE",
      [
        "storage",
        "01126c60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4cda0",
      "READ",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4cdc0",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce14",
      "WRITE",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cb08.md#insn-00b4cb48) · [`00b4cb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cb08.md#insn-00b4cb90) · [`00b4cb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cb08.md#insn-00b4cb1c)
- 新版 [`00b4cdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4cdcc) · [`00b4ce14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4ce14) · [`00b4cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4cda0)

~~~diff
- 00b4cb48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cb48 ["INT_ADD", "register:40f0:8", ["const:b4cb48:8", "const:4:8"]]
- 00b4cb48 ["CALLIND", null, ["register:0:8"]]
+ 00b4cdcc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4cdcc ["INT_ADD", "register:40f0:8", ["const:b4cdcc:8", "const:4:8"]]
+ 00b4cdcc ["CALLIND", null, ["register:0:8"]]
- 00b4cb48 bytes 00013fd6
+ 00b4cdcc bytes 00013fd6
- 00b4cb90 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4cb90 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c60:8"]]
- 00b4cb90 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4ce14 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4ce14 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ee0:8"]]
+ 00b4ce14 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4cb90 bytes a0823139
+ 00b4ce14 bytes a0823b39
- 00b4cb1c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c60:8"]]
- 00b4cb1c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4cb1c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4cda0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ee0:8"]]
+ 00b4cda0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cda0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4cb1c bytes a8827139
+ 00b4cda0 bytes a8827b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8106392126042a9606485ae38aaa3124"></a>

### [`00b4cba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cba4.md) → [`00b4ce28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md) _ZN8firebase4util8iterable12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4ce64",
      "incomplete_value": true,
      "site": "00b4ce64",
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
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cbe0",
      "incomplete_value": true,
      "site": "00b4cbe0",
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
            "const:c60:8"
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
      "definition_site": "00b4ceb4",
      "incomplete_value": true,
      "site": "00b4ceb4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc30",
      "incomplete_value": true,
      "site": "00b4cc30",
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
            "const:c58:8"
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
      "definition_site": "00b4ce40",
      "incomplete_value": true,
      "site": "00b4ce40",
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
      "definition_site": "00b4cbbc",
      "incomplete_value": true,
      "site": "00b4cbbc",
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
      "00b4ce3c",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce48",
      "READ",
      [
        "storage",
        "01126c60",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ce64",
      "WRITE",
      [
        "storage",
        "01126c60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ce3c",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ce48",
      "READ",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ce64",
      "WRITE",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cba4.md#insn-00b4cbe0) · [`00b4cc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cba4.md#insn-00b4cc2c) · [`00b4cc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cba4.md#insn-00b4cc30)
- 新版 [`00b4ce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ce64) · [`00b4ceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ceb0) · [`00b4ceb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ceb4)

~~~diff
- 00b4cbe0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4cbe0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4cbe0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c60:8"]]
- 00b4cbe0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4ce64 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4ce64 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4ce64 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ee0:8"]]
+ 00b4ce64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4cbe0 bytes bf823139
+ 00b4ce64 bytes bf823b39
- 00b4cc2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cc2c ["INT_ADD", "register:40f0:8", ["const:b4cc2c:8", "const:4:8"]]
- 00b4cc2c ["CALLIND", null, ["register:0:8"]]
+ 00b4ceb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ceb0 ["INT_ADD", "register:40f0:8", ["const:b4ceb0:8", "const:4:8"]]
+ 00b4ceb0 ["CALLIND", null, ["register:0:8"]]
- 00b4cc2c bytes 00013fd6
+ 00b4ceb0 bytes 00013fd6
- 00b4cc30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
- 00b4cc30 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4cc30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4ceb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
+ 00b4ceb4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4ceb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4cc30 bytes 9f2e06f9
+ 00b4ceb4 bytes 9f6e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd1284b84866678d126b6071727c4f00"></a>

### [`00b4cc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cc44.md) → [`00b4cec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md) _ZN8firebase4util8iterable14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cf08",
      "incomplete_value": true,
      "site": "00b4cf08",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc84",
      "incomplete_value": true,
      "site": "00b4cc84",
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
            "const:c58:8"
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
      "definition_site": "00b4cee4",
      "incomplete_value": true,
      "site": "00b4cee4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cc60",
      "incomplete_value": true,
      "site": "00b4cc60",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4cc60"
      ],
      [
        "FALL_THROUGH",
        "00b4cee4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cee4",
      "incomplete_value": true,
      "site": "00b4cf08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cc60",
      "incomplete_value": true,
      "site": "00b4cc84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4cedc",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf08",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf1c",
      "PARAM",
      [
        "storage",
        "00c91038",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b4cedc",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf08",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cf1c",
      "PARAM",
      [
        "storage",
        "00c912c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cc44.md#insn-00b4cc84) · [`00b4cc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cc44.md#insn-00b4cc58) · [`00b4cc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cc44.md#insn-00b4cc7c)
- 新版 [`00b4cf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4cf08) · [`00b4cedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4cedc) · [`00b4cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4cf00)

~~~diff
- 00b4cc84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
- 00b4cc84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cf08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
+ 00b4cf08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cc84 bytes 802e06f9
+ 00b4cf08 bytes 806e07f9
- 00b4cc58 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
- 00b4cc58 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cedc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
+ 00b4cedc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4cc58 bytes 812e46f9
+ 00b4cedc bytes 816e47f9
- 00b4cc7c ["INT_ADD", "register:40f0:8", ["const:b4cc7c:8", "const:4:8"]]
- 00b4cc7c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cf00 ["INT_ADD", "register:40f0:8", ["const:b4cf00:8", "const:4:8"]]
+ 00b4cf00 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4cc7c bytes cd3c0494
+ 00b4cf00 bytes d03c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1ca9db2731dc3767c59d231005bec13"></a>

### [`00b4ccb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccb4.md) → [`00b4cf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md) _ZN8firebase4util8iterable11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4cf54",
      "incomplete_value": false,
      "site": "00b4cf58",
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
      "definition_site": "00b4ccd0",
      "incomplete_value": false,
      "site": "00b4ccd4",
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
      "definition_site": "00b4cf64",
      "incomplete_value": true,
      "site": "00b4cf70",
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
      "definition_site": "00b4cce0",
      "incomplete_value": true,
      "site": "00b4ccec",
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
      "00b4cf54",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4cf64",
      "DATA",
      [
        "storage",
        "01126c68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cf54",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4cf64",
      "DATA",
      [
        "storage",
        "01126ee8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ccd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccb4.md#insn-00b4ccd4) · [`00b4ccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccb4.md#insn-00b4ccd0) · [`00b4ccdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccb4.md#insn-00b4ccdc)
- 新版 [`00b4cf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf58) · [`00b4cf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf54) · [`00b4cf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf60)

~~~diff
- 00b4ccd4 ["INT_ADD", "register:40f0:8", ["const:b4ccd4:8", "const:4:8"]]
- 00b4ccd4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4cf58 ["INT_ADD", "register:40f0:8", ["const:b4cf58:8", "const:4:8"]]
+ 00b4cf58 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4ccd4 bytes f33c0494
+ 00b4cf58 bytes f63c0494
- 00b4ccd0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4ccd0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ccd0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ccd0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4cf54 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4cf54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cf54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4cf54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ccd0 bytes 008c1191
+ 00b4cf54 bytes 00600f91
- 00b4ccdc ["COPY", "tmp:0:8", ["const:c68:8"]]
- 00b4ccdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4ccdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4ccdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4cf60 ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 00b4cf60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cf60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4cf60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4ccdc bytes 08a13191
+ 00b4cf60 bytes 08a13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e67b0c2794e29b3f0b7f9e5d0658ea9"></a>

### [`00b4ccf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccf0.md) → [`00b4cf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md) _ZN8firebase4util8iterable13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4cfb4",
      "incomplete_value": true,
      "site": "00b4cfb4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cd30",
      "incomplete_value": true,
      "site": "00b4cd30",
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
            "const:c58:8"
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
      "definition_site": "00b4cf90",
      "incomplete_value": true,
      "site": "00b4cf90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cd0c",
      "incomplete_value": true,
      "site": "00b4cd0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4cd0c"
      ],
      [
        "FALL_THROUGH",
        "00b4cf90"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4cf90",
      "incomplete_value": true,
      "site": "00b4cfb4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cd0c",
      "incomplete_value": true,
      "site": "00b4cd30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4cf88",
      "READ",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cfb4",
      "WRITE",
      [
        "storage",
        "01126c58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cfcc",
      "PARAM",
      [
        "storage",
        "01126c70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4cf88",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cfb4",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4cfcc",
      "PARAM",
      [
        "storage",
        "01126ef0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccf0.md#insn-00b4cd30) · [`00b4cd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccf0.md#insn-00b4cd04) · [`00b4cd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ccf0.md#insn-00b4cd28)
- 新版 [`00b4cfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cfb4) · [`00b4cf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cf88) · [`00b4cfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cfac)

~~~diff
- 00b4cd30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
- 00b4cd30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4cfb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
+ 00b4cfb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cd30 bytes 802e06f9
+ 00b4cfb4 bytes 806e07f9
- 00b4cd04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
- 00b4cd04 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4cf88 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
+ 00b4cf88 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4cd04 bytes 812e46f9
+ 00b4cf88 bytes 816e47f9
- 00b4cd28 ["INT_ADD", "register:40f0:8", ["const:b4cd28:8", "const:4:8"]]
- 00b4cd28 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4cfac ["INT_ADD", "register:40f0:8", ["const:b4cfac:8", "const:4:8"]]
+ 00b4cfac ["CALL", null, ["callee:00c5c240:8"]]
- 00b4cd28 bytes a23c0494
+ 00b4cfac bytes a53c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85282c4b3c695264aa75ce5fdb9aaa5c"></a>

### [`00b4cd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd60.md) → [`00b4cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md) _ZN8firebase4util8iterable10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d000",
      "incomplete_value": false,
      "site": "00b4d004",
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
      "definition_site": "00b4cd7c",
      "incomplete_value": false,
      "site": "00b4cd80",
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
      "definition_site": "00b4d010",
      "incomplete_value": true,
      "site": "00b4d01c",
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
      "definition_site": "00b4cd8c",
      "incomplete_value": true,
      "site": "00b4cd98",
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
      "00b4d000",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4d010",
      "DATA",
      [
        "storage",
        "01126c70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d000",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d010",
      "DATA",
      [
        "storage",
        "01126ef0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd60.md#insn-00b4cd80) · [`00b4cd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd60.md#insn-00b4cd7c) · [`00b4cd88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd60.md#insn-00b4cd88)
- 新版 [`00b4d004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4d004) · [`00b4d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4d000) · [`00b4d00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4d00c)

~~~diff
- 00b4cd80 ["INT_ADD", "register:40f0:8", ["const:b4cd80:8", "const:4:8"]]
- 00b4cd80 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4d004 ["INT_ADD", "register:40f0:8", ["const:b4d004:8", "const:4:8"]]
+ 00b4d004 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4cd80 bytes c83c0494
+ 00b4d004 bytes cb3c0494
- 00b4cd7c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4cd7c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cd7c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cd7c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d000 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4d000 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d000 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d000 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4cd7c bytes 00681891
+ 00b4d000 bytes 003c1691
- 00b4cd88 ["COPY", "tmp:0:8", ["const:c70:8"]]
- 00b4cd88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4cd88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4cd88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4d00c ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 00b4d00c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d00c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d00c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4cd88 bytes 08c13191
+ 00b4d00c bytes 08c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff327444f26891fdfad94fb8b91e83fe"></a>

### [`00b4cd9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd9c.md) → [`00b4d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md) _ZN8firebase4util8iterator19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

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
      "definition_site": "00b4d04c",
      "incomplete_value": true,
      "site": "00b4d04c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cdc8",
      "incomplete_value": true,
      "site": "00b4cdc8",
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
            "const:c78:8"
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
      "definition_site": "00b4d034",
      "incomplete_value": true,
      "site": "00b4d034",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cdb0",
      "incomplete_value": true,
      "site": "00b4cdb0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d040",
      "incomplete_value": false,
      "site": "00b4d044",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cdbc",
      "incomplete_value": false,
      "site": "00b4cdc0",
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
            "const:253:8"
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
      "00b4d030",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d040",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d04c",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d030",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d040",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d04c",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd9c.md#insn-00b4cdc0) · [`00b4cdc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd9c.md#insn-00b4cdc8) · [`00b4cdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cd9c.md#insn-00b4cdac)
- 新版 [`00b4d044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d044) · [`00b4d04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d04c) · [`00b4d030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d030)

~~~diff
- 00b4cdc0 ["INT_ADD", "register:40f0:8", ["const:b4cdc0:8", "const:4:8"]]
- 00b4cdc0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d044 ["INT_ADD", "register:40f0:8", ["const:b4d044:8", "const:4:8"]]
+ 00b4d044 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4cdc0 bytes 7c3c0494
+ 00b4d044 bytes 7f3c0494
- 00b4cdc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4cdc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d04c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d04c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cdc8 bytes 603e06f9
+ 00b4d04c bytes 607e07f9
- 00b4cdac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4cdac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d030 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d030 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4cdac bytes 683e46f9
+ 00b4d030 bytes 687e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73c5c069336d84ee02215441e2f8f01a"></a>

### [`00b4cddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cddc.md) → [`00b4d060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md) _ZN8firebase4util8iterator19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4d08c",
      "incomplete_value": true,
      "site": "00b4d08c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce08",
      "incomplete_value": true,
      "site": "00b4ce08",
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
            "const:c78:8"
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
      "definition_site": "00b4d074",
      "incomplete_value": true,
      "site": "00b4d074",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4cdf0",
      "incomplete_value": true,
      "site": "00b4cdf0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d07c",
      "incomplete_value": false,
      "site": "00b4d084",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cdf8",
      "incomplete_value": false,
      "site": "00b4ce00",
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
            "const:253:8"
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
      "00b4d070",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d07c",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d08c",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d070",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d07c",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d08c",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ce00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cddc.md#insn-00b4ce00) · [`00b4ce08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cddc.md#insn-00b4ce08) · [`00b4cdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cddc.md#insn-00b4cdec)
- 新版 [`00b4d084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d084) · [`00b4d08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d08c) · [`00b4d070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d070)

~~~diff
- 00b4ce00 ["INT_ADD", "register:40f0:8", ["const:b4ce00:8", "const:4:8"]]
- 00b4ce00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d084 ["INT_ADD", "register:40f0:8", ["const:b4d084:8", "const:4:8"]]
+ 00b4d084 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ce00 bytes 6c3c0494
+ 00b4d084 bytes 6f3c0494
- 00b4ce08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4ce08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d08c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d08c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ce08 bytes 603e06f9
+ 00b4d08c bytes 607e07f9
- 00b4cdec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4cdec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d070 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d070 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4cdec bytes 683e46f9
+ 00b4d070 bytes 687e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b5131a7f6d057559c526762e8abfcb7"></a>

### [`00b4ce1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce1c.md) → [`00b4d0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md) _ZN8firebase4util8iterator10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4d0d0",
      "incomplete_value": true,
      "site": "00b4d0d0",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce4c",
      "incomplete_value": true,
      "site": "00b4ce4c",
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
            "const:c78:8"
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
      "definition_site": "00b4d0b4",
      "incomplete_value": true,
      "site": "00b4d0b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ce30",
      "incomplete_value": true,
      "site": "00b4ce30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d0c0",
      "incomplete_value": false,
      "site": "00b4d0c8",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce3c",
      "incomplete_value": false,
      "site": "00b4ce44",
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
            "const:253:8"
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
      "00b4d0b0",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d0c0",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d0d0",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d0b0",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d0c0",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d0d0",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ce44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce1c.md#insn-00b4ce44) · [`00b4ce4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce1c.md#insn-00b4ce4c) · [`00b4ce2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce1c.md#insn-00b4ce2c)
- 新版 [`00b4d0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0c8) · [`00b4d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0d0) · [`00b4d0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0b0)

~~~diff
- 00b4ce44 ["INT_ADD", "register:40f0:8", ["const:b4ce44:8", "const:4:8"]]
- 00b4ce44 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d0c8 ["INT_ADD", "register:40f0:8", ["const:b4d0c8:8", "const:4:8"]]
+ 00b4d0c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ce44 bytes 5b3c0494
+ 00b4d0c8 bytes 5e3c0494
- 00b4ce4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4ce4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d0d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d0d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ce4c bytes 603e06f9
+ 00b4d0d0 bytes 607e07f9
- 00b4ce2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4ce2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d0b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d0b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ce2c bytes 683e46f9
+ 00b4d0b0 bytes 687e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4def8aecc0fe2200c2ca18d8210da3f"></a>

### [`00b4ce60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce60.md) → [`00b4d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md) _ZN8firebase4util8iterator10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d114",
      "incomplete_value": true,
      "site": "00b4d114",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce90",
      "incomplete_value": true,
      "site": "00b4ce90",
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
            "const:c78:8"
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
      "definition_site": "00b4d0f8",
      "incomplete_value": true,
      "site": "00b4d0f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ce74",
      "incomplete_value": true,
      "site": "00b4ce74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d100",
      "incomplete_value": false,
      "site": "00b4d10c",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce7c",
      "incomplete_value": false,
      "site": "00b4ce88",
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
            "const:253:8"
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
      "00b4d0f4",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d100",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d114",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d0f4",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d100",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d114",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ce88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce60.md#insn-00b4ce88) · [`00b4ce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce60.md#insn-00b4ce90) · [`00b4ce70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ce60.md#insn-00b4ce70)
- 新版 [`00b4d10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d10c) · [`00b4d114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d114) · [`00b4d0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d0f4)

~~~diff
- 00b4ce88 ["INT_ADD", "register:40f0:8", ["const:b4ce88:8", "const:4:8"]]
- 00b4ce88 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d10c ["INT_ADD", "register:40f0:8", ["const:b4d10c:8", "const:4:8"]]
+ 00b4d10c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ce88 bytes 4a3c0494
+ 00b4d10c bytes 4d3c0494
- 00b4ce90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4ce90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d114 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d114 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ce90 bytes 603e06f9
+ 00b4d114 bytes 607e07f9
- 00b4ce70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c78:8"]]
- 00b4ce70 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d0f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
+ 00b4d0f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4ce70 bytes 683e46f9
+ 00b4d0f4 bytes 687e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cccd2cba3772a142d3aabdef094e16a8"></a>

### [`00b4ceb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ceb0.md) → [`00b4d134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md) _ZN8firebase4util8iterator15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d1bc",
      "incomplete_value": true,
      "site": "00b4d1bc",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf38",
      "incomplete_value": true,
      "site": "00b4cf38",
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
            "const:c80:8"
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
      "definition_site": "00b4d168",
      "incomplete_value": true,
      "site": "00b4d174",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ef8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cee4",
      "incomplete_value": true,
      "site": "00b4cef0",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:c78:8"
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
      "00b4d148",
      "READ",
      [
        "storage",
        "01126c80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d168",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d1bc",
      "WRITE",
      [
        "storage",
        "01126c80",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d148",
      "READ",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d168",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d1bc",
      "WRITE",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ceb0.md#insn-00b4cef0) · [`00b4cf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ceb0.md#insn-00b4cf38) · [`00b4cec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4ceb0.md#insn-00b4cec4)
- 新版 [`00b4d174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d174) · [`00b4d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d1bc) · [`00b4d148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d148)

~~~diff
- 00b4cef0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cef0 ["INT_ADD", "register:40f0:8", ["const:b4cef0:8", "const:4:8"]]
- 00b4cef0 ["CALLIND", null, ["register:0:8"]]
+ 00b4d174 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d174 ["INT_ADD", "register:40f0:8", ["const:b4d174:8", "const:4:8"]]
+ 00b4d174 ["CALLIND", null, ["register:0:8"]]
- 00b4cef0 bytes 00013fd6
+ 00b4d174 bytes 00013fd6
- 00b4cf38 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4cf38 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c80:8"]]
- 00b4cf38 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4d1bc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4d1bc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f00:8"]]
+ 00b4d1bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4cf38 bytes a0023239
+ 00b4d1bc bytes a0023c39
- 00b4cec4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c80:8"]]
- 00b4cec4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4cec4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4d148 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f00:8"]]
+ 00b4d148 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d148 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4cec4 bytes a8027239
+ 00b4d148 bytes a8027c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7cb7a0d7986dc990d308270fe4b4af8"></a>

### [`00b4cf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cf4c.md) → [`00b4d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md) _ZN8firebase4util8iterator12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4d20c",
      "incomplete_value": true,
      "site": "00b4d20c",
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
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf88",
      "incomplete_value": true,
      "site": "00b4cf88",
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
            "const:c80:8"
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
      "definition_site": "00b4d25c",
      "incomplete_value": true,
      "site": "00b4d25c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cfd8",
      "incomplete_value": true,
      "site": "00b4cfd8",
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
            "const:c78:8"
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
      "definition_site": "00b4d1e8",
      "incomplete_value": true,
      "site": "00b4d1e8",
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
      "definition_site": "00b4cf64",
      "incomplete_value": true,
      "site": "00b4cf64",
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
      "00b4d1e4",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d1f0",
      "READ",
      [
        "storage",
        "01126c80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d20c",
      "WRITE",
      [
        "storage",
        "01126c80",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d1e4",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d1f0",
      "READ",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d20c",
      "WRITE",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cf88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cf4c.md#insn-00b4cf88) · [`00b4cfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cf4c.md#insn-00b4cfd4) · [`00b4cfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cf4c.md#insn-00b4cfd8)
- 新版 [`00b4d20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d20c) · [`00b4d258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d258) · [`00b4d25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d25c)

~~~diff
- 00b4cf88 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4cf88 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4cf88 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c80:8"]]
- 00b4cf88 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4d20c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4d20c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4d20c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f00:8"]]
+ 00b4d20c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4cf88 bytes bf023239
+ 00b4d20c bytes bf023c39
- 00b4cfd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cfd4 ["INT_ADD", "register:40f0:8", ["const:b4cfd4:8", "const:4:8"]]
- 00b4cfd4 ["CALLIND", null, ["register:0:8"]]
+ 00b4d258 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d258 ["INT_ADD", "register:40f0:8", ["const:b4d258:8", "const:4:8"]]
+ 00b4d258 ["CALLIND", null, ["register:0:8"]]
- 00b4cfd4 bytes 00013fd6
+ 00b4d258 bytes 00013fd6
- 00b4cfd8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
- 00b4cfd8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4cfd8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4d25c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
+ 00b4d25c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4d25c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4cfd8 bytes 9f3e06f9
+ 00b4d25c bytes 9f7e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-caf635efa6b0e228f9754bf6a95680e8"></a>

### [`00b4cfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cfec.md) → [`00b4d270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md) _ZN8firebase4util8iterator14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d2b0",
      "incomplete_value": true,
      "site": "00b4d2b0",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d02c",
      "incomplete_value": true,
      "site": "00b4d02c",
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
            "const:c78:8"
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
      "definition_site": "00b4d28c",
      "incomplete_value": true,
      "site": "00b4d28c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d008",
      "incomplete_value": true,
      "site": "00b4d008",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d294",
      "incomplete_value": false,
      "site": "00b4d2a8",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d010",
      "incomplete_value": false,
      "site": "00b4d024",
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
            "const:253:8"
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
      "00b4d284",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d294",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d2b0",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d284",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d294",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d2b0",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cfec.md#insn-00b4d024) · [`00b4d02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cfec.md#insn-00b4d02c) · [`00b4d000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4c/00b4cfec.md#insn-00b4d000)
- 新版 [`00b4d2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d2a8) · [`00b4d2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d2b0) · [`00b4d284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d284)

~~~diff
- 00b4d024 ["INT_ADD", "register:40f0:8", ["const:b4d024:8", "const:4:8"]]
- 00b4d024 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d2a8 ["INT_ADD", "register:40f0:8", ["const:b4d2a8:8", "const:4:8"]]
+ 00b4d2a8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d024 bytes e33b0494
+ 00b4d2a8 bytes e63b0494
- 00b4d02c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
- 00b4d02c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d2b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
+ 00b4d2b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d02c bytes 803e06f9
+ 00b4d2b0 bytes 807e07f9
- 00b4d000 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
- 00b4d000 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d284 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
+ 00b4d284 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d000 bytes 813e46f9
+ 00b4d284 bytes 817e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd5e57077f060158329676e75e904a73"></a>

### [`00b4d05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d05c.md) → [`00b4d2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md) _ZN8firebase4util8iterator11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c600.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c890.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4d2fc",
      "incomplete_value": false,
      "site": "00b4d300",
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
      "definition_site": "00b4d078",
      "incomplete_value": false,
      "site": "00b4d07c",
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
      "definition_site": "00b4d30c",
      "incomplete_value": true,
      "site": "00b4d318",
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
      "definition_site": "00b4d088",
      "incomplete_value": true,
      "site": "00b4d094",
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
      "00b4d2fc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4d30c",
      "DATA",
      [
        "storage",
        "01126c88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d2fc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4d30c",
      "DATA",
      [
        "storage",
        "01126f08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d05c.md#insn-00b4d07c) · [`00b4d078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d05c.md#insn-00b4d078) · [`00b4d084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d05c.md#insn-00b4d084)
- 新版 [`00b4d300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d300) · [`00b4d2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d2fc) · [`00b4d308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d308)

~~~diff
- 00b4d07c ["INT_ADD", "register:40f0:8", ["const:b4d07c:8", "const:4:8"]]
- 00b4d07c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4d300 ["INT_ADD", "register:40f0:8", ["const:b4d300:8", "const:4:8"]]
+ 00b4d300 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d07c bytes 093c0494
+ 00b4d300 bytes 0c3c0494
- 00b4d078 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4d078 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d078 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d078 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d2fc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4d2fc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d2fc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d2fc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d078 bytes 008c1191
+ 00b4d2fc bytes 00600f91
- 00b4d084 ["COPY", "tmp:0:8", ["const:c88:8"]]
- 00b4d084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4d308 ["COPY", "tmp:0:8", ["const:f08:8"]]
+ 00b4d308 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d308 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d308 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d084 bytes 08213291
+ 00b4d308 bytes 08213c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f978231f5165b8977384226e9e290d02"></a>

### [`00b4d098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d098.md) → [`00b4d31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md) _ZN8firebase4util8iterator13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d35c",
      "incomplete_value": true,
      "site": "00b4d35c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d0d8",
      "incomplete_value": true,
      "site": "00b4d0d8",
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
            "const:c78:8"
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
      "definition_site": "00b4d338",
      "incomplete_value": true,
      "site": "00b4d338",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d0b4",
      "incomplete_value": true,
      "site": "00b4d0b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d340",
      "incomplete_value": false,
      "site": "00b4d354",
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
            "const:13b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d0bc",
      "incomplete_value": false,
      "site": "00b4d0d0",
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
            "const:253:8"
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
      "00b4d330",
      "READ",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d340",
      "PARAM",
      [
        "storage",
        "002a7253",
        null,
        "string"
      ]
    ],
    [
      "00b4d35c",
      "WRITE",
      [
        "storage",
        "01126c78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d330",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d340",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b4d35c",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d098.md#insn-00b4d0d0) · [`00b4d0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d098.md#insn-00b4d0d8) · [`00b4d0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d098.md#insn-00b4d0ac)
- 新版 [`00b4d354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d354) · [`00b4d35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d35c) · [`00b4d330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d330)

~~~diff
- 00b4d0d0 ["INT_ADD", "register:40f0:8", ["const:b4d0d0:8", "const:4:8"]]
- 00b4d0d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d354 ["INT_ADD", "register:40f0:8", ["const:b4d354:8", "const:4:8"]]
+ 00b4d354 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d0d0 bytes b83b0494
+ 00b4d354 bytes bb3b0494
- 00b4d0d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
- 00b4d0d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d35c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
+ 00b4d35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d0d8 bytes 803e06f9
+ 00b4d35c bytes 807e07f9
- 00b4d0ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
- 00b4d0ac ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d330 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
+ 00b4d330 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d0ac bytes 813e46f9
+ 00b4d330 bytes 817e47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-027b8037952593989cb55950db6f4db7"></a>

### [`00b4d108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d108.md) → [`00b4d38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md) _ZN8firebase4util8iterator10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d3a8",
      "incomplete_value": false,
      "site": "00b4d3ac",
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
      "definition_site": "00b4d124",
      "incomplete_value": false,
      "site": "00b4d128",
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
      "definition_site": "00b4d3b8",
      "incomplete_value": true,
      "site": "00b4d3c4",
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
      "definition_site": "00b4d134",
      "incomplete_value": true,
      "site": "00b4d140",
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
      "00b4d3a8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4d3b8",
      "DATA",
      [
        "storage",
        "01126c98",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d3a8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d3b8",
      "DATA",
      [
        "storage",
        "01126f18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d108.md#insn-00b4d128) · [`00b4d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d108.md#insn-00b4d124) · [`00b4d130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d108.md#insn-00b4d130)
- 新版 [`00b4d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3ac) · [`00b4d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3a8) · [`00b4d3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3b4)

~~~diff
- 00b4d128 ["INT_ADD", "register:40f0:8", ["const:b4d128:8", "const:4:8"]]
- 00b4d128 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4d3ac ["INT_ADD", "register:40f0:8", ["const:b4d3ac:8", "const:4:8"]]
+ 00b4d3ac ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d128 bytes de3b0494
+ 00b4d3ac bytes e13b0494
- 00b4d124 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4d124 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d124 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d124 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d3a8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4d3a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d3a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d3a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d124 bytes 00681891
+ 00b4d3a8 bytes 003c1691
- 00b4d130 ["COPY", "tmp:0:8", ["const:c98:8"]]
- 00b4d130 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d130 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d130 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4d3b4 ["COPY", "tmp:0:8", ["const:f18:8"]]
+ 00b4d3b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d3b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d3b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d130 bytes 08613291
+ 00b4d3b4 bytes 08613c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1311403afceac884b70e43cf9aa9897f"></a>

### [`00b4d144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d144.md) → [`00b4d3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md) _ZN8firebase4util4list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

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
      "definition_site": "00b4d3f4",
      "incomplete_value": true,
      "site": "00b4d3f4",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d170",
      "incomplete_value": true,
      "site": "00b4d170",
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
            "const:ca0:8"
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
      "definition_site": "00b4d3dc",
      "incomplete_value": true,
      "site": "00b4d3dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d158",
      "incomplete_value": true,
      "site": "00b4d158",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d158"
      ],
      [
        "FALL_THROUGH",
        "00b4d3dc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d3dc",
      "incomplete_value": true,
      "site": "00b4d3f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d158",
      "incomplete_value": true,
      "site": "00b4d170",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d3d8",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d3f4",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d3d8",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d3f4",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d144.md#insn-00b4d170) · [`00b4d154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d144.md#insn-00b4d154) · [`00b4d168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d144.md#insn-00b4d168)
- 新版 [`00b4d3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3f4) · [`00b4d3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3d8) · [`00b4d3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3ec)

~~~diff
- 00b4d170 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d170 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d3f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d3f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d170 bytes 605206f9
+ 00b4d3f4 bytes 609207f9
- 00b4d154 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d154 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d3d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d3d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d154 bytes 685246f9
+ 00b4d3d8 bytes 689247f9
- 00b4d168 ["INT_ADD", "register:40f0:8", ["const:b4d168:8", "const:4:8"]]
- 00b4d168 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d3ec ["INT_ADD", "register:40f0:8", ["const:b4d3ec:8", "const:4:8"]]
+ 00b4d3ec ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d168 bytes 923b0494
+ 00b4d3ec bytes 953b0494
~~~


<a id="compare-5e3520ee9e6a8caea28aad8c3d2fd1e4"></a>

### [`00b4d184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d184.md) → [`00b4d408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md) _ZN8firebase4util4list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4d434",
      "incomplete_value": true,
      "site": "00b4d434",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d1b0",
      "incomplete_value": true,
      "site": "00b4d1b0",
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
            "const:ca0:8"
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
      "definition_site": "00b4d41c",
      "incomplete_value": true,
      "site": "00b4d41c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d198",
      "incomplete_value": true,
      "site": "00b4d198",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d198"
      ],
      [
        "FALL_THROUGH",
        "00b4d41c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d41c",
      "incomplete_value": true,
      "site": "00b4d434",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d198",
      "incomplete_value": true,
      "site": "00b4d1b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d418",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d434",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d418",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d434",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d184.md#insn-00b4d1b0) · [`00b4d194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d184.md#insn-00b4d194) · [`00b4d1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d184.md#insn-00b4d1a8)
- 新版 [`00b4d434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d434) · [`00b4d418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d418) · [`00b4d42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d42c)

~~~diff
- 00b4d1b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d1b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d434 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d1b0 bytes 605206f9
+ 00b4d434 bytes 609207f9
- 00b4d194 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d194 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d418 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d418 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d194 bytes 685246f9
+ 00b4d418 bytes 689247f9
- 00b4d1a8 ["INT_ADD", "register:40f0:8", ["const:b4d1a8:8", "const:4:8"]]
- 00b4d1a8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d42c ["INT_ADD", "register:40f0:8", ["const:b4d42c:8", "const:4:8"]]
+ 00b4d42c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d1a8 bytes 823b0494
+ 00b4d42c bytes 853b0494
~~~


<a id="compare-e2d96ea32db37cd0d410f7ba929dff78"></a>

### [`00b4d1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d1c4.md) → [`00b4d448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md) _ZN8firebase4util4list10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4d478",
      "incomplete_value": true,
      "site": "00b4d478",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d1f4",
      "incomplete_value": true,
      "site": "00b4d1f4",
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
            "const:ca0:8"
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
      "definition_site": "00b4d45c",
      "incomplete_value": true,
      "site": "00b4d45c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d1d8",
      "incomplete_value": true,
      "site": "00b4d1d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d1d8"
      ],
      [
        "FALL_THROUGH",
        "00b4d45c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d45c",
      "incomplete_value": true,
      "site": "00b4d478",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d1d8",
      "incomplete_value": true,
      "site": "00b4d1f4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d458",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d478",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d458",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d478",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d1c4.md#insn-00b4d1f4) · [`00b4d1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d1c4.md#insn-00b4d1d4) · [`00b4d1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d1c4.md#insn-00b4d1ec)
- 新版 [`00b4d478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d478) · [`00b4d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d458) · [`00b4d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d470)

~~~diff
- 00b4d1f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d1f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d478 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d478 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d1f4 bytes 605206f9
+ 00b4d478 bytes 609207f9
- 00b4d1d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d1d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d458 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d458 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d1d4 bytes 685246f9
+ 00b4d458 bytes 689247f9
- 00b4d1ec ["INT_ADD", "register:40f0:8", ["const:b4d1ec:8", "const:4:8"]]
- 00b4d1ec ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d470 ["INT_ADD", "register:40f0:8", ["const:b4d470:8", "const:4:8"]]
+ 00b4d470 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d1ec bytes 713b0494
+ 00b4d470 bytes 743b0494
~~~


<a id="compare-28a2798dd1d3373fefc1538944f2182f"></a>

### [`00b4d208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d208.md) → [`00b4d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md) _ZN8firebase4util4list10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d4bc",
      "incomplete_value": true,
      "site": "00b4d4bc",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d238",
      "incomplete_value": true,
      "site": "00b4d238",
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
            "const:ca0:8"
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
      "definition_site": "00b4d4a0",
      "incomplete_value": true,
      "site": "00b4d4a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d21c",
      "incomplete_value": true,
      "site": "00b4d21c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d21c"
      ],
      [
        "FALL_THROUGH",
        "00b4d4a0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d4a0",
      "incomplete_value": true,
      "site": "00b4d4bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d21c",
      "incomplete_value": true,
      "site": "00b4d238",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d49c",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d4bc",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d49c",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d4bc",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d208.md#insn-00b4d238) · [`00b4d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d208.md#insn-00b4d218) · [`00b4d230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d208.md#insn-00b4d230)
- 新版 [`00b4d4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d4bc) · [`00b4d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d49c) · [`00b4d4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d4b4)

~~~diff
- 00b4d238 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d238 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d4bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d238 bytes 605206f9
+ 00b4d4bc bytes 609207f9
- 00b4d218 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ca0:8"]]
- 00b4d218 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d49c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
+ 00b4d49c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d218 bytes 685246f9
+ 00b4d49c bytes 689247f9
- 00b4d230 ["INT_ADD", "register:40f0:8", ["const:b4d230:8", "const:4:8"]]
- 00b4d230 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d4b4 ["INT_ADD", "register:40f0:8", ["const:b4d4b4:8", "const:4:8"]]
+ 00b4d4b4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d230 bytes 603b0494
+ 00b4d4b4 bytes 633b0494
~~~


<a id="compare-3a4d1f3e24250ba41f672d6b6be7aea2"></a>

### [`00b4d24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d24c.md) → [`00b4d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4d0.md) _ZN8firebase4util4list8GetClassEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": null,
    "old": {
      "definition_site": "00b4d250",
      "incomplete_value": true,
      "site": "00b4d254",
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:ca0:8"
              ]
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
      "unmatched:00b4d250",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d4d4",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d24c.md#insn-00b4d250)
- 新版 [`00b4d4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4d0.md#insn-00b4d4d4)

~~~diff
- 00b4d250 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
- 00b4d250 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d250 bytes 005146f9
+ 00b4d4d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f20:8"]]
+ 00b4d4d4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d4d4 bytes 009147f9
~~~


<a id="compare-c3866b3573d1942d8d5c3445a02f5d3d"></a>

### [`00b4d258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d258.md) → [`00b4d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4dc.md) _ZN8firebase4util4list15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 71.43% / 新版 62.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d258"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d25c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d25c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d258",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4d25c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4d260",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d4dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b4d4e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b4d4e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d258.md#insn-00b4d258) · [`00b4d25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d258.md#insn-00b4d25c) · [`00b4d260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d258.md#insn-00b4d260)

~~~diff
- 00b4d258 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b4d258 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4d258 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4d258 bytes f50f1df8
- 00b4d25c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4d25c ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4d25c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4d25c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4d25c bytes f44f01a9
- 00b4d260 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4d260 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4d260 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4d260 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4d260 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-519b9df49900db9c952ae5e4c880f3eb"></a>

### [`00b4d2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d2f4.md) → [`00b4d578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md) _ZN8firebase4util4list12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4d5b4",
      "incomplete_value": true,
      "site": "00b4d5b4",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d330",
      "incomplete_value": true,
      "site": "00b4d330",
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
            "const:ca8:8"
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
      "definition_site": "00b4d604",
      "incomplete_value": true,
      "site": "00b4d604",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d380",
      "incomplete_value": true,
      "site": "00b4d380",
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
            "const:ca0:8"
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
      "definition_site": "00b4d590",
      "incomplete_value": true,
      "site": "00b4d590",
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
      "definition_site": "00b4d30c",
      "incomplete_value": true,
      "site": "00b4d30c",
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
      "00b4d58c",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d598",
      "READ",
      [
        "storage",
        "01126ca8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d5b4",
      "WRITE",
      [
        "storage",
        "01126ca8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d58c",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d598",
      "READ",
      [
        "storage",
        "01126f28",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d5b4",
      "WRITE",
      [
        "storage",
        "01126f28",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d2f4.md#insn-00b4d330) · [`00b4d37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d2f4.md#insn-00b4d37c) · [`00b4d380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d2f4.md#insn-00b4d380)
- 新版 [`00b4d5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d5b4) · [`00b4d600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d600) · [`00b4d604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d604)

~~~diff
- 00b4d330 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4d330 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4d330 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ca8:8"]]
- 00b4d330 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4d5b4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4d5b4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4d5b4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f28:8"]]
+ 00b4d5b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4d330 bytes bfa23239
+ 00b4d5b4 bytes bfa23c39
- 00b4d37c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d37c ["INT_ADD", "register:40f0:8", ["const:b4d37c:8", "const:4:8"]]
- 00b4d37c ["CALLIND", null, ["register:0:8"]]
+ 00b4d600 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d600 ["INT_ADD", "register:40f0:8", ["const:b4d600:8", "const:4:8"]]
+ 00b4d600 ["CALLIND", null, ["register:0:8"]]
- 00b4d37c bytes 00013fd6
+ 00b4d600 bytes 00013fd6
- 00b4d380 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca0:8"]]
- 00b4d380 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4d380 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4d604 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
+ 00b4d604 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4d604 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4d380 bytes 9f5206f9
+ 00b4d604 bytes 9f9207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b90a3771ecf77666e17f0017331ec50"></a>

### [`00b4d394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d394.md) → [`00b4d618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md) _ZN8firebase4util4list14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d658",
      "incomplete_value": true,
      "site": "00b4d658",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d3d4",
      "incomplete_value": true,
      "site": "00b4d3d4",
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
            "const:ca0:8"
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
      "definition_site": "00b4d634",
      "incomplete_value": true,
      "site": "00b4d634",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d3b0",
      "incomplete_value": true,
      "site": "00b4d3b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d3b0"
      ],
      [
        "FALL_THROUGH",
        "00b4d634"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d634",
      "incomplete_value": true,
      "site": "00b4d658",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d3b0",
      "incomplete_value": true,
      "site": "00b4d3d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d62c",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d658",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d66c",
      "PARAM",
      [
        "storage",
        "00c91080",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b4d62c",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d658",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d66c",
      "PARAM",
      [
        "storage",
        "00c91310",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d394.md#insn-00b4d3d4) · [`00b4d3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d394.md#insn-00b4d3a8) · [`00b4d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d394.md#insn-00b4d3cc)
- 新版 [`00b4d658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d658) · [`00b4d62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d62c) · [`00b4d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d650)

~~~diff
- 00b4d3d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca0:8"]]
- 00b4d3d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d658 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
+ 00b4d658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d3d4 bytes 805206f9
+ 00b4d658 bytes 809207f9
- 00b4d3a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca0:8"]]
- 00b4d3a8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d62c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
+ 00b4d62c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d3a8 bytes 815246f9
+ 00b4d62c bytes 819247f9
- 00b4d3cc ["INT_ADD", "register:40f0:8", ["const:b4d3cc:8", "const:4:8"]]
- 00b4d3cc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d650 ["INT_ADD", "register:40f0:8", ["const:b4d650:8", "const:4:8"]]
+ 00b4d650 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d3cc bytes f93a0494
+ 00b4d650 bytes fc3a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47047fdbb7df6b362126f7d6a6086a40"></a>

### [`00b4d404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d404.md) → [`00b4d688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md) _ZN8firebase4util4list11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5c0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c850.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4d6a4",
      "incomplete_value": false,
      "site": "00b4d6a8",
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
      "definition_site": "00b4d420",
      "incomplete_value": false,
      "site": "00b4d424",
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
      "definition_site": "00b4d6b4",
      "incomplete_value": true,
      "site": "00b4d6c0",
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
      "definition_site": "00b4d430",
      "incomplete_value": true,
      "site": "00b4d43c",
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
      "00b4d6a4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4d6b4",
      "DATA",
      [
        "storage",
        "01126cb0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d6a4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4d6b4",
      "DATA",
      [
        "storage",
        "01126f30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d404.md#insn-00b4d424) · [`00b4d420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d404.md#insn-00b4d420) · [`00b4d42c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d404.md#insn-00b4d42c)
- 新版 [`00b4d6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md#insn-00b4d6a8) · [`00b4d6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md#insn-00b4d6a4) · [`00b4d6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d688.md#insn-00b4d6b0)

~~~diff
- 00b4d424 ["INT_ADD", "register:40f0:8", ["const:b4d424:8", "const:4:8"]]
- 00b4d424 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4d6a8 ["INT_ADD", "register:40f0:8", ["const:b4d6a8:8", "const:4:8"]]
+ 00b4d6a8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d424 bytes 1f3b0494
+ 00b4d6a8 bytes 223b0494
- 00b4d420 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4d420 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d420 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d420 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d6a4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4d6a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d6a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d6a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d420 bytes 008c1191
+ 00b4d6a4 bytes 00600f91
- 00b4d42c ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 00b4d42c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d42c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d42c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4d6b0 ["COPY", "tmp:0:8", ["const:f30:8"]]
+ 00b4d6b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d6b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d6b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d42c bytes 08c13291
+ 00b4d6b0 bytes 08c13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d251134ce67fda39d6891c7869106b61"></a>

### [`00b4d440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d440.md) → [`00b4d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md) _ZN8firebase4util4list13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d704",
      "incomplete_value": true,
      "site": "00b4d704",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d480",
      "incomplete_value": true,
      "site": "00b4d480",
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
            "const:ca0:8"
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
      "definition_site": "00b4d6e0",
      "incomplete_value": true,
      "site": "00b4d6e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d45c",
      "incomplete_value": true,
      "site": "00b4d45c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4d45c"
      ],
      [
        "FALL_THROUGH",
        "00b4d6e0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4d6e0",
      "incomplete_value": true,
      "site": "00b4d704",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d45c",
      "incomplete_value": true,
      "site": "00b4d480",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d6d8",
      "READ",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d704",
      "WRITE",
      [
        "storage",
        "01126ca0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d71c",
      "PARAM",
      [
        "storage",
        "01126cc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d6d8",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d704",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d71c",
      "PARAM",
      [
        "storage",
        "01126f48",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d440.md#insn-00b4d480) · [`00b4d454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d440.md#insn-00b4d454) · [`00b4d478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d440.md#insn-00b4d478)
- 新版 [`00b4d704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d704) · [`00b4d6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d6d8) · [`00b4d6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d6fc)

~~~diff
- 00b4d480 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca0:8"]]
- 00b4d480 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d704 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
+ 00b4d704 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d480 bytes 805206f9
+ 00b4d704 bytes 809207f9
- 00b4d454 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca0:8"]]
- 00b4d454 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d6d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
+ 00b4d6d8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d454 bytes 815246f9
+ 00b4d6d8 bytes 819247f9
- 00b4d478 ["INT_ADD", "register:40f0:8", ["const:b4d478:8", "const:4:8"]]
- 00b4d478 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d6fc ["INT_ADD", "register:40f0:8", ["const:b4d6fc:8", "const:4:8"]]
+ 00b4d6fc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d478 bytes ce3a0494
+ 00b4d6fc bytes d13a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b4dd9a0ee0cc23b50819abc5ca51a92"></a>

### [`00b4d4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4b0.md) → [`00b4d734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md) _ZN8firebase4util4list10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4d750",
      "incomplete_value": false,
      "site": "00b4d754",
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
      "definition_site": "00b4d4cc",
      "incomplete_value": false,
      "site": "00b4d4d0",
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
      "definition_site": "00b4d760",
      "incomplete_value": true,
      "site": "00b4d76c",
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
      "definition_site": "00b4d4dc",
      "incomplete_value": true,
      "site": "00b4d4e8",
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
      "00b4d750",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4d760",
      "DATA",
      [
        "storage",
        "01126cc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4d750",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4d760",
      "DATA",
      [
        "storage",
        "01126f48",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4b0.md#insn-00b4d4d0) · [`00b4d4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4b0.md#insn-00b4d4cc) · [`00b4d4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4b0.md#insn-00b4d4d8)
- 新版 [`00b4d754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d754) · [`00b4d750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d750) · [`00b4d75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d75c)

~~~diff
- 00b4d4d0 ["INT_ADD", "register:40f0:8", ["const:b4d4d0:8", "const:4:8"]]
- 00b4d4d0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4d754 ["INT_ADD", "register:40f0:8", ["const:b4d754:8", "const:4:8"]]
+ 00b4d754 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d4d0 bytes f43a0494
+ 00b4d754 bytes f73a0494
- 00b4d4cc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4d4cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d4cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d4cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4d750 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4d750 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d750 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4d750 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d4cc bytes 00681891
+ 00b4d750 bytes 003c1691
- 00b4d4d8 ["COPY", "tmp:0:8", ["const:cc8:8"]]
- 00b4d4d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d4d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d4d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4d75c ["COPY", "tmp:0:8", ["const:f48:8"]]
+ 00b4d75c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d75c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4d75c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d4d8 bytes 08213391
+ 00b4d75c bytes 08213d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db200d8cb34896577434688d5a296780"></a>

### [`00b4d4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4ec.md) → [`00b4d770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md) _ZN8firebase4util10long_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d79c",
      "incomplete_value": true,
      "site": "00b4d79c",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d518",
      "incomplete_value": true,
      "site": "00b4d518",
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
            "const:cd0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d500"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4d784"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d4fc",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d500",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d7a0"
      ]
    ],
    [
      "00b4d790",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d780",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d784",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d7a0"
      ]
    ],
    [
      "00b4d790",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4ec.md#insn-00b4d500) · [`00b4d510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4ec.md#insn-00b4d510) · [`00b4d518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d4ec.md#insn-00b4d518)
- 新版 [`00b4d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md#insn-00b4d794) · [`00b4d79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d770.md#insn-00b4d79c)

~~~diff
- 00b4d500 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d500 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d500 bytes e80000b5
- 00b4d510 ["INT_ADD", "register:40f0:8", ["const:b4d510:8", "const:4:8"]]
- 00b4d510 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d794 ["INT_ADD", "register:40f0:8", ["const:b4d794:8", "const:4:8"]]
+ 00b4d794 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d510 bytes a83a0494
+ 00b4d794 bytes ab3a0494
- 00b4d518 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d518 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d79c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d79c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d518 bytes 606a06f9
+ 00b4d79c bytes 60aa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d0c04673f1473f0fea17178bcd415e2"></a>

### [`00b4d52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d52c.md) → [`00b4d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md) _ZN8firebase4util10long_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d7dc",
      "incomplete_value": true,
      "site": "00b4d7dc",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d558",
      "incomplete_value": true,
      "site": "00b4d558",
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
            "const:cd0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d540"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4d7c4"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d53c",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d540",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d7e0"
      ]
    ],
    [
      "00b4d7cc",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4d7c0",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d7c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4d7e0"
      ]
    ],
    [
      "00b4d7cc",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d52c.md#insn-00b4d540) · [`00b4d550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d52c.md#insn-00b4d550) · [`00b4d558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d52c.md#insn-00b4d558)
- 新版 [`00b4d7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md#insn-00b4d7d4) · [`00b4d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md#insn-00b4d7dc)

~~~diff
- 00b4d540 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d540 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d540 bytes e80000b5
- 00b4d550 ["INT_ADD", "register:40f0:8", ["const:b4d550:8", "const:4:8"]]
- 00b4d550 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d7d4 ["INT_ADD", "register:40f0:8", ["const:b4d7d4:8", "const:4:8"]]
+ 00b4d7d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d550 bytes 983a0494
+ 00b4d7d4 bytes 9b3a0494
- 00b4d558 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d7dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d7dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d558 bytes 606a06f9
+ 00b4d7dc bytes 60aa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae4dfb4907449a9496b00cadabed7fd5"></a>

### [`00b4d56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d56c.md) → [`00b4d7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md) _ZN8firebase4util10long_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4d820",
      "incomplete_value": true,
      "site": "00b4d820",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d59c",
      "incomplete_value": true,
      "site": "00b4d59c",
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
            "const:cd0:8"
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
      "definition_site": "00b4d804",
      "incomplete_value": true,
      "site": "00b4d804",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d580",
      "incomplete_value": true,
      "site": "00b4d580",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d810",
      "incomplete_value": false,
      "site": "00b4d818",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:a93:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d58c",
      "incomplete_value": false,
      "site": "00b4d594",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:b27:8"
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
      "00b4d800",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d810",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ],
    [
      "00b4d820",
      "WRITE",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d800",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d810",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b4d820",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d56c.md#insn-00b4d594) · [`00b4d59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d56c.md#insn-00b4d59c) · [`00b4d57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d56c.md#insn-00b4d57c)
- 新版 [`00b4d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d818) · [`00b4d820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d820) · [`00b4d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d800)

~~~diff
- 00b4d594 ["INT_ADD", "register:40f0:8", ["const:b4d594:8", "const:4:8"]]
- 00b4d594 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d818 ["INT_ADD", "register:40f0:8", ["const:b4d818:8", "const:4:8"]]
+ 00b4d818 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d594 bytes 873a0494
+ 00b4d818 bytes 8a3a0494
- 00b4d59c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d59c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d820 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d59c bytes 606a06f9
+ 00b4d820 bytes 60aa07f9
- 00b4d57c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d57c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d800 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d800 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d57c bytes 686a46f9
+ 00b4d800 bytes 68aa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8050a3d6e1927591543c4ad9b7f6ee9"></a>

### [`00b4d5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d5b0.md) → [`00b4d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md) _ZN8firebase4util10long_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4d864",
      "incomplete_value": true,
      "site": "00b4d864",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d5e0",
      "incomplete_value": true,
      "site": "00b4d5e0",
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
            "const:cd0:8"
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
      "definition_site": "00b4d848",
      "incomplete_value": true,
      "site": "00b4d848",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d5c4",
      "incomplete_value": true,
      "site": "00b4d5c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d850",
      "incomplete_value": false,
      "site": "00b4d85c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:a93:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d5cc",
      "incomplete_value": false,
      "site": "00b4d5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:b27:8"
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
      "00b4d844",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d850",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ],
    [
      "00b4d864",
      "WRITE",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d844",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d850",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b4d864",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d5b0.md#insn-00b4d5d8) · [`00b4d5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d5b0.md#insn-00b4d5e0) · [`00b4d5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d5b0.md#insn-00b4d5c0)
- 新版 [`00b4d85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d85c) · [`00b4d864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d864) · [`00b4d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d844)

~~~diff
- 00b4d5d8 ["INT_ADD", "register:40f0:8", ["const:b4d5d8:8", "const:4:8"]]
- 00b4d5d8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d85c ["INT_ADD", "register:40f0:8", ["const:b4d85c:8", "const:4:8"]]
+ 00b4d85c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d5d8 bytes 763a0494
+ 00b4d85c bytes 793a0494
- 00b4d5e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d5e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4d864 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d864 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d5e0 bytes 606a06f9
+ 00b4d864 bytes 60aa07f9
- 00b4d5c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cd0:8"]]
- 00b4d5c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d844 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
+ 00b4d844 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d5c0 bytes 686a46f9
+ 00b4d844 bytes 68aa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c113c676ac19838c2bf7af111639d4f"></a>

### [`00b4d600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d600.md) → [`00b4d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md) _ZN8firebase4util10long_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4d90c",
      "incomplete_value": true,
      "site": "00b4d90c",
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
            "const:f58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d688",
      "incomplete_value": true,
      "site": "00b4d688",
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
            "const:cd8:8"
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
      "definition_site": "00b4d8b8",
      "incomplete_value": true,
      "site": "00b4d8c4",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:f50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d634",
      "incomplete_value": true,
      "site": "00b4d640",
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
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:cd0:8"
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
      "00b4d898",
      "READ",
      [
        "storage",
        "01126cd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d8b8",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d90c",
      "WRITE",
      [
        "storage",
        "01126cd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d898",
      "READ",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d8b8",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d90c",
      "WRITE",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d600.md#insn-00b4d640) · [`00b4d688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d600.md#insn-00b4d688) · [`00b4d614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d600.md#insn-00b4d614)
- 新版 [`00b4d8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d8c4) · [`00b4d90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d90c) · [`00b4d898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d898)

~~~diff
- 00b4d640 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d640 ["INT_ADD", "register:40f0:8", ["const:b4d640:8", "const:4:8"]]
- 00b4d640 ["CALLIND", null, ["register:0:8"]]
+ 00b4d8c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d8c4 ["INT_ADD", "register:40f0:8", ["const:b4d8c4:8", "const:4:8"]]
+ 00b4d8c4 ["CALLIND", null, ["register:0:8"]]
- 00b4d640 bytes 00013fd6
+ 00b4d8c4 bytes 00013fd6
- 00b4d688 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4d688 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cd8:8"]]
- 00b4d688 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4d90c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4d90c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f58:8"]]
+ 00b4d90c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4d688 bytes a0623339
+ 00b4d90c bytes a0623d39
- 00b4d614 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cd8:8"]]
- 00b4d614 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4d614 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4d898 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f58:8"]]
+ 00b4d898 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4d898 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4d614 bytes a8627339
+ 00b4d898 bytes a8627d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cf7c218d41d902200c42e9623d0199e"></a>

### [`00b4d69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d69c.md) → [`00b4d920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md) _ZN8firebase4util10long_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "00b4d95c",
      "incomplete_value": true,
      "site": "00b4d95c",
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
            "const:f58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d6d8",
      "incomplete_value": true,
      "site": "00b4d6d8",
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
            "const:cd8:8"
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
      "definition_site": "00b4d9ac",
      "incomplete_value": true,
      "site": "00b4d9ac",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d728",
      "incomplete_value": true,
      "site": "00b4d728",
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
            "const:cd0:8"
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
      "definition_site": "00b4d938",
      "incomplete_value": true,
      "site": "00b4d938",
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
      "definition_site": "00b4d6b4",
      "incomplete_value": true,
      "site": "00b4d6b4",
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
      "00b4d934",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d940",
      "READ",
      [
        "storage",
        "01126cd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d95c",
      "WRITE",
      [
        "storage",
        "01126cd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4d934",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d940",
      "READ",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4d95c",
      "WRITE",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d69c.md#insn-00b4d6d8) · [`00b4d724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d69c.md#insn-00b4d724) · [`00b4d728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d69c.md#insn-00b4d728)
- 新版 [`00b4d95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d95c) · [`00b4d9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d9a8) · [`00b4d9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d9ac)

~~~diff
- 00b4d6d8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4d6d8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4d6d8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cd8:8"]]
- 00b4d6d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4d95c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4d95c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4d95c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f58:8"]]
+ 00b4d95c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4d6d8 bytes bf623339
+ 00b4d95c bytes bf623d39
- 00b4d724 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d724 ["INT_ADD", "register:40f0:8", ["const:b4d724:8", "const:4:8"]]
- 00b4d724 ["CALLIND", null, ["register:0:8"]]
+ 00b4d9a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4d9a8 ["INT_ADD", "register:40f0:8", ["const:b4d9a8:8", "const:4:8"]]
+ 00b4d9a8 ["CALLIND", null, ["register:0:8"]]
- 00b4d724 bytes 00013fd6
+ 00b4d9a8 bytes 00013fd6
- 00b4d728 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cd0:8"]]
- 00b4d728 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4d728 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4d9ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
+ 00b4d9ac ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4d9ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4d728 bytes 9f6a06f9
+ 00b4d9ac bytes 9faa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a22c8eec99d2b3befa97fd05dc21df5"></a>

### [`00b4d73c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d73c.md) → [`00b4d9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md) _ZN8firebase4util10long_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d77c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4da00"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4d9dc",
      "incomplete_value": true,
      "site": "00b4d9dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4d758",
      "incomplete_value": true,
      "site": "00b4d758",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4d9d4",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d9e4",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4d77c",
      "WRITE",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4d9d4",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4d9e4",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b4da00",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d73c.md#insn-00b4d774) · [`00b4d77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d73c.md#insn-00b4d77c)
- 新版 [`00b4d9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md#insn-00b4d9f8) · [`00b4da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md#insn-00b4da00)

~~~diff
- 00b4d774 ["INT_ADD", "register:40f0:8", ["const:b4d774:8", "const:4:8"]]
- 00b4d774 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4d9f8 ["INT_ADD", "register:40f0:8", ["const:b4d9f8:8", "const:4:8"]]
+ 00b4d9f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d774 bytes 0f3a0494
+ 00b4d9f8 bytes 123a0494
- 00b4d77c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cd0:8"]]
- 00b4d77c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d77c bytes 806a06f9
+ 00b4da00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
+ 00b4da00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4da00 bytes 80aa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

