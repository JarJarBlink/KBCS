# v16.0.3 → v16.0.4 · 最優先の変更候補 (74)

[一覧の目次](README.md)

<a id="compare-97235ed8689bbace65380afcf22707cf"></a>

### [`00b4d7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7ac.md) → [`00b4da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md) _ZN8firebase4util10long_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c310.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c5a0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4da4c",
      "incomplete_value": false,
      "site": "00b4da50",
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
      "definition_site": "00b4d7c8",
      "incomplete_value": false,
      "site": "00b4d7cc",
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
      "definition_site": "00b4da5c",
      "incomplete_value": true,
      "site": "00b4da68",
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
      "definition_site": "00b4d7d8",
      "incomplete_value": true,
      "site": "00b4d7e4",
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
      "00b4da4c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4da5c",
      "DATA",
      [
        "storage",
        "01126ce0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4da4c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4da5c",
      "DATA",
      [
        "storage",
        "01126f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7ac.md#insn-00b4d7cc) · [`00b4d7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7ac.md#insn-00b4d7c8) · [`00b4d7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7ac.md#insn-00b4d7d4)
- 新版 [`00b4da50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md#insn-00b4da50) · [`00b4da4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md#insn-00b4da4c) · [`00b4da58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da30.md#insn-00b4da58)

~~~diff
- 00b4d7cc ["INT_ADD", "register:40f0:8", ["const:b4d7cc:8", "const:4:8"]]
- 00b4d7cc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4da50 ["INT_ADD", "register:40f0:8", ["const:b4da50:8", "const:4:8"]]
+ 00b4da50 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d7cc bytes 353a0494
+ 00b4da50 bytes 383a0494
- 00b4d7c8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4d7c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d7c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d7c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4da4c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4da4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4da4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4da4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d7c8 bytes 008c1191
+ 00b4da4c bytes 00600f91
- 00b4d7d4 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 00b4d7d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d7d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d7d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4da58 ["COPY", "tmp:0:8", ["const:f60:8"]]
+ 00b4da58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4da58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4da58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d7d4 bytes 08813391
+ 00b4da58 bytes 08813d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-067e4862de503b395ba6bc374ef4c7cc"></a>

### [`00b4d7e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7e8.md) → [`00b4da6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md) _ZN8firebase4util10long_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4daac",
      "incomplete_value": true,
      "site": "00b4daac",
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
      "definition_site": "00b4d828",
      "incomplete_value": true,
      "site": "00b4d828",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4da88",
      "incomplete_value": true,
      "site": "00b4da88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4da90",
      "incomplete_value": false,
      "site": "00b4daa4",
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
      "definition_site": "00b4d80c",
      "incomplete_value": false,
      "site": "00b4d820",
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
      "00b4da80",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4da90",
      "PARAM",
      [
        "storage",
        "002b8b27",
        null,
        "string"
      ]
    ],
    [
      "00b4daac",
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
      "00b4da80",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4da90",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b4daac",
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

- 旧版 [`00b4d820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7e8.md#insn-00b4d820) · [`00b4d828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7e8.md#insn-00b4d828) · [`00b4d7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d7e8.md#insn-00b4d7fc)
- 新版 [`00b4daa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4daa4) · [`00b4daac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4daac) · [`00b4da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4da80)

~~~diff
- 00b4d820 ["INT_ADD", "register:40f0:8", ["const:b4d820:8", "const:4:8"]]
- 00b4d820 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4daa4 ["INT_ADD", "register:40f0:8", ["const:b4daa4:8", "const:4:8"]]
+ 00b4daa4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d820 bytes e4390494
+ 00b4daa4 bytes e7390494
- 00b4d828 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cd0:8"]]
- 00b4d828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4daac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
+ 00b4daac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d828 bytes 806a06f9
+ 00b4daac bytes 80aa07f9
- 00b4d7fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cd0:8"]]
- 00b4d7fc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4da80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
+ 00b4da80 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d7fc bytes 816a46f9
+ 00b4da80 bytes 81aa47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf0377b1a06be0465fdf5fccc1e48e60"></a>

### [`00b4d858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d858.md) → [`00b4dadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md) _ZN8firebase4util10long_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4daf8",
      "incomplete_value": false,
      "site": "00b4dafc",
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
      "definition_site": "00b4d874",
      "incomplete_value": false,
      "site": "00b4d878",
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
      "definition_site": "00b4db08",
      "incomplete_value": true,
      "site": "00b4db14",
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
      "definition_site": "00b4d884",
      "incomplete_value": true,
      "site": "00b4d890",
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
      "00b4daf8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4db08",
      "DATA",
      [
        "storage",
        "01126cf0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4daf8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4db08",
      "DATA",
      [
        "storage",
        "01126f70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d858.md#insn-00b4d878) · [`00b4d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d858.md#insn-00b4d874) · [`00b4d880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d858.md#insn-00b4d880)
- 新版 [`00b4dafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4dafc) · [`00b4daf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4daf8) · [`00b4db04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4db04)

~~~diff
- 00b4d878 ["INT_ADD", "register:40f0:8", ["const:b4d878:8", "const:4:8"]]
- 00b4d878 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4dafc ["INT_ADD", "register:40f0:8", ["const:b4dafc:8", "const:4:8"]]
+ 00b4dafc ["CALL", null, ["callee:00c5c330:8"]]
- 00b4d878 bytes 0a3a0494
+ 00b4dafc bytes 0d3a0494
- 00b4d874 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4d874 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d874 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d874 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4daf8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4daf8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4daf8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4daf8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d874 bytes 00681891
+ 00b4daf8 bytes 003c1691
- 00b4d880 ["COPY", "tmp:0:8", ["const:cf0:8"]]
- 00b4d880 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d880 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4d880 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4db04 ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 00b4db04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4db04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4db04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4d880 bytes 08c13391
+ 00b4db04 bytes 08c13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3b75fdf911f9fd537ad0344b451642f"></a>

### [`00b4d894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d894.md) → [`00b4db18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md) _ZN8firebase4util3map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b4db44",
      "incomplete_value": true,
      "site": "00b4db44",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d8c0",
      "incomplete_value": true,
      "site": "00b4d8c0",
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
            "const:cf8:8"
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
      "definition_site": "00b4db2c",
      "incomplete_value": true,
      "site": "00b4db2c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d8a8",
      "incomplete_value": true,
      "site": "00b4d8a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4db38",
      "incomplete_value": false,
      "site": "00b4db3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:5ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d8b4",
      "incomplete_value": false,
      "site": "00b4d8b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:655:8"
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
      "00b4db28",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4db38",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "00b4db44",
      "WRITE",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4db28",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4db38",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4db44",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d894.md#insn-00b4d8b8) · [`00b4d8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d894.md#insn-00b4d8c0) · [`00b4d8a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d894.md#insn-00b4d8a4)
- 新版 [`00b4db3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db3c) · [`00b4db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db44) · [`00b4db28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db28)

~~~diff
- 00b4d8b8 ["INT_ADD", "register:40f0:8", ["const:b4d8b8:8", "const:4:8"]]
- 00b4d8b8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4db3c ["INT_ADD", "register:40f0:8", ["const:b4db3c:8", "const:4:8"]]
+ 00b4db3c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d8b8 bytes be390494
+ 00b4db3c bytes c1390494
- 00b4d8c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d8c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4db44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4db44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d8c0 bytes 607e06f9
+ 00b4db44 bytes 60be07f9
- 00b4d8a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d8a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4db28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4db28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d8a4 bytes 687e46f9
+ 00b4db28 bytes 68be47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1959bb29b351eb0ebcd39ec942b6347f"></a>

### [`00b4d8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d8d4.md) → [`00b4db58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md) _ZN8firebase4util3map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d900"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4db84"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4db6c",
      "incomplete_value": true,
      "site": "00b4db6c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d8e8",
      "incomplete_value": true,
      "site": "00b4d8e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4db68",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d8f0",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4d8f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ],
  "added": [
    [
      "00b4db68",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4db74",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4db7c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5c240"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d8d4.md#insn-00b4d8e8) · [`00b4d8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d8d4.md#insn-00b4d8f8) · [`00b4d900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d8d4.md#insn-00b4d900)
- 新版 [`00b4db6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md#insn-00b4db6c)

~~~diff
- 00b4d8e8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d8e8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4db6c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4db6c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d8e8 bytes e80000b5
+ 00b4db6c bytes e80000b5
- 00b4d8f8 ["INT_ADD", "register:40f0:8", ["const:b4d8f8:8", "const:4:8"]]
- 00b4d8f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d8f8 bytes ae390494
- 00b4d900 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d900 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d900 bytes 607e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abcef3f090dd970fc6c7146737883af6"></a>

### [`00b4d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d914.md) → [`00b4db98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md) _ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4dbc8",
      "incomplete_value": true,
      "site": "00b4dbc8",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d944",
      "incomplete_value": true,
      "site": "00b4d944",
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
            "const:cf8:8"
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
      "definition_site": "00b4dbac",
      "incomplete_value": true,
      "site": "00b4dbac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d928",
      "incomplete_value": true,
      "site": "00b4d928",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4dbb8",
      "incomplete_value": false,
      "site": "00b4dbc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:5ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d934",
      "incomplete_value": false,
      "site": "00b4d93c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:655:8"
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
      "00b4dba8",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dbb8",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "00b4dbc8",
      "WRITE",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4dba8",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dbb8",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4dbc8",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d914.md#insn-00b4d93c) · [`00b4d944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d914.md#insn-00b4d944) · [`00b4d924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d914.md#insn-00b4d924)
- 新版 [`00b4dbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dbc0) · [`00b4dbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dbc8) · [`00b4dba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dba8)

~~~diff
- 00b4d93c ["INT_ADD", "register:40f0:8", ["const:b4d93c:8", "const:4:8"]]
- 00b4d93c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4dbc0 ["INT_ADD", "register:40f0:8", ["const:b4dbc0:8", "const:4:8"]]
+ 00b4dbc0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d93c bytes 9d390494
+ 00b4dbc0 bytes a0390494
- 00b4d944 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d944 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dbc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4dbc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d944 bytes 607e06f9
+ 00b4dbc8 bytes 60be07f9
- 00b4d924 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d924 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4dba8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4dba8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d924 bytes 687e46f9
+ 00b4dba8 bytes 68be47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ad08a959368cee5827f13d920df4f92"></a>

### [`00b4d958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d958.md) → [`00b4dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md) _ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4dc0c",
      "incomplete_value": true,
      "site": "00b4dc0c",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d988",
      "incomplete_value": true,
      "site": "00b4d988",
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
            "const:cf8:8"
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
      "definition_site": "00b4dbf0",
      "incomplete_value": true,
      "site": "00b4dbf0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d96c",
      "incomplete_value": true,
      "site": "00b4d96c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4dbf8",
      "incomplete_value": false,
      "site": "00b4dc04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:5ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d974",
      "incomplete_value": false,
      "site": "00b4d980",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:655:8"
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
      "00b4dbec",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dbf8",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "00b4dc0c",
      "WRITE",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4dbec",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dbf8",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4dc0c",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d958.md#insn-00b4d980) · [`00b4d988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d958.md#insn-00b4d988) · [`00b4d968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d958.md#insn-00b4d968)
- 新版 [`00b4dc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dc04) · [`00b4dc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dc0c) · [`00b4dbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dbec)

~~~diff
- 00b4d980 ["INT_ADD", "register:40f0:8", ["const:b4d980:8", "const:4:8"]]
- 00b4d980 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4dc04 ["INT_ADD", "register:40f0:8", ["const:b4dc04:8", "const:4:8"]]
+ 00b4dc04 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4d980 bytes 8c390494
+ 00b4dc04 bytes 8f390494
- 00b4d988 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d988 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dc0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4dc0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d988 bytes 607e06f9
+ 00b4dc0c bytes 60be07f9
- 00b4d968 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cf8:8"]]
- 00b4d968 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4dbec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
+ 00b4dbec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4d968 bytes 687e46f9
+ 00b4dbec bytes 68be47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3890c626bfbb2b0839ee011c5453176"></a>

### [`00b4d9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d9a8.md) → [`00b4dc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md) _ZN8firebase4util3map15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4dcb4",
      "incomplete_value": true,
      "site": "00b4dcb4",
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
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4da30",
      "incomplete_value": true,
      "site": "00b4da30",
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
            "const:d00:8"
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
      "definition_site": "00b4dc60",
      "incomplete_value": true,
      "site": "00b4dc6c",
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
                "const:f78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d9dc",
      "incomplete_value": true,
      "site": "00b4d9e8",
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
                "const:cf8:8"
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
      "00b4dc40",
      "READ",
      [
        "storage",
        "01126d00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dc60",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dcb4",
      "WRITE",
      [
        "storage",
        "01126d00",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4dc40",
      "READ",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dc60",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dcb4",
      "WRITE",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d9a8.md#insn-00b4d9e8) · [`00b4da30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d9a8.md#insn-00b4da30) · [`00b4d9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4d9a8.md#insn-00b4d9bc)
- 新版 [`00b4dc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dc6c) · [`00b4dcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dcb4) · [`00b4dc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dc40)

~~~diff
- 00b4d9e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d9e8 ["INT_ADD", "register:40f0:8", ["const:b4d9e8:8", "const:4:8"]]
- 00b4d9e8 ["CALLIND", null, ["register:0:8"]]
+ 00b4dc6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4dc6c ["INT_ADD", "register:40f0:8", ["const:b4dc6c:8", "const:4:8"]]
+ 00b4dc6c ["CALLIND", null, ["register:0:8"]]
- 00b4d9e8 bytes 00013fd6
+ 00b4dc6c bytes 00013fd6
- 00b4da30 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4da30 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d00:8"]]
- 00b4da30 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4dcb4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4dcb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f80:8"]]
+ 00b4dcb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4da30 bytes a0023439
+ 00b4dcb4 bytes a0023e39
- 00b4d9bc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d00:8"]]
- 00b4d9bc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4d9bc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4dc40 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:f80:8"]]
+ 00b4dc40 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4dc40 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4d9bc bytes a8027439
+ 00b4dc40 bytes a8027e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bea5bc258eafc8b3a5ae15ef91191a8"></a>

### [`00b4da44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4da44.md) → [`00b4dcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md) _ZN8firebase4util3map12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4dd04",
      "incomplete_value": true,
      "site": "00b4dd04",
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
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4da80",
      "incomplete_value": true,
      "site": "00b4da80",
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
            "const:d00:8"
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
      "definition_site": "00b4dd54",
      "incomplete_value": true,
      "site": "00b4dd54",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dad0",
      "incomplete_value": true,
      "site": "00b4dad0",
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
            "const:cf8:8"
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
      "definition_site": "00b4dce0",
      "incomplete_value": true,
      "site": "00b4dce0",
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
      "definition_site": "00b4da5c",
      "incomplete_value": true,
      "site": "00b4da5c",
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
      "00b4dcdc",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dce8",
      "READ",
      [
        "storage",
        "01126d00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dd04",
      "WRITE",
      [
        "storage",
        "01126d00",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4dcdc",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dce8",
      "READ",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4dd04",
      "WRITE",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4da80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4da44.md#insn-00b4da80) · [`00b4dacc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4da44.md#insn-00b4dacc) · [`00b4dad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4da44.md#insn-00b4dad0)
- 新版 [`00b4dd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd04) · [`00b4dd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd50) · [`00b4dd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd54)

~~~diff
- 00b4da80 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4da80 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4da80 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d00:8"]]
- 00b4da80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4dd04 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4dd04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4dd04 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f80:8"]]
+ 00b4dd04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4da80 bytes bf023439
+ 00b4dd04 bytes bf023e39
- 00b4dacc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4dacc ["INT_ADD", "register:40f0:8", ["const:b4dacc:8", "const:4:8"]]
- 00b4dacc ["CALLIND", null, ["register:0:8"]]
+ 00b4dd50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4dd50 ["INT_ADD", "register:40f0:8", ["const:b4dd50:8", "const:4:8"]]
+ 00b4dd50 ["CALLIND", null, ["register:0:8"]]
- 00b4dacc bytes 00013fd6
+ 00b4dd50 bytes 00013fd6
- 00b4dad0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf8:8"]]
- 00b4dad0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4dad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4dd54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
+ 00b4dd54 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4dd54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4dad0 bytes 9f7e06f9
+ 00b4dd54 bytes 9fbe07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f1358b5065d0dbafdf8ba62365ed333"></a>

### [`00b4dae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dae4.md) → [`00b4dd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md) _ZN8firebase4util3map14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4dda8",
      "incomplete_value": true,
      "site": "00b4dda8",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db24",
      "incomplete_value": true,
      "site": "00b4db24",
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
            "const:cf8:8"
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
      "definition_site": "00b4dd84",
      "incomplete_value": true,
      "site": "00b4dd84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db00",
      "incomplete_value": true,
      "site": "00b4db00",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4dd8c",
      "incomplete_value": false,
      "site": "00b4dda0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:5ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db08",
      "incomplete_value": false,
      "site": "00b4db1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:655:8"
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
      "00b4dd7c",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dd8c",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "00b4dda8",
      "WRITE",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4dd7c",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dd8c",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4dda8",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4db1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dae4.md#insn-00b4db1c) · [`00b4db24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dae4.md#insn-00b4db24) · [`00b4daf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dae4.md#insn-00b4daf8)
- 新版 [`00b4dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dda0) · [`00b4dda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dda8) · [`00b4dd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dd7c)

~~~diff
- 00b4db1c ["INT_ADD", "register:40f0:8", ["const:b4db1c:8", "const:4:8"]]
- 00b4db1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4dda0 ["INT_ADD", "register:40f0:8", ["const:b4dda0:8", "const:4:8"]]
+ 00b4dda0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4db1c bytes 25390494
+ 00b4dda0 bytes 28390494
- 00b4db24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf8:8"]]
- 00b4db24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dda8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
+ 00b4dda8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4db24 bytes 807e06f9
+ 00b4dda8 bytes 80be07f9
- 00b4daf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf8:8"]]
- 00b4daf8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4dd7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
+ 00b4dd7c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4daf8 bytes 817e46f9
+ 00b4dd7c bytes 81be47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c164d4f21ab656607037e623925c119"></a>

### [`00b4db54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db54.md) → [`00b4ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md) _ZN8firebase4util3map11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c020.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2b0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4ddf4",
      "incomplete_value": false,
      "site": "00b4ddf8",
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
      "definition_site": "00b4db70",
      "incomplete_value": false,
      "site": "00b4db74",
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
      "definition_site": "00b4de04",
      "incomplete_value": true,
      "site": "00b4de10",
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
      "definition_site": "00b4db80",
      "incomplete_value": true,
      "site": "00b4db8c",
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
      "00b4ddf4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4de04",
      "DATA",
      [
        "storage",
        "01126d08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ddf4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4de04",
      "DATA",
      [
        "storage",
        "01126f88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4db74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db54.md#insn-00b4db74) · [`00b4db70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db54.md#insn-00b4db70) · [`00b4db7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db54.md#insn-00b4db7c)
- 新版 [`00b4ddf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4ddf8) · [`00b4ddf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4ddf4) · [`00b4de00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4de00)

~~~diff
- 00b4db74 ["INT_ADD", "register:40f0:8", ["const:b4db74:8", "const:4:8"]]
- 00b4db74 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4ddf8 ["INT_ADD", "register:40f0:8", ["const:b4ddf8:8", "const:4:8"]]
+ 00b4ddf8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4db74 bytes 4b390494
+ 00b4ddf8 bytes 4e390494
- 00b4db70 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4db70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4db70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4db70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ddf4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4ddf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ddf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ddf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4db70 bytes 008c1191
+ 00b4ddf4 bytes 00600f91
- 00b4db7c ["COPY", "tmp:0:8", ["const:d08:8"]]
- 00b4db7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4db7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4db7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4de00 ["COPY", "tmp:0:8", ["const:f88:8"]]
+ 00b4de00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4de00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4de00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4db7c bytes 08213491
+ 00b4de00 bytes 08213e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17e3c81a7dabe59ae7e6fe74ce070417"></a>

### [`00b4db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db90.md) → [`00b4de14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md) _ZN8firebase4util3map13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 78.57% / 新版 78.57%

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
      "site": "00b4dbd0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4de54"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4de30",
      "incomplete_value": true,
      "site": "00b4de30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dbac",
      "incomplete_value": true,
      "site": "00b4dbac",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4de28",
      "READ",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4de38",
      "PARAM",
      [
        "storage",
        "002b1655",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4dbd0",
      "WRITE",
      [
        "storage",
        "01126cf8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4de28",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4de38",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b4de54",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db90.md#insn-00b4dbc8) · [`00b4dbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4db90.md#insn-00b4dbd0)
- 新版 [`00b4de4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md#insn-00b4de4c) · [`00b4de54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md#insn-00b4de54)

~~~diff
- 00b4dbc8 ["INT_ADD", "register:40f0:8", ["const:b4dbc8:8", "const:4:8"]]
- 00b4dbc8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4de4c ["INT_ADD", "register:40f0:8", ["const:b4de4c:8", "const:4:8"]]
+ 00b4de4c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4dbc8 bytes fa380494
+ 00b4de4c bytes fd380494
- 00b4dbd0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf8:8"]]
- 00b4dbd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dbd0 bytes 807e06f9
+ 00b4de54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
+ 00b4de54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4de54 bytes 80be07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d3c373193461700abb0fae8ff6684ed"></a>

### [`00b4dc00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc00.md) → [`00b4de84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md) _ZN8firebase4util3map10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4dea0",
      "incomplete_value": false,
      "site": "00b4dea4",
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
      "definition_site": "00b4dc1c",
      "incomplete_value": false,
      "site": "00b4dc20",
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
      "definition_site": "00b4deb0",
      "incomplete_value": true,
      "site": "00b4debc",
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
      "definition_site": "00b4dc2c",
      "incomplete_value": true,
      "site": "00b4dc38",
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
      "00b4dea0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4deb0",
      "DATA",
      [
        "storage",
        "01126d20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4dea0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4deb0",
      "DATA",
      [
        "storage",
        "01126fa0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc00.md#insn-00b4dc20) · [`00b4dc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc00.md#insn-00b4dc1c) · [`00b4dc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc00.md#insn-00b4dc28)
- 新版 [`00b4dea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4dea4) · [`00b4dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4dea0) · [`00b4deac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4deac)

~~~diff
- 00b4dc20 ["INT_ADD", "register:40f0:8", ["const:b4dc20:8", "const:4:8"]]
- 00b4dc20 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4dea4 ["INT_ADD", "register:40f0:8", ["const:b4dea4:8", "const:4:8"]]
+ 00b4dea4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4dc20 bytes 20390494
+ 00b4dea4 bytes 23390494
- 00b4dc1c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4dc1c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dc1c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dc1c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4dea0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4dea0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4dea0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4dea0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4dc1c bytes 00681891
+ 00b4dea0 bytes 003c1691
- 00b4dc28 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 00b4dc28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4dc28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4dc28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4deac ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 00b4deac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4deac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4deac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4dc28 bytes 08813491
+ 00b4deac bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13a3acf0815e99fd056476e1cda057b6"></a>

### [`00b4dc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc3c.md) → [`00b4dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md) _ZN8firebase4util22parcel_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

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
      "definition_site": "00b4deec",
      "incomplete_value": true,
      "site": "00b4deec",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dc68",
      "incomplete_value": true,
      "site": "00b4dc68",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4ded4",
      "incomplete_value": true,
      "site": "00b4ded4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dc50",
      "incomplete_value": true,
      "site": "00b4dc50",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4dee0",
      "incomplete_value": false,
      "site": "00b4dee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dc5c",
      "incomplete_value": false,
      "site": "00b4dc60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "00b4ded0",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dee0",
      "PARAM",
      [
        "storage",
        "002a3bad",
        null,
        "string"
      ]
    ],
    [
      "00b4deec",
      "WRITE",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ded0",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dee0",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b4deec",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc3c.md#insn-00b4dc60) · [`00b4dc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc3c.md#insn-00b4dc68) · [`00b4dc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dc3c.md#insn-00b4dc4c)
- 新版 [`00b4dee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4dee4) · [`00b4deec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4deec) · [`00b4ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4ded0)

~~~diff
- 00b4dc60 ["INT_ADD", "register:40f0:8", ["const:b4dc60:8", "const:4:8"]]
- 00b4dc60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4dee4 ["INT_ADD", "register:40f0:8", ["const:b4dee4:8", "const:4:8"]]
+ 00b4dee4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4dc60 bytes d4380494
+ 00b4dee4 bytes d7380494
- 00b4dc68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00b4dc68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4deec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00b4deec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dc68 bytes 609606f9
+ 00b4deec bytes 60d607f9
- 00b4dc4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00b4dc4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4ded0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00b4ded0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4dc4c bytes 689646f9
+ 00b4ded0 bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae41262220483b17f24205c07f2ddfad"></a>

### [`00b4dcbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dcbc.md) → [`00b4df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md) _ZN8firebase4util22parcel_file_descriptor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, call_argument_candidate, comparison, comparison_count, constant, local_def_use, operands_and_dependencies, operation_sequence, store_condition, store_destination

命令の説明率　旧版 82.35% / 新版 82.35%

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
      "definition_site": "00b4df70",
      "incomplete_value": true,
      "site": "00b4df70",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dcec",
      "incomplete_value": true,
      "site": "00b4dcec",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4df54",
      "incomplete_value": true,
      "site": "00b4df54",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dcd0",
      "incomplete_value": true,
      "site": "00b4dcd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4df60",
      "incomplete_value": false,
      "site": "00b4df68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dcdc",
      "incomplete_value": false,
      "site": "00b4dce4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "00b4df50",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df60",
      "PARAM",
      [
        "storage",
        "002a3bad",
        null,
        "string"
      ]
    ],
    [
      "00b4df70",
      "WRITE",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4df50",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4df60",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b4df70",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dcbc.md#insn-00b4dce4) · [`00b4dcec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dcbc.md#insn-00b4dcec) · [`00b4dcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dcbc.md#insn-00b4dcc4)
- 新版 [`00b4df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md#insn-00b4df68) · [`00b4df70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md#insn-00b4df70)

~~~diff
- 00b4dce4 ["INT_ADD", "register:40f0:8", ["const:b4dce4:8", "const:4:8"]]
- 00b4dce4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4df68 ["INT_ADD", "register:40f0:8", ["const:b4df68:8", "const:4:8"]]
+ 00b4df68 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4dce4 bytes b3380494
+ 00b4df68 bytes b6380494
- 00b4dcec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00b4dcec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4df70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00b4df70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dcec bytes 609606f9
+ 00b4df70 bytes 60d607f9
- 00b4dcc4 ["COPY", "tmp:0:8", ["const:10:8"]]
- 00b4dcc4 ["INT_CARRY", "register:105:1", ["register:8:8", "tmp:0:8"]]
- 00b4dcc4 ["INT_SCARRY", "register:106:1", ["register:8:8", "tmp:0:8"]]
- 00b4dcc4 ["INT_ADD", "tmp:1:8", ["register:8:8", "tmp:0:8"]]
- 00b4dcc4 bytes fd430091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-419977e949c65916377ec06b99209964"></a>

### [`00b4dd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd00.md) → [`00b4df84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md) _ZN8firebase4util22parcel_file_descriptor10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4dfb4",
      "incomplete_value": true,
      "site": "00b4dfb4",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd30",
      "incomplete_value": true,
      "site": "00b4dd30",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4df98",
      "incomplete_value": true,
      "site": "00b4df98",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd14",
      "incomplete_value": true,
      "site": "00b4dd14",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4dfa0",
      "incomplete_value": false,
      "site": "00b4dfac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd1c",
      "incomplete_value": false,
      "site": "00b4dd28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "00b4df94",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dfa0",
      "PARAM",
      [
        "storage",
        "002a3bad",
        null,
        "string"
      ]
    ],
    [
      "00b4dfb4",
      "WRITE",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4df94",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4dfa0",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b4dfb4",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd00.md#insn-00b4dd28) · [`00b4dd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd00.md#insn-00b4dd30) · [`00b4dd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd00.md#insn-00b4dd10)
- 新版 [`00b4dfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4dfac) · [`00b4dfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4dfb4) · [`00b4df94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4df94)

~~~diff
- 00b4dd28 ["INT_ADD", "register:40f0:8", ["const:b4dd28:8", "const:4:8"]]
- 00b4dd28 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4dfac ["INT_ADD", "register:40f0:8", ["const:b4dfac:8", "const:4:8"]]
+ 00b4dfac ["CALL", null, ["callee:00c5c240:8"]]
- 00b4dd28 bytes a2380494
+ 00b4dfac bytes a5380494
- 00b4dd30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00b4dd30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4dfb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00b4dfb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dd30 bytes 609606f9
+ 00b4dfb4 bytes 60d607f9
- 00b4dd10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d28:8"]]
- 00b4dd10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4df94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
+ 00b4df94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4dd10 bytes 689646f9
+ 00b4df94 bytes 68d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be7423fd241761cd1d80662e6b81fdad"></a>

### [`00b4dd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd50.md) → [`00b4dfd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md) _ZN8firebase4util22parcel_file_descriptor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4e05c",
      "incomplete_value": true,
      "site": "00b4e05c",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ddd8",
      "incomplete_value": true,
      "site": "00b4ddd8",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4e008",
      "incomplete_value": true,
      "site": "00b4e014",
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
                "const:fa8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd84",
      "incomplete_value": true,
      "site": "00b4dd90",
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
                "const:d28:8"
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
      "00b4dfe8",
      "READ",
      [
        "storage",
        "01126d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e008",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e05c",
      "WRITE",
      [
        "storage",
        "01126d30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4dfe8",
      "READ",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e008",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e05c",
      "WRITE",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd50.md#insn-00b4dd90) · [`00b4ddd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd50.md#insn-00b4ddd8) · [`00b4dd64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dd50.md#insn-00b4dd64)
- 新版 [`00b4e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4e014) · [`00b4e05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4e05c) · [`00b4dfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4dfe8)

~~~diff
- 00b4dd90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4dd90 ["INT_ADD", "register:40f0:8", ["const:b4dd90:8", "const:4:8"]]
- 00b4dd90 ["CALLIND", null, ["register:0:8"]]
+ 00b4e014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e014 ["INT_ADD", "register:40f0:8", ["const:b4e014:8", "const:4:8"]]
+ 00b4e014 ["CALLIND", null, ["register:0:8"]]
- 00b4dd90 bytes 00013fd6
+ 00b4e014 bytes 00013fd6
- 00b4ddd8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ddd8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d30:8"]]
- 00b4ddd8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4e05c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4e05c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fb0:8"]]
+ 00b4e05c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ddd8 bytes a0c23439
+ 00b4e05c bytes a0c23e39
- 00b4dd64 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d30:8"]]
- 00b4dd64 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4dd64 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4dfe8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fb0:8"]]
+ 00b4dfe8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4dfe8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4dd64 bytes a8c27439
+ 00b4dfe8 bytes a8c27e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5efc1942bdb03ffdeb85875e3472ab9"></a>

### [`00b4ddec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4ddec.md) → [`00b4e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md) _ZN8firebase4util22parcel_file_descriptor12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4e0ac",
      "incomplete_value": true,
      "site": "00b4e0ac",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4de28",
      "incomplete_value": true,
      "site": "00b4de28",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e0fc",
      "incomplete_value": true,
      "site": "00b4e0fc",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4de78",
      "incomplete_value": true,
      "site": "00b4de78",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e088",
      "incomplete_value": true,
      "site": "00b4e088",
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
      "definition_site": "00b4de04",
      "incomplete_value": true,
      "site": "00b4de04",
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
      "00b4e084",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e090",
      "READ",
      [
        "storage",
        "01126d30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e0ac",
      "WRITE",
      [
        "storage",
        "01126d30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e084",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e090",
      "READ",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e0ac",
      "WRITE",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4de28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4ddec.md#insn-00b4de28) · [`00b4de74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4ddec.md#insn-00b4de74) · [`00b4de78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4ddec.md#insn-00b4de78)
- 新版 [`00b4e0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0ac) · [`00b4e0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0f8) · [`00b4e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0fc)

~~~diff
- 00b4de28 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4de28 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4de28 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d30:8"]]
- 00b4de28 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4e0ac ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4e0ac ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4e0ac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
+ 00b4e0ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4de28 bytes bfc23439
+ 00b4e0ac bytes bfc23e39
- 00b4de74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4de74 ["INT_ADD", "register:40f0:8", ["const:b4de74:8", "const:4:8"]]
- 00b4de74 ["CALLIND", null, ["register:0:8"]]
+ 00b4e0f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e0f8 ["INT_ADD", "register:40f0:8", ["const:b4e0f8:8", "const:4:8"]]
+ 00b4e0f8 ["CALLIND", null, ["register:0:8"]]
- 00b4de74 bytes 00013fd6
+ 00b4e0f8 bytes 00013fd6
- 00b4de78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00b4de78 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4de78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4e0fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00b4e0fc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4e0fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4de78 bytes 9f9606f9
+ 00b4e0fc bytes 9fd607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd310be44a717c829d302566b171cb65"></a>

### [`00b4de8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4de8c.md) → [`00b4e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md) _ZN8firebase4util22parcel_file_descriptor14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e150",
      "incomplete_value": true,
      "site": "00b4e150",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4decc",
      "incomplete_value": true,
      "site": "00b4decc",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e12c",
      "incomplete_value": true,
      "site": "00b4e12c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dea8",
      "incomplete_value": true,
      "site": "00b4dea8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e134",
      "incomplete_value": false,
      "site": "00b4e148",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4deb0",
      "incomplete_value": false,
      "site": "00b4dec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "00b4e124",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e134",
      "PARAM",
      [
        "storage",
        "002a3bad",
        null,
        "string"
      ]
    ],
    [
      "00b4e150",
      "WRITE",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e124",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e134",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b4e150",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4de8c.md#insn-00b4dec4) · [`00b4decc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4de8c.md#insn-00b4decc) · [`00b4dea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4de8c.md#insn-00b4dea0)
- 新版 [`00b4e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e148) · [`00b4e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e150) · [`00b4e124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e124)

~~~diff
- 00b4dec4 ["INT_ADD", "register:40f0:8", ["const:b4dec4:8", "const:4:8"]]
- 00b4dec4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e148 ["INT_ADD", "register:40f0:8", ["const:b4e148:8", "const:4:8"]]
+ 00b4e148 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4dec4 bytes 3b380494
+ 00b4e148 bytes 3e380494
- 00b4decc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00b4decc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e150 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00b4e150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4decc bytes 809606f9
+ 00b4e150 bytes 80d607f9
- 00b4dea0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00b4dea0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e124 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00b4e124 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4dea0 bytes 819646f9
+ 00b4e124 bytes 81d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f815832ae23586ddcc4602a4e34e30a1"></a>

### [`00b4defc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4defc.md) → [`00b4e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md) _ZN8firebase4util22parcel_file_descriptor11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4e19c",
      "incomplete_value": false,
      "site": "00b4e1a0",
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
      "definition_site": "00b4df18",
      "incomplete_value": false,
      "site": "00b4df1c",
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
      "definition_site": "00b4e1ac",
      "incomplete_value": true,
      "site": "00b4e1b8",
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
      "definition_site": "00b4df28",
      "incomplete_value": true,
      "site": "00b4df34",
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
      "00b4e19c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4e1ac",
      "DATA",
      [
        "storage",
        "01126d38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e19c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4e1ac",
      "DATA",
      [
        "storage",
        "01126fb8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4df1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4defc.md#insn-00b4df1c) · [`00b4df18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4defc.md#insn-00b4df18) · [`00b4df24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4defc.md#insn-00b4df24)
- 新版 [`00b4e1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e1a0) · [`00b4e19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e19c) · [`00b4e1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e180.md#insn-00b4e1a8)

~~~diff
- 00b4df1c ["INT_ADD", "register:40f0:8", ["const:b4df1c:8", "const:4:8"]]
- 00b4df1c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e1a0 ["INT_ADD", "register:40f0:8", ["const:b4e1a0:8", "const:4:8"]]
+ 00b4e1a0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4df1c bytes 61380494
+ 00b4e1a0 bytes 64380494
- 00b4df18 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4df18 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4df18 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4df18 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e19c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4e19c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e19c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e19c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4df18 bytes 008c1191
+ 00b4e19c bytes 00600f91
- 00b4df24 ["COPY", "tmp:0:8", ["const:d38:8"]]
- 00b4df24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4df24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4df24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4e1a8 ["COPY", "tmp:0:8", ["const:fb8:8"]]
+ 00b4e1a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e1a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e1a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4df24 bytes 08e13491
+ 00b4e1a8 bytes 08e13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-629bfc2ee66a458953d89b958d539d4c"></a>

### [`00b4df38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4df38.md) → [`00b4e1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md) _ZN8firebase4util22parcel_file_descriptor13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e1fc",
      "incomplete_value": true,
      "site": "00b4e1fc",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4df78",
      "incomplete_value": true,
      "site": "00b4df78",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e1d8",
      "incomplete_value": true,
      "site": "00b4e1d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4df54",
      "incomplete_value": true,
      "site": "00b4df54",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e1e0",
      "incomplete_value": false,
      "site": "00b4e1f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:b22:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4df5c",
      "incomplete_value": false,
      "site": "00b4df70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:bad:8"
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
      "00b4e1d0",
      "READ",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e1e0",
      "PARAM",
      [
        "storage",
        "002a3bad",
        null,
        "string"
      ]
    ],
    [
      "00b4e1fc",
      "WRITE",
      [
        "storage",
        "01126d28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e1d0",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e1e0",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b4e1fc",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4df70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4df38.md#insn-00b4df70) · [`00b4df78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4df38.md#insn-00b4df78) · [`00b4df4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4df38.md#insn-00b4df4c)
- 新版 [`00b4e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1f4) · [`00b4e1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1fc) · [`00b4e1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e1bc.md#insn-00b4e1d0)

~~~diff
- 00b4df70 ["INT_ADD", "register:40f0:8", ["const:b4df70:8", "const:4:8"]]
- 00b4df70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e1f4 ["INT_ADD", "register:40f0:8", ["const:b4e1f4:8", "const:4:8"]]
+ 00b4e1f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4df70 bytes 10380494
+ 00b4e1f4 bytes 13380494
- 00b4df78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00b4df78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e1fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00b4e1fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4df78 bytes 809606f9
+ 00b4e1fc bytes 80d607f9
- 00b4df4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
- 00b4df4c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e1d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
+ 00b4e1d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4df4c bytes 819646f9
+ 00b4e1d0 bytes 81d647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d9288b0cf25beb14993fef6515b13df"></a>

### [`00b4dfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfa8.md) → [`00b4e22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md) _ZN8firebase4util22parcel_file_descriptor10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4e248",
      "incomplete_value": false,
      "site": "00b4e24c",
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
      "definition_site": "00b4dfc4",
      "incomplete_value": false,
      "site": "00b4dfc8",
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
      "definition_site": "00b4e258",
      "incomplete_value": true,
      "site": "00b4e264",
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
      "definition_site": "00b4dfd4",
      "incomplete_value": true,
      "site": "00b4dfe0",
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
      "00b4e248",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4e258",
      "DATA",
      [
        "storage",
        "01126d40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e248",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4e258",
      "DATA",
      [
        "storage",
        "01126fc0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfa8.md#insn-00b4dfc8) · [`00b4dfc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfa8.md#insn-00b4dfc4) · [`00b4dfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfa8.md#insn-00b4dfd0)
- 新版 [`00b4e24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e24c) · [`00b4e248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e248) · [`00b4e254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e22c.md#insn-00b4e254)

~~~diff
- 00b4dfc8 ["INT_ADD", "register:40f0:8", ["const:b4dfc8:8", "const:4:8"]]
- 00b4dfc8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e24c ["INT_ADD", "register:40f0:8", ["const:b4e24c:8", "const:4:8"]]
+ 00b4e24c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4dfc8 bytes 36380494
+ 00b4e24c bytes 39380494
- 00b4dfc4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4dfc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dfc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dfc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e248 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4e248 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e248 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e248 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4dfc4 bytes 00681891
+ 00b4e248 bytes 003c1691
- 00b4dfd0 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 00b4dfd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4dfd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4dfd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4e254 ["COPY", "tmp:0:8", ["const:fc0:8"]]
+ 00b4e254 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e254 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e254 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4dfd0 bytes 08013591
+ 00b4e254 bytes 08013f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0596be23e5203bccc9c4d09eb7af3d3"></a>

### [`00b4dfe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfe4.md) → [`00b4e268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md) _ZN8firebase4util3set19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b4e294",
      "incomplete_value": true,
      "site": "00b4e294",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e010",
      "incomplete_value": true,
      "site": "00b4e010",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e27c",
      "incomplete_value": true,
      "site": "00b4e27c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dff8",
      "incomplete_value": true,
      "site": "00b4dff8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e288",
      "incomplete_value": false,
      "site": "00b4e28c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e004",
      "incomplete_value": false,
      "site": "00b4e008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e278",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e288",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e294",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e278",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e288",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e294",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfe4.md#insn-00b4e008) · [`00b4e010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfe4.md#insn-00b4e010) · [`00b4dff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4d/00b4dfe4.md#insn-00b4dff4)
- 新版 [`00b4e28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e28c) · [`00b4e294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e294) · [`00b4e278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e268.md#insn-00b4e278)

~~~diff
- 00b4e008 ["INT_ADD", "register:40f0:8", ["const:b4e008:8", "const:4:8"]]
- 00b4e008 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e28c ["INT_ADD", "register:40f0:8", ["const:b4e28c:8", "const:4:8"]]
+ 00b4e28c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e008 bytes ea370494
+ 00b4e28c bytes ed370494
- 00b4e010 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e294 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e294 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e010 bytes 60a606f9
+ 00b4e294 bytes 60e607f9
- 00b4dff4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4dff4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e278 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e278 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4dff4 bytes 68a646f9
+ 00b4e278 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c512a89917bbaaccddecf1e11c68819"></a>

### [`00b4e024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e024.md) → [`00b4e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md) _ZN8firebase4util3set19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4e2d4",
      "incomplete_value": true,
      "site": "00b4e2d4",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e050",
      "incomplete_value": true,
      "site": "00b4e050",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e2bc",
      "incomplete_value": true,
      "site": "00b4e2bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e038",
      "incomplete_value": true,
      "site": "00b4e038",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e2c4",
      "incomplete_value": false,
      "site": "00b4e2cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e040",
      "incomplete_value": false,
      "site": "00b4e048",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e2b8",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e2c4",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e2d4",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e2b8",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e2c4",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e2d4",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e024.md#insn-00b4e048) · [`00b4e050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e024.md#insn-00b4e050) · [`00b4e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e024.md#insn-00b4e034)
- 新版 [`00b4e2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2cc) · [`00b4e2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2d4) · [`00b4e2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2a8.md#insn-00b4e2b8)

~~~diff
- 00b4e048 ["INT_ADD", "register:40f0:8", ["const:b4e048:8", "const:4:8"]]
- 00b4e048 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e2cc ["INT_ADD", "register:40f0:8", ["const:b4e2cc:8", "const:4:8"]]
+ 00b4e2cc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e048 bytes da370494
+ 00b4e2cc bytes dd370494
- 00b4e050 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e050 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e2d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e2d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e050 bytes 60a606f9
+ 00b4e2d4 bytes 60e607f9
- 00b4e034 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e034 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e2b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e2b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e034 bytes 68a646f9
+ 00b4e2b8 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d720ddc264496b12f07a03c753cf42b"></a>

### [`00b4e064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e064.md) → [`00b4e2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md) _ZN8firebase4util3set10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4e318",
      "incomplete_value": true,
      "site": "00b4e318",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e094",
      "incomplete_value": true,
      "site": "00b4e094",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e2fc",
      "incomplete_value": true,
      "site": "00b4e2fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e078",
      "incomplete_value": true,
      "site": "00b4e078",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e308",
      "incomplete_value": false,
      "site": "00b4e310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e084",
      "incomplete_value": false,
      "site": "00b4e08c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e2f8",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e308",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e318",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e2f8",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e308",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e318",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e064.md#insn-00b4e08c) · [`00b4e094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e064.md#insn-00b4e094) · [`00b4e074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e064.md#insn-00b4e074)
- 新版 [`00b4e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e310) · [`00b4e318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e318) · [`00b4e2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e2e8.md#insn-00b4e2f8)

~~~diff
- 00b4e08c ["INT_ADD", "register:40f0:8", ["const:b4e08c:8", "const:4:8"]]
- 00b4e08c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e310 ["INT_ADD", "register:40f0:8", ["const:b4e310:8", "const:4:8"]]
+ 00b4e310 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e08c bytes c9370494
+ 00b4e310 bytes cc370494
- 00b4e094 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e094 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e318 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e318 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e094 bytes 60a606f9
+ 00b4e318 bytes 60e607f9
- 00b4e074 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e074 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e2f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e2f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e074 bytes 68a646f9
+ 00b4e2f8 bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0066691bf48e5bbcd4a9f6cbe3f48127"></a>

### [`00b4e0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0a8.md) → [`00b4e32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md) _ZN8firebase4util3set10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e35c",
      "incomplete_value": true,
      "site": "00b4e35c",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e0d8",
      "incomplete_value": true,
      "site": "00b4e0d8",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e340",
      "incomplete_value": true,
      "site": "00b4e340",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e0bc",
      "incomplete_value": true,
      "site": "00b4e0bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e348",
      "incomplete_value": false,
      "site": "00b4e354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e0c4",
      "incomplete_value": false,
      "site": "00b4e0d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e33c",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e348",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e35c",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e33c",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e348",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e35c",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0a8.md#insn-00b4e0d0) · [`00b4e0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0a8.md#insn-00b4e0d8) · [`00b4e0b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0a8.md#insn-00b4e0b8)
- 新版 [`00b4e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e354) · [`00b4e35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e35c) · [`00b4e33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e32c.md#insn-00b4e33c)

~~~diff
- 00b4e0d0 ["INT_ADD", "register:40f0:8", ["const:b4e0d0:8", "const:4:8"]]
- 00b4e0d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e354 ["INT_ADD", "register:40f0:8", ["const:b4e354:8", "const:4:8"]]
+ 00b4e354 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e0d0 bytes b8370494
+ 00b4e354 bytes bb370494
- 00b4e0d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e0d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e35c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e0d8 bytes 60a606f9
+ 00b4e35c bytes 60e607f9
- 00b4e0b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
- 00b4e0b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e33c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fc8:8"]]
+ 00b4e33c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e0b8 bytes 68a646f9
+ 00b4e33c bytes 68e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1504b65ee317851aeba97ed4cde5d45b"></a>

### [`00b4e0f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0f8.md) → [`00b4e37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md) _ZN8firebase4util3set15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4e404",
      "incomplete_value": true,
      "site": "00b4e404",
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
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e180",
      "incomplete_value": true,
      "site": "00b4e180",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4e3b0",
      "incomplete_value": true,
      "site": "00b4e3bc",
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
                "const:fc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e12c",
      "incomplete_value": true,
      "site": "00b4e138",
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
                "const:d48:8"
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
      "00b4e390",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e3b0",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e404",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e390",
      "READ",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e3b0",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e404",
      "WRITE",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0f8.md#insn-00b4e138) · [`00b4e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0f8.md#insn-00b4e180) · [`00b4e10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e0f8.md#insn-00b4e10c)
- 新版 [`00b4e3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e3bc) · [`00b4e404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e404) · [`00b4e390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e37c.md#insn-00b4e390)

~~~diff
- 00b4e138 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e138 ["INT_ADD", "register:40f0:8", ["const:b4e138:8", "const:4:8"]]
- 00b4e138 ["CALLIND", null, ["register:0:8"]]
+ 00b4e3bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e3bc ["INT_ADD", "register:40f0:8", ["const:b4e3bc:8", "const:4:8"]]
+ 00b4e3bc ["CALLIND", null, ["register:0:8"]]
- 00b4e138 bytes 00013fd6
+ 00b4e3bc bytes 00013fd6
- 00b4e180 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e180 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d50:8"]]
- 00b4e180 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4e404 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4e404 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fd0:8"]]
+ 00b4e404 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e180 bytes a0423539
+ 00b4e404 bytes a0423f39
- 00b4e10c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d50:8"]]
- 00b4e10c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4e10c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4e390 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd0:8"]]
+ 00b4e390 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e390 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4e10c bytes a8427539
+ 00b4e390 bytes a8427f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f044ee4e90cc3db58e1817bf5e2fadb9"></a>

### [`00b4e194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e194.md) → [`00b4e418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md) _ZN8firebase4util3set12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4e454",
      "incomplete_value": true,
      "site": "00b4e454",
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
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e1d0",
      "incomplete_value": true,
      "site": "00b4e1d0",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e4a4",
      "incomplete_value": true,
      "site": "00b4e4a4",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e220",
      "incomplete_value": true,
      "site": "00b4e220",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e430",
      "incomplete_value": true,
      "site": "00b4e430",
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
      "definition_site": "00b4e1ac",
      "incomplete_value": true,
      "site": "00b4e1ac",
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
      "00b4e42c",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e438",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e454",
      "WRITE",
      [
        "storage",
        "01126d50",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e42c",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e438",
      "READ",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e454",
      "WRITE",
      [
        "storage",
        "01126fd0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e194.md#insn-00b4e1d0) · [`00b4e21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e194.md#insn-00b4e21c) · [`00b4e220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e194.md#insn-00b4e220)
- 新版 [`00b4e454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e454) · [`00b4e4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e4a0) · [`00b4e4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e418.md#insn-00b4e4a4)

~~~diff
- 00b4e1d0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e1d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e1d0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d50:8"]]
- 00b4e1d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4e454 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4e454 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4e454 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fd0:8"]]
+ 00b4e454 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e1d0 bytes bf423539
+ 00b4e454 bytes bf423f39
- 00b4e21c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e21c ["INT_ADD", "register:40f0:8", ["const:b4e21c:8", "const:4:8"]]
- 00b4e21c ["CALLIND", null, ["register:0:8"]]
+ 00b4e4a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e4a0 ["INT_ADD", "register:40f0:8", ["const:b4e4a0:8", "const:4:8"]]
+ 00b4e4a0 ["CALLIND", null, ["register:0:8"]]
- 00b4e21c bytes 00013fd6
+ 00b4e4a0 bytes 00013fd6
- 00b4e220 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00b4e220 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e220 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4e4a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00b4e4a4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4e4a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e220 bytes 9fa606f9
+ 00b4e4a4 bytes 9fe607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f0fe82ad6f2c1694b6fb6ce9f8af9c4"></a>

### [`00b4e234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e234.md) → [`00b4e4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md) _ZN8firebase4util3set14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e4f8",
      "incomplete_value": true,
      "site": "00b4e4f8",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e274",
      "incomplete_value": true,
      "site": "00b4e274",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e4d4",
      "incomplete_value": true,
      "site": "00b4e4d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e250",
      "incomplete_value": true,
      "site": "00b4e250",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e4dc",
      "incomplete_value": false,
      "site": "00b4e4f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e258",
      "incomplete_value": false,
      "site": "00b4e26c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e4cc",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e4dc",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e4f8",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e4cc",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e4dc",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e4f8",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e234.md#insn-00b4e26c) · [`00b4e274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e234.md#insn-00b4e274) · [`00b4e248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e234.md#insn-00b4e248)
- 新版 [`00b4e4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4f0) · [`00b4e4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4f8) · [`00b4e4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e4b8.md#insn-00b4e4cc)

~~~diff
- 00b4e26c ["INT_ADD", "register:40f0:8", ["const:b4e26c:8", "const:4:8"]]
- 00b4e26c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e4f0 ["INT_ADD", "register:40f0:8", ["const:b4e4f0:8", "const:4:8"]]
+ 00b4e4f0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e26c bytes 51370494
+ 00b4e4f0 bytes 54370494
- 00b4e274 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00b4e274 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e4f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00b4e4f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e274 bytes 80a606f9
+ 00b4e4f8 bytes 80e607f9
- 00b4e248 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00b4e248 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e4cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00b4e4cc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e248 bytes 81a646f9
+ 00b4e4cc bytes 81e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d25180272b3e1195a24157cdf26d8192"></a>

### [`00b4e2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2a4.md) → [`00b4e528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md) _ZN8firebase4util3set11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c5a0.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c830.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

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
      "definition_site": "00b4e544",
      "incomplete_value": false,
      "site": "00b4e548",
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
      "definition_site": "00b4e2c0",
      "incomplete_value": false,
      "site": "00b4e2c4",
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
      "definition_site": "00b4e554",
      "incomplete_value": true,
      "site": "00b4e560",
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
      "definition_site": "00b4e2d0",
      "incomplete_value": true,
      "site": "00b4e2dc",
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
      "00b4e544",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4e554",
      "DATA",
      [
        "storage",
        "01126d58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e544",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4e554",
      "DATA",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2a4.md#insn-00b4e2c4) · [`00b4e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2a4.md#insn-00b4e2c0) · [`00b4e2cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2a4.md#insn-00b4e2cc)
- 新版 [`00b4e548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e548) · [`00b4e544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e544) · [`00b4e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e528.md#insn-00b4e550)

~~~diff
- 00b4e2c4 ["INT_ADD", "register:40f0:8", ["const:b4e2c4:8", "const:4:8"]]
- 00b4e2c4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e548 ["INT_ADD", "register:40f0:8", ["const:b4e548:8", "const:4:8"]]
+ 00b4e548 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4e2c4 bytes 77370494
+ 00b4e548 bytes 7a370494
- 00b4e2c0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4e2c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e2c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e2c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e544 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4e544 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e544 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e544 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e2c0 bytes 008c1191
+ 00b4e544 bytes 00600f91
- 00b4e2cc ["COPY", "tmp:0:8", ["const:d58:8"]]
- 00b4e2cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e2cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e2cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4e550 ["COPY", "tmp:0:8", ["const:fd8:8"]]
+ 00b4e550 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e550 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e550 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4e2cc bytes 08613591
+ 00b4e550 bytes 08613f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-353ec3c1ac425855126b2d2e6c571653"></a>

### [`00b4e2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2e0.md) → [`00b4e564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md) _ZN8firebase4util3set13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e5a4",
      "incomplete_value": true,
      "site": "00b4e5a4",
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
            "const:fc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e320",
      "incomplete_value": true,
      "site": "00b4e320",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e580",
      "incomplete_value": true,
      "site": "00b4e580",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e2fc",
      "incomplete_value": true,
      "site": "00b4e2fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e588",
      "incomplete_value": false,
      "site": "00b4e59c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:577:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e304",
      "incomplete_value": false,
      "site": "00b4e318",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:602:8"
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
      "00b4e578",
      "READ",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e588",
      "PARAM",
      [
        "storage",
        "002b0602",
        null,
        "string"
      ]
    ],
    [
      "00b4e5a4",
      "WRITE",
      [
        "storage",
        "01126d48",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e578",
      "READ",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e588",
      "PARAM",
      [
        "storage",
        "002b0577",
        null,
        "string"
      ]
    ],
    [
      "00b4e5a4",
      "WRITE",
      [
        "storage",
        "01126fc8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2e0.md#insn-00b4e318) · [`00b4e320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2e0.md#insn-00b4e320) · [`00b4e2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e2e0.md#insn-00b4e2f4)
- 新版 [`00b4e59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e59c) · [`00b4e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e5a4) · [`00b4e578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e564.md#insn-00b4e578)

~~~diff
- 00b4e318 ["INT_ADD", "register:40f0:8", ["const:b4e318:8", "const:4:8"]]
- 00b4e318 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e59c ["INT_ADD", "register:40f0:8", ["const:b4e59c:8", "const:4:8"]]
+ 00b4e59c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e318 bytes 26370494
+ 00b4e59c bytes 29370494
- 00b4e320 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00b4e320 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e5a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00b4e5a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e320 bytes 80a606f9
+ 00b4e5a4 bytes 80e607f9
- 00b4e2f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
- 00b4e2f4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e578 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fc8:8"]]
+ 00b4e578 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e2f4 bytes 81a646f9
+ 00b4e578 bytes 81e647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c3410c82246c1c9f5f3d19338454079"></a>

### [`00b4e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e350.md) → [`00b4e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md) _ZN8firebase4util3set10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4e5f0",
      "incomplete_value": false,
      "site": "00b4e5f4",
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
      "definition_site": "00b4e36c",
      "incomplete_value": false,
      "site": "00b4e370",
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
      "definition_site": "00b4e600",
      "incomplete_value": true,
      "site": "00b4e60c",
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
      "definition_site": "00b4e37c",
      "incomplete_value": true,
      "site": "00b4e388",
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
      "00b4e5f0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4e600",
      "DATA",
      [
        "storage",
        "01126d60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e5f0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4e600",
      "DATA",
      [
        "storage",
        "01126fe0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e350.md#insn-00b4e370) · [`00b4e36c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e350.md#insn-00b4e36c) · [`00b4e378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e350.md#insn-00b4e378)
- 新版 [`00b4e5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5f4) · [`00b4e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5f0) · [`00b4e5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e5d4.md#insn-00b4e5fc)

~~~diff
- 00b4e370 ["INT_ADD", "register:40f0:8", ["const:b4e370:8", "const:4:8"]]
- 00b4e370 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e5f4 ["INT_ADD", "register:40f0:8", ["const:b4e5f4:8", "const:4:8"]]
+ 00b4e5f4 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4e370 bytes 4c370494
+ 00b4e5f4 bytes 4f370494
- 00b4e36c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4e36c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e36c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e36c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e5f0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4e5f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e5f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e5f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e36c bytes 00681891
+ 00b4e5f0 bytes 003c1691
- 00b4e378 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00b4e378 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e378 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e378 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4e5fc ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00b4e5fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e5fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e5fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4e378 bytes 08813591
+ 00b4e5fc bytes 08813f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-704218493b8157c1e35901c326e80dc7"></a>

### [`00b4e38c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e38c.md) → [`00b4e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md) _ZN8firebase4util11short_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4e63c",
      "incomplete_value": true,
      "site": "00b4e63c",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3b8",
      "incomplete_value": true,
      "site": "00b4e3b8",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e624",
      "incomplete_value": true,
      "site": "00b4e624",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3a0",
      "incomplete_value": true,
      "site": "00b4e3a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e3a0"
      ],
      [
        "FALL_THROUGH",
        "00b4e624"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e624",
      "incomplete_value": true,
      "site": "00b4e63c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3a0",
      "incomplete_value": true,
      "site": "00b4e3b8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e620",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e63c",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e620",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e63c",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e38c.md#insn-00b4e3b8) · [`00b4e39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e38c.md#insn-00b4e39c) · [`00b4e3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e38c.md#insn-00b4e3b0)
- 新版 [`00b4e63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e63c) · [`00b4e620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e620) · [`00b4e634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e610.md#insn-00b4e634)

~~~diff
- 00b4e3b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e3b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e63c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e63c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e3b8 bytes 60b606f9
+ 00b4e63c bytes 60f607f9
- 00b4e39c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e39c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e620 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e620 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e39c bytes 68b646f9
+ 00b4e620 bytes 68f647f9
- 00b4e3b0 ["INT_ADD", "register:40f0:8", ["const:b4e3b0:8", "const:4:8"]]
- 00b4e3b0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e634 ["INT_ADD", "register:40f0:8", ["const:b4e634:8", "const:4:8"]]
+ 00b4e634 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e3b0 bytes 00370494
+ 00b4e634 bytes 03370494
~~~


<a id="compare-bef8e8d359eb719c624a886c1df91aad"></a>

### [`00b4e3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e3cc.md) → [`00b4e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md) _ZN8firebase4util11short_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4e67c",
      "incomplete_value": true,
      "site": "00b4e67c",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3f8",
      "incomplete_value": true,
      "site": "00b4e3f8",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e664",
      "incomplete_value": true,
      "site": "00b4e664",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3e0",
      "incomplete_value": true,
      "site": "00b4e3e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e3e0"
      ],
      [
        "FALL_THROUGH",
        "00b4e664"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e664",
      "incomplete_value": true,
      "site": "00b4e67c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e3e0",
      "incomplete_value": true,
      "site": "00b4e3f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e660",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e67c",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e660",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e67c",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e3cc.md#insn-00b4e3f8) · [`00b4e3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e3cc.md#insn-00b4e3dc) · [`00b4e3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e3cc.md#insn-00b4e3f0)
- 新版 [`00b4e67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e67c) · [`00b4e660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e660) · [`00b4e674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e650.md#insn-00b4e674)

~~~diff
- 00b4e3f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e3f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e67c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e67c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e3f8 bytes 60b606f9
+ 00b4e67c bytes 60f607f9
- 00b4e3dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e3dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e660 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e660 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e3dc bytes 68b646f9
+ 00b4e660 bytes 68f647f9
- 00b4e3f0 ["INT_ADD", "register:40f0:8", ["const:b4e3f0:8", "const:4:8"]]
- 00b4e3f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e674 ["INT_ADD", "register:40f0:8", ["const:b4e674:8", "const:4:8"]]
+ 00b4e674 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e3f0 bytes f0360494
+ 00b4e674 bytes f3360494
~~~


<a id="compare-c910b18ee5d32ee06d34f094c8b6ecbb"></a>

### [`00b4e40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e40c.md) → [`00b4e690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md) _ZN8firebase4util11short_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4e6c0",
      "incomplete_value": true,
      "site": "00b4e6c0",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e43c",
      "incomplete_value": true,
      "site": "00b4e43c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e6a4",
      "incomplete_value": true,
      "site": "00b4e6a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e420",
      "incomplete_value": true,
      "site": "00b4e420",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e420"
      ],
      [
        "FALL_THROUGH",
        "00b4e6a4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e6a4",
      "incomplete_value": true,
      "site": "00b4e6c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e420",
      "incomplete_value": true,
      "site": "00b4e43c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e6a0",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e6c0",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e6a0",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e6c0",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e40c.md#insn-00b4e43c) · [`00b4e41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e40c.md#insn-00b4e41c) · [`00b4e434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e40c.md#insn-00b4e434)
- 新版 [`00b4e6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e6c0) · [`00b4e6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e6a0) · [`00b4e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e690.md#insn-00b4e6b8)

~~~diff
- 00b4e43c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e43c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e6c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e6c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e43c bytes 60b606f9
+ 00b4e6c0 bytes 60f607f9
- 00b4e41c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e41c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e6a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e6a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e41c bytes 68b646f9
+ 00b4e6a0 bytes 68f647f9
- 00b4e434 ["INT_ADD", "register:40f0:8", ["const:b4e434:8", "const:4:8"]]
- 00b4e434 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e6b8 ["INT_ADD", "register:40f0:8", ["const:b4e6b8:8", "const:4:8"]]
+ 00b4e6b8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e434 bytes df360494
+ 00b4e6b8 bytes e2360494
~~~


<a id="compare-35904cdf3da90ace320299af9f45df9f"></a>

### [`00b4e450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e450.md) → [`00b4e6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md) _ZN8firebase4util11short_class10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e704",
      "incomplete_value": true,
      "site": "00b4e704",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e480",
      "incomplete_value": true,
      "site": "00b4e480",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e6e8",
      "incomplete_value": true,
      "site": "00b4e6e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e464",
      "incomplete_value": true,
      "site": "00b4e464",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e464"
      ],
      [
        "FALL_THROUGH",
        "00b4e6e8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e6e8",
      "incomplete_value": true,
      "site": "00b4e704",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e464",
      "incomplete_value": true,
      "site": "00b4e480",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e6e4",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e704",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e6e4",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e704",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e450.md#insn-00b4e480) · [`00b4e460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e450.md#insn-00b4e460) · [`00b4e478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e450.md#insn-00b4e478)
- 新版 [`00b4e704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e704) · [`00b4e6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e6e4) · [`00b4e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e6d4.md#insn-00b4e6fc)

~~~diff
- 00b4e480 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e480 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e704 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e704 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e480 bytes 60b606f9
+ 00b4e704 bytes 60f607f9
- 00b4e460 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
- 00b4e460 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e6e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fe8:8"]]
+ 00b4e6e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e460 bytes 68b646f9
+ 00b4e6e4 bytes 68f647f9
- 00b4e478 ["INT_ADD", "register:40f0:8", ["const:b4e478:8", "const:4:8"]]
- 00b4e478 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e6fc ["INT_ADD", "register:40f0:8", ["const:b4e6fc:8", "const:4:8"]]
+ 00b4e6fc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e478 bytes ce360494
+ 00b4e6fc bytes d1360494
~~~


<a id="compare-484b13b6058f9c48cb95376b1f734c1b"></a>

### [`00b4e4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e4a0.md) → [`00b4e724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md) _ZN8firebase4util11short_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4e7ac",
      "incomplete_value": true,
      "site": "00b4e7ac",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e528",
      "incomplete_value": true,
      "site": "00b4e528",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4e758",
      "incomplete_value": true,
      "site": "00b4e764",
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
                "const:fe8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e4d4",
      "incomplete_value": true,
      "site": "00b4e4e0",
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
                "const:d68:8"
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
      "00b4e738",
      "READ",
      [
        "storage",
        "01126d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e758",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e7ac",
      "WRITE",
      [
        "storage",
        "01126d70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e738",
      "READ",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e758",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e7ac",
      "WRITE",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e4a0.md#insn-00b4e4e0) · [`00b4e528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e4a0.md#insn-00b4e528) · [`00b4e4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e4a0.md#insn-00b4e4b4)
- 新版 [`00b4e764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e764) · [`00b4e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e7ac) · [`00b4e738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e724.md#insn-00b4e738)

~~~diff
- 00b4e4e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e4e0 ["INT_ADD", "register:40f0:8", ["const:b4e4e0:8", "const:4:8"]]
- 00b4e4e0 ["CALLIND", null, ["register:0:8"]]
+ 00b4e764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e764 ["INT_ADD", "register:40f0:8", ["const:b4e764:8", "const:4:8"]]
+ 00b4e764 ["CALLIND", null, ["register:0:8"]]
- 00b4e4e0 bytes 00013fd6
+ 00b4e764 bytes 00013fd6
- 00b4e528 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e528 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d70:8"]]
- 00b4e528 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4e7ac ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4e7ac ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ff0:8"]]
+ 00b4e7ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e528 bytes a0c23539
+ 00b4e7ac bytes a0c23f39
- 00b4e4b4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d70:8"]]
- 00b4e4b4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b4e4b4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b4e738 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ff0:8"]]
+ 00b4e738 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e738 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b4e4b4 bytes a8c27539
+ 00b4e738 bytes a8c27f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb1b16220c82e58c3c65ad6cd2ce3e80"></a>

### [`00b4e53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e53c.md) → [`00b4e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md) _ZN8firebase4util11short_class12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4e7fc",
      "incomplete_value": true,
      "site": "00b4e7fc",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e578",
      "incomplete_value": true,
      "site": "00b4e578",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4e84c",
      "incomplete_value": true,
      "site": "00b4e84c",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e5c8",
      "incomplete_value": true,
      "site": "00b4e5c8",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e7d8",
      "incomplete_value": true,
      "site": "00b4e7d8",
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
      "definition_site": "00b4e554",
      "incomplete_value": true,
      "site": "00b4e554",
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
      "00b4e7d4",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e7e0",
      "READ",
      [
        "storage",
        "01126d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e7fc",
      "WRITE",
      [
        "storage",
        "01126d70",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4e7d4",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e7e0",
      "READ",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4e7fc",
      "WRITE",
      [
        "storage",
        "01126ff0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e53c.md#insn-00b4e578) · [`00b4e5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e53c.md#insn-00b4e5c4) · [`00b4e5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e53c.md#insn-00b4e5c8)
- 新版 [`00b4e7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e7fc) · [`00b4e848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e848) · [`00b4e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e7c0.md#insn-00b4e84c)

~~~diff
- 00b4e578 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e578 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e578 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d70:8"]]
- 00b4e578 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4e7fc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4e7fc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4e7fc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ff0:8"]]
+ 00b4e7fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e578 bytes bfc23539
+ 00b4e7fc bytes bfc23f39
- 00b4e5c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e5c4 ["INT_ADD", "register:40f0:8", ["const:b4e5c4:8", "const:4:8"]]
- 00b4e5c4 ["CALLIND", null, ["register:0:8"]]
+ 00b4e848 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4e848 ["INT_ADD", "register:40f0:8", ["const:b4e848:8", "const:4:8"]]
+ 00b4e848 ["CALLIND", null, ["register:0:8"]]
- 00b4e5c4 bytes 00013fd6
+ 00b4e848 bytes 00013fd6
- 00b4e5c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00b4e5c8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e5c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4e84c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
+ 00b4e84c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4e84c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e5c8 bytes 9fb606f9
+ 00b4e84c bytes 9ff607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b956bd56e75c6443eda9e1eaa048be0"></a>

### [`00b4e5dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e5dc.md) → [`00b4e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md) _ZN8firebase4util11short_class14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e8a0",
      "incomplete_value": true,
      "site": "00b4e8a0",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e61c",
      "incomplete_value": true,
      "site": "00b4e61c",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e87c",
      "incomplete_value": true,
      "site": "00b4e87c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e5f8",
      "incomplete_value": true,
      "site": "00b4e5f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e5f8"
      ],
      [
        "FALL_THROUGH",
        "00b4e87c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e87c",
      "incomplete_value": true,
      "site": "00b4e8a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e5f8",
      "incomplete_value": true,
      "site": "00b4e61c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e874",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e8a0",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e8b4",
      "PARAM",
      [
        "storage",
        "00c91170",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b4e874",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e8a0",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e8b4",
      "PARAM",
      [
        "storage",
        "00c91400",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e5dc.md#insn-00b4e61c) · [`00b4e5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e5dc.md#insn-00b4e5f0) · [`00b4e614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e5dc.md#insn-00b4e614)
- 新版 [`00b4e8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e8a0) · [`00b4e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e874) · [`00b4e898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e860.md#insn-00b4e898)

~~~diff
- 00b4e61c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00b4e61c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e8a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
+ 00b4e8a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e61c bytes 80b606f9
+ 00b4e8a0 bytes 80f607f9
- 00b4e5f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00b4e5f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e874 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
+ 00b4e874 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e5f0 bytes 81b646f9
+ 00b4e874 bytes 81f647f9
- 00b4e614 ["INT_ADD", "register:40f0:8", ["const:b4e614:8", "const:4:8"]]
- 00b4e614 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e898 ["INT_ADD", "register:40f0:8", ["const:b4e898:8", "const:4:8"]]
+ 00b4e898 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e614 bytes 67360494
+ 00b4e898 bytes 6a360494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f51df0e1571b39fe4cee1b51636742c7"></a>

### [`00b4e64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e64c.md) → [`00b4e8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md) _ZN8firebase4util11short_class11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4e8ec",
      "incomplete_value": false,
      "site": "00b4e8f0",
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
      "definition_site": "00b4e668",
      "incomplete_value": false,
      "site": "00b4e66c",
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
      "definition_site": "00b4e8fc",
      "incomplete_value": true,
      "site": "00b4e908",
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
      "definition_site": "00b4e678",
      "incomplete_value": true,
      "site": "00b4e684",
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
      "00b4e8ec",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4e8fc",
      "DATA",
      [
        "storage",
        "01126d78",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e8ec",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4e8fc",
      "DATA",
      [
        "storage",
        "01126ff8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e64c.md#insn-00b4e66c) · [`00b4e668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e64c.md#insn-00b4e668) · [`00b4e674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e64c.md#insn-00b4e674)
- 新版 [`00b4e8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8f0) · [`00b4e8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8ec) · [`00b4e8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e8d0.md#insn-00b4e8f8)

~~~diff
- 00b4e66c ["INT_ADD", "register:40f0:8", ["const:b4e66c:8", "const:4:8"]]
- 00b4e66c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e8f0 ["INT_ADD", "register:40f0:8", ["const:b4e8f0:8", "const:4:8"]]
+ 00b4e8f0 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4e66c bytes 8d360494
+ 00b4e8f0 bytes 90360494
- 00b4e668 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4e668 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e668 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e668 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e8ec ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4e8ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e8ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e8ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e668 bytes 008c1191
+ 00b4e8ec bytes 00600f91
- 00b4e674 ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00b4e674 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e674 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b4e674 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b4e8f8 ["COPY", "tmp:0:8", ["const:ff8:8"]]
+ 00b4e8f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e8f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b4e8f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b4e674 bytes 08e13591
+ 00b4e8f8 bytes 08e13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4614826dfa1ef6ccf92957d2c0f0ab72"></a>

### [`00b4e688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e688.md) → [`00b4e90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md) _ZN8firebase4util11short_class13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4e94c",
      "incomplete_value": true,
      "site": "00b4e94c",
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
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6c8",
      "incomplete_value": true,
      "site": "00b4e6c8",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4e928",
      "incomplete_value": true,
      "site": "00b4e928",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6a4",
      "incomplete_value": true,
      "site": "00b4e6a4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00b4e6a4"
      ],
      [
        "FALL_THROUGH",
        "00b4e928"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00b4e928",
      "incomplete_value": true,
      "site": "00b4e94c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e6a4",
      "incomplete_value": true,
      "site": "00b4e6c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00b4e920",
      "READ",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e94c",
      "WRITE",
      [
        "storage",
        "01126d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e964",
      "PARAM",
      [
        "storage",
        "01126d88",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e920",
      "READ",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e94c",
      "WRITE",
      [
        "storage",
        "01126fe8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e964",
      "PARAM",
      [
        "storage",
        "01127008",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e688.md#insn-00b4e6c8) · [`00b4e69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e688.md#insn-00b4e69c) · [`00b4e6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e688.md#insn-00b4e6c0)
- 新版 [`00b4e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e94c) · [`00b4e920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e920) · [`00b4e944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e90c.md#insn-00b4e944)

~~~diff
- 00b4e6c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00b4e6c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e94c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
+ 00b4e94c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e6c8 bytes 80b606f9
+ 00b4e94c bytes 80f607f9
- 00b4e69c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
- 00b4e69c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4e920 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
+ 00b4e920 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4e69c bytes 81b646f9
+ 00b4e920 bytes 81f647f9
- 00b4e6c0 ["INT_ADD", "register:40f0:8", ["const:b4e6c0:8", "const:4:8"]]
- 00b4e6c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e944 ["INT_ADD", "register:40f0:8", ["const:b4e944:8", "const:4:8"]]
+ 00b4e944 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e6c0 bytes 3c360494
+ 00b4e944 bytes 3f360494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-546bfb9807091362765fe2cb602a3497"></a>

### [`00b4e6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e6f8.md) → [`00b4e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md) _ZN8firebase4util11short_class10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4e998",
      "incomplete_value": false,
      "site": "00b4e99c",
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
      "definition_site": "00b4e714",
      "incomplete_value": false,
      "site": "00b4e718",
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
      "definition_site": "00b4e9a8",
      "incomplete_value": true,
      "site": "00b4e9b4",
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
      "definition_site": "00b4e724",
      "incomplete_value": true,
      "site": "00b4e730",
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
      "00b4e998",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4e9a8",
      "DATA",
      [
        "storage",
        "01126d88",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4e998",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4e9a8",
      "DATA",
      [
        "storage",
        "01127008",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e6f8.md#insn-00b4e718) · [`00b4e714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e6f8.md#insn-00b4e714) · [`00b4e71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e6f8.md#insn-00b4e71c)
- 新版 [`00b4e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e99c) · [`00b4e998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e998) · [`00b4e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e97c.md#insn-00b4e9a0)

~~~diff
- 00b4e718 ["INT_ADD", "register:40f0:8", ["const:b4e718:8", "const:4:8"]]
- 00b4e718 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4e99c ["INT_ADD", "register:40f0:8", ["const:b4e99c:8", "const:4:8"]]
+ 00b4e99c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4e718 bytes 62360494
+ 00b4e99c bytes 65360494
- 00b4e714 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4e714 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e714 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4e714 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4e998 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4e998 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e998 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4e998 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4e714 bytes 00681891
+ 00b4e998 bytes 003c1691
- 00b4e71c ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4e9a0 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4e71c bytes c82e0090
+ 00b4e9a0 bytes c82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e52f3e42556c89ff07f5ad5127cb1db6"></a>

### [`00b4e734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e734.md) → [`00b4e9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md) _ZN8firebase4util6string19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4e9e4",
      "incomplete_value": true,
      "site": "00b4e9e4",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e760",
      "incomplete_value": true,
      "site": "00b4e760",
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
            "const:d90:8"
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
      "definition_site": "00b4e9cc",
      "incomplete_value": true,
      "site": "00b4e9cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e748",
      "incomplete_value": true,
      "site": "00b4e748",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4e9d8",
      "incomplete_value": false,
      "site": "00b4e9dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e754",
      "incomplete_value": false,
      "site": "00b4e758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4e9c8",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e9d8",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4e9e4",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4e9c8",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4e9d8",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4e9e4",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e734.md#insn-00b4e758) · [`00b4e760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e734.md#insn-00b4e760) · [`00b4e740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e734.md#insn-00b4e740)
- 新版 [`00b4e9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9dc) · [`00b4e9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9e4) · [`00b4e9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9b8.md#insn-00b4e9c4)

~~~diff
- 00b4e758 ["INT_ADD", "register:40f0:8", ["const:b4e758:8", "const:4:8"]]
- 00b4e758 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4e9dc ["INT_ADD", "register:40f0:8", ["const:b4e9dc:8", "const:4:8"]]
+ 00b4e9dc ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e758 bytes 16360494
+ 00b4e9dc bytes 19360494
- 00b4e760 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
- 00b4e760 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4e9e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
+ 00b4e9e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e760 bytes 60ca06f9
+ 00b4e9e4 bytes 600a00f9
- 00b4e740 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4e9c4 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4e740 bytes d32e0090
+ 00b4e9c4 bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8fcd24a00940d8d32ab011216cdd53d"></a>

### [`00b4e774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e774.md) → [`00b4e9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md) _ZN8firebase4util6string19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4ea24",
      "incomplete_value": true,
      "site": "00b4ea24",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7a0",
      "incomplete_value": true,
      "site": "00b4e7a0",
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
            "const:d90:8"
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
      "definition_site": "00b4ea0c",
      "incomplete_value": true,
      "site": "00b4ea0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e788",
      "incomplete_value": true,
      "site": "00b4e788",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ea14",
      "incomplete_value": false,
      "site": "00b4ea1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e790",
      "incomplete_value": false,
      "site": "00b4e798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4ea08",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea14",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4ea24",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ea08",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea14",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4ea24",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e774.md#insn-00b4e798) · [`00b4e7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e774.md#insn-00b4e7a0) · [`00b4e780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e774.md#insn-00b4e780)
- 新版 [`00b4ea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea1c) · [`00b4ea24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea24) · [`00b4ea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e9f8.md#insn-00b4ea04)

~~~diff
- 00b4e798 ["INT_ADD", "register:40f0:8", ["const:b4e798:8", "const:4:8"]]
- 00b4e798 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ea1c ["INT_ADD", "register:40f0:8", ["const:b4ea1c:8", "const:4:8"]]
+ 00b4ea1c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e798 bytes 06360494
+ 00b4ea1c bytes 09360494
- 00b4e7a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
- 00b4e7a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ea24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
+ 00b4ea24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e7a0 bytes 60ca06f9
+ 00b4ea24 bytes 600a00f9
- 00b4e780 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ea04 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4e780 bytes d32e0090
+ 00b4ea04 bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58dfcafb8e73ed265eea83d8bdfc4ca7"></a>

### [`00b4e7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7b4.md) → [`00b4ea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md) _ZN8firebase4util6string10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4ea68",
      "incomplete_value": true,
      "site": "00b4ea68",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7e4",
      "incomplete_value": true,
      "site": "00b4e7e4",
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
            "const:d90:8"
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
      "definition_site": "00b4ea4c",
      "incomplete_value": true,
      "site": "00b4ea4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7c8",
      "incomplete_value": true,
      "site": "00b4e7c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ea58",
      "incomplete_value": false,
      "site": "00b4ea60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e7d4",
      "incomplete_value": false,
      "site": "00b4e7dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4ea48",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea58",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4ea68",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ea48",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea58",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4ea68",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7b4.md#insn-00b4e7dc) · [`00b4e7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7b4.md#insn-00b4e7e4) · [`00b4e7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7b4.md#insn-00b4e7c0)
- 新版 [`00b4ea60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea60) · [`00b4ea68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea68) · [`00b4ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea38.md#insn-00b4ea44)

~~~diff
- 00b4e7dc ["INT_ADD", "register:40f0:8", ["const:b4e7dc:8", "const:4:8"]]
- 00b4e7dc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ea60 ["INT_ADD", "register:40f0:8", ["const:b4ea60:8", "const:4:8"]]
+ 00b4ea60 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e7dc bytes f5350494
+ 00b4ea60 bytes f8350494
- 00b4e7e4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
- 00b4e7e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ea68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
+ 00b4ea68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e7e4 bytes 60ca06f9
+ 00b4ea68 bytes 600a00f9
- 00b4e7c0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ea44 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4e7c0 bytes d32e0090
+ 00b4ea44 bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71469af9d2d45eb2af2aa6888e0e12a5"></a>

### [`00b4e7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7f8.md) → [`00b4ea7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md) _ZN8firebase4util6string10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4eaac",
      "incomplete_value": true,
      "site": "00b4eaac",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e828",
      "incomplete_value": true,
      "site": "00b4e828",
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
            "const:d90:8"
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
      "definition_site": "00b4ea90",
      "incomplete_value": true,
      "site": "00b4ea90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e80c",
      "incomplete_value": true,
      "site": "00b4e80c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ea98",
      "incomplete_value": false,
      "site": "00b4eaa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e814",
      "incomplete_value": false,
      "site": "00b4e820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4ea8c",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea98",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4eaac",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ea8c",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ea98",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4eaac",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7f8.md#insn-00b4e820) · [`00b4e828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7f8.md#insn-00b4e828) · [`00b4e804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e7f8.md#insn-00b4e804)
- 新版 [`00b4eaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4eaa4) · [`00b4eaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4eaac) · [`00b4ea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ea7c.md#insn-00b4ea88)

~~~diff
- 00b4e820 ["INT_ADD", "register:40f0:8", ["const:b4e820:8", "const:4:8"]]
- 00b4e820 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4eaa4 ["INT_ADD", "register:40f0:8", ["const:b4eaa4:8", "const:4:8"]]
+ 00b4eaa4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e820 bytes e4350494
+ 00b4eaa4 bytes e7350494
- 00b4e828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
- 00b4e828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eaac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
+ 00b4eaac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e828 bytes 60ca06f9
+ 00b4eaac bytes 600a00f9
- 00b4e804 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ea88 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4e804 bytes d32e0090
+ 00b4ea88 bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1caf1a583bf7f8713ee43972292cc458"></a>

### [`00b4e848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e848.md) → [`00b4eacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md) _ZN8firebase4util6string15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4eb54",
      "incomplete_value": true,
      "site": "00b4eb54",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e8d0",
      "incomplete_value": true,
      "site": "00b4e8d0",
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
            "const:d98:8"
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
      "definition_site": "00b4eb00",
      "incomplete_value": true,
      "site": "00b4eb0c",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e87c",
      "incomplete_value": true,
      "site": "00b4e888",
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
                "const:d90:8"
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
      "00b4eae0",
      "READ",
      [
        "storage",
        "01126d98",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eb00",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eb54",
      "WRITE",
      [
        "storage",
        "01126d98",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4eae0",
      "READ",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eb00",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eb54",
      "WRITE",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e848.md#insn-00b4e888) · [`00b4e8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e848.md#insn-00b4e8d0) · [`00b4e858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e848.md#insn-00b4e858)
- 新版 [`00b4eb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eb0c) · [`00b4eb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eb54) · [`00b4eadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eacc.md#insn-00b4eadc)

~~~diff
- 00b4e888 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e888 ["INT_ADD", "register:40f0:8", ["const:b4e888:8", "const:4:8"]]
- 00b4e888 ["CALLIND", null, ["register:0:8"]]
+ 00b4eb0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4eb0c ["INT_ADD", "register:40f0:8", ["const:b4eb0c:8", "const:4:8"]]
+ 00b4eb0c ["CALLIND", null, ["register:0:8"]]
- 00b4e888 bytes 00013fd6
+ 00b4eb0c bytes 00013fd6
- 00b4e8d0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e8d0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d98:8"]]
- 00b4e8d0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4eb54 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4eb54 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:18:8"]]
+ 00b4eb54 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e8d0 bytes a0623639
+ 00b4eb54 bytes a0620039
- 00b4e858 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4eadc ["COPY", "register:40a8:8", ["const:1127000:8"]]
- 00b4e858 bytes d52e0090
+ 00b4eadc bytes d52e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7741169768203dbc6ddc9b2ec2b434bd"></a>

### [`00b4e8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e8e4.md) → [`00b4eb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md) _ZN8firebase4util6string12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4eba4",
      "incomplete_value": true,
      "site": "00b4eba4",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e920",
      "incomplete_value": true,
      "site": "00b4e920",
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
            "const:d98:8"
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
      "definition_site": "00b4ebf4",
      "incomplete_value": true,
      "site": "00b4ebf4",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e970",
      "incomplete_value": true,
      "site": "00b4e970",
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
            "const:d90:8"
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
      "definition_site": "00b4eb80",
      "incomplete_value": true,
      "site": "00b4eb80",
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
      "definition_site": "00b4e8fc",
      "incomplete_value": true,
      "site": "00b4e8fc",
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
      "00b4eb7c",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eb88",
      "READ",
      [
        "storage",
        "01126d98",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eba4",
      "WRITE",
      [
        "storage",
        "01126d98",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4eb7c",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eb88",
      "READ",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eba4",
      "WRITE",
      [
        "storage",
        "01127018",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e8e4.md#insn-00b4e920) · [`00b4e96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e8e4.md#insn-00b4e96c) · [`00b4e970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e8e4.md#insn-00b4e970)
- 新版 [`00b4eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4eba4) · [`00b4ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4ebf0) · [`00b4ebf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eb68.md#insn-00b4ebf4)

~~~diff
- 00b4e920 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e920 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e920 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d98:8"]]
- 00b4e920 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4eba4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4eba4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4eba4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:18:8"]]
+ 00b4eba4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e920 bytes bf623639
+ 00b4eba4 bytes bf620039
- 00b4e96c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e96c ["INT_ADD", "register:40f0:8", ["const:b4e96c:8", "const:4:8"]]
- 00b4e96c ["CALLIND", null, ["register:0:8"]]
+ 00b4ebf0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ebf0 ["INT_ADD", "register:40f0:8", ["const:b4ebf0:8", "const:4:8"]]
+ 00b4ebf0 ["CALLIND", null, ["register:0:8"]]
- 00b4e96c bytes 00013fd6
+ 00b4ebf0 bytes 00013fd6
- 00b4e970 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d90:8"]]
- 00b4e970 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e970 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4ebf4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
+ 00b4ebf4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4ebf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e970 bytes 9fca06f9
+ 00b4ebf4 bytes 9f0a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d2f3a1f70bcdb6db3baaafe3278ee49"></a>

### [`00b4e984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e984.md) → [`00b4ec08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md) _ZN8firebase4util6string14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ec48",
      "incomplete_value": true,
      "site": "00b4ec48",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e9c4",
      "incomplete_value": true,
      "site": "00b4e9c4",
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
            "const:d90:8"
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
      "definition_site": "00b4ec24",
      "incomplete_value": true,
      "site": "00b4ec24",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e9a0",
      "incomplete_value": true,
      "site": "00b4e9a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ec2c",
      "incomplete_value": false,
      "site": "00b4ec40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e9a8",
      "incomplete_value": false,
      "site": "00b4e9bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4ec1c",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ec2c",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4ec48",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ec1c",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ec2c",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4ec48",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e984.md#insn-00b4e9bc) · [`00b4e9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e984.md#insn-00b4e9c4) · [`00b4e990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e984.md#insn-00b4e990)
- 新版 [`00b4ec40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec40) · [`00b4ec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec48) · [`00b4ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec08.md#insn-00b4ec14)

~~~diff
- 00b4e9bc ["INT_ADD", "register:40f0:8", ["const:b4e9bc:8", "const:4:8"]]
- 00b4e9bc ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ec40 ["INT_ADD", "register:40f0:8", ["const:b4ec40:8", "const:4:8"]]
+ 00b4ec40 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4e9bc bytes 7d350494
+ 00b4ec40 bytes 80350494
- 00b4e9c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d90:8"]]
- 00b4e9c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ec48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
+ 00b4ec48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e9c4 bytes 80ca06f9
+ 00b4ec48 bytes 800a00f9
- 00b4e990 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ec14 ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4e990 bytes d42e0090
+ 00b4ec14 bytes d42e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aec4049554bf24a6c3d37e05e62d6aa1"></a>

### [`00b4e9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e9f4.md) → [`00b4ec78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md) _ZN8firebase4util6string11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4ec94",
      "incomplete_value": false,
      "site": "00b4ec98",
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
      "definition_site": "00b4ea10",
      "incomplete_value": false,
      "site": "00b4ea14",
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
      "definition_site": "00b4eca4",
      "incomplete_value": true,
      "site": "00b4ecb0",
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
      "definition_site": "00b4ea20",
      "incomplete_value": true,
      "site": "00b4ea2c",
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
      "00b4ec94",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4eca4",
      "DATA",
      [
        "storage",
        "01126da0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4ec94",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4eca4",
      "DATA",
      [
        "storage",
        "01127020",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ea14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e9f4.md#insn-00b4ea14) · [`00b4ea10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e9f4.md#insn-00b4ea10) · [`00b4ea18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4e9f4.md#insn-00b4ea18)
- 新版 [`00b4ec98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec98) · [`00b4ec94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec94) · [`00b4ec9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ec78.md#insn-00b4ec9c)

~~~diff
- 00b4ea14 ["INT_ADD", "register:40f0:8", ["const:b4ea14:8", "const:4:8"]]
- 00b4ea14 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4ec98 ["INT_ADD", "register:40f0:8", ["const:b4ec98:8", "const:4:8"]]
+ 00b4ec98 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4ea14 bytes a3350494
+ 00b4ec98 bytes a6350494
- 00b4ea10 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4ea10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ea10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ea10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ec94 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4ec94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ec94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ec94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ea10 bytes 008c1191
+ 00b4ec94 bytes 00600f91
- 00b4ea18 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4ec9c ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4ea18 bytes c82e0090
+ 00b4ec9c bytes c82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4343a4d5dc827e2d21fbb3b472c655d"></a>

### [`00b4ea30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ea30.md) → [`00b4ecb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md) _ZN8firebase4util6string13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ecf4",
      "incomplete_value": true,
      "site": "00b4ecf4",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea70",
      "incomplete_value": true,
      "site": "00b4ea70",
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
            "const:d90:8"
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
      "definition_site": "00b4ecd0",
      "incomplete_value": true,
      "site": "00b4ecd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea4c",
      "incomplete_value": true,
      "site": "00b4ea4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ecd8",
      "incomplete_value": false,
      "site": "00b4ecec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ea54",
      "incomplete_value": false,
      "site": "00b4ea68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:b11:8"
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
      "00b4ecc8",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecd8",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "00b4ecf4",
      "WRITE",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ecc8",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ecd8",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "00b4ecf4",
      "WRITE",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ea68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ea30.md#insn-00b4ea68) · [`00b4ea70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ea30.md#insn-00b4ea70) · [`00b4ea3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ea30.md#insn-00b4ea3c)
- 新版 [`00b4ecec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecec) · [`00b4ecf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecf4) · [`00b4ecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ecb4.md#insn-00b4ecc0)

~~~diff
- 00b4ea68 ["INT_ADD", "register:40f0:8", ["const:b4ea68:8", "const:4:8"]]
- 00b4ea68 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ecec ["INT_ADD", "register:40f0:8", ["const:b4ecec:8", "const:4:8"]]
+ 00b4ecec ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ea68 bytes 52350494
+ 00b4ecec bytes 55350494
- 00b4ea70 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d90:8"]]
- 00b4ea70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ecf4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:10:8"]]
+ 00b4ecf4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ea70 bytes 80ca06f9
+ 00b4ecf4 bytes 800a00f9
- 00b4ea3c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4ecc0 ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4ea3c bytes d42e0090
+ 00b4ecc0 bytes d42e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-246206193469f9bf1435cc2ad698b02d"></a>

### [`00b4eaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eaa0.md) → [`00b4ed24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md) _ZN8firebase4util6string10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4ed40",
      "incomplete_value": false,
      "site": "00b4ed44",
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
      "definition_site": "00b4eabc",
      "incomplete_value": false,
      "site": "00b4eac0",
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
      "definition_site": "00b4ed50",
      "incomplete_value": true,
      "site": "00b4ed5c",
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
      "definition_site": "00b4eacc",
      "incomplete_value": true,
      "site": "00b4ead8",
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
      "00b4ed40",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4ed50",
      "DATA",
      [
        "storage",
        "01126da8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4ed40",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4ed50",
      "DATA",
      [
        "storage",
        "01127028",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eaa0.md#insn-00b4eac0) · [`00b4eabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eaa0.md#insn-00b4eabc) · [`00b4eac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eaa0.md#insn-00b4eac4)
- 新版 [`00b4ed44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed44) · [`00b4ed40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed40) · [`00b4ed48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed24.md#insn-00b4ed48)

~~~diff
- 00b4eac0 ["INT_ADD", "register:40f0:8", ["const:b4eac0:8", "const:4:8"]]
- 00b4eac0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4ed44 ["INT_ADD", "register:40f0:8", ["const:b4ed44:8", "const:4:8"]]
+ 00b4ed44 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4eac0 bytes 78350494
+ 00b4ed44 bytes 7b350494
- 00b4eabc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4eabc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4eabc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4eabc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4ed40 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4ed40 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ed40 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4ed40 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4eabc bytes 00681891
+ 00b4ed40 bytes 003c1691
- 00b4eac4 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4ed48 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4eac4 bytes c82e0090
+ 00b4ed48 bytes c82e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2d47d0e16b20020e533a5199e4a5312"></a>

### [`00b4eadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eadc.md) → [`00b4ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md) _ZN8firebase4util9throwable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0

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
      "definition_site": "00b4ed8c",
      "incomplete_value": true,
      "site": "00b4ed8c",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb08",
      "incomplete_value": true,
      "site": "00b4eb08",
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
            "const:db0:8"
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
      "definition_site": "00b4ed74",
      "incomplete_value": true,
      "site": "00b4ed74",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eaf0",
      "incomplete_value": true,
      "site": "00b4eaf0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ed80",
      "incomplete_value": false,
      "site": "00b4ed84",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eafc",
      "incomplete_value": false,
      "site": "00b4eb00",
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
            "const:a37:8"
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
      "00b4ed70",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ed80",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4ed8c",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ed70",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ed80",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4ed8c",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eadc.md#insn-00b4eb00) · [`00b4eb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eadc.md#insn-00b4eb08) · [`00b4eae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eadc.md#insn-00b4eae8)
- 新版 [`00b4ed84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed84) · [`00b4ed8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed8c) · [`00b4ed6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ed60.md#insn-00b4ed6c)

~~~diff
- 00b4eb00 ["INT_ADD", "register:40f0:8", ["const:b4eb00:8", "const:4:8"]]
- 00b4eb00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ed84 ["INT_ADD", "register:40f0:8", ["const:b4ed84:8", "const:4:8"]]
+ 00b4ed84 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4eb00 bytes 2c350494
+ 00b4ed84 bytes 2f350494
- 00b4eb08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
- 00b4eb08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ed8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
+ 00b4ed8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eb08 bytes 60da06f9
+ 00b4ed8c bytes 601a00f9
- 00b4eae8 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ed6c ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4eae8 bytes d32e0090
+ 00b4ed6c bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1bcb1c84ba9d441beea3bf3a95afbab9"></a>

### [`00b4eb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb1c.md) → [`00b4eda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md) _ZN8firebase4util9throwable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4edcc",
      "incomplete_value": true,
      "site": "00b4edcc",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb48",
      "incomplete_value": true,
      "site": "00b4eb48",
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
            "const:db0:8"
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
      "definition_site": "00b4edb4",
      "incomplete_value": true,
      "site": "00b4edb4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb30",
      "incomplete_value": true,
      "site": "00b4eb30",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4edbc",
      "incomplete_value": false,
      "site": "00b4edc4",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb38",
      "incomplete_value": false,
      "site": "00b4eb40",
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
            "const:a37:8"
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
      "00b4edb0",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edbc",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4edcc",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4edb0",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4edbc",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4edcc",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb1c.md#insn-00b4eb40) · [`00b4eb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb1c.md#insn-00b4eb48) · [`00b4eb28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb1c.md#insn-00b4eb28)
- 新版 [`00b4edc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edc4) · [`00b4edcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edcc) · [`00b4edac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4eda0.md#insn-00b4edac)

~~~diff
- 00b4eb40 ["INT_ADD", "register:40f0:8", ["const:b4eb40:8", "const:4:8"]]
- 00b4eb40 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4edc4 ["INT_ADD", "register:40f0:8", ["const:b4edc4:8", "const:4:8"]]
+ 00b4edc4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4eb40 bytes 1c350494
+ 00b4edc4 bytes 1f350494
- 00b4eb48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
- 00b4eb48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4edcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
+ 00b4edcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eb48 bytes 60da06f9
+ 00b4edcc bytes 601a00f9
- 00b4eb28 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4edac ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4eb28 bytes d32e0090
+ 00b4edac bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e165f8e4f0999d98b10574405958d2f"></a>

### [`00b4eb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb5c.md) → [`00b4ede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md) _ZN8firebase4util9throwable10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4ee10",
      "incomplete_value": true,
      "site": "00b4ee10",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb8c",
      "incomplete_value": true,
      "site": "00b4eb8c",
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
            "const:db0:8"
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
      "definition_site": "00b4edf4",
      "incomplete_value": true,
      "site": "00b4edf4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb70",
      "incomplete_value": true,
      "site": "00b4eb70",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ee00",
      "incomplete_value": false,
      "site": "00b4ee08",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eb7c",
      "incomplete_value": false,
      "site": "00b4eb84",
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
            "const:a37:8"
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
      "00b4edf0",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee00",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4ee10",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4edf0",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee00",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4ee10",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eb84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb5c.md#insn-00b4eb84) · [`00b4eb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb5c.md#insn-00b4eb8c) · [`00b4eb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eb5c.md#insn-00b4eb68)
- 新版 [`00b4ee08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4ee08) · [`00b4ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4ee10) · [`00b4edec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ede0.md#insn-00b4edec)

~~~diff
- 00b4eb84 ["INT_ADD", "register:40f0:8", ["const:b4eb84:8", "const:4:8"]]
- 00b4eb84 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ee08 ["INT_ADD", "register:40f0:8", ["const:b4ee08:8", "const:4:8"]]
+ 00b4ee08 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4eb84 bytes 0b350494
+ 00b4ee08 bytes 0e350494
- 00b4eb8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
- 00b4eb8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ee10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
+ 00b4ee10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eb8c bytes 60da06f9
+ 00b4ee10 bytes 601a00f9
- 00b4eb68 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4edec ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4eb68 bytes d32e0090
+ 00b4edec bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f1164543e5b3b6a412ccf8f68c6b82a"></a>

### [`00b4eba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eba0.md) → [`00b4ee24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md) _ZN8firebase4util9throwable10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4ee54",
      "incomplete_value": true,
      "site": "00b4ee54",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ebd0",
      "incomplete_value": true,
      "site": "00b4ebd0",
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
            "const:db0:8"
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
      "definition_site": "00b4ee38",
      "incomplete_value": true,
      "site": "00b4ee38",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ebb4",
      "incomplete_value": true,
      "site": "00b4ebb4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4ee40",
      "incomplete_value": false,
      "site": "00b4ee4c",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ebbc",
      "incomplete_value": false,
      "site": "00b4ebc8",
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
            "const:a37:8"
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
      "00b4ee34",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee40",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4ee54",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4ee34",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ee40",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4ee54",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ebc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eba0.md#insn-00b4ebc8) · [`00b4ebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eba0.md#insn-00b4ebd0) · [`00b4ebac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eba0.md#insn-00b4ebac)
- 新版 [`00b4ee4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee4c) · [`00b4ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee54) · [`00b4ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee24.md#insn-00b4ee30)

~~~diff
- 00b4ebc8 ["INT_ADD", "register:40f0:8", ["const:b4ebc8:8", "const:4:8"]]
- 00b4ebc8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4ee4c ["INT_ADD", "register:40f0:8", ["const:b4ee4c:8", "const:4:8"]]
+ 00b4ee4c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ebc8 bytes fa340494
+ 00b4ee4c bytes fd340494
- 00b4ebd0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:db0:8"]]
- 00b4ebd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ee54 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:30:8"]]
+ 00b4ee54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ebd0 bytes 60da06f9
+ 00b4ee54 bytes 601a00f9
- 00b4ebac ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4ee30 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4ebac bytes d32e0090
+ 00b4ee30 bytes d32e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-778cb1d8e34c9a06d6cf71b63eea18d9"></a>

### [`00b4ebf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ebf0.md) → [`00b4ee74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md) _ZN8firebase4util9throwable15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4eefc",
      "incomplete_value": true,
      "site": "00b4eefc",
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
            "const:38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ec78",
      "incomplete_value": true,
      "site": "00b4ec78",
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
            "const:db8:8"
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
      "definition_site": "00b4eea8",
      "incomplete_value": true,
      "site": "00b4eeb4",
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
                "const:30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ec24",
      "incomplete_value": true,
      "site": "00b4ec30",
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
                "const:db0:8"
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
      "00b4ee88",
      "READ",
      [
        "storage",
        "01126db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eea8",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eefc",
      "WRITE",
      [
        "storage",
        "01126db8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ee88",
      "READ",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4eea8",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4eefc",
      "WRITE",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ec30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ebf0.md#insn-00b4ec30) · [`00b4ec78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ebf0.md#insn-00b4ec78) · [`00b4ec00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ebf0.md#insn-00b4ec00)
- 新版 [`00b4eeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4eeb4) · [`00b4eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4eefc) · [`00b4ee84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ee74.md#insn-00b4ee84)

~~~diff
- 00b4ec30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ec30 ["INT_ADD", "register:40f0:8", ["const:b4ec30:8", "const:4:8"]]
- 00b4ec30 ["CALLIND", null, ["register:0:8"]]
+ 00b4eeb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4eeb4 ["INT_ADD", "register:40f0:8", ["const:b4eeb4:8", "const:4:8"]]
+ 00b4eeb4 ["CALLIND", null, ["register:0:8"]]
- 00b4ec30 bytes 00013fd6
+ 00b4eeb4 bytes 00013fd6
- 00b4ec78 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ec78 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:db8:8"]]
- 00b4ec78 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4eefc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4eefc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:38:8"]]
+ 00b4eefc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ec78 bytes a0e23639
+ 00b4eefc bytes a0e20039
- 00b4ec00 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4ee84 ["COPY", "register:40a8:8", ["const:1127000:8"]]
- 00b4ec00 bytes d52e0090
+ 00b4ee84 bytes d52e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8a4ac5f3fc6569f6469efb1fb340e1a"></a>

### [`00b4ec8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ec8c.md) → [`00b4ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md) _ZN8firebase4util9throwable12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4ef4c",
      "incomplete_value": true,
      "site": "00b4ef4c",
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
            "const:38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ecc8",
      "incomplete_value": true,
      "site": "00b4ecc8",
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
            "const:db8:8"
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
      "definition_site": "00b4ef9c",
      "incomplete_value": true,
      "site": "00b4ef9c",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed18",
      "incomplete_value": true,
      "site": "00b4ed18",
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
            "const:db0:8"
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
      "definition_site": "00b4ef28",
      "incomplete_value": true,
      "site": "00b4ef28",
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
      "definition_site": "00b4eca4",
      "incomplete_value": true,
      "site": "00b4eca4",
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
      "00b4ef24",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ef30",
      "READ",
      [
        "storage",
        "01126db8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ef4c",
      "WRITE",
      [
        "storage",
        "01126db8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ef24",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ef30",
      "READ",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ef4c",
      "WRITE",
      [
        "storage",
        "01127038",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ecc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ec8c.md#insn-00b4ecc8) · [`00b4ed14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ec8c.md#insn-00b4ed14) · [`00b4ed18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ec8c.md#insn-00b4ed18)
- 新版 [`00b4ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef4c) · [`00b4ef98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef98) · [`00b4ef9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4ef10.md#insn-00b4ef9c)

~~~diff
- 00b4ecc8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4ecc8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4ecc8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:db8:8"]]
- 00b4ecc8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4ef4c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4ef4c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4ef4c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:38:8"]]
+ 00b4ef4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4ecc8 bytes bfe23639
+ 00b4ef4c bytes bfe20039
- 00b4ed14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ed14 ["INT_ADD", "register:40f0:8", ["const:b4ed14:8", "const:4:8"]]
- 00b4ed14 ["CALLIND", null, ["register:0:8"]]
+ 00b4ef98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ef98 ["INT_ADD", "register:40f0:8", ["const:b4ef98:8", "const:4:8"]]
+ 00b4ef98 ["CALLIND", null, ["register:0:8"]]
- 00b4ed14 bytes 00013fd6
+ 00b4ef98 bytes 00013fd6
- 00b4ed18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:db0:8"]]
- 00b4ed18 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4ed18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4ef9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
+ 00b4ef9c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4ef9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4ed18 bytes 9fda06f9
+ 00b4ef9c bytes 9f1a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90b917fa8d6337f897b2308900cb8810"></a>

### [`00b4ed2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed2c.md) → [`00b4efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md) _ZN8firebase4util9throwable14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4eff0",
      "incomplete_value": true,
      "site": "00b4eff0",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed6c",
      "incomplete_value": true,
      "site": "00b4ed6c",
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
            "const:db0:8"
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
      "definition_site": "00b4efcc",
      "incomplete_value": true,
      "site": "00b4efcc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed48",
      "incomplete_value": true,
      "site": "00b4ed48",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4efd4",
      "incomplete_value": false,
      "site": "00b4efe8",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ed50",
      "incomplete_value": false,
      "site": "00b4ed64",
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
            "const:a37:8"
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
      "00b4efc4",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4efd4",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4eff0",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4efc4",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4efd4",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4eff0",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ed64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed2c.md#insn-00b4ed64) · [`00b4ed6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed2c.md#insn-00b4ed6c) · [`00b4ed38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed2c.md#insn-00b4ed38)
- 新版 [`00b4efe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4efe8) · [`00b4eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4eff0) · [`00b4efbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4efb0.md#insn-00b4efbc)

~~~diff
- 00b4ed64 ["INT_ADD", "register:40f0:8", ["const:b4ed64:8", "const:4:8"]]
- 00b4ed64 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4efe8 ["INT_ADD", "register:40f0:8", ["const:b4efe8:8", "const:4:8"]]
+ 00b4efe8 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ed64 bytes 93340494
+ 00b4efe8 bytes 96340494
- 00b4ed6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:db0:8"]]
- 00b4ed6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4eff0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
+ 00b4eff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ed6c bytes 80da06f9
+ 00b4eff0 bytes 801a00f9
- 00b4ed38 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4efbc ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4ed38 bytes d42e0090
+ 00b4efbc bytes d42e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d37f3ffa2552766675e6c463f104172"></a>

### [`00b4ed9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed9c.md) → [`00b4f020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md) _ZN8firebase4util9throwable11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4f03c",
      "incomplete_value": false,
      "site": "00b4f040",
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
      "definition_site": "00b4edb8",
      "incomplete_value": false,
      "site": "00b4edbc",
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
      "definition_site": "00b4f04c",
      "incomplete_value": true,
      "site": "00b4f058",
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
      "definition_site": "00b4edc8",
      "incomplete_value": true,
      "site": "00b4edd4",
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
      "00b4f03c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4f04c",
      "DATA",
      [
        "storage",
        "01126dc0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f03c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4f04c",
      "DATA",
      [
        "storage",
        "01127040",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4edbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed9c.md#insn-00b4edbc) · [`00b4edb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed9c.md#insn-00b4edb8) · [`00b4edc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ed9c.md#insn-00b4edc0)
- 新版 [`00b4f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md#insn-00b4f040) · [`00b4f03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md#insn-00b4f03c) · [`00b4f044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f020.md#insn-00b4f044)

~~~diff
- 00b4edbc ["INT_ADD", "register:40f0:8", ["const:b4edbc:8", "const:4:8"]]
- 00b4edbc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f040 ["INT_ADD", "register:40f0:8", ["const:b4f040:8", "const:4:8"]]
+ 00b4f040 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4edbc bytes b9340494
+ 00b4f040 bytes bc340494
- 00b4edb8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4edb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4edb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4edb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f03c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4f03c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f03c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f03c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4edb8 bytes 008c1191
+ 00b4f03c bytes 00600f91
- 00b4edc0 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f044 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4edc0 bytes c82e0090
+ 00b4f044 bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1baa486898376b343e652e5c4415395"></a>

### [`00b4edd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4edd8.md) → [`00b4f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md) _ZN8firebase4util9throwable13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f09c",
      "incomplete_value": true,
      "site": "00b4f09c",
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
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ee18",
      "incomplete_value": true,
      "site": "00b4ee18",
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
            "const:db0:8"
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
      "definition_site": "00b4f078",
      "incomplete_value": true,
      "site": "00b4f078",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4edf4",
      "incomplete_value": true,
      "site": "00b4edf4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f080",
      "incomplete_value": false,
      "site": "00b4f094",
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
            "const:994:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4edfc",
      "incomplete_value": false,
      "site": "00b4ee10",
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
            "const:a37:8"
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
      "00b4f070",
      "READ",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f080",
      "PARAM",
      [
        "storage",
        "002b9a37",
        null,
        "string"
      ]
    ],
    [
      "00b4f09c",
      "WRITE",
      [
        "storage",
        "01126db0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f070",
      "READ",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f080",
      "PARAM",
      [
        "storage",
        "002b9994",
        null,
        "string"
      ]
    ],
    [
      "00b4f09c",
      "WRITE",
      [
        "storage",
        "01127030",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ee10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4edd8.md#insn-00b4ee10) · [`00b4ee18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4edd8.md#insn-00b4ee18) · [`00b4ede4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4edd8.md#insn-00b4ede4)
- 新版 [`00b4f094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f094) · [`00b4f09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f09c) · [`00b4f068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f05c.md#insn-00b4f068)

~~~diff
- 00b4ee10 ["INT_ADD", "register:40f0:8", ["const:b4ee10:8", "const:4:8"]]
- 00b4ee10 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f094 ["INT_ADD", "register:40f0:8", ["const:b4f094:8", "const:4:8"]]
+ 00b4f094 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ee10 bytes 68340494
+ 00b4f094 bytes 6b340494
- 00b4ee18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:db0:8"]]
- 00b4ee18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f09c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:30:8"]]
+ 00b4f09c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ee18 bytes 80da06f9
+ 00b4f09c bytes 801a00f9
- 00b4ede4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f068 ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4ede4 bytes d42e0090
+ 00b4f068 bytes d42e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0274fbf44af5524ec5e79811e95920b3"></a>

### [`00b4ee48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee48.md) → [`00b4f0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md) _ZN8firebase4util9throwable10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4f0e8",
      "incomplete_value": false,
      "site": "00b4f0ec",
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
      "definition_site": "00b4ee64",
      "incomplete_value": false,
      "site": "00b4ee68",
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
      "definition_site": "00b4f0f8",
      "incomplete_value": true,
      "site": "00b4f104",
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
      "definition_site": "00b4ee74",
      "incomplete_value": true,
      "site": "00b4ee80",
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
      "00b4f0e8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4f0f8",
      "DATA",
      [
        "storage",
        "01126dd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f0e8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4f0f8",
      "DATA",
      [
        "storage",
        "01127058",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ee68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee48.md#insn-00b4ee68) · [`00b4ee64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee48.md#insn-00b4ee64) · [`00b4ee6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee48.md#insn-00b4ee6c)
- 新版 [`00b4f0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0ec) · [`00b4f0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0e8) · [`00b4f0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f0cc.md#insn-00b4f0f0)

~~~diff
- 00b4ee68 ["INT_ADD", "register:40f0:8", ["const:b4ee68:8", "const:4:8"]]
- 00b4ee68 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f0ec ["INT_ADD", "register:40f0:8", ["const:b4f0ec:8", "const:4:8"]]
+ 00b4f0ec ["CALL", null, ["callee:00c5c330:8"]]
- 00b4ee68 bytes 8e340494
+ 00b4f0ec bytes 91340494
- 00b4ee64 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4ee64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ee64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ee64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f0e8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4f0e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f0e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f0e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ee64 bytes 00681891
+ 00b4f0e8 bytes 003c1691
- 00b4ee6c ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f0f0 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4ee6c bytes c82e0090
+ 00b4f0f0 bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f816e5f989be55ab406c212f1d054bd2"></a>

### [`00b4ee84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee84.md) → [`00b4f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md) _ZN8firebase4util3uri19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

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
      "definition_site": "00b4f134",
      "incomplete_value": true,
      "site": "00b4f134",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eeb0",
      "incomplete_value": true,
      "site": "00b4eeb0",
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
            "const:de0:8"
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
      "definition_site": "00b4f11c",
      "incomplete_value": true,
      "site": "00b4f11c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ee98",
      "incomplete_value": true,
      "site": "00b4ee98",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f128",
      "incomplete_value": false,
      "site": "00b4f12c",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eea4",
      "incomplete_value": false,
      "site": "00b4eea8",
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
            "const:271:8"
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
      "00b4f118",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f128",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f134",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f118",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f128",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f134",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee84.md#insn-00b4eea8) · [`00b4eeb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee84.md#insn-00b4eeb0) · [`00b4ee90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ee84.md#insn-00b4ee90)
- 新版 [`00b4f12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f12c) · [`00b4f134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f134) · [`00b4f114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f108.md#insn-00b4f114)

~~~diff
- 00b4eea8 ["INT_ADD", "register:40f0:8", ["const:b4eea8:8", "const:4:8"]]
- 00b4eea8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f12c ["INT_ADD", "register:40f0:8", ["const:b4f12c:8", "const:4:8"]]
+ 00b4f12c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4eea8 bytes 42340494
+ 00b4f12c bytes 45340494
- 00b4eeb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00b4eeb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f134 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00b4f134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eeb0 bytes 60f206f9
+ 00b4f134 bytes 603200f9
- 00b4ee90 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f114 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4ee90 bytes d32e0090
+ 00b4f114 bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-019d7094b07c37dc818e5ad78c85d87c"></a>

### [`00b4eec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eec4.md) → [`00b4f148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md) _ZN8firebase4util3uri19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4f174",
      "incomplete_value": true,
      "site": "00b4f174",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eef0",
      "incomplete_value": true,
      "site": "00b4eef0",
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
            "const:de0:8"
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
      "definition_site": "00b4f15c",
      "incomplete_value": true,
      "site": "00b4f15c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eed8",
      "incomplete_value": true,
      "site": "00b4eed8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f164",
      "incomplete_value": false,
      "site": "00b4f16c",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4eee0",
      "incomplete_value": false,
      "site": "00b4eee8",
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
            "const:271:8"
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
      "00b4f158",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f164",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f174",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f158",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f164",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f174",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4eee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eec4.md#insn-00b4eee8) · [`00b4eef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eec4.md#insn-00b4eef0) · [`00b4eed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4eec4.md#insn-00b4eed0)
- 新版 [`00b4f16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f16c) · [`00b4f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f174) · [`00b4f154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f148.md#insn-00b4f154)

~~~diff
- 00b4eee8 ["INT_ADD", "register:40f0:8", ["const:b4eee8:8", "const:4:8"]]
- 00b4eee8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f16c ["INT_ADD", "register:40f0:8", ["const:b4f16c:8", "const:4:8"]]
+ 00b4f16c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4eee8 bytes 32340494
+ 00b4f16c bytes 35340494
- 00b4eef0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00b4eef0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f174 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00b4f174 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4eef0 bytes 60f206f9
+ 00b4f174 bytes 603200f9
- 00b4eed0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f154 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4eed0 bytes d32e0090
+ 00b4f154 bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2eafb4ec9eebec3ffe671f27f3ef95b5"></a>

### [`00b4ef04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef04.md) → [`00b4f188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md) _ZN8firebase4util3uri10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4f1b8",
      "incomplete_value": true,
      "site": "00b4f1b8",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef34",
      "incomplete_value": true,
      "site": "00b4ef34",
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
            "const:de0:8"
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
      "definition_site": "00b4f19c",
      "incomplete_value": true,
      "site": "00b4f19c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef18",
      "incomplete_value": true,
      "site": "00b4ef18",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f1a8",
      "incomplete_value": false,
      "site": "00b4f1b0",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef24",
      "incomplete_value": false,
      "site": "00b4ef2c",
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
            "const:271:8"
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
      "00b4f198",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f1a8",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f1b8",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f198",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f1a8",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f1b8",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ef2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef04.md#insn-00b4ef2c) · [`00b4ef34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef04.md#insn-00b4ef34) · [`00b4ef10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef04.md#insn-00b4ef10)
- 新版 [`00b4f1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f1b0) · [`00b4f1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f1b8) · [`00b4f194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f188.md#insn-00b4f194)

~~~diff
- 00b4ef2c ["INT_ADD", "register:40f0:8", ["const:b4ef2c:8", "const:4:8"]]
- 00b4ef2c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f1b0 ["INT_ADD", "register:40f0:8", ["const:b4f1b0:8", "const:4:8"]]
+ 00b4f1b0 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ef2c bytes 21340494
+ 00b4f1b0 bytes 24340494
- 00b4ef34 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00b4ef34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f1b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00b4f1b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ef34 bytes 60f206f9
+ 00b4f1b8 bytes 603200f9
- 00b4ef10 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f194 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4ef10 bytes d32e0090
+ 00b4f194 bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4edaa2b2486cfcb69b7dd44d8a56c0db"></a>

### [`00b4ef48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef48.md) → [`00b4f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md) _ZN8firebase4util3uri10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f1fc",
      "incomplete_value": true,
      "site": "00b4f1fc",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef78",
      "incomplete_value": true,
      "site": "00b4ef78",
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
            "const:de0:8"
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
      "definition_site": "00b4f1e0",
      "incomplete_value": true,
      "site": "00b4f1e0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef5c",
      "incomplete_value": true,
      "site": "00b4ef5c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f1e8",
      "incomplete_value": false,
      "site": "00b4f1f4",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ef64",
      "incomplete_value": false,
      "site": "00b4ef70",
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
            "const:271:8"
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
      "00b4f1dc",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f1e8",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f1fc",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f1dc",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f1e8",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f1fc",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ef70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef48.md#insn-00b4ef70) · [`00b4ef78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef48.md#insn-00b4ef78) · [`00b4ef54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef48.md#insn-00b4ef54)
- 新版 [`00b4f1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1f4) · [`00b4f1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1fc) · [`00b4f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f1cc.md#insn-00b4f1d8)

~~~diff
- 00b4ef70 ["INT_ADD", "register:40f0:8", ["const:b4ef70:8", "const:4:8"]]
- 00b4ef70 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f1f4 ["INT_ADD", "register:40f0:8", ["const:b4f1f4:8", "const:4:8"]]
+ 00b4f1f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4ef70 bytes 10340494
+ 00b4f1f4 bytes 13340494
- 00b4ef78 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de0:8"]]
- 00b4ef78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f1fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:60:8"]]
+ 00b4f1fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4ef78 bytes 60f206f9
+ 00b4f1fc bytes 603200f9
- 00b4ef54 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f1d8 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4ef54 bytes d32e0090
+ 00b4f1d8 bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a032cb82b17400e4673464eb90aee22d"></a>

### [`00b4ef98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef98.md) → [`00b4f21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md) _ZN8firebase4util3uri15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00b4f2a4",
      "incomplete_value": true,
      "site": "00b4f2a4",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f020",
      "incomplete_value": true,
      "site": "00b4f020",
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
            "const:de8:8"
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
      "definition_site": "00b4f250",
      "incomplete_value": true,
      "site": "00b4f25c",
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4efcc",
      "incomplete_value": true,
      "site": "00b4efd8",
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
                "const:de0:8"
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
      "00b4f230",
      "READ",
      [
        "storage",
        "01126de8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f250",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f2a4",
      "WRITE",
      [
        "storage",
        "01126de8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f230",
      "READ",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f250",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f2a4",
      "WRITE",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4efd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef98.md#insn-00b4efd8) · [`00b4f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef98.md#insn-00b4f020) · [`00b4efa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4e/00b4ef98.md#insn-00b4efa8)
- 新版 [`00b4f25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f25c) · [`00b4f2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f2a4) · [`00b4f22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f21c.md#insn-00b4f22c)

~~~diff
- 00b4efd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4efd8 ["INT_ADD", "register:40f0:8", ["const:b4efd8:8", "const:4:8"]]
- 00b4efd8 ["CALLIND", null, ["register:0:8"]]
+ 00b4f25c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f25c ["INT_ADD", "register:40f0:8", ["const:b4f25c:8", "const:4:8"]]
+ 00b4f25c ["CALLIND", null, ["register:0:8"]]
- 00b4efd8 bytes 00013fd6
+ 00b4f25c bytes 00013fd6
- 00b4f020 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4f020 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:de8:8"]]
- 00b4f020 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4f2a4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4f2a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:68:8"]]
+ 00b4f2a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4f020 bytes a0a23739
+ 00b4f2a4 bytes a0a20139
- 00b4efa8 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4f22c ["COPY", "register:40a8:8", ["const:1127000:8"]]
- 00b4efa8 bytes d52e0090
+ 00b4f22c bytes d52e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-719baf673d3eac9b6742a54bc7d6aa37"></a>

### [`00b4f034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f034.md) → [`00b4f2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md) _ZN8firebase4util3uri12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00b4f2f4",
      "incomplete_value": true,
      "site": "00b4f2f4",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f070",
      "incomplete_value": true,
      "site": "00b4f070",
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
            "const:de8:8"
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
      "definition_site": "00b4f344",
      "incomplete_value": true,
      "site": "00b4f344",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f0c0",
      "incomplete_value": true,
      "site": "00b4f0c0",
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
            "const:de0:8"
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
      "definition_site": "00b4f2d0",
      "incomplete_value": true,
      "site": "00b4f2d0",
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
      "definition_site": "00b4f04c",
      "incomplete_value": true,
      "site": "00b4f04c",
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
      "00b4f2cc",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f2d8",
      "READ",
      [
        "storage",
        "01126de8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f2f4",
      "WRITE",
      [
        "storage",
        "01126de8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f2cc",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f2d8",
      "READ",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f2f4",
      "WRITE",
      [
        "storage",
        "01127068",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f034.md#insn-00b4f070) · [`00b4f0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f034.md#insn-00b4f0bc) · [`00b4f0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f034.md#insn-00b4f0c0)
- 新版 [`00b4f2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f2f4) · [`00b4f340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f340) · [`00b4f344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f2b8.md#insn-00b4f344)

~~~diff
- 00b4f070 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4f070 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4f070 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:de8:8"]]
- 00b4f070 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4f2f4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4f2f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4f2f4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:68:8"]]
+ 00b4f2f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4f070 bytes bfa23739
+ 00b4f2f4 bytes bfa20139
- 00b4f0bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f0bc ["INT_ADD", "register:40f0:8", ["const:b4f0bc:8", "const:4:8"]]
- 00b4f0bc ["CALLIND", null, ["register:0:8"]]
+ 00b4f340 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f340 ["INT_ADD", "register:40f0:8", ["const:b4f340:8", "const:4:8"]]
+ 00b4f340 ["CALLIND", null, ["register:0:8"]]
- 00b4f0bc bytes 00013fd6
+ 00b4f340 bytes 00013fd6
- 00b4f0c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00b4f0c0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4f0c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4f344 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00b4f344 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4f344 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4f0c0 bytes 9ff206f9
+ 00b4f344 bytes 9f3200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-427b32052b042a028a2931127808d241"></a>

### [`00b4f0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f0d4.md) → [`00b4f358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md) _ZN8firebase4util3uri14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f398",
      "incomplete_value": true,
      "site": "00b4f398",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f114",
      "incomplete_value": true,
      "site": "00b4f114",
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
            "const:de0:8"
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
      "definition_site": "00b4f374",
      "incomplete_value": true,
      "site": "00b4f374",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f0f0",
      "incomplete_value": true,
      "site": "00b4f0f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f37c",
      "incomplete_value": false,
      "site": "00b4f390",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f0f8",
      "incomplete_value": false,
      "site": "00b4f10c",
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
            "const:271:8"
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
      "00b4f36c",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f37c",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f398",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f36c",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f37c",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f398",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f0d4.md#insn-00b4f10c) · [`00b4f114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f0d4.md#insn-00b4f114) · [`00b4f0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f0d4.md#insn-00b4f0e0)
- 新版 [`00b4f390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f390) · [`00b4f398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f398) · [`00b4f364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f358.md#insn-00b4f364)

~~~diff
- 00b4f10c ["INT_ADD", "register:40f0:8", ["const:b4f10c:8", "const:4:8"]]
- 00b4f10c ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f390 ["INT_ADD", "register:40f0:8", ["const:b4f390:8", "const:4:8"]]
+ 00b4f390 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f10c bytes a9330494
+ 00b4f390 bytes ac330494
- 00b4f114 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00b4f114 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f398 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00b4f398 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f114 bytes 80f206f9
+ 00b4f398 bytes 803200f9
- 00b4f0e0 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f364 ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4f0e0 bytes b42e00f0
+ 00b4f364 bytes d42e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-416febf35f3fa56ecc5e25571f0a36c3"></a>

### [`00b4f144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f144.md) → [`00b4f3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md) _ZN8firebase4util3uri11GetMethodIdENS1_6MethodE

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
      "definition_site": "00b4f3e4",
      "incomplete_value": false,
      "site": "00b4f3e8",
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
      "definition_site": "00b4f160",
      "incomplete_value": false,
      "site": "00b4f164",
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
      "definition_site": "00b4f3f4",
      "incomplete_value": true,
      "site": "00b4f400",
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
      "definition_site": "00b4f170",
      "incomplete_value": true,
      "site": "00b4f17c",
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
      "00b4f3e4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00b4f3f4",
      "DATA",
      [
        "storage",
        "01126df0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f3e4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4f3f4",
      "DATA",
      [
        "storage",
        "01127070",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f144.md#insn-00b4f164) · [`00b4f160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f144.md#insn-00b4f160) · [`00b4f168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f144.md#insn-00b4f168)
- 新版 [`00b4f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3e8) · [`00b4f3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3e4) · [`00b4f3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f3c8.md#insn-00b4f3ec)

~~~diff
- 00b4f164 ["INT_ADD", "register:40f0:8", ["const:b4f164:8", "const:4:8"]]
- 00b4f164 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f3e8 ["INT_ADD", "register:40f0:8", ["const:b4f3e8:8", "const:4:8"]]
+ 00b4f3e8 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4f164 bytes cf330494
+ 00b4f3e8 bytes d2330494
- 00b4f160 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4f160 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f160 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f160 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f3e4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4f3e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f3e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f3e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f160 bytes 008c1191
+ 00b4f3e4 bytes 00600f91
- 00b4f168 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f3ec ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4f168 bytes a82e00f0
+ 00b4f3ec bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04a5ba7232b3d29f022c3bdaefa7cf70"></a>

### [`00b4f180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f180.md) → [`00b4f404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md) _ZN8firebase4util3uri13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f444",
      "incomplete_value": true,
      "site": "00b4f444",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f1c0",
      "incomplete_value": true,
      "site": "00b4f1c0",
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
            "const:de0:8"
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
      "definition_site": "00b4f420",
      "incomplete_value": true,
      "site": "00b4f420",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f19c",
      "incomplete_value": true,
      "site": "00b4f19c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f428",
      "incomplete_value": false,
      "site": "00b4f43c",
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
            "const:159:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f1a4",
      "incomplete_value": false,
      "site": "00b4f1b8",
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
            "const:271:8"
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
      "00b4f418",
      "READ",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f428",
      "PARAM",
      [
        "storage",
        "002a7271",
        null,
        "string"
      ]
    ],
    [
      "00b4f444",
      "WRITE",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f418",
      "READ",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f428",
      "PARAM",
      [
        "storage",
        "002a7159",
        null,
        "string"
      ]
    ],
    [
      "00b4f444",
      "WRITE",
      [
        "storage",
        "01127060",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f180.md#insn-00b4f1b8) · [`00b4f1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f180.md#insn-00b4f1c0) · [`00b4f18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f180.md#insn-00b4f18c)
- 新版 [`00b4f43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f43c) · [`00b4f444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f444) · [`00b4f410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f404.md#insn-00b4f410)

~~~diff
- 00b4f1b8 ["INT_ADD", "register:40f0:8", ["const:b4f1b8:8", "const:4:8"]]
- 00b4f1b8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f43c ["INT_ADD", "register:40f0:8", ["const:b4f43c:8", "const:4:8"]]
+ 00b4f43c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f1b8 bytes 7e330494
+ 00b4f43c bytes 81330494
- 00b4f1c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de0:8"]]
- 00b4f1c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f444 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
+ 00b4f444 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f1c0 bytes 80f206f9
+ 00b4f444 bytes 803200f9
- 00b4f18c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f410 ["COPY", "register:40a0:8", ["const:1127000:8"]]
- 00b4f18c bytes b42e00f0
+ 00b4f410 bytes d42e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11461e254752d1878766f9e188960135"></a>

### [`00b4f1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f1f0.md) → [`00b4f474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md) _ZN8firebase4util3uri10GetFieldIdENS1_5FieldE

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
      "definition_site": "00b4f490",
      "incomplete_value": false,
      "site": "00b4f494",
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
      "definition_site": "00b4f20c",
      "incomplete_value": false,
      "site": "00b4f210",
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
      "definition_site": "00b4f4a0",
      "incomplete_value": true,
      "site": "00b4f4ac",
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
      "definition_site": "00b4f21c",
      "incomplete_value": true,
      "site": "00b4f228",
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
      "00b4f490",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00b4f4a0",
      "DATA",
      [
        "storage",
        "01126e00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f490",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4f4a0",
      "DATA",
      [
        "storage",
        "01127080",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f1f0.md#insn-00b4f210) · [`00b4f20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f1f0.md#insn-00b4f20c) · [`00b4f214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f1f0.md#insn-00b4f214)
- 新版 [`00b4f494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f494) · [`00b4f490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f490) · [`00b4f498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f474.md#insn-00b4f498)

~~~diff
- 00b4f210 ["INT_ADD", "register:40f0:8", ["const:b4f210:8", "const:4:8"]]
- 00b4f210 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f494 ["INT_ADD", "register:40f0:8", ["const:b4f494:8", "const:4:8"]]
+ 00b4f494 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4f210 bytes a4330494
+ 00b4f494 bytes a7330494
- 00b4f20c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4f20c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f20c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f20c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f490 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4f490 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f490 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f490 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f20c bytes 00681891
+ 00b4f490 bytes 003c1691
- 00b4f214 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f498 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4f214 bytes a82e00f0
+ 00b4f498 bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-280535a474186182c2f6e40950b4ec1f"></a>

### [`00b4f22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f22c.md) → [`00b4f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md) _ZN8firebase4util6object19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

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
      "definition_site": "00b4f4dc",
      "incomplete_value": true,
      "site": "00b4f4dc",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f258",
      "incomplete_value": true,
      "site": "00b4f258",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f4c4",
      "incomplete_value": true,
      "site": "00b4f4c4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f240",
      "incomplete_value": true,
      "site": "00b4f240",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f4d0",
      "incomplete_value": false,
      "site": "00b4f4d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:137:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f24c",
      "incomplete_value": false,
      "site": "00b4f250",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:1c2:8"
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
      "00b4f4c0",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f4d0",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ],
    [
      "00b4f4dc",
      "WRITE",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f4c0",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f4d0",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b4f4dc",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f22c.md#insn-00b4f250) · [`00b4f258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f22c.md#insn-00b4f258) · [`00b4f238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f22c.md#insn-00b4f238)
- 新版 [`00b4f4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4d4) · [`00b4f4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4dc) · [`00b4f4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4b0.md#insn-00b4f4bc)

~~~diff
- 00b4f250 ["INT_ADD", "register:40f0:8", ["const:b4f250:8", "const:4:8"]]
- 00b4f250 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f4d4 ["INT_ADD", "register:40f0:8", ["const:b4f4d4:8", "const:4:8"]]
+ 00b4f4d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f250 bytes 58330494
+ 00b4f4d4 bytes 5b330494
- 00b4f258 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00b4f258 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f4dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
+ 00b4f4dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f258 bytes 600607f9
+ 00b4f4dc bytes 604600f9
- 00b4f238 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f4bc ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4f238 bytes b32e00f0
+ 00b4f4bc bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9995634fa13dbb8ad9b935a8aff91277"></a>

### [`00b4f26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f26c.md) → [`00b4f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md) _ZN8firebase4util6object19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00b4f51c",
      "incomplete_value": true,
      "site": "00b4f51c",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f298",
      "incomplete_value": true,
      "site": "00b4f298",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f504",
      "incomplete_value": true,
      "site": "00b4f504",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f280",
      "incomplete_value": true,
      "site": "00b4f280",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f50c",
      "incomplete_value": false,
      "site": "00b4f514",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:137:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f288",
      "incomplete_value": false,
      "site": "00b4f290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:1c2:8"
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
      "00b4f500",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f50c",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ],
    [
      "00b4f51c",
      "WRITE",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f500",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f50c",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b4f51c",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f26c.md#insn-00b4f290) · [`00b4f298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f26c.md#insn-00b4f298) · [`00b4f278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f26c.md#insn-00b4f278)
- 新版 [`00b4f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f514) · [`00b4f51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f51c) · [`00b4f4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f4f0.md#insn-00b4f4fc)

~~~diff
- 00b4f290 ["INT_ADD", "register:40f0:8", ["const:b4f290:8", "const:4:8"]]
- 00b4f290 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f514 ["INT_ADD", "register:40f0:8", ["const:b4f514:8", "const:4:8"]]
+ 00b4f514 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f290 bytes 48330494
+ 00b4f514 bytes 4b330494
- 00b4f298 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00b4f298 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f51c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
+ 00b4f51c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f298 bytes 600607f9
+ 00b4f51c bytes 604600f9
- 00b4f278 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f4fc ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4f278 bytes b32e00f0
+ 00b4f4fc bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d083714267c5361252038fbc2a2e827f"></a>

### [`00b4f2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2ac.md) → [`00b4f530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md) _ZN8firebase4util6object10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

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
      "definition_site": "00b4f560",
      "incomplete_value": true,
      "site": "00b4f560",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f2dc",
      "incomplete_value": true,
      "site": "00b4f2dc",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f544",
      "incomplete_value": true,
      "site": "00b4f544",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f2c0",
      "incomplete_value": true,
      "site": "00b4f2c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f550",
      "incomplete_value": false,
      "site": "00b4f558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:137:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f2cc",
      "incomplete_value": false,
      "site": "00b4f2d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:1c2:8"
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
      "00b4f540",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f550",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ],
    [
      "00b4f560",
      "WRITE",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f540",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f550",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b4f560",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2ac.md#insn-00b4f2d4) · [`00b4f2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2ac.md#insn-00b4f2dc) · [`00b4f2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2ac.md#insn-00b4f2b8)
- 新版 [`00b4f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f558) · [`00b4f560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f560) · [`00b4f53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f530.md#insn-00b4f53c)

~~~diff
- 00b4f2d4 ["INT_ADD", "register:40f0:8", ["const:b4f2d4:8", "const:4:8"]]
- 00b4f2d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f558 ["INT_ADD", "register:40f0:8", ["const:b4f558:8", "const:4:8"]]
+ 00b4f558 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f2d4 bytes 37330494
+ 00b4f558 bytes 3a330494
- 00b4f2dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00b4f2dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f560 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
+ 00b4f560 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f2dc bytes 600607f9
+ 00b4f560 bytes 604600f9
- 00b4f2b8 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f53c ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4f2b8 bytes b32e00f0
+ 00b4f53c bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2d62aedef578d81734b95f87e53e502"></a>

### [`00b4f2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2f0.md) → [`00b4f574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md) _ZN8firebase4util6object10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00b4f5a4",
      "incomplete_value": true,
      "site": "00b4f5a4",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f320",
      "incomplete_value": true,
      "site": "00b4f320",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f588",
      "incomplete_value": true,
      "site": "00b4f588",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f304",
      "incomplete_value": true,
      "site": "00b4f304",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00b4f590",
      "incomplete_value": false,
      "site": "00b4f59c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:137:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f30c",
      "incomplete_value": false,
      "site": "00b4f318",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:1c2:8"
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
      "00b4f584",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f590",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ],
    [
      "00b4f5a4",
      "WRITE",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f584",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f590",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ],
    [
      "00b4f5a4",
      "WRITE",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2f0.md#insn-00b4f318) · [`00b4f320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2f0.md#insn-00b4f320) · [`00b4f2fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f2f0.md#insn-00b4f2fc)
- 新版 [`00b4f59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f59c) · [`00b4f5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f5a4) · [`00b4f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f574.md#insn-00b4f580)

~~~diff
- 00b4f318 ["INT_ADD", "register:40f0:8", ["const:b4f318:8", "const:4:8"]]
- 00b4f318 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f59c ["INT_ADD", "register:40f0:8", ["const:b4f59c:8", "const:4:8"]]
+ 00b4f59c ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f318 bytes 26330494
+ 00b4f59c bytes 29330494
- 00b4f320 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e08:8"]]
- 00b4f320 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f5a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
+ 00b4f5a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f320 bytes 600607f9
+ 00b4f5a4 bytes 604600f9
- 00b4f2fc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f580 ["COPY", "register:4098:8", ["const:1127000:8"]]
- 00b4f2fc bytes b32e00f0
+ 00b4f580 bytes d32e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fd6bced53c0f2e5c6614b9de3ea47f4"></a>

### [`00b4f340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f340.md) → [`00b4f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md) _ZN8firebase4util6object15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call, call_argument_candidate, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f64c",
      "incomplete_value": true,
      "site": "00b4f64c",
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
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f3c8",
      "incomplete_value": true,
      "site": "00b4f3c8",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f39c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b4f620"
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
      "00b4f5d8",
      "READ",
      [
        "storage",
        "01126e10",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00b4f374",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f39c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f644"
      ]
    ]
  ],
  "added": [
    [
      "00b4f5d8",
      "READ",
      [
        "storage",
        "01127090",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f5f8",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f620",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f644"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f340.md#insn-00b4f380) · [`00b4f39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f340.md#insn-00b4f39c) · [`00b4f3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f340.md#insn-00b4f3ac)
- 新版 [`00b4f604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f5c4.md#insn-00b4f604)

~~~diff
- 00b4f380 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f380 ["INT_ADD", "register:40f0:8", ["const:b4f380:8", "const:4:8"]]
- 00b4f380 ["CALLIND", null, ["register:0:8"]]
+ 00b4f604 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f604 ["INT_ADD", "register:40f0:8", ["const:b4f604:8", "const:4:8"]]
+ 00b4f604 ["CALLIND", null, ["register:0:8"]]
- 00b4f380 bytes 00013fd6
+ 00b4f604 bytes 00013fd6
- 00b4f39c ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00b4f39c bytes 20010054
- 00b4f3ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4f3ac ["INT_ADD", "register:40f0:8", ["const:b4f3ac:8", "const:4:8"]]
- 00b4f3ac ["CALLIND", null, ["register:0:8"]]
- 00b4f3ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2989fb8503a5f650b56d10239482e869"></a>

### [`00b4f47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f47c.md) → [`00b4f700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md) _ZN8firebase4util6object14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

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
      "site": "00b4f4bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4f740"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f498"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f490",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f498",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f744"
      ]
    ],
    [
      "unmatched:00b4f4a0",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4f714",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f71c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f744"
      ]
    ],
    [
      "00b4f724",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f47c.md#insn-00b4f498) · [`00b4f4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f47c.md#insn-00b4f4b4) · [`00b4f4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f47c.md#insn-00b4f4bc)
- 新版 [`00b4f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f700.md#insn-00b4f738)

~~~diff
- 00b4f498 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f498 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4f498 bytes 410100b5
- 00b4f4b4 ["INT_ADD", "register:40f0:8", ["const:b4f4b4:8", "const:4:8"]]
- 00b4f4b4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f738 ["INT_ADD", "register:40f0:8", ["const:b4f738:8", "const:4:8"]]
+ 00b4f738 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f4b4 bytes bf320494
+ 00b4f738 bytes c2320494
- 00b4f4bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
- 00b4f4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f4bc bytes 800607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6faa54547aac6b9874f451e5f31a7222"></a>

### [`00b4f4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f4ec.md) → [`00b4f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md) _ZN8firebase4util6object11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate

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
      "definition_site": "00b4f78c",
      "incomplete_value": false,
      "site": "00b4f790",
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
      "definition_site": "00b4f508",
      "incomplete_value": false,
      "site": "00b4f50c",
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
    "new": null,
    "old": {
      "definition_site": "00b4f518",
      "incomplete_value": true,
      "site": "00b4f524",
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
      "00b4f78c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4f518",
      "DATA",
      [
        "storage",
        "01126e18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f78c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4f79c",
      "DATA",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f4ec.md#insn-00b4f50c) · [`00b4f508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f4ec.md#insn-00b4f508) · [`00b4f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f4ec.md#insn-00b4f510)
- 新版 [`00b4f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md#insn-00b4f790) · [`00b4f78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md#insn-00b4f78c) · [`00b4f794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f770.md#insn-00b4f794)

~~~diff
- 00b4f50c ["INT_ADD", "register:40f0:8", ["const:b4f50c:8", "const:4:8"]]
- 00b4f50c ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f790 ["INT_ADD", "register:40f0:8", ["const:b4f790:8", "const:4:8"]]
+ 00b4f790 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4f50c bytes e5320494
+ 00b4f790 bytes e8320494
- 00b4f508 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00b4f508 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f508 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f508 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f78c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00b4f78c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f78c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f78c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f508 bytes 008c1191
+ 00b4f78c bytes 00600f91
- 00b4f510 ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f794 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4f510 bytes a82e00f0
+ 00b4f794 bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-223235012ece8c1179e487b0ecd3ed90"></a>

### [`00b4f528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f528.md) → [`00b4f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md) _ZN8firebase4util6object13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 71.43% / 新版 71.43%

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
      "site": "00b4f568"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4f7ec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4f544"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4f53c",
      "READ",
      [
        "storage",
        "01126e08",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4f544",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f7f0"
      ]
    ],
    [
      "unmatched:00b4f54c",
      "PARAM",
      [
        "storage",
        "002ae1c2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4f7c0",
      "READ",
      [
        "storage",
        "01127088",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f7c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4f7f0"
      ]
    ],
    [
      "00b4f7d0",
      "PARAM",
      [
        "storage",
        "002ae137",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f528.md#insn-00b4f544) · [`00b4f560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f528.md#insn-00b4f560) · [`00b4f568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f528.md#insn-00b4f568)
- 新版 [`00b4f7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f7ac.md#insn-00b4f7e4)

~~~diff
- 00b4f544 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4f544 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b4f544 bytes 410100b5
- 00b4f560 ["INT_ADD", "register:40f0:8", ["const:b4f560:8", "const:4:8"]]
- 00b4f560 ["CALL", null, ["callee:00c5c240:8"]]
+ 00b4f7e4 ["INT_ADD", "register:40f0:8", ["const:b4f7e4:8", "const:4:8"]]
+ 00b4f7e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00b4f560 bytes 94320494
+ 00b4f7e4 bytes 97320494
- 00b4f568 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e08:8"]]
- 00b4f568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f568 bytes 800607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cc581e4b5535b88fdcc0858429d881f"></a>

### [`00b4f598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f598.md) → [`00b4f81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md) _ZN8firebase4util6object10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f838",
      "incomplete_value": false,
      "site": "00b4f83c",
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
      "definition_site": "00b4f5b4",
      "incomplete_value": false,
      "site": "00b4f5b8",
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
      "00b4f838",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4f5c4",
      "DATA",
      [
        "storage",
        "01126e20",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4f5c8",
      "DATA",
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
      "00b4f838",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4f848",
      "DATA",
      [
        "storage",
        "011270a0",
        null,
        null
      ]
    ],
    [
      "00b4f84c",
      "DATA",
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

- 旧版 [`00b4f5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f598.md#insn-00b4f5b8) · [`00b4f5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f598.md#insn-00b4f5b4) · [`00b4f5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f598.md#insn-00b4f5bc)
- 新版 [`00b4f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f83c) · [`00b4f838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f838) · [`00b4f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f81c.md#insn-00b4f840)

~~~diff
- 00b4f5b8 ["INT_ADD", "register:40f0:8", ["const:b4f5b8:8", "const:4:8"]]
- 00b4f5b8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4f83c ["INT_ADD", "register:40f0:8", ["const:b4f83c:8", "const:4:8"]]
+ 00b4f83c ["CALL", null, ["callee:00c5c330:8"]]
- 00b4f5b8 bytes ba320494
+ 00b4f83c bytes bd320494
- 00b4f5b4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00b4f5b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f5b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4f5b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f838 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00b4f838 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f838 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f838 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4f5b4 bytes 00681891
+ 00b4f838 bytes 003c1691
- 00b4f5bc ["COPY", "register:4040:8", ["const:1126000:8"]]
+ 00b4f840 ["COPY", "register:4040:8", ["const:1127000:8"]]
- 00b4f5bc bytes a82e00f0
+ 00b4f840 bytes c82e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-602c120581e4656f0906e81e0b5e84cd"></a>

### [`00b4f5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f5d4.md) → [`00b4f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md) _ZN8firebase4util25InitializeActivityClassesEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c590.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00b4fb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fb44.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5c820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c820.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b4fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.92% / 新版 87.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 4件, `call_argument_candidate` 8件, `store_condition` 2件, `store_destination` 9件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f884",
      "incomplete_value": false,
      "site": "00b4f884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1127000:8"
          ],
          [
            "leaf",
            "const:a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f600",
      "incomplete_value": false,
      "site": "00b4f600",
      "value": [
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
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f8c8",
      "incomplete_value": true,
      "site": "00b4f8c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f644",
      "incomplete_value": true,
      "site": "00b4f644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:888:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f920",
      "incomplete_value": true,
      "site": "00b4f920",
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
            "const:968:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f69c",
      "incomplete_value": true,
      "site": "00b4f69c",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4f878",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4f884",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4f89c",
      "READ",
      [
        "storage",
        "01126888",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f878",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4f884",
      "WRITE",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4f89c",
      "READ",
      [
        "storage",
        "01126b08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f5d4.md#insn-00b4f600) · [`00b4f644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f5d4.md#insn-00b4f644) · [`00b4f668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f5d4.md#insn-00b4f668)
- 新版 [`00b4f884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f884) · [`00b4f8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f8c8) · [`00b4f8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md#insn-00b4f8ec)

~~~diff
- 00b4f600 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:e28:8"]]
- 00b4f600 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b4f884 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:a8:8"]]
+ 00b4f884 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b4f600 bytes e82a0eb9
+ 00b4f884 bytes e8aa00b9
- 00b4f644 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:888:8"]]
- 00b4f644 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f8c8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:b08:8"]]
+ 00b4f8c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4f644 bytes c04604f9
+ 00b4f8c8 bytes c08605f9
- 00b4f668 ["INT_ADD", "register:40f0:8", ["const:b4f668:8", "const:4:8"]]
- 00b4f668 ["CALL", null, ["callee:00c5c260:8"]]
+ 00b4f8ec ["INT_ADD", "register:40f0:8", ["const:b4f8ec:8", "const:4:8"]]
+ 00b4f8ec ["CALL", null, ["callee:00c5c260:8"]]
- 00b4f668 bytes 5a320494
+ 00b4f8ec bytes 5d320494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-221094d25f91918529fede922aa8b10b"></a>

### [`00b4f994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f994.md) → [`00b4fc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md) _ZN8firebase4util24TerminateActivityClassesEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c580.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5c810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c810.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.19% / 新版 85.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 3件, `store_destination` 6件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fc4c",
      "incomplete_value": true,
      "site": "00b4fc4c",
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
            "const:a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4f9c8",
      "incomplete_value": true,
      "site": "00b4f9c8",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fc7c",
      "incomplete_value": true,
      "site": "00b4fc7c",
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
    "old": {
      "definition_site": "00b4f9f8",
      "incomplete_value": true,
      "site": "00b4f9f8",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fccc",
      "incomplete_value": true,
      "site": "00b4fccc",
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
    "old": {
      "definition_site": "00b4fa48",
      "incomplete_value": true,
      "site": "00b4fa48",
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
            "const:888:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fc2c",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fc3c",
      "PARAM",
      [
        "storage",
        "002bd188",
        null,
        "string"
      ]
    ],
    [
      "00b4fc44",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b4fc2c",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fc3c",
      "PARAM",
      [
        "storage",
        "002bd0f4",
        null,
        "string"
      ]
    ],
    [
      "00b4fc44",
      "READ",
      [
        "storage",
        "011270a8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4f9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f994.md#insn-00b4f9bc) · [`00b4f9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f994.md#insn-00b4f9c8) · [`00b4f9f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f994.md#insn-00b4f9f8)
- 新版 [`00b4fc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc40) · [`00b4fc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc4c) · [`00b4fc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fc18.md#insn-00b4fc7c)

~~~diff
- 00b4f9bc ["INT_ADD", "register:40f0:8", ["const:b4f9bc:8", "const:4:8"]]
- 00b4f9bc ["CALL", null, ["callee:00c5c330:8"]]
+ 00b4fc40 ["INT_ADD", "register:40f0:8", ["const:b4fc40:8", "const:4:8"]]
+ 00b4fc40 ["CALL", null, ["callee:00c5c330:8"]]
- 00b4f9bc bytes b9310494
+ 00b4fc40 bytes bc310494
- 00b4f9c8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00b4f9c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b4fc4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a8:8"]]
+ 00b4fc4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b4f9c8 bytes 882a0eb9
+ 00b4fc4c bytes 88aa00b9
- 00b4f9f8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4f9f8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4f9f8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:890:8"]]
- 00b4f9f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4fc7c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4fc7c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4fc7c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b10:8"]]
+ 00b4fc7c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4f9f8 bytes bf422239
+ 00b4fc7c bytes bf422c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ff6ed6fe48059833d9ec4560538c128"></a>

### [`00b4fb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fb44.md) → [`00b4fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md) FUN_00b4fdc8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b4f5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4f5d4.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b4f858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4f858.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fe44",
      "incomplete_value": true,
      "site": "00b4fe44",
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
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fbc0",
      "incomplete_value": true,
      "site": "00b4fbc0",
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
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fdec",
      "incomplete_value": true,
      "site": "00b4fdf0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "LOAD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fb68",
      "incomplete_value": true,
      "site": "00b4fb6c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "LOAD"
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
      "00b4fddc",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe0c",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe44",
      "WRITE",
      [
        "storage",
        "01126e30",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fddc",
      "READ",
      [
        "storage",
        "011270b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe0c",
      "READ",
      [
        "storage",
        "011270b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe44",
      "WRITE",
      [
        "storage",
        "011270b0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4fbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fb44.md#insn-00b4fbc0) · [`00b4fb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fb44.md#insn-00b4fb54) · [`00b4fb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fb44.md#insn-00b4fb58)
- 新版 [`00b4fe44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fe44) · [`00b4fdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fdd8) · [`00b4fddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fdc8.md#insn-00b4fddc)

~~~diff
- 00b4fbc0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e30:8"]]
- 00b4fbc0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4fbc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4fe44 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b0:8"]]
+ 00b4fe44 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4fe44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4fbc0 bytes bf1a07f9
+ 00b4fe44 bytes bf5a00f9
- 00b4fb54 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4fdd8 ["COPY", "register:40a8:8", ["const:1127000:8"]]
- 00b4fb54 bytes b52e00f0
+ 00b4fdd8 bytes d52e0090
- 00b4fb58 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e30:8"]]
- 00b4fb58 ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b4fddc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b0:8"]]
+ 00b4fddc ["LOAD", "register:4098:8", ["const:1b1:8", "tmp:0:8"]]
- 00b4fb58 bytes b31a47f9
+ 00b4fddc bytes b35a40f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40fe870ceef56fdbc02de136c47ba689"></a>

### [`00b4fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md) → [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) _ZN8firebase4util10InitializeEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5bf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf40.md) · 呼出先 13件 [`00b50c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md) [`00b51e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1d0.md) · 呼出先 13件 [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 81.36% / 新版 81.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 112件, `store_condition` 1件, `store_destination` 46件

アドレスに依存する影響 `branch_value` 33件, `store_condition` 33件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fe88",
      "incomplete_value": true,
      "site": "00b4fe88",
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
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fc04",
      "incomplete_value": true,
      "site": "00b4fc04",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fed0",
      "incomplete_value": true,
      "site": "00b4fed0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:b70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fc4c",
      "incomplete_value": true,
      "site": "00b4fc4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:8f0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ff28",
      "incomplete_value": true,
      "site": "00b4ff28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4fca4",
      "incomplete_value": true,
      "site": "00b4fca4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:920:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fe7c",
      "READ",
      [
        "storage",
        "01126e38",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fe88",
      "WRITE",
      [
        "storage",
        "01126e38",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fea8",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fe7c",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fe88",
      "WRITE",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b4fea8",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4fc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md#insn-00b4fc04) · [`00b4fc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md#insn-00b4fc30) · [`00b4fc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md#insn-00b4fc4c)
- 新版 [`00b4fe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4fe88) · [`00b4feb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4feb4) · [`00b4fed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md#insn-00b4fed0)

~~~diff
- 00b4fc04 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e38:8"]]
- 00b4fc04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b4fe88 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b8:8"]]
+ 00b4fe88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b4fc04 bytes a83a0eb9
+ 00b4fe88 bytes a8ba00b9
- 00b4fc30 ["COPY", "tmp:0:8", ["const:210:8"]]
- 00b4fc30 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00b4fc30 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00b4fc30 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00b4feb4 ["COPY", "tmp:0:8", ["const:f8:8"]]
+ 00b4feb4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00b4feb4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00b4feb4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00b4fc30 bytes 63400891
+ 00b4feb4 bytes 63e00391
- 00b4fc4c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:8f0:8"]]
- 00b4fc4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fed0 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:b70:8"]]
+ 00b4fed0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4fc4c bytes c07a04f9
+ 00b4fed0 bytes c0ba05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-815081c960a8a553fdc3688915dd89af"></a>

### [`00b50c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md) → [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) FUN_00b50ed4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00b4fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md) [`00b51e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md) · 呼出先 1件 [`00c5c420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c420.md)
- 新版 呼出元 2件 [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) · 呼出先 1件 [`00c5c6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6b0.md)

変更の種類 branch_value, call, call_argument_candidate, call_count, constant, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 11.80% / 新版 11.80%

CFGの説明率　旧版 9.73% / 新版 9.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 3件, `unresolved_branch_alignment` 95件, `unresolved_call_alignment` 167件, `unresolved_store_alignment` 68件

アドレスに依存する影響 `branch_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50c8c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50cdc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b50d08"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b50ee8",
      "READ",
      [
        "storage",
        "01126920",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50ef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b50ce0"
      ]
    ],
    [
      "00b50ef8",
      "READ",
      [
        "storage",
        "01126928",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50ee8",
      "READ",
      [
        "storage",
        "01126ba0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50ef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b50f64"
      ]
    ],
    [
      "00b50ef8",
      "READ",
      [
        "storage",
        "01126ba8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b50c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md#insn-00b50c74) · [`00b50c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md#insn-00b50c8c) · [`00b50cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md#insn-00b50cdc)
- 新版 [`00b50ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md#insn-00b50ef8)

~~~diff
- 00b50c74 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:928:8"]]
- 00b50c74 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00b50c74 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00b50ef8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:ba8:8"]]
+ 00b50ef8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00b50ef8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00b50c74 bytes a8a26439
+ 00b50ef8 bytes a8a26e39
- 00b50c8c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b50c8c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b50c8c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:928:8"]]
- 00b50c8c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b50c8c bytes bfa22439
- 00b50cdc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:920:8"]]
- 00b50cdc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b50cdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b50cdc bytes 9f9204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3431d67d439aa8b5287c6d88b20d2d2c"></a>

### [`00b51e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md) → [`00b520f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md) _ZN8firebase4util9TerminateEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b4fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b4f/00b4fbcc.md) [`00c5c070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c070.md) · 呼出先 10件 [`00b50c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b50/00b50c50.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfa0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2e0.md)
- 新版 呼出元 2件 [`00b4fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4f/00b4fe50.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md) · 呼出先 10件 [`00b50ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b50/00b50ed4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5212c",
      "incomplete_value": true,
      "site": "00b5212c",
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
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b51ea8",
      "incomplete_value": true,
      "site": "00b51ea8",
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
            "const:e38:8"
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
      "definition_site": "00b52190",
      "incomplete_value": true,
      "site": "00b52190",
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
            "const:c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b51f0c",
      "incomplete_value": true,
      "site": "00b51f0c",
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
            "const:e40:8"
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
      "definition_site": "00b5214c",
      "incomplete_value": true,
      "site": "00b5214c",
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
      "definition_site": "00b51ec8",
      "incomplete_value": true,
      "site": "00b51ec8",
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
    "ordinal": 2,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5210c",
      "READ",
      [
        "storage",
        "01126e38",
        null,
        "undefined4"
      ]
    ],
    [
      "00b52124",
      "READ",
      [
        "storage",
        "01126e38",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5212c",
      "WRITE",
      [
        "storage",
        "01126e38",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00b5210c",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b52124",
      "READ",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ],
    [
      "00b5212c",
      "WRITE",
      [
        "storage",
        "011270b8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b51ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md#insn-00b51ea8) · [`00b51ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md#insn-00b51ee0) · [`00b51f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51e74.md#insn-00b51f0c)
- 新版 [`00b5212c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b5212c) · [`00b52164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b52164) · [`00b52190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b520f8.md#insn-00b52190)

~~~diff
- 00b51ea8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e38:8"]]
- 00b51ea8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00b5212c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b8:8"]]
+ 00b5212c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00b51ea8 bytes 883a0eb9
+ 00b5212c bytes 88ba00b9
- 00b51ee0 ["INT_ADD", "register:40f0:8", ["const:b51ee0:8", "const:4:8"]]
- 00b51ee0 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00b52164 ["INT_ADD", "register:40f0:8", ["const:b52164:8", "const:4:8"]]
+ 00b52164 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00b51ee0 bytes 182a0494
+ 00b52164 bytes 1b2a0494
- 00b51f0c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:e40:8"]]
- 00b51f0c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b51f0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b52190 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:c0:8"]]
+ 00b52190 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b52190 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b51f0c bytes bf2207f9
+ 00b52190 bytes bf6200f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e04de4293e10c3895bb9ec514884a65"></a>

### [`00b51f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51f8c.md) → [`00b52210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md) _ZN8firebase4util18CacheEmbeddedFilesEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c440.md) · 呼出先 6件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c5c6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6d0.md) · 呼出先 6件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.65% / 新版 98.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52234",
      "incomplete_value": true,
      "site": "00b5223c",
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
                "const:b20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b51fb0",
      "incomplete_value": true,
      "site": "00b51fb8",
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
                "const:8a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52294",
      "incomplete_value": false,
      "site": "00b52298",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b3000:8"
          ],
          [
            "leaf",
            "const:49e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52010",
      "incomplete_value": false,
      "site": "00b52014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b3000:8"
          ],
          [
            "leaf",
            "const:529:8"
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
      "definition_site": "00b522b4",
      "incomplete_value": true,
      "site": "00b522d0",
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
      "definition_site": "00b52030",
      "incomplete_value": true,
      "site": "00b5204c",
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
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b52234",
      "READ",
      [
        "storage",
        "011268a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52294",
      "PARAM",
      [
        "storage",
        "002b3529",
        null,
        "string"
      ]
    ],
    [
      "00b522b4",
      "READ",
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
      "00b52234",
      "READ",
      [
        "storage",
        "01126b20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52294",
      "PARAM",
      [
        "storage",
        "002b349e",
        null,
        "string"
      ]
    ],
    [
      "00b522b4",
      "READ",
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

- 旧版 [`00b51fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51f8c.md#insn-00b51fb8) · [`00b52014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51f8c.md#insn-00b52014) · [`00b5204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b51/00b51f8c.md#insn-00b5204c)
- 新版 [`00b5223c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b5223c) · [`00b52298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b52298) · [`00b522d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52210.md#insn-00b522d0)

~~~diff
- 00b51fb8 ["INT_ADD", "register:40f0:8", ["const:b51fb8:8", "const:4:8"]]
- 00b51fb8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b5223c ["INT_ADD", "register:40f0:8", ["const:b5223c:8", "const:4:8"]]
+ 00b5223c ["CALL", null, ["callee:00497ba4:8"]]
- 00b51fb8 bytes f716e597
+ 00b5223c bytes 5a16e597
- 00b52014 ["INT_ADD", "register:40f0:8", ["const:b52014:8", "const:4:8"]]
- 00b52014 ["CALL", null, ["callee:00c5c460:8"]]
+ 00b52298 ["INT_ADD", "register:40f0:8", ["const:b52298:8", "const:4:8"]]
+ 00b52298 ["CALL", null, ["callee:00c5c460:8"]]
- 00b52014 bytes 6f280494
+ 00b52298 bytes 72280494
- 00b5204c ["INT_ADD", "register:40f0:8", ["const:b5204c:8", "const:4:8"]]
- 00b5204c ["CALL", null, ["callee:00589a64:8"]]
+ 00b522d0 ["INT_ADD", "register:40f0:8", ["const:b522d0:8", "const:4:8"]]
+ 00b522d0 ["CALL", null, ["callee:00589a64:8"]]
- 00b5204c bytes 82dee897
+ 00b522d0 bytes e5dde897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50c42ffceadf551f529a8df0dfc2fc55"></a>

### [`00b5242c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b5242c.md) → [`00b526b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md) _ZN8firebase4util17JavaThreadContext10InitializeEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3f0.md) · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 1件 [`00c5c680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c680.md) · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 86.02% / 新版 86.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 5件, `store_condition` 1件, `store_destination` 3件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b526fc",
      "incomplete_value": true,
      "site": "00b526fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52478",
      "incomplete_value": true,
      "site": "00b52478",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5279c",
      "incomplete_value": true,
      "site": "00b5279c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52518",
      "incomplete_value": true,
      "site": "00b52518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:740:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b527e8",
      "incomplete_value": true,
      "site": "00b527e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52564",
      "incomplete_value": true,
      "site": "00b52564",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b526cc",
      "READ",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526fc",
      "WRITE",
      [
        "storage",
        "01126738",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52710",
      "PARAM",
      [
        "storage",
        "00c90870",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b526cc",
      "READ",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b526fc",
      "WRITE",
      [
        "storage",
        "011269b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52710",
      "PARAM",
      [
        "storage",
        "00c90b00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b5242c.md#insn-00b52478) · [`00b524a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b5242c.md#insn-00b524a0) · [`00b524d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b5242c.md#insn-00b524d0)
- 新版 [`00b526fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b526fc) · [`00b52724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b52724) · [`00b52754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b526b0.md#insn-00b52754)

~~~diff
- 00b52478 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:738:8"]]
- 00b52478 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b526fc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:9b8:8"]]
+ 00b526fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b52478 bytes c09e03f9
+ 00b526fc bytes c0de04f9
- 00b524a0 ["INT_ADD", "register:40f0:8", ["const:b524a0:8", "const:4:8"]]
- 00b524a0 ["CALL", null, ["callee:00c5c260:8"]]
+ 00b52724 ["INT_ADD", "register:40f0:8", ["const:b52724:8", "const:4:8"]]
+ 00b52724 ["CALL", null, ["callee:00c5c260:8"]]
- 00b524a0 bytes cc260494
+ 00b52724 bytes cf260494
- 00b524d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b524d0 ["INT_ADD", "register:40f0:8", ["const:b524d0:8", "const:4:8"]]
- 00b524d0 ["CALLIND", null, ["register:0:8"]]
+ 00b52754 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b52754 ["INT_ADD", "register:40f0:8", ["const:b52754:8", "const:4:8"]]
+ 00b52754 ["CALLIND", null, ["register:0:8"]]
- 00b524d0 bytes 00013fd6
+ 00b52754 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b73844d7679dcc0bdfcabbaef3304804"></a>

### [`00b525a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b525a0.md) → [`00b52824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md) _ZN8firebase4util15CancelCallbacksEP7_JNIEnvPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5bfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfa0.md) · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5c6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6a0.md)
- 新版 呼出元 1件 [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md) · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c930.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.40% / 新版 94.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b529a8",
      "incomplete_value": true,
      "site": "00b529b4",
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
                "register:40c8:8"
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
    "old": {
      "definition_site": "00b52724",
      "incomplete_value": true,
      "site": "00b52730",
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
                "register:40c8:8"
              ],
              [
                "leaf",
                "const:728:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b52858",
      "PARAM",
      [
        "storage",
        "002bd1a5",
        null,
        "string"
      ]
    ],
    [
      "00b5288c",
      "PARAM",
      [
        "storage",
        "01126e48",
        null,
        null
      ]
    ],
    [
      "00b52894",
      "READ",
      [
        "storage",
        "01126e40",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52858",
      "PARAM",
      [
        "storage",
        "002bd111",
        null,
        "string"
      ]
    ],
    [
      "00b5288c",
      "PARAM",
      [
        "storage",
        "011270c8",
        null,
        null
      ]
    ],
    [
      "00b52894",
      "READ",
      [
        "storage",
        "011270c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b525a0.md#insn-00b52730) · [`00b525c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b525a0.md#insn-00b525c4) · [`00b525dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b525a0.md#insn-00b525dc)
- 新版 [`00b529b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b529b4) · [`00b52848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b52848) · [`00b52860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52824.md#insn-00b52860)

~~~diff
- 00b52730 ["INT_ADD", "register:40f0:8", ["const:b52730:8", "const:4:8"]]
- 00b52730 ["CALL", null, ["callee:0057505c:8"]]
+ 00b529b4 ["INT_ADD", "register:40f0:8", ["const:b529b4:8", "const:4:8"]]
+ 00b529b4 ["CALL", null, ["callee:0057505c:8"]]
- 00b52730 bytes 478ae897
+ 00b529b4 bytes aa89e897
- 00b525c4 ["COPY", "tmp:0:8", ["const:1a5:8"]]
- 00b525c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00b525c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00b525c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00b52848 ["COPY", "tmp:0:8", ["const:111:8"]]
+ 00b52848 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00b52848 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00b52848 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00b525c4 bytes 08950691
+ 00b52848 bytes 08450491
- 00b525dc ["INT_ADD", "register:40f0:8", ["const:b525dc:8", "const:4:8"]]
- 00b525dc ["CALL", null, ["callee:00c5c460:8"]]
+ 00b52860 ["INT_ADD", "register:40f0:8", ["const:b52860:8", "const:4:8"]]
+ 00b52860 ["CALL", null, ["callee:00c5c460:8"]]
- 00b525dc bytes fd260494
+ 00b52860 bytes 00270494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd037d39d84cb4f1cf534eaa83b3a032"></a>

### [`00b528c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b528c8.md) → [`00b52b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md) _ZN8firebase4util19StdVectorToJavaListEP7_JNIEnvRKNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4c0.md) · 呼出先 2件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md)
- 新版 呼出元 1件 [`00c5c750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c750.md) · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52b70",
      "incomplete_value": true,
      "site": "00b52b7c",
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
                "const:b70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b528ec",
      "incomplete_value": true,
      "site": "00b528f8",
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
                "const:8f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52b74",
      "incomplete_value": true,
      "site": "00b52b7c",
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
                "const:b80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b528f0",
      "incomplete_value": true,
      "site": "00b528f8",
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
                "const:900:8"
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
      "00b52b70",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52b74",
      "READ",
      [
        "storage",
        "01126900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52b90",
      "READ",
      [
        "storage",
        "01126910",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52b70",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52b74",
      "READ",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52b90",
      "READ",
      [
        "storage",
        "01126b90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b528f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b528c8.md#insn-00b528f8) · [`00b528e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b528c8.md#insn-00b528e4) · [`00b528ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b528c8.md#insn-00b528ec)
- 新版 [`00b52b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b7c) · [`00b52b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b68) · [`00b52b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52b4c.md#insn-00b52b70)

~~~diff
- 00b528f8 ["INT_ADD", "register:40f0:8", ["const:b528f8:8", "const:4:8"]]
- 00b528f8 ["CALL", null, ["callee:00589a64:8"]]
+ 00b52b7c ["INT_ADD", "register:40f0:8", ["const:b52b7c:8", "const:4:8"]]
+ 00b52b7c ["CALL", null, ["callee:00589a64:8"]]
- 00b528f8 bytes 57dce897
+ 00b52b7c bytes badbe897
- 00b528e4 ["COPY", "tmp:0:8", ["const:900:8"]]
- 00b528e4 ["INT_CARRY", "register:105:1", ["register:40b0:8", "tmp:0:8"]]
- 00b528e4 ["INT_SCARRY", "register:106:1", ["register:40b0:8", "tmp:0:8"]]
- 00b528e4 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "tmp:0:8"]]
+ 00b52b68 ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 00b52b68 ["INT_CARRY", "register:105:1", ["register:40b0:8", "tmp:0:8"]]
+ 00b52b68 ["INT_SCARRY", "register:106:1", ["register:40b0:8", "tmp:0:8"]]
+ 00b52b68 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "tmp:0:8"]]
- 00b528e4 bytes d6022491
+ 00b52b68 bytes d6022e91
- 00b528ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8f0:8"]]
- 00b528ec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b52b70 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b52b70 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b528ec bytes 017944f9
+ 00b52b70 bytes 01b945f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4c275f5d1b4d33820706457b67966e4"></a>

### [`00b529d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b529d0.md) → [`00b52c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md) _ZN8firebase4util25StdUnorderedSetToJavaListEP7_JNIEnvRKNSt6__ndk113unordered_setINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52c78",
      "incomplete_value": true,
      "site": "00b52c84",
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
                "const:b70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b529f4",
      "incomplete_value": true,
      "site": "00b52a00",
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
                "const:8f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52c7c",
      "incomplete_value": true,
      "site": "00b52c84",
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
                "const:b80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b529f8",
      "incomplete_value": true,
      "site": "00b52a00",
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
                "const:900:8"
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
      "00b52c78",
      "READ",
      [
        "storage",
        "011268f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c7c",
      "READ",
      [
        "storage",
        "01126900",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c94",
      "READ",
      [
        "storage",
        "01126910",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52c78",
      "READ",
      [
        "storage",
        "01126b70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c7c",
      "READ",
      [
        "storage",
        "01126b80",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52c94",
      "READ",
      [
        "storage",
        "01126b90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b529d0.md#insn-00b52a00) · [`00b529ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b529d0.md#insn-00b529ec) · [`00b529f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b529d0.md#insn-00b529f4)
- 新版 [`00b52c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c84) · [`00b52c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c70) · [`00b52c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52c54.md#insn-00b52c78)

~~~diff
- 00b52a00 ["INT_ADD", "register:40f0:8", ["const:b52a00:8", "const:4:8"]]
- 00b52a00 ["CALL", null, ["callee:00589a64:8"]]
+ 00b52c84 ["INT_ADD", "register:40f0:8", ["const:b52c84:8", "const:4:8"]]
+ 00b52c84 ["CALL", null, ["callee:00589a64:8"]]
- 00b52a00 bytes 15dce897
+ 00b52c84 bytes 78dbe897
- 00b529ec ["COPY", "tmp:0:8", ["const:900:8"]]
- 00b529ec ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00b529ec ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00b529ec ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00b52c70 ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 00b52c70 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00b52c70 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00b52c70 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00b529ec bytes b5022491
+ 00b52c70 bytes b5022e91
- 00b529f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8f0:8"]]
- 00b529f4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b52c78 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00b52c78 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b529f4 bytes 017944f9
+ 00b52c78 bytes 01b945f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7db479d6473548c60f29a82401935c10"></a>

### [`00b52ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52ac8.md) → [`00b52d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md) _ZN8firebase4util19VariantMapToJavaMapEP7_JNIEnvRKNSt6__ndk13mapINS_7VariantES5_NS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S5_EEEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4d0.md) · 呼出先 3件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5c4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4e0.md)
- 新版 呼出元 1件 [`00c5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c760.md) · 呼出先 3件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c770.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.85% / 新版 97.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52d70",
      "incomplete_value": true,
      "site": "00b52d7c",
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
      "definition_site": "00b52aec",
      "incomplete_value": true,
      "site": "00b52af8",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b52d74",
      "incomplete_value": true,
      "site": "00b52d7c",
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
                "const:e60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52af0",
      "incomplete_value": true,
      "site": "00b52af8",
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
                "const:be0:8"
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
      "00b52d70",
      "READ",
      [
        "storage",
        "01126bd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52d74",
      "READ",
      [
        "storage",
        "01126be0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52d84",
      "READ",
      [
        "storage",
        "01126d08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52d70",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52d74",
      "READ",
      [
        "storage",
        "01126e60",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52d84",
      "READ",
      [
        "storage",
        "01126f88",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52ac8.md#insn-00b52af8) · [`00b52aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52ac8.md#insn-00b52aec) · [`00b52af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52ac8.md#insn-00b52af0)
- 新版 [`00b52d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d7c) · [`00b52d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d70) · [`00b52d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52d4c.md#insn-00b52d74)

~~~diff
- 00b52af8 ["INT_ADD", "register:40f0:8", ["const:b52af8:8", "const:4:8"]]
- 00b52af8 ["CALL", null, ["callee:00589a64:8"]]
+ 00b52d7c ["INT_ADD", "register:40f0:8", ["const:b52d7c:8", "const:4:8"]]
+ 00b52d7c ["CALL", null, ["callee:00589a64:8"]]
- 00b52af8 bytes d7dbe897
+ 00b52d7c bytes 3adbe897
- 00b52aec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:bd0:8"]]
- 00b52aec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b52d70 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e50:8"]]
+ 00b52d70 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00b52aec bytes 01e945f9
+ 00b52d70 bytes 012947f9
- 00b52af0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:be0:8"]]
- 00b52af0 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b52d74 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e60:8"]]
+ 00b52d74 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b52af0 bytes 22f145f9
+ 00b52d74 bytes 223147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-182530782dd80794ea62b85881053187"></a>

### [`00b52c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52c3c.md) → [`00b52ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md) _ZN8firebase4util19VariantToJavaObjectEP7_JNIEnvRKNS_7VariantE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4e0.md) · 呼出先 7件 [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5bba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bba0.md) [`00c5bbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bbc0.md) [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5c4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4d0.md)
- 新版 呼出元 1件 [`00c5c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c770.md) · 呼出先 7件 [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be30.md) [`00c5be50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be50.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c760.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.96% / 新版 94.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b530cc",
      "incomplete_value": false,
      "site": "00b530d0",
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
            "const:418:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b52e48",
      "incomplete_value": false,
      "site": "00b52e4c",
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
    "ordinal": 10,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b52ef0",
      "DATA",
      [
        "storage",
        "0030b67a",
        "switchD_00b52c78::switchdataD_0030b67a",
        "byte"
      ]
    ],
    [
      "00b52f44",
      "READ",
      [
        "storage",
        "01126cd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52f48",
      "READ",
      [
        "storage",
        "01126ce0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b52ef0",
      "DATA",
      [
        "storage",
        "0030b67a",
        "switchD_00b52efc::switchdataD_0030b67a",
        "byte"
      ]
    ],
    [
      "00b52f44",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b52f48",
      "READ",
      [
        "storage",
        "01126f60",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b52e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52c3c.md#insn-00b52e4c) · [`00b52c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52c3c.md#insn-00b52c68) · [`00b52c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52c3c.md#insn-00b52c80)
- 新版 [`00b530d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b530d0) · [`00b52eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b52eec) · [`00b52f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ec0.md#insn-00b52f04)

~~~diff
- 00b52e4c ["INT_ADD", "register:40f0:8", ["const:b52e4c:8", "const:4:8"]]
- 00b52e4c ["CALL", null, ["callee:00c5c110:8"]]
+ 00b530d0 ["INT_ADD", "register:40f0:8", ["const:b530d0:8", "const:4:8"]]
+ 00b530d0 ["CALL", null, ["callee:00c5c110:8"]]
- 00b52e4c bytes 0d240494
+ 00b530d0 bytes 10240494
- 00b52c68 ["COPY", "register:4050:8", ["const:b52c7c:8"]]
+ 00b52eec ["COPY", "register:4050:8", ["const:b52f00:8"]]
- 00b52c68 bytes aa000010
+ 00b52eec bytes aa000010
- 00b52c80 ["INT_ADD", "register:40f0:8", ["const:b52c80:8", "const:4:8"]]
- 00b52c80 ["CALL", null, ["callee:00c5be50:8"]]
+ 00b52f04 ["INT_ADD", "register:40f0:8", ["const:b52f04:8", "const:4:8"]]
+ 00b52f04 ["CALL", null, ["callee:00c5be50:8"]]
- 00b52c80 bytes d0230494
+ 00b52f04 bytes d3230494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-244bf286c90112afde032150bedecca8"></a>

### [`00b53168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53168.md) → [`00b533ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md) _ZN8firebase4util15JavaMapToStdMapEP7_JNIEnvPNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_NS3_4lessISA_EEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.34% / 新版 99.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5342c",
      "incomplete_value": true,
      "site": "00b53434",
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
                "const:f98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b531a8",
      "incomplete_value": true,
      "site": "00b531b0",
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
                "const:d18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53478",
      "incomplete_value": true,
      "site": "00b53484",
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b531f4",
      "incomplete_value": true,
      "site": "00b53200",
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b534c8",
      "incomplete_value": true,
      "site": "00b534d8",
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
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53244",
      "incomplete_value": true,
      "site": "00b53254",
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
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b5342c",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53478",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b534c8",
      "READ",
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
      "00b5342c",
      "READ",
      [
        "storage",
        "01126f98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53478",
      "READ",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b534c8",
      "READ",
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

- 旧版 [`00b531b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53168.md#insn-00b531b0) · [`00b53200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53168.md#insn-00b53200) · [`00b53254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53168.md#insn-00b53254)
- 新版 [`00b53434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b53434) · [`00b53484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b53484) · [`00b534d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b533ec.md#insn-00b534d8)

~~~diff
- 00b531b0 ["INT_ADD", "register:40f0:8", ["const:b531b0:8", "const:4:8"]]
- 00b531b0 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b53434 ["INT_ADD", "register:40f0:8", ["const:b53434:8", "const:4:8"]]
+ 00b53434 ["CALL", null, ["callee:00497ba4:8"]]
- 00b531b0 bytes 7912e597
+ 00b53434 bytes dc11e597
- 00b53200 ["INT_ADD", "register:40f0:8", ["const:b53200:8", "const:4:8"]]
- 00b53200 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b53484 ["INT_ADD", "register:40f0:8", ["const:b53484:8", "const:4:8"]]
+ 00b53484 ["CALL", null, ["callee:00497ba4:8"]]
- 00b53200 bytes 6512e597
+ 00b53484 bytes c811e597
- 00b53254 ["INT_ADD", "register:40f0:8", ["const:b53254:8", "const:4:8"]]
- 00b53254 ["CALL", null, ["callee:00497db8:8"]]
+ 00b534d8 ["INT_ADD", "register:40f0:8", ["const:b534d8:8", "const:4:8"]]
+ 00b534d8 ["CALL", null, ["callee:00497db8:8"]]
- 00b53254 bytes d512e597
+ 00b534d8 bytes 3812e597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75943852e7a4892d579636c7ce187dea"></a>

### [`00b53740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53740.md) → [`00b539c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md) FUN_00b539c4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b5373c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b5373c.md) [`00b53a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md) · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md)
- 新版 呼出元 2件 [`00b539c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c0.md) [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.45% / 新版 98.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53a04",
      "incomplete_value": true,
      "site": "00b53a0c",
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
                "const:f98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53780",
      "incomplete_value": true,
      "site": "00b53788",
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
                "const:d18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53a50",
      "incomplete_value": true,
      "site": "00b53a5c",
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b537cc",
      "incomplete_value": true,
      "site": "00b537d8",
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53aa0",
      "incomplete_value": true,
      "site": "00b53ab0",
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
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5381c",
      "incomplete_value": true,
      "site": "00b5382c",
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
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b53a04",
      "READ",
      [
        "storage",
        "01126d18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53a50",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53aa0",
      "READ",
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
      "00b53a04",
      "READ",
      [
        "storage",
        "01126f98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53a50",
      "READ",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53aa0",
      "READ",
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

- 旧版 [`00b53788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53740.md#insn-00b53788) · [`00b537d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53740.md#insn-00b537d8) · [`00b5382c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53740.md#insn-00b5382c)
- 新版 [`00b53a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53a0c) · [`00b53a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53a5c) · [`00b53ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b539c4.md#insn-00b53ab0)

~~~diff
- 00b53788 ["INT_ADD", "register:40f0:8", ["const:b53788:8", "const:4:8"]]
- 00b53788 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b53a0c ["INT_ADD", "register:40f0:8", ["const:b53a0c:8", "const:4:8"]]
+ 00b53a0c ["CALL", null, ["callee:00497ba4:8"]]
- 00b53788 bytes 0311e597
+ 00b53a0c bytes 6610e597
- 00b537d8 ["INT_ADD", "register:40f0:8", ["const:b537d8:8", "const:4:8"]]
- 00b537d8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b53a5c ["INT_ADD", "register:40f0:8", ["const:b53a5c:8", "const:4:8"]]
+ 00b53a5c ["CALL", null, ["callee:00497ba4:8"]]
- 00b537d8 bytes ef10e597
+ 00b53a5c bytes 5210e597
- 00b5382c ["INT_ADD", "register:40f0:8", ["const:b5382c:8", "const:4:8"]]
- 00b5382c ["CALL", null, ["callee:00497db8:8"]]
+ 00b53ab0 ["INT_ADD", "register:40f0:8", ["const:b53ab0:8", "const:4:8"]]
+ 00b53ab0 ["CALL", null, ["callee:00497db8:8"]]
- 00b5382c bytes 5f11e597
+ 00b53ab0 bytes c210e597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e17b0e74eb7428f843ed9676f26cf4f"></a>

### [`00b53a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md) → [`00b53cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md) _ZN8firebase4util19JavaObjectToVariantEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4b0.md) · 呼出先 19件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md)
- 新版 呼出元 1件 [`00c5c740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c740.md) · 呼出先 19件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 99.34% / 新版 99.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53d00",
      "incomplete_value": true,
      "site": "00b53d10",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53a7c",
      "incomplete_value": true,
      "site": "00b53a8c",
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
                "const:d90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53d5c",
      "incomplete_value": true,
      "site": "00b53d6c",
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
                "const:d50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53ad8",
      "incomplete_value": true,
      "site": "00b53ae8",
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
                "const:ad0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b53de8",
      "incomplete_value": true,
      "site": "00b53df8",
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
                "const:bc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b53b64",
      "incomplete_value": true,
      "site": "00b53b74",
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
                "const:940:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b53d00",
      "READ",
      [
        "storage",
        "01126d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53d5c",
      "READ",
      [
        "storage",
        "01126ad0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53d7c",
      "READ",
      [
        "storage",
        "01126af0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b53d00",
      "READ",
      [
        "storage",
        "01127010",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53d5c",
      "READ",
      [
        "storage",
        "01126d50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b53d7c",
      "READ",
      [
        "storage",
        "01126d70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b53a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md#insn-00b53a8c) · [`00b53ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md#insn-00b53ae8) · [`00b53b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b53/00b53a44.md#insn-00b53b50)
- 新版 [`00b53d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53d10) · [`00b53d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53d6c) · [`00b53dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b53/00b53cc8.md#insn-00b53dd4)

~~~diff
- 00b53a8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b53a8c ["INT_ADD", "register:40f0:8", ["const:b53a8c:8", "const:4:8"]]
- 00b53a8c ["CALLIND", null, ["register:0:8"]]
+ 00b53d10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b53d10 ["INT_ADD", "register:40f0:8", ["const:b53d10:8", "const:4:8"]]
+ 00b53d10 ["CALLIND", null, ["register:0:8"]]
- 00b53a8c bytes 00013fd6
+ 00b53d10 bytes 00013fd6
- 00b53ae8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b53ae8 ["INT_ADD", "register:40f0:8", ["const:b53ae8:8", "const:4:8"]]
- 00b53ae8 ["CALLIND", null, ["register:0:8"]]
+ 00b53d6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b53d6c ["INT_ADD", "register:40f0:8", ["const:b53d6c:8", "const:4:8"]]
+ 00b53d6c ["CALLIND", null, ["register:0:8"]]
- 00b53ae8 bytes 00013fd6
+ 00b53d6c bytes 00013fd6
- 00b53b50 ["INT_ADD", "register:40f0:8", ["const:b53b50:8", "const:4:8"]]
- 00b53b50 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b53dd4 ["INT_ADD", "register:40f0:8", ["const:b53dd4:8", "const:4:8"]]
+ 00b53dd4 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b53b50 bytes 601f0494
+ 00b53dd4 bytes 631f0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa4d38b9ddadcb2130de9829d530775b"></a>

### [`00b5415c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b5415c.md) → [`00b543e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md) _ZN8firebase4util24JavaSetToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c570.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c800.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.12% / 新版 98.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54420",
      "incomplete_value": true,
      "site": "00b54428",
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5419c",
      "incomplete_value": true,
      "site": "00b541a4",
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
                "const:d58:8"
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
      "00b54420",
      "READ",
      [
        "storage",
        "01126d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5446c",
      "READ",
      [
        "storage",
        "01126c88",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54490",
      "READ",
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
      "00b54420",
      "READ",
      [
        "storage",
        "01126fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5446c",
      "READ",
      [
        "storage",
        "01126f08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54490",
      "READ",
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

- 旧版 [`00b541a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b5415c.md#insn-00b541a4) · [`00b5419c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b5415c.md#insn-00b5419c) · [`00b541b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b5415c.md#insn-00b541b8)
- 新版 [`00b54428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b54428) · [`00b54420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b54420) · [`00b5443c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b543e0.md#insn-00b5443c)

~~~diff
- 00b541a4 ["INT_ADD", "register:40f0:8", ["const:b541a4:8", "const:4:8"]]
- 00b541a4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b54428 ["INT_ADD", "register:40f0:8", ["const:b54428:8", "const:4:8"]]
+ 00b54428 ["CALL", null, ["callee:00497ba4:8"]]
- 00b541a4 bytes 7c0ee597
+ 00b54428 bytes df0de597
- 00b5419c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d58:8"]]
- 00b5419c ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b54420 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:fd8:8"]]
+ 00b54420 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b5419c bytes 22ad46f9
+ 00b54420 bytes 22ed47f9
- 00b541b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b541b8 ["INT_ADD", "register:40f0:8", ["const:b541b8:8", "const:4:8"]]
- 00b541b8 ["CALLIND", null, ["register:0:8"]]
+ 00b5443c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5443c ["INT_ADD", "register:40f0:8", ["const:b5443c:8", "const:4:8"]]
+ 00b5443c ["CALLIND", null, ["register:0:8"]]
- 00b541b8 bytes 00013fd6
+ 00b5443c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8c01c9a83fb3bb7bd22d650a7cd7db5"></a>

### [`00b544f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b544f8.md) → [`00b5477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md) _ZN8firebase4util25JavaListToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_IS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc50.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.15% / 新版 99.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54884",
      "incomplete_value": true,
      "site": "00b54894",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:f30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b54600",
      "incomplete_value": true,
      "site": "00b54610",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:cb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b547b4",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54884",
      "READ",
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
      "00b547b4",
      "READ",
      [
        "storage",
        "01126f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54884",
      "READ",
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

- 旧版 [`00b54610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b544f8.md#insn-00b54610) · [`00b54530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b544f8.md#insn-00b54530) · [`00b54538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b544f8.md#insn-00b54538)
- 新版 [`00b54894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b54894) · [`00b547b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b547b4) · [`00b547bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b5477c.md#insn-00b547bc)

~~~diff
- 00b54610 ["INT_ADD", "register:40f0:8", ["const:b54610:8", "const:4:8"]]
- 00b54610 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b54894 ["INT_ADD", "register:40f0:8", ["const:b54894:8", "const:4:8"]]
+ 00b54894 ["CALL", null, ["callee:00497ba4:8"]]
- 00b54610 bytes 610de597
+ 00b54894 bytes c40ce597
- 00b54530 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cc0:8"]]
- 00b54530 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b547b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f40:8"]]
+ 00b547b4 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00b54530 bytes 026146f9
+ 00b547b4 bytes 02a147f9
- 00b54538 ["INT_ADD", "register:40f0:8", ["const:b54538:8", "const:4:8"]]
- 00b54538 ["CALL", null, ["callee:00576628:8"]]
+ 00b547bc ["INT_ADD", "register:40f0:8", ["const:b547bc:8", "const:4:8"]]
+ 00b547bc ["CALL", null, ["callee:00576628:8"]]
- 00b54538 bytes 3888e897
+ 00b547bc bytes 9b87e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c25f3697a7a212c2b481b00af17fa7a0"></a>

### [`00b547e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b547e0.md) → [`00b54a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md) _ZN8firebase4util31JavaObjectListToStdStringVectorEP7_JNIEnvPNSt6__ndk16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc50.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.66% / 新版 98.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54aa0",
      "incomplete_value": true,
      "site": "00b54aa8",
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
                "const:f40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b5481c",
      "incomplete_value": true,
      "site": "00b54824",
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
                "const:cc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54b88",
      "incomplete_value": true,
      "site": "00b54b98",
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
                "register:40d8:8"
              ],
              [
                "leaf",
                "const:f30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b54904",
      "incomplete_value": true,
      "site": "00b54914",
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
                "register:40d8:8"
              ],
              [
                "leaf",
                "const:cb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b54bdc",
      "incomplete_value": true,
      "site": "00b54be8",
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
                "register:40e0:8"
              ],
              [
                "leaf",
                "const:98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b54958",
      "incomplete_value": true,
      "site": "00b54964",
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
                "register:40e0:8"
              ],
              [
                "leaf",
                "const:e18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b54aa0",
      "READ",
      [
        "storage",
        "01126cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54b88",
      "READ",
      [
        "storage",
        "01126cb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54bdc",
      "READ",
      [
        "storage",
        "01126e18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b54aa0",
      "READ",
      [
        "storage",
        "01126f40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54b88",
      "READ",
      [
        "storage",
        "01126f30",
        null,
        "undefined8"
      ]
    ],
    [
      "00b54bdc",
      "READ",
      [
        "storage",
        "01127098",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b54824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b547e0.md#insn-00b54824) · [`00b54914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b547e0.md#insn-00b54914) · [`00b54964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b547e0.md#insn-00b54964)
- 新版 [`00b54aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54aa8) · [`00b54b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54b98) · [`00b54be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54a64.md#insn-00b54be8)

~~~diff
- 00b54824 ["INT_ADD", "register:40f0:8", ["const:b54824:8", "const:4:8"]]
- 00b54824 ["CALL", null, ["callee:00576628:8"]]
+ 00b54aa8 ["INT_ADD", "register:40f0:8", ["const:b54aa8:8", "const:4:8"]]
+ 00b54aa8 ["CALL", null, ["callee:00576628:8"]]
- 00b54824 bytes 7d87e897
+ 00b54aa8 bytes e086e897
- 00b54914 ["INT_ADD", "register:40f0:8", ["const:b54914:8", "const:4:8"]]
- 00b54914 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b54b98 ["INT_ADD", "register:40f0:8", ["const:b54b98:8", "const:4:8"]]
+ 00b54b98 ["CALL", null, ["callee:00497ba4:8"]]
- 00b54914 bytes a00ce597
+ 00b54b98 bytes 030ce597
- 00b54964 ["INT_ADD", "register:40f0:8", ["const:b54964:8", "const:4:8"]]
- 00b54964 ["CALL", null, ["callee:00497ba4:8"]]
+ 00b54be8 ["INT_ADD", "register:40f0:8", ["const:b54be8:8", "const:4:8"]]
+ 00b54be8 ["CALL", null, ["callee:00497ba4:8"]]
- 00b54964 bytes 8c0ce597
+ 00b54be8 bytes ef0be597
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

