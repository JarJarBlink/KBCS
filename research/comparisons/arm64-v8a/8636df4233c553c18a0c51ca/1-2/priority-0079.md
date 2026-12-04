# v16.0.3 → v16.0.4 · 最優先の変更候補 (79)

[一覧の目次](README.md)

<a id="compare-7a97d112d41db6c1f187d4aa95f15252"></a>

### [`00bc4bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bbc.md) → [`00bc4e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md) _ZN8firebase13remote_config8internal35config_update_listener_registration11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc4e5c",
      "incomplete_value": false,
      "site": "00bc4e60",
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
      "definition_site": "00bc4bd8",
      "incomplete_value": false,
      "site": "00bc4bdc",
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
      "definition_site": "00bc4e6c",
      "incomplete_value": true,
      "site": "00bc4e78",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc4be8",
      "incomplete_value": true,
      "site": "00bc4bf4",
      "value": [
        "LOAD",
        "8",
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
      "00bc4e5c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc4e6c",
      "DATA",
      [
        "storage",
        "01127768",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4e5c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc4e6c",
      "DATA",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bbc.md#insn-00bc4bdc) · [`00bc4bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bbc.md#insn-00bc4bd8) · [`00bc4be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bbc.md#insn-00bc4be4)
- 新版 [`00bc4e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e60) · [`00bc4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e5c) · [`00bc4e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e40.md#insn-00bc4e68)

~~~diff
- 00bc4bdc ["INT_ADD", "register:40f0:8", ["const:bc4bdc:8", "const:4:8"]]
- 00bc4bdc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4e60 ["INT_ADD", "register:40f0:8", ["const:bc4e60:8", "const:4:8"]]
+ 00bc4e60 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc4bdc bytes 315d0294
+ 00bc4e60 bytes 345d0294
- 00bc4bd8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc4bd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4bd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4bd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4e5c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc4e5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4e5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4e5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4bd8 bytes 008c1191
+ 00bc4e5c bytes 00600f91
- 00bc4be4 ["COPY", "tmp:0:8", ["const:768:8"]]
- 00bc4be4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4be4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4be4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4e68 ["COPY", "tmp:0:8", ["const:9e8:8"]]
+ 00bc4e68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4e68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4e68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc4be4 bytes 08a11d91
+ 00bc4e68 bytes 08a12791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a22025936dc96368643f2e7ecab55e61"></a>

### [`00bc4bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bf8.md) → [`00bc4e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md) _ZN8firebase13remote_config8internal35config_update_listener_registration13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4ebc",
      "incomplete_value": true,
      "site": "00bc4ebc",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c38",
      "incomplete_value": true,
      "site": "00bc4c38",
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
            "const:758:8"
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
      "definition_site": "00bc4ea0",
      "incomplete_value": false,
      "site": "00bc4eb4",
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
            "const:8a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4c1c",
      "incomplete_value": false,
      "site": "00bc4c30",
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
            "const:92b:8"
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
      "00bc4e90",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4ea0",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4ebc",
      "WRITE",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4e90",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4ea0",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4ebc",
      "WRITE",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bf8.md#insn-00bc4c30) · [`00bc4c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bf8.md#insn-00bc4c38) · [`00bc4c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4bf8.md#insn-00bc4c0c)
- 新版 [`00bc4eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4eb4) · [`00bc4ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4ebc) · [`00bc4e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4e7c.md#insn-00bc4e90)

~~~diff
- 00bc4c30 ["INT_ADD", "register:40f0:8", ["const:bc4c30:8", "const:4:8"]]
- 00bc4c30 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4eb4 ["INT_ADD", "register:40f0:8", ["const:bc4eb4:8", "const:4:8"]]
+ 00bc4eb4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4c30 bytes e05c0294
+ 00bc4eb4 bytes e35c0294
- 00bc4c38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4c38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4ebc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4ebc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4c38 bytes 80ae03f9
+ 00bc4ebc bytes 80ee04f9
- 00bc4c0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4c0c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4e90 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4e90 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4c0c bytes 81ae43f9
+ 00bc4e90 bytes 81ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad1aed06cae3ae1b82fef93736283389"></a>

### [`00bc4c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4c68.md) → [`00bc4eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc4f08",
      "incomplete_value": false,
      "site": "00bc4f0c",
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
      "definition_site": "00bc4c84",
      "incomplete_value": false,
      "site": "00bc4c88",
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
      "definition_site": "00bc4f18",
      "incomplete_value": true,
      "site": "00bc4f24",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc4c94",
      "incomplete_value": true,
      "site": "00bc4ca0",
      "value": [
        "LOAD",
        "8",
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
      "00bc4f08",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc4f18",
      "DATA",
      [
        "storage",
        "01127770",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc4f08",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc4f18",
      "DATA",
      [
        "storage",
        "011279f0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4c68.md#insn-00bc4c88) · [`00bc4c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4c68.md#insn-00bc4c84) · [`00bc4c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4c68.md#insn-00bc4c90)
- 新版 [`00bc4f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f0c) · [`00bc4f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f08) · [`00bc4f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4eec.md#insn-00bc4f14)

~~~diff
- 00bc4c88 ["INT_ADD", "register:40f0:8", ["const:bc4c88:8", "const:4:8"]]
- 00bc4c88 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4f0c ["INT_ADD", "register:40f0:8", ["const:bc4f0c:8", "const:4:8"]]
+ 00bc4f0c ["CALL", null, ["callee:00c5c330:8"]]
- 00bc4c88 bytes 065d0294
+ 00bc4f0c bytes 095d0294
- 00bc4c84 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc4c84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4c84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4c84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4f08 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc4f08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4f08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4f08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4c84 bytes 00681891
+ 00bc4f08 bytes 003c1691
- 00bc4c90 ["COPY", "tmp:0:8", ["const:770:8"]]
- 00bc4c90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4c90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4c90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4f14 ["COPY", "tmp:0:8", ["const:9f0:8"]]
+ 00bc4f14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4f14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4f14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc4c90 bytes 08c11d91
+ 00bc4f14 bytes 08c12791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd37ba4945db12769bc1bf7e56a0fe5e"></a>

### [`00bc4cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4cac.md) → [`00bc4f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md) _ZN8firebase13remote_config8internal20RemoteConfigInternalC1ERKNS_3AppE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e910.md) · 呼出先 22件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5eba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eba0.md) · 呼出先 22件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 91.13% / 新版 91.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 41件, `store_condition` 1件, `store_destination` 12件

アドレスに依存する影響 `branch_value` 18件, `call_argument_candidate` 11件, `store_condition` 9件, `store_destination` 19件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc4fb8",
      "incomplete_value": true,
      "site": "00bc4fb8",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bc4d34",
      "incomplete_value": true,
      "site": "00bc4d34",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:a18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc4fb8",
      "incomplete_value": true,
      "site": "00bc4fb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4d34",
      "incomplete_value": true,
      "site": "00bc4d34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:4:8"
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
      "definition_site": "00bc50bc",
      "incomplete_value": true,
      "site": "00bc50d4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4e38",
      "incomplete_value": true,
      "site": "00bc4e50",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "ordinal": 36,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc4f98",
      "READ",
      [
        "storage",
        "00c9ca18",
        null,
        "pointer"
      ]
    ],
    [
      "00bc4fb8",
      "DATA",
      [
        "storage",
        "01127778",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bc4fb8",
      "DATA",
      [
        "storage",
        "0112777c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc4f98",
      "READ",
      [
        "storage",
        "00c9cca8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc4fb8",
      "DATA",
      [
        "storage",
        "011279f8",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ],
    [
      "00bc4fb8",
      "DATA",
      [
        "storage",
        "011279fc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4cac.md#insn-00bc4d3c) · [`00bc4eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4cac.md#insn-00bc4eb4) · [`00bc4f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4cac.md#insn-00bc4f34)
- 新版 [`00bc4fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc4fc0) · [`00bc5138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc5138) · [`00bc51b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4f30.md#insn-00bc51b8)

~~~diff
- 00bc4d3c ["INT_ADD", "register:40f0:8", ["const:bc4d3c:8", "const:4:8"]]
- 00bc4d3c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc4fc0 ["INT_ADD", "register:40f0:8", ["const:bc4fc0:8", "const:4:8"]]
+ 00bc4fc0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc4d3c bytes 595b0294
+ 00bc4fc0 bytes 5c5b0294
- 00bc4eb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:718:8"]]
- 00bc4eb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
+ 00bc5138 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:998:8"]]
+ 00bc5138 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00bc4eb4 bytes 018d03f9
+ 00bc5138 bytes 01cd04f9
- 00bc4f34 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00bc4f34 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:720:8"]]
- 00bc4f34 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc51b8 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00bc51b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:9a0:8"]]
+ 00bc51b8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc4f34 bytes 28811c39
+ 00bc51b8 bytes 28812639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e63f981fbb321fa819b1b402b447764"></a>

### [`00bc5bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5bcc.md) → [`00bc5e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal7CleanupEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e8a0.md) · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c070.md)
- 新版 呼出元 1件 [`00c5eb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb30.md) · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 85.77% / 新版 85.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_destination` 20件, `store_value` 2件

アドレスに依存する影響 `branch_value` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc5e84",
      "incomplete_value": true,
      "site": "00bc5e84",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bc5c00",
      "incomplete_value": true,
      "site": "00bc5c00",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:a18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bc5e84",
      "incomplete_value": true,
      "site": "00bc5e84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc5c00",
      "incomplete_value": true,
      "site": "00bc5c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc5f04",
      "incomplete_value": true,
      "site": "00bc5f04",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc5c80",
      "incomplete_value": true,
      "site": "00bc5c80",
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
            "const:720:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc5e70",
      "READ",
      [
        "storage",
        "00c9ca18",
        null,
        "pointer"
      ]
    ],
    [
      "00bc5e80",
      "PARAM",
      [
        "storage",
        "0112777c",
        null,
        null
      ]
    ],
    [
      "00bc5e84",
      "DATA",
      [
        "storage",
        "01127778",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00bc5e70",
      "READ",
      [
        "storage",
        "00c9cca8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc5e80",
      "PARAM",
      [
        "storage",
        "011279fc",
        null,
        null
      ]
    ],
    [
      "00bc5e84",
      "DATA",
      [
        "storage",
        "011279f8",
        "_ZN8firebase13remote_config8internal20RemoteConfigInternal12initializer_E",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc5c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5bcc.md#insn-00bc5c7c) · [`00bc5c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5bcc.md#insn-00bc5c80) · [`00bc5c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5bcc.md#insn-00bc5c88)
- 新版 [`00bc5f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5f00) · [`00bc5f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5f04) · [`00bc5f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5e50.md#insn-00bc5f0c)

~~~diff
- 00bc5c7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc5c7c ["INT_ADD", "register:40f0:8", ["const:bc5c7c:8", "const:4:8"]]
- 00bc5c7c ["CALLIND", null, ["register:0:8"]]
+ 00bc5f00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc5f00 ["INT_ADD", "register:40f0:8", ["const:bc5f00:8", "const:4:8"]]
+ 00bc5f00 ["CALLIND", null, ["register:0:8"]]
- 00bc5c7c bytes 00013fd6
+ 00bc5f00 bytes 00013fd6
- 00bc5c80 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc5c80 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc5c80 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:720:8"]]
- 00bc5c80 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc5f04 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc5f04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc5f04 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:9a0:8"]]
+ 00bc5f04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc5c80 bytes df821c39
+ 00bc5f04 bytes df822639
- 00bc5c88 ["INT_ADD", "register:40f0:8", ["const:bc5c88:8", "const:4:8"]]
- 00bc5c88 ["CALL", null, ["callee:00c5c290:8"]]
+ 00bc5f0c ["INT_ADD", "register:40f0:8", ["const:bc5f0c:8", "const:4:8"]]
+ 00bc5f0c ["CALL", null, ["callee:00c5c290:8"]]
- 00bc5c88 bytes de580294
+ 00bc5f0c bytes e1580294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76f4aba8ad91a2267caf38313d1296b2"></a>

### [`00bc60ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md) → [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) FUN_00bc6370

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bc5fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md) [`00bca204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca204.md) · 呼出先 4件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md) [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 2件 [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) [`00bca488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca488.md) · 呼出先 4件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.88% / 新版 93.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc638c",
      "incomplete_value": true,
      "site": "00bc639c",
      "value": [
        "LOAD",
        "8",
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
                "const:8a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6108",
      "incomplete_value": true,
      "site": "00bc6118",
      "value": [
        "LOAD",
        "8",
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
                "const:628:8"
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
      "definition_site": "00bc63a8",
      "incomplete_value": true,
      "site": "00bc63b4",
      "value": [
        "LOAD",
        "8",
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
                "const:8b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6124",
      "incomplete_value": true,
      "site": "00bc6130",
      "value": [
        "LOAD",
        "8",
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
                "const:638:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc638c",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc63a8",
      "READ",
      [
        "storage",
        "01127638",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc63c8",
      "READ",
      [
        "storage",
        "01127640",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc638c",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc63a8",
      "READ",
      [
        "storage",
        "011278b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc63c8",
      "READ",
      [
        "storage",
        "011278c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md#insn-00bc6118) · [`00bc6130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md#insn-00bc6130) · [`00bc6108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md#insn-00bc6108)
- 新版 [`00bc639c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc639c) · [`00bc63b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc63b4) · [`00bc638c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md#insn-00bc638c)

~~~diff
- 00bc6118 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc6118 ["INT_ADD", "register:40f0:8", ["const:bc6118:8", "const:4:8"]]
- 00bc6118 ["CALLIND", null, ["register:0:8"]]
+ 00bc639c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc639c ["INT_ADD", "register:40f0:8", ["const:bc639c:8", "const:4:8"]]
+ 00bc639c ["CALLIND", null, ["register:0:8"]]
- 00bc6118 bytes 00013fd6
+ 00bc639c bytes 00013fd6
- 00bc6130 ["INT_ADD", "register:40f0:8", ["const:bc6130:8", "const:4:8"]]
- 00bc6130 ["CALL", null, ["callee:0058f90c:8"]]
+ 00bc63b4 ["INT_ADD", "register:40f0:8", ["const:bc63b4:8", "const:4:8"]]
+ 00bc63b4 ["CALL", null, ["callee:0058f90c:8"]]
- 00bc6130 bytes f325e797
+ 00bc63b4 bytes 5625e797
- 00bc6108 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:628:8"]]
- 00bc6108 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc638c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:8a8:8"]]
+ 00bc638c ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc6108 bytes 221543f9
+ 00bc638c bytes 225544f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15ee8a79439c3549a8d19ebc8092f119"></a>

### [`00bc6764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6764.md) → [`00bc69e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17EnsureInitializedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7e0.md) · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc5fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md) [`00bcaca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaca4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea70.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) [`00bcaf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6a2c",
      "incomplete_value": true,
      "site": "00bc6a40",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:cb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc67a8",
      "incomplete_value": true,
      "site": "00bc67bc",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6a68",
      "incomplete_value": true,
      "site": "00bc6a70",
      "value": [
        "LOAD",
        "8",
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
                "const:7d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc67e4",
      "incomplete_value": true,
      "site": "00bc67ec",
      "value": [
        "LOAD",
        "8",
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
                "const:550:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6a94",
      "incomplete_value": false,
      "site": "00bc6aa8",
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
            "const:ddc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6810",
      "incomplete_value": false,
      "site": "00bc6824",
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
            "const:efb:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc6a2c",
      "READ",
      [
        "storage",
        "00c9ca28",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6a2c",
      "PARAM",
      [
        "storage",
        "00bcaca4",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_13remote_config10ConfigInfoEEEvPv",
        null
      ]
    ],
    [
      "00bc6a68",
      "READ",
      [
        "storage",
        "01127550",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6a2c",
      "READ",
      [
        "storage",
        "00c9ccb8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6a2c",
      "PARAM",
      [
        "storage",
        "00bcaf28",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_13remote_config10ConfigInfoEEEvPv",
        null
      ]
    ],
    [
      "00bc6a68",
      "READ",
      [
        "storage",
        "011277d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc67bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6764.md#insn-00bc67bc) · [`00bc67ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6764.md#insn-00bc67ec) · [`00bc6824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6764.md#insn-00bc6824)
- 新版 [`00bc6a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6a40) · [`00bc6a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6a70) · [`00bc6aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md#insn-00bc6aa8)

~~~diff
- 00bc67bc ["INT_ADD", "register:40f0:8", ["const:bc67bc:8", "const:4:8"]]
- 00bc67bc ["CALL", null, ["callee:00c5c170:8"]]
+ 00bc6a40 ["INT_ADD", "register:40f0:8", ["const:bc6a40:8", "const:4:8"]]
+ 00bc6a40 ["CALL", null, ["callee:00c5c170:8"]]
- 00bc67bc bytes c9550294
+ 00bc6a40 bytes cc550294
- 00bc67ec ["INT_ADD", "register:40f0:8", ["const:bc67ec:8", "const:4:8"]]
- 00bc67ec ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc6a70 ["INT_ADD", "register:40f0:8", ["const:bc6a70:8", "const:4:8"]]
+ 00bc6a70 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc67ec bytes ea44e397
+ 00bc6a70 bytes 4d44e397
- 00bc6824 ["INT_ADD", "register:40f0:8", ["const:bc6824:8", "const:4:8"]]
- 00bc6824 ["CALL", null, ["callee:00c5ec20:8"]]
+ 00bc6aa8 ["INT_ADD", "register:40f0:8", ["const:bc6aa8:8", "const:4:8"]]
+ 00bc6aa8 ["CALL", null, ["callee:00c5ec20:8"]]
- 00bc6824 bytes 5b600294
+ 00bc6aa8 bytes 5e600294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b9f38d32bd959a4fa67708822a8e5b3"></a>

### [`00bc6a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a90.md) → [`00bc6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal8ActivateEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e8e0.md) · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc61b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md) [`00bcae58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae58.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5eb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb70.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) [`00bcb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6d58",
      "incomplete_value": true,
      "site": "00bc6d6c",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
    "old": {
      "definition_site": "00bc6ad4",
      "incomplete_value": true,
      "site": "00bc6ae8",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:a30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6d94",
      "incomplete_value": true,
      "site": "00bc6d9c",
      "value": [
        "LOAD",
        "8",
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
                "const:7d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6b10",
      "incomplete_value": true,
      "site": "00bc6b18",
      "value": [
        "LOAD",
        "8",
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
                "const:558:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc6dc0",
      "incomplete_value": false,
      "site": "00bc6dd4",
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
            "const:e04:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6b3c",
      "incomplete_value": false,
      "site": "00bc6b50",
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
            "const:f23:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc6d58",
      "READ",
      [
        "storage",
        "00c9ca30",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6d58",
      "PARAM",
      [
        "storage",
        "00bcae58",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bc6d94",
      "READ",
      [
        "storage",
        "01127558",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc6d58",
      "READ",
      [
        "storage",
        "00c9ccc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bc6d58",
      "PARAM",
      [
        "storage",
        "00bcb0dc",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bc6d94",
      "READ",
      [
        "storage",
        "011277d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a90.md#insn-00bc6ae8) · [`00bc6b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a90.md#insn-00bc6b18) · [`00bc6b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a90.md#insn-00bc6b50)
- 新版 [`00bc6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6d6c) · [`00bc6d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6d9c) · [`00bc6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md#insn-00bc6dd4)

~~~diff
- 00bc6ae8 ["INT_ADD", "register:40f0:8", ["const:bc6ae8:8", "const:4:8"]]
- 00bc6ae8 ["CALL", null, ["callee:00c5c170:8"]]
+ 00bc6d6c ["INT_ADD", "register:40f0:8", ["const:bc6d6c:8", "const:4:8"]]
+ 00bc6d6c ["CALL", null, ["callee:00c5c170:8"]]
- 00bc6ae8 bytes fe540294
+ 00bc6d6c bytes 01550294
- 00bc6b18 ["INT_ADD", "register:40f0:8", ["const:bc6b18:8", "const:4:8"]]
- 00bc6b18 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc6d9c ["INT_ADD", "register:40f0:8", ["const:bc6d9c:8", "const:4:8"]]
+ 00bc6d9c ["CALL", null, ["callee:00497ba4:8"]]
- 00bc6b18 bytes 1f44e397
+ 00bc6d9c bytes 8243e397
- 00bc6b50 ["INT_ADD", "register:40f0:8", ["const:bc6b50:8", "const:4:8"]]
- 00bc6b50 ["CALL", null, ["callee:00c5ec30:8"]]
+ 00bc6dd4 ["INT_ADD", "register:40f0:8", ["const:bc6dd4:8", "const:4:8"]]
+ 00bc6dd4 ["CALL", null, ["callee:00c5ec30:8"]]
- 00bc6b50 bytes 945f0294
+ 00bc6dd4 bytes 975f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ae88ca77e6a924112b27619b56baf1d"></a>

### [`00bc6dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6dbc.md) → [`00bc7040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal16FetchAndActivateEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7c0.md) · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc61b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md) [`00bcae58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae58.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ea50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea50.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) [`00bcb0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0dc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7084",
      "incomplete_value": true,
      "site": "00bc7098",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
    "old": {
      "definition_site": "00bc6e00",
      "incomplete_value": true,
      "site": "00bc6e14",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:a30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc70c0",
      "incomplete_value": true,
      "site": "00bc70c8",
      "value": [
        "LOAD",
        "8",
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
                "const:7e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6e3c",
      "incomplete_value": true,
      "site": "00bc6e44",
      "value": [
        "LOAD",
        "8",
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
                "const:560:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc70ec",
      "incomplete_value": false,
      "site": "00bc7100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b4000:8"
          ],
          [
            "leaf",
            "const:781:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc6e68",
      "incomplete_value": false,
      "site": "00bc6e7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b4000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7084",
      "READ",
      [
        "storage",
        "00c9ca30",
        null,
        "pointer"
      ]
    ],
    [
      "00bc7084",
      "PARAM",
      [
        "storage",
        "00bcae58",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bc70c0",
      "READ",
      [
        "storage",
        "01127560",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7084",
      "READ",
      [
        "storage",
        "00c9ccc0",
        null,
        "pointer"
      ]
    ],
    [
      "00bc7084",
      "PARAM",
      [
        "storage",
        "00bcb0dc",
        "_ZN8firebase26ReferenceCountedFutureImpl7DeleteTIbEEvPv",
        null
      ]
    ],
    [
      "00bc70c0",
      "READ",
      [
        "storage",
        "011277e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc6e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6dbc.md#insn-00bc6e14) · [`00bc6e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6dbc.md#insn-00bc6e44) · [`00bc6e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6dbc.md#insn-00bc6e7c)
- 新版 [`00bc7098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc7098) · [`00bc70c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc70c8) · [`00bc7100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md#insn-00bc7100)

~~~diff
- 00bc6e14 ["INT_ADD", "register:40f0:8", ["const:bc6e14:8", "const:4:8"]]
- 00bc6e14 ["CALL", null, ["callee:00c5c170:8"]]
+ 00bc7098 ["INT_ADD", "register:40f0:8", ["const:bc7098:8", "const:4:8"]]
+ 00bc7098 ["CALL", null, ["callee:00c5c170:8"]]
- 00bc6e14 bytes 33540294
+ 00bc7098 bytes 36540294
- 00bc6e44 ["INT_ADD", "register:40f0:8", ["const:bc6e44:8", "const:4:8"]]
- 00bc6e44 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc70c8 ["INT_ADD", "register:40f0:8", ["const:bc70c8:8", "const:4:8"]]
+ 00bc70c8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc6e44 bytes 5443e397
+ 00bc70c8 bytes b742e397
- 00bc6e7c ["INT_ADD", "register:40f0:8", ["const:bc6e7c:8", "const:4:8"]]
- 00bc6e7c ["CALL", null, ["callee:00c5ec30:8"]]
+ 00bc7100 ["INT_ADD", "register:40f0:8", ["const:bc7100:8", "const:4:8"]]
+ 00bc7100 ["CALL", null, ["callee:00c5ec30:8"]]
- 00bc6e7c bytes c95e0294
+ 00bc7100 bytes cc5e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba1bc1fe75a07a43d300a75870fbeeea"></a>

### [`00bc70e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc70e8.md) → [`00bc736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal5FetchEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e880.md) · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc63e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc63e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb10.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc666c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc73e4",
      "incomplete_value": true,
      "site": "00bc73f0",
      "value": [
        "LOAD",
        "8",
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
                "const:848:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7160",
      "incomplete_value": true,
      "site": "00bc716c",
      "value": [
        "LOAD",
        "8",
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
                "const:5c8:8"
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
      "definition_site": "00bc7414",
      "incomplete_value": false,
      "site": "00bc7428",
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
            "const:3a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7190",
      "incomplete_value": false,
      "site": "00bc71a4",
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
            "const:4bb:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc74e4",
      "incomplete_value": true,
      "site": "00bc74f4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bc7260",
      "incomplete_value": true,
      "site": "00bc7270",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:9f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc73e4",
      "READ",
      [
        "storage",
        "011275c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7414",
      "PARAM",
      [
        "storage",
        "002a74bb",
        null,
        "string"
      ]
    ],
    [
      "00bc74e4",
      "READ",
      [
        "storage",
        "00c9c9f8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bc73e4",
      "READ",
      [
        "storage",
        "01127848",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc7414",
      "PARAM",
      [
        "storage",
        "002a73a3",
        null,
        "string"
      ]
    ],
    [
      "00bc74e4",
      "READ",
      [
        "storage",
        "00c9cc88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc716c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc70e8.md#insn-00bc716c) · [`00bc71a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc70e8.md#insn-00bc71a4) · [`00bc7270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc70e8.md#insn-00bc7270)
- 新版 [`00bc73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc73f0) · [`00bc7428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc7428) · [`00bc74f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc736c.md#insn-00bc74f4)

~~~diff
- 00bc716c ["INT_ADD", "register:40f0:8", ["const:bc716c:8", "const:4:8"]]
- 00bc716c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc73f0 ["INT_ADD", "register:40f0:8", ["const:bc73f0:8", "const:4:8"]]
+ 00bc73f0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc716c bytes 8a42e397
+ 00bc73f0 bytes ed41e397
- 00bc71a4 ["INT_ADD", "register:40f0:8", ["const:bc71a4:8", "const:4:8"]]
- 00bc71a4 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00bc7428 ["INT_ADD", "register:40f0:8", ["const:bc7428:8", "const:4:8"]]
+ 00bc7428 ["CALL", null, ["callee:00c5c0d0:8"]]
- 00bc71a4 bytes 27530294
+ 00bc7428 bytes 2a530294
- 00bc7270 ["INT_ADD", "register:40f0:8", ["const:bc7270:8", "const:4:8"]]
- 00bc7270 ["CALL", null, ["callee:00c5c270:8"]]
+ 00bc74f4 ["INT_ADD", "register:40f0:8", ["const:bc74f4:8", "const:4:8"]]
+ 00bc74f4 ["CALL", null, ["callee:00c5c270:8"]]
- 00bc7270 bytes 5c530294
+ 00bc74f4 bytes 5f530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5b3c607ee5bbc46e747593229af3049"></a>

### [`00bc76a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc76a8.md) → [`00bc792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal11SetDefaultsEPKNS0_21ConfigKeyValueVariantEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e780.md) · 呼出先 33件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00bc6468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6468.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea10.md) · 呼出先 33件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc66ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.73% / 新版 99.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7c00",
      "incomplete_value": false,
      "site": "00bc7c04",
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
            "const:887:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc797c",
      "incomplete_value": false,
      "site": "00bc7980",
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
            "const:912:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7d0c",
      "incomplete_value": true,
      "site": "00bc7d18",
      "value": [
        "LOAD",
        "8",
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
                "const:7f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7a88",
      "incomplete_value": true,
      "site": "00bc7a94",
      "value": [
        "LOAD",
        "8",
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
                "const:570:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc7e14",
      "incomplete_value": true,
      "site": "00bc7e24",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc7b90",
      "incomplete_value": true,
      "site": "00bc7ba0",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
    "ordinal": 52,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc7a24",
      "DATA",
      [
        "storage",
        "0030ea1a",
        "switchD_00bc77a8::switchdataD_0030ea1a",
        "byte"
      ]
    ],
    [
      "00bc7c00",
      "PARAM",
      [
        "storage",
        "002a8912",
        null,
        "string"
      ]
    ],
    [
      "00bc7d0c",
      "READ",
      [
        "storage",
        "01127570",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc7a24",
      "DATA",
      [
        "storage",
        "0030ea1a",
        "switchD_00bc7a2c::switchdataD_0030ea1a",
        "byte"
      ]
    ],
    [
      "00bc7c00",
      "PARAM",
      [
        "storage",
        "002a8887",
        null,
        "string"
      ]
    ],
    [
      "00bc7d0c",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc7980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc76a8.md#insn-00bc7980) · [`00bc7a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc76a8.md#insn-00bc7a94) · [`00bc7ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc76a8.md#insn-00bc7ba0)
- 新版 [`00bc7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7c04) · [`00bc7d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7d18) · [`00bc7e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md#insn-00bc7e24)

~~~diff
- 00bc7980 ["INT_ADD", "register:40f0:8", ["const:bc7980:8", "const:4:8"]]
- 00bc7980 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc7c04 ["INT_ADD", "register:40f0:8", ["const:bc7c04:8", "const:4:8"]]
+ 00bc7c04 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc7980 bytes f0500294
+ 00bc7c04 bytes f3500294
- 00bc7a94 ["INT_ADD", "register:40f0:8", ["const:bc7a94:8", "const:4:8"]]
- 00bc7a94 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc7d18 ["INT_ADD", "register:40f0:8", ["const:bc7d18:8", "const:4:8"]]
+ 00bc7d18 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc7a94 bytes 4040e397
+ 00bc7d18 bytes a33fe397
- 00bc7ba0 ["INT_ADD", "register:40f0:8", ["const:bc7ba0:8", "const:4:8"]]
- 00bc7ba0 ["CALL", null, ["callee:00c5c270:8"]]
+ 00bc7e24 ["INT_ADD", "register:40f0:8", ["const:bc7e24:8", "const:4:8"]]
+ 00bc7e24 ["CALL", null, ["callee:00c5c270:8"]]
- 00bc7ba0 bytes 10510294
+ 00bc7e24 bytes 13510294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3542a8842d2f78c501655d6d8578c396"></a>

### [`00bc8378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8378.md) → [`00bc85fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17SetConfigSettingsENS0_14ConfigSettingsE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e800.md) · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00bc62e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ea90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea90.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8678",
      "incomplete_value": true,
      "site": "00bc8684",
      "value": [
        "LOAD",
        "8",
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
                "const:900:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc83f4",
      "incomplete_value": true,
      "site": "00bc8400",
      "value": [
        "LOAD",
        "8",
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
                "const:680:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc867c",
      "incomplete_value": true,
      "site": "00bc8684",
      "value": [
        "LOAD",
        "8",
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
                "const:910:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc83f8",
      "incomplete_value": true,
      "site": "00bc8400",
      "value": [
        "LOAD",
        "8",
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
                "const:690:8"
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
      "definition_site": "00bc8698",
      "incomplete_value": true,
      "site": "00bc86b8",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bc8414",
      "incomplete_value": true,
      "site": "00bc8434",
      "value": [
        "LOAD",
        "8",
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
                "const:6a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc8678",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc867c",
      "READ",
      [
        "storage",
        "01127690",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8698",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc8678",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc867c",
      "READ",
      [
        "storage",
        "01127910",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8698",
      "READ",
      [
        "storage",
        "01127920",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc8400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8378.md#insn-00bc8400) · [`00bc8434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8378.md#insn-00bc8434) · [`00bc845c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8378.md#insn-00bc845c)
- 新版 [`00bc8684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc8684) · [`00bc86b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc86b8) · [`00bc86e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md#insn-00bc86e0)

~~~diff
- 00bc8400 ["INT_ADD", "register:40f0:8", ["const:bc8400:8", "const:4:8"]]
- 00bc8400 ["CALL", null, ["callee:00589a64:8"]]
+ 00bc8684 ["INT_ADD", "register:40f0:8", ["const:bc8684:8", "const:4:8"]]
+ 00bc8684 ["CALL", null, ["callee:00589a64:8"]]
- 00bc8400 bytes 9505e797
+ 00bc8684 bytes f804e797
- 00bc8434 ["INT_ADD", "register:40f0:8", ["const:bc8434:8", "const:4:8"]]
- 00bc8434 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc86b8 ["INT_ADD", "register:40f0:8", ["const:bc86b8:8", "const:4:8"]]
+ 00bc86b8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc8434 bytes d83de397
+ 00bc86b8 bytes 3b3de397
- 00bc845c ["INT_ADD", "register:40f0:8", ["const:bc845c:8", "const:4:8"]]
- 00bc845c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc86e0 ["INT_ADD", "register:40f0:8", ["const:bc86e0:8", "const:4:8"]]
+ 00bc86e0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc845c bytes ce3de397
+ 00bc86e0 bytes 313de397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c74645f446f315290de7c10c33d5029"></a>

### [`00bc87cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc87cc.md) → [`00bc8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal16SetCustomSignalsERKNSt6__ndk13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7d0.md) · 呼出先 18件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00bc62e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5ea60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea60.md) · 呼出先 18件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.21% / 新版 99.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8ac8",
      "incomplete_value": true,
      "site": "00bc8ad4",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bc8844",
      "incomplete_value": true,
      "site": "00bc8850",
      "value": [
        "LOAD",
        "8",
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
                "const:6b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc8acc",
      "incomplete_value": true,
      "site": "00bc8ad4",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bc8848",
      "incomplete_value": true,
      "site": "00bc8850",
      "value": [
        "LOAD",
        "8",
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
                "const:6c8:8"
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
      "definition_site": "00bc8bb8",
      "incomplete_value": true,
      "site": "00bc8bcc",
      "value": [
        "LOAD",
        "8",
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
                "const:950:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8934",
      "incomplete_value": true,
      "site": "00bc8948",
      "value": [
        "LOAD",
        "8",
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
                "const:6d0:8"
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
      "00bc8ac8",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8acc",
      "READ",
      [
        "storage",
        "011276c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8b6c",
      "DATA",
      [
        "storage",
        "0030ea24",
        "switchD_00bc88f0::switchdataD_0030ea24",
        "byte"
      ]
    ]
  ],
  "added": [
    [
      "00bc8ac8",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8acc",
      "READ",
      [
        "storage",
        "01127948",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc8b6c",
      "DATA",
      [
        "storage",
        "0030ea24",
        "switchD_00bc8b74::switchdataD_0030ea24",
        "byte"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc8850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc87cc.md#insn-00bc8850) · [`00bc8948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc87cc.md#insn-00bc8948) · [`00bc89f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc87cc.md#insn-00bc89f8)
- 新版 [`00bc8ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8ad4) · [`00bc8bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8bcc) · [`00bc8c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md#insn-00bc8c7c)

~~~diff
- 00bc8850 ["INT_ADD", "register:40f0:8", ["const:bc8850:8", "const:4:8"]]
- 00bc8850 ["CALL", null, ["callee:00589a64:8"]]
+ 00bc8ad4 ["INT_ADD", "register:40f0:8", ["const:bc8ad4:8", "const:4:8"]]
+ 00bc8ad4 ["CALL", null, ["callee:00589a64:8"]]
- 00bc8850 bytes 8104e797
+ 00bc8ad4 bytes e403e797
- 00bc8948 ["INT_ADD", "register:40f0:8", ["const:bc8948:8", "const:4:8"]]
- 00bc8948 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc8bcc ["INT_ADD", "register:40f0:8", ["const:bc8bcc:8", "const:4:8"]]
+ 00bc8bcc ["CALL", null, ["callee:00497ba4:8"]]
- 00bc8948 bytes 933ce397
+ 00bc8bcc bytes f63be397
- 00bc89f8 ["INT_ADD", "register:40f0:8", ["const:bc89f8:8", "const:4:8"]]
- 00bc89f8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc8c7c ["INT_ADD", "register:40f0:8", ["const:bc8c7c:8", "const:4:8"]]
+ 00bc8c7c ["CALL", null, ["callee:00497ba4:8"]]
- 00bc89f8 bytes 673ce397
+ 00bc8c7c bytes ca3be397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40fa2044d310d7b96446f7949f795766"></a>

### [`00bc8f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8f14.md) → [`00bc9198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal17GetConfigSettingsEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7f0.md) · 呼出先 4件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 1件 [`00c5ea80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea80.md) · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.83% / 新版 94.83%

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
      "definition_site": "00bc91c0",
      "incomplete_value": true,
      "site": "00bc91c8",
      "value": [
        "LOAD",
        "8",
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
                "const:840:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8f3c",
      "incomplete_value": true,
      "site": "00bc8f44",
      "value": [
        "LOAD",
        "8",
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
                "const:5c0:8"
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
      "definition_site": "00bc91dc",
      "incomplete_value": true,
      "site": "00bc91e8",
      "value": [
        "LOAD",
        "8",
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
                "const:8c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8f58",
      "incomplete_value": true,
      "site": "00bc8f64",
      "value": [
        "LOAD",
        "8",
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
                "const:648:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9200",
      "incomplete_value": true,
      "site": "00bc920c",
      "value": [
        "LOAD",
        "8",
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
                "const:8e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc8f7c",
      "incomplete_value": true,
      "site": "00bc8f88",
      "value": [
        "LOAD",
        "8",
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
                "const:668:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc91c0",
      "READ",
      [
        "storage",
        "011275c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc91dc",
      "READ",
      [
        "storage",
        "01127648",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9200",
      "READ",
      [
        "storage",
        "01127668",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc91c0",
      "READ",
      [
        "storage",
        "01127840",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc91dc",
      "READ",
      [
        "storage",
        "011278c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9200",
      "READ",
      [
        "storage",
        "011278e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc8f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8f14.md#insn-00bc8f44) · [`00bc8f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8f14.md#insn-00bc8f64) · [`00bc8f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8f14.md#insn-00bc8f88)
- 新版 [`00bc91c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc91c8) · [`00bc91e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc91e8) · [`00bc920c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9198.md#insn-00bc920c)

~~~diff
- 00bc8f44 ["INT_ADD", "register:40f0:8", ["const:bc8f44:8", "const:4:8"]]
- 00bc8f44 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc91c8 ["INT_ADD", "register:40f0:8", ["const:bc91c8:8", "const:4:8"]]
+ 00bc91c8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc8f44 bytes 143be397
+ 00bc91c8 bytes 773ae397
- 00bc8f64 ["INT_ADD", "register:40f0:8", ["const:bc8f64:8", "const:4:8"]]
- 00bc8f64 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc91e8 ["INT_ADD", "register:40f0:8", ["const:bc91e8:8", "const:4:8"]]
+ 00bc91e8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc8f64 bytes 0c3be397
+ 00bc91e8 bytes 6f3ae397
- 00bc8f88 ["INT_ADD", "register:40f0:8", ["const:bc8f88:8", "const:4:8"]]
- 00bc8f88 ["CALL", null, ["callee:0058f90c:8"]]
+ 00bc920c ["INT_ADD", "register:40f0:8", ["const:bc920c:8", "const:4:8"]]
+ 00bc920c ["CALL", null, ["callee:0058f90c:8"]]
- 00bc8f88 bytes 5d1ae797
+ 00bc920c bytes c019e797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7edbea553ff4e81b4c36a3a2ba28295d"></a>

### [`00bc8ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8ffc.md) → [`00bc9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal10GetBooleanEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e760.md) · 呼出先 4件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00bc90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 1件 [`00c5e9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9f0.md) · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.36% / 新版 98.36%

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
      "definition_site": "00bc92c4",
      "incomplete_value": true,
      "site": "00bc92d4",
      "value": [
        "LOAD",
        "8",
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
                "const:890:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9040",
      "incomplete_value": true,
      "site": "00bc9050",
      "value": [
        "LOAD",
        "8",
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
                "const:610:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9320",
      "incomplete_value": false,
      "site": "00bc9328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:905:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc909c",
      "incomplete_value": false,
      "site": "00bc90a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:990:8"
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
      "00bc92c4",
      "READ",
      [
        "storage",
        "01127610",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9320",
      "PARAM",
      [
        "storage",
        "002aa990",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc92c4",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9320",
      "PARAM",
      [
        "storage",
        "002aa905",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8ffc.md#insn-00bc9050) · [`00bc90a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8ffc.md#insn-00bc90a4) · [`00bc9020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8ffc.md#insn-00bc9020)
- 新版 [`00bc92d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc92d4) · [`00bc9328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc9328) · [`00bc92a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md#insn-00bc92a4)

~~~diff
- 00bc9050 ["INT_ADD", "register:40f0:8", ["const:bc9050:8", "const:4:8"]]
- 00bc9050 ["CALL", null, ["callee:00497db8:8"]]
+ 00bc92d4 ["INT_ADD", "register:40f0:8", ["const:bc92d4:8", "const:4:8"]]
+ 00bc92d4 ["CALL", null, ["callee:00497db8:8"]]
- 00bc9050 bytes 563be397
+ 00bc92d4 bytes b93ae397
- 00bc90a4 ["INT_ADD", "register:40f0:8", ["const:bc90a4:8", "const:4:8"]]
- 00bc90a4 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc9328 ["INT_ADD", "register:40f0:8", ["const:bc9328:8", "const:4:8"]]
+ 00bc9328 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc90a4 bytes 274b0294
+ 00bc9328 bytes 2a4b0294
- 00bc9020 ["INT_ADD", "register:40f0:8", ["const:bc9020:8", "const:4:8"]]
- 00bc9020 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bc92a4 ["INT_ADD", "register:40f0:8", ["const:bc92a4:8", "const:4:8"]]
+ 00bc92a4 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bc9020 bytes 404c0294
+ 00bc92a4 bytes 434c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb43b8457dab7cad67b4cd68be8d3812"></a>

### [`00bc90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md) → [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) FUN_00bc9374

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00bc8ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8ffc.md) [`00bc92a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc92a8.md) [`00bc939c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc939c.md) [`00bc949c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc949c.md) [`00bc960c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc960c.md) · 呼出先 4件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 5件 [`00bc9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9280.md) [`00bc952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc952c.md) [`00bc9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md) [`00bc9720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md) [`00bc9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md) · 呼出先 4件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.09% / 新版 99.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc93ac",
      "incomplete_value": true,
      "site": "00bc93c0",
      "value": [
        "LOAD",
        "8",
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
                "const:828:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9128",
      "incomplete_value": true,
      "site": "00bc913c",
      "value": [
        "LOAD",
        "8",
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
                "const:5a8:8"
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
      "definition_site": "00bc9420",
      "incomplete_value": false,
      "site": "00bc9428",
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
            "const:8e2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc919c",
      "incomplete_value": false,
      "site": "00bc91a4",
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
            "const:96d:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9474",
      "incomplete_value": true,
      "site": "00bc9480",
      "value": [
        "LOAD",
        "8",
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
                "const:898:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc91f0",
      "incomplete_value": true,
      "site": "00bc91fc",
      "value": [
        "LOAD",
        "8",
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
                "const:618:8"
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
      "00bc93ac",
      "READ",
      [
        "storage",
        "011275a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9420",
      "PARAM",
      [
        "storage",
        "002a996d",
        null,
        "string"
      ]
    ],
    [
      "00bc9474",
      "READ",
      [
        "storage",
        "01127618",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc93ac",
      "READ",
      [
        "storage",
        "01127828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9420",
      "PARAM",
      [
        "storage",
        "002a98e2",
        null,
        "string"
      ]
    ],
    [
      "00bc9474",
      "READ",
      [
        "storage",
        "01127898",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc913c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md#insn-00bc913c) · [`00bc91a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md#insn-00bc91a4) · [`00bc91fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md#insn-00bc91fc)
- 新版 [`00bc93c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc93c0) · [`00bc9428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc9428) · [`00bc9480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md#insn-00bc9480)

~~~diff
- 00bc913c ["INT_ADD", "register:40f0:8", ["const:bc913c:8", "const:4:8"]]
- 00bc913c ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc93c0 ["INT_ADD", "register:40f0:8", ["const:bc93c0:8", "const:4:8"]]
+ 00bc93c0 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc913c bytes 963ae397
+ 00bc93c0 bytes f939e397
- 00bc91a4 ["INT_ADD", "register:40f0:8", ["const:bc91a4:8", "const:4:8"]]
- 00bc91a4 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc9428 ["INT_ADD", "register:40f0:8", ["const:bc9428:8", "const:4:8"]]
+ 00bc9428 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc91a4 bytes e74a0294
+ 00bc9428 bytes ea4a0294
- 00bc91fc ["INT_ADD", "register:40f0:8", ["const:bc91fc:8", "const:4:8"]]
- 00bc91fc ["CALL", null, ["callee:00576628:8"]]
+ 00bc9480 ["INT_ADD", "register:40f0:8", ["const:bc9480:8", "const:4:8"]]
+ 00bc9480 ["CALL", null, ["callee:00576628:8"]]
- 00bc91fc bytes 07b5e697
+ 00bc9480 bytes 6ab4e697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de5854f9b56c74311adb271f82859bf2"></a>

### [`00bc939c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc939c.md) → [`00bc9620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal9GetDoubleEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e8f0.md) · 呼出先 4件 [`00bc90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2d0.md)
- 新版 呼出元 1件 [`00c5eb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb80.md) · 呼出先 4件 [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c560.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.44% / 新版 98.44%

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
      "definition_site": "00bc9664",
      "incomplete_value": true,
      "site": "00bc9674",
      "value": [
        "LOAD",
        "8",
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
                "const:878:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc93e0",
      "incomplete_value": true,
      "site": "00bc93f0",
      "value": [
        "LOAD",
        "8",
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
                "const:5f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc96c0",
      "incomplete_value": false,
      "site": "00bc96c8",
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
            "const:259:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc943c",
      "incomplete_value": false,
      "site": "00bc9444",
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
            "const:2e4:8"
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
      "00bc9664",
      "READ",
      [
        "storage",
        "011275f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc96c0",
      "PARAM",
      [
        "storage",
        "002ae2e4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc9664",
      "READ",
      [
        "storage",
        "01127878",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc96c0",
      "PARAM",
      [
        "storage",
        "002ae259",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc93f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc939c.md#insn-00bc93f0) · [`00bc9444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc939c.md#insn-00bc9444) · [`00bc93c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc939c.md#insn-00bc93c0)
- 新版 [`00bc9674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc9674) · [`00bc96c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc96c8) · [`00bc9644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9620.md#insn-00bc9644)

~~~diff
- 00bc93f0 ["INT_ADD", "register:40f0:8", ["const:bc93f0:8", "const:4:8"]]
- 00bc93f0 ["CALL", null, ["callee:00c5c560:8"]]
+ 00bc9674 ["INT_ADD", "register:40f0:8", ["const:bc9674:8", "const:4:8"]]
+ 00bc9674 ["CALL", null, ["callee:00c5c560:8"]]
- 00bc93f0 bytes b84b0294
+ 00bc9674 bytes bb4b0294
- 00bc9444 ["INT_ADD", "register:40f0:8", ["const:bc9444:8", "const:4:8"]]
- 00bc9444 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc96c8 ["INT_ADD", "register:40f0:8", ["const:bc96c8:8", "const:4:8"]]
+ 00bc96c8 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc9444 bytes 3f4a0294
+ 00bc96c8 bytes 424a0294
- 00bc93c0 ["INT_ADD", "register:40f0:8", ["const:bc93c0:8", "const:4:8"]]
- 00bc93c0 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bc9644 ["INT_ADD", "register:40f0:8", ["const:bc9644:8", "const:4:8"]]
+ 00bc9644 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bc93c0 bytes 584b0294
+ 00bc9644 bytes 5b4b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-125385c0b708d1da1f96d79a634d1035"></a>

### [`00bc949c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc949c.md) → [`00bc9720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal9GetStringEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e900.md) · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5eb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb90.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.85% / 新版 98.85%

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
      "definition_site": "00bc9788",
      "incomplete_value": true,
      "site": "00bc9794",
      "value": [
        "LOAD",
        "8",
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
                "const:880:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9504",
      "incomplete_value": true,
      "site": "00bc9510",
      "value": [
        "LOAD",
        "8",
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
                "const:600:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc97f0",
      "incomplete_value": false,
      "site": "00bc97f8",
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
            "const:61b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc956c",
      "incomplete_value": false,
      "site": "00bc9574",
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
            "const:6a6:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc9788",
      "READ",
      [
        "storage",
        "01127600",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc97f0",
      "PARAM",
      [
        "storage",
        "002a96a6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc9788",
      "READ",
      [
        "storage",
        "01127880",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc97f0",
      "PARAM",
      [
        "storage",
        "002a961b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc949c.md#insn-00bc9510) · [`00bc9574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc949c.md#insn-00bc9574) · [`00bc94e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc949c.md#insn-00bc94e0)
- 新版 [`00bc9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc9794) · [`00bc97f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc97f8) · [`00bc9764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9720.md#insn-00bc9764)

~~~diff
- 00bc9510 ["INT_ADD", "register:40f0:8", ["const:bc9510:8", "const:4:8"]]
- 00bc9510 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc9794 ["INT_ADD", "register:40f0:8", ["const:bc9794:8", "const:4:8"]]
+ 00bc9794 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc9510 bytes a139e397
+ 00bc9794 bytes 0439e397
- 00bc9574 ["INT_ADD", "register:40f0:8", ["const:bc9574:8", "const:4:8"]]
- 00bc9574 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc97f8 ["INT_ADD", "register:40f0:8", ["const:bc97f8:8", "const:4:8"]]
+ 00bc97f8 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc9574 bytes f3490294
+ 00bc97f8 bytes f6490294
- 00bc94e0 ["INT_ADD", "register:40f0:8", ["const:bc94e0:8", "const:4:8"]]
- 00bc94e0 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bc9764 ["INT_ADD", "register:40f0:8", ["const:bc9764:8", "const:4:8"]]
+ 00bc9764 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bc94e0 bytes 104b0294
+ 00bc9764 bytes 134b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a9f05bf6cd48eac892a7fcb969597b7"></a>

### [`00bc960c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc960c.md) → [`00bc9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal7GetDataEPKcPNS0_9ValueInfoE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e8b0.md) · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bc90f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc90f0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5eb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb40.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bc9374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9374.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.85% / 新版 98.85%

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
      "definition_site": "00bc98f8",
      "incomplete_value": true,
      "site": "00bc9904",
      "value": [
        "LOAD",
        "8",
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9674",
      "incomplete_value": true,
      "site": "00bc9680",
      "value": [
        "LOAD",
        "8",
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
                "const:608:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9960",
      "incomplete_value": false,
      "site": "00bc9968",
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
            "const:fc7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc96dc",
      "incomplete_value": false,
      "site": "00bc96e4",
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
            "const:5b:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc98f8",
      "READ",
      [
        "storage",
        "01127608",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9960",
      "PARAM",
      [
        "storage",
        "002b805b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc98f8",
      "READ",
      [
        "storage",
        "01127888",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9960",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc960c.md#insn-00bc9680) · [`00bc96e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc960c.md#insn-00bc96e4) · [`00bc9650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc960c.md#insn-00bc9650)
- 新版 [`00bc9904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc9904) · [`00bc9968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc9968) · [`00bc98d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9890.md#insn-00bc98d4)

~~~diff
- 00bc9680 ["INT_ADD", "register:40f0:8", ["const:bc9680:8", "const:4:8"]]
- 00bc9680 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc9904 ["INT_ADD", "register:40f0:8", ["const:bc9904:8", "const:4:8"]]
+ 00bc9904 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc9680 bytes 4539e397
+ 00bc9904 bytes a838e397
- 00bc96e4 ["INT_ADD", "register:40f0:8", ["const:bc96e4:8", "const:4:8"]]
- 00bc96e4 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bc9968 ["INT_ADD", "register:40f0:8", ["const:bc9968:8", "const:4:8"]]
+ 00bc9968 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bc96e4 bytes 97490294
+ 00bc9968 bytes 9a490294
- 00bc9650 ["INT_ADD", "register:40f0:8", ["const:bc9650:8", "const:4:8"]]
- 00bc9650 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bc98d4 ["INT_ADD", "register:40f0:8", ["const:bc98d4:8", "const:4:8"]]
+ 00bc98d4 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bc9650 bytes b44a0294
+ 00bc98d4 bytes b74a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72220c782542ddeea097e398ed40d78c"></a>

### [`00bc9a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a68.md) → [`00bc9cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal6GetAllEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5e890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e890.md) · 呼出先 26件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`0058f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f8fc.md) [`008800a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00880/008800a8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`00c5eb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb20.md) · 呼出先 26件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0058f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f90c.md) [`00880410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/00880410.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, unresolved_call_alignment

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9d44",
      "incomplete_value": true,
      "site": "00bc9d4c",
      "value": [
        "LOAD",
        "8",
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
                "const:830:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9ac0",
      "incomplete_value": true,
      "site": "00bc9ac8",
      "value": [
        "LOAD",
        "8",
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
                "const:5b0:8"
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
      "definition_site": "00bc9e94",
      "incomplete_value": true,
      "site": "00bc9ea4",
      "value": [
        "LOAD",
        "8",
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
                "const:860:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9c10",
      "incomplete_value": true,
      "site": "00bc9c20",
      "value": [
        "LOAD",
        "8",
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
                "const:5e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc9eb4",
      "incomplete_value": true,
      "site": "00bc9ec0",
      "value": [
        "LOAD",
        "8",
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
                "const:870:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc9c30",
      "incomplete_value": true,
      "site": "00bc9c3c",
      "value": [
        "LOAD",
        "8",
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
                "const:5f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc9d44",
      "READ",
      [
        "storage",
        "011275b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9e94",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9eb4",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc9d44",
      "READ",
      [
        "storage",
        "01127830",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9e94",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc9eb4",
      "READ",
      [
        "storage",
        "01127870",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc9ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a68.md#insn-00bc9ac8) · [`00bc9afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a68.md#insn-00bc9afc) · [`00bc9b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a68.md#insn-00bc9b60)
- 新版 [`00bc9d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9d4c) · [`00bc9d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9d80) · [`00bc9de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cec.md#insn-00bc9de4)

~~~diff
- 00bc9ac8 ["INT_ADD", "register:40f0:8", ["const:bc9ac8:8", "const:4:8"]]
- 00bc9ac8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc9d4c ["INT_ADD", "register:40f0:8", ["const:bc9d4c:8", "const:4:8"]]
+ 00bc9d4c ["CALL", null, ["callee:00497ba4:8"]]
- 00bc9ac8 bytes 3338e397
+ 00bc9d4c bytes 9637e397
- 00bc9afc ["INT_ADD", "register:40f0:8", ["const:bc9afc:8", "const:4:8"]]
- 00bc9afc ["CALL", null, ["callee:00497ba4:8"]]
+ 00bc9d80 ["INT_ADD", "register:40f0:8", ["const:bc9d80:8", "const:4:8"]]
+ 00bc9d80 ["CALL", null, ["callee:00497ba4:8"]]
- 00bc9afc bytes 2638e397
+ 00bc9d80 bytes 8937e397
- 00bc9b60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc9b60 ["INT_ADD", "register:40f0:8", ["const:bc9b60:8", "const:4:8"]]
- 00bc9b60 ["CALLIND", null, ["register:0:8"]]
+ 00bc9de4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc9de4 ["INT_ADD", "register:40f0:8", ["const:bc9de4:8", "const:4:8"]]
+ 00bc9de4 ["CALLIND", null, ["register:0:8"]]
- 00bc9b60 bytes 00013fd6
+ 00bc9de4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e94af8f91c09434e13a88982269ee9e6"></a>

### [`00bca284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca284.md) → [`00bca508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal25AddOnConfigUpdateListenerENSt6__ndk18functionIFvONS0_12ConfigUpdateENS0_17Remote

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e830.md) · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00bcaa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa28.md) [`00bcb060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb060.md) [`00bcb064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb064.md)
- 新版 呼出元 1件 [`00c5eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eac0.md) · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00bcacac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md) [`00bcb2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2e4.md) [`00bcb2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2e8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bca6c0",
      "incomplete_value": false,
      "site": "00bca6c0",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca43c",
      "incomplete_value": false,
      "site": "00bca43c",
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
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca618",
      "incomplete_value": true,
      "site": "00bca628",
      "value": [
        "LOAD",
        "8",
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
                "const:998:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bca394",
      "incomplete_value": true,
      "site": "00bca3a4",
      "value": [
        "LOAD",
        "8",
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
                "const:718:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bca61c",
      "incomplete_value": true,
      "site": "00bca628",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bca398",
      "incomplete_value": true,
      "site": "00bca3a4",
      "value": [
        "LOAD",
        "8",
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
                "const:728:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bca618",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bca61c",
      "READ",
      [
        "storage",
        "01127728",
        null,
        "undefined8"
      ]
    ],
    [
      "00bca650",
      "READ",
      [
        "storage",
        "011275d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bca618",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bca61c",
      "READ",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bca650",
      "READ",
      [
        "storage",
        "01127850",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bca3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca284.md#insn-00bca3a4) · [`00bca3d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca284.md#insn-00bca3d8) · [`00bca488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca284.md#insn-00bca488)
- 新版 [`00bca628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca628) · [`00bca65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca65c) · [`00bca70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md#insn-00bca70c)

~~~diff
- 00bca3a4 ["INT_ADD", "register:40f0:8", ["const:bca3a4:8", "const:4:8"]]
- 00bca3a4 ["CALL", null, ["callee:00589a64:8"]]
+ 00bca628 ["INT_ADD", "register:40f0:8", ["const:bca628:8", "const:4:8"]]
+ 00bca628 ["CALL", null, ["callee:00589a64:8"]]
- 00bca3a4 bytes acfde697
+ 00bca628 bytes 0ffde697
- 00bca3d8 ["INT_ADD", "register:40f0:8", ["const:bca3d8:8", "const:4:8"]]
- 00bca3d8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bca65c ["INT_ADD", "register:40f0:8", ["const:bca65c:8", "const:4:8"]]
+ 00bca65c ["CALL", null, ["callee:00497ba4:8"]]
- 00bca3d8 bytes ef35e397
+ 00bca65c bytes 5235e397
- 00bca488 ["INT_ADD", "register:40f0:8", ["const:bca488:8", "const:4:8"]]
- 00bca488 ["CALL", null, ["callee:00c5bf30:8"]]
+ 00bca70c ["INT_ADD", "register:40f0:8", ["const:bca70c:8", "const:4:8"]]
+ 00bca70c ["CALL", null, ["callee:00c5bf30:8"]]
- 00bca488 bytes 06460294
+ 00bca70c bytes 09460294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-851bfb612bf1c0b3b277568b72ff2eae"></a>

### [`00bcaa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa54.md) → [`00bcacd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_13remote_config10ConfigInfoEZNS0_26CompleteWithResultInternalIS3_EEvRKNS_12Fut

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e970.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ec00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec00.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcad44",
      "incomplete_value": false,
      "site": "00bcad48",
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
      "definition_site": "00bcaac0",
      "incomplete_value": false,
      "site": "00bcaac4",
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
      "00bcad44",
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
      "00bcad44",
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

- 旧版 [`00bcaac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa54.md#insn-00bcaac4) · [`00bcaa88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa54.md#insn-00bcaa88) · [`00bcaa94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa54.md#insn-00bcaa94)
- 新版 [`00bcad48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcad48) · [`00bcad0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcad0c) · [`00bcad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacd8.md#insn-00bcad18)

~~~diff
- 00bcaac4 ["INT_ADD", "register:40f0:8", ["const:bcaac4:8", "const:4:8"]]
- 00bcaac4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcad48 ["INT_ADD", "register:40f0:8", ["const:bcad48:8", "const:4:8"]]
+ 00bcad48 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcaac4 bytes 77450294
+ 00bcad48 bytes 7a450294
- 00bcaa88 ["INT_ADD", "register:40f0:8", ["const:bcaa88:8", "const:4:8"]]
- 00bcaa88 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcad0c ["INT_ADD", "register:40f0:8", ["const:bcad0c:8", "const:4:8"]]
+ 00bcad0c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcaa88 bytes 06440294
+ 00bcad0c bytes 09440294
- 00bcaa94 ["INT_ADD", "register:40f0:8", ["const:bcaa94:8", "const:4:8"]]
- 00bcaa94 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bcad18 ["INT_ADD", "register:40f0:8", ["const:bcad18:8", "const:4:8"]]
+ 00bcad18 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bcaa94 bytes 23450294
+ 00bcad18 bytes 26450294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87ac08c3b71a30ae84282861b3965547"></a>

### [`00bcab80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcab80.md) → [`00bcae04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIbZNS0_26CompleteWithResultInternalIbEEvRKNS_12FutureHandleEiPKcRKT_EUlPbE_EEvS5_i

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e980.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec10.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcae70",
      "incomplete_value": false,
      "site": "00bcae74",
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
      "definition_site": "00bcabec",
      "incomplete_value": false,
      "site": "00bcabf0",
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
      "00bcae70",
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
      "00bcae70",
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

- 旧版 [`00bcabf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcab80.md#insn-00bcabf0) · [`00bcabb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcab80.md#insn-00bcabb4) · [`00bcabc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcab80.md#insn-00bcabc0)
- 新版 [`00bcae74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcae74) · [`00bcae38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcae38) · [`00bcae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcae04.md#insn-00bcae44)

~~~diff
- 00bcabf0 ["INT_ADD", "register:40f0:8", ["const:bcabf0:8", "const:4:8"]]
- 00bcabf0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcae74 ["INT_ADD", "register:40f0:8", ["const:bcae74:8", "const:4:8"]]
+ 00bcae74 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcabf0 bytes 2c450294
+ 00bcae74 bytes 2f450294
- 00bcabb4 ["INT_ADD", "register:40f0:8", ["const:bcabb4:8", "const:4:8"]]
- 00bcabb4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcae38 ["INT_ADD", "register:40f0:8", ["const:bcae38:8", "const:4:8"]]
+ 00bcae38 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcabb4 bytes bb430294
+ 00bcae38 bytes be430294
- 00bcabc0 ["INT_ADD", "register:40f0:8", ["const:bcabc0:8", "const:4:8"]]
- 00bcabc0 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bcae44 ["INT_ADD", "register:40f0:8", ["const:bcae44:8", "const:4:8"]]
+ 00bcae44 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bcabc0 bytes d8440294
+ 00bcae44 bytes db440294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d06f40617e472f3a13a6fef3221ee1a4"></a>

### [`00bcacb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcacb0.md) → [`00bcaf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_13remote_config10ConfigInfoEEEvRKNS_12FutureHandleEiP

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e990.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec20.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bcaf98",
      "incomplete_value": false,
      "site": "00bcaf9c",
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
      "definition_site": "00bcad14",
      "incomplete_value": false,
      "site": "00bcad18",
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
      "00bcaf98",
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
      "00bcaf98",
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

- 旧版 [`00bcad18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcacb0.md#insn-00bcad18) · [`00bcacdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcacb0.md#insn-00bcacdc) · [`00bcace8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcacb0.md#insn-00bcace8)
- 新版 [`00bcaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf9c) · [`00bcaf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf60) · [`00bcaf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaf34.md#insn-00bcaf6c)

~~~diff
- 00bcad18 ["INT_ADD", "register:40f0:8", ["const:bcad18:8", "const:4:8"]]
- 00bcad18 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcaf9c ["INT_ADD", "register:40f0:8", ["const:bcaf9c:8", "const:4:8"]]
+ 00bcaf9c ["CALL", null, ["callee:00c5c330:8"]]
- 00bcad18 bytes e2440294
+ 00bcaf9c bytes e5440294
- 00bcacdc ["INT_ADD", "register:40f0:8", ["const:bcacdc:8", "const:4:8"]]
- 00bcacdc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcaf60 ["INT_ADD", "register:40f0:8", ["const:bcaf60:8", "const:4:8"]]
+ 00bcaf60 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcacdc bytes 71430294
+ 00bcaf60 bytes 74430294
- 00bcace8 ["INT_ADD", "register:40f0:8", ["const:bcace8:8", "const:4:8"]]
- 00bcace8 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bcaf6c ["INT_ADD", "register:40f0:8", ["const:bcaf6c:8", "const:4:8"]]
+ 00bcaf6c ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bcace8 bytes 8e440294
+ 00bcaf6c bytes 91440294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbe9aa2c4dfdb277e217a7d0c13c1983"></a>

### [`00bcae64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae64.md) → [`00bcb0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalIbEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS5_iS7_RKT0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9a0.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec30.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bcb14c",
      "incomplete_value": false,
      "site": "00bcb150",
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
      "definition_site": "00bcaec8",
      "incomplete_value": false,
      "site": "00bcaecc",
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
      "00bcb14c",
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
      "00bcb14c",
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

- 旧版 [`00bcaecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae64.md#insn-00bcaecc) · [`00bcae90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae64.md#insn-00bcae90) · [`00bcae9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcae64.md#insn-00bcae9c)
- 新版 [`00bcb150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb150) · [`00bcb114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb114) · [`00bcb120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb0e8.md#insn-00bcb120)

~~~diff
- 00bcaecc ["INT_ADD", "register:40f0:8", ["const:bcaecc:8", "const:4:8"]]
- 00bcaecc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcb150 ["INT_ADD", "register:40f0:8", ["const:bcb150:8", "const:4:8"]]
+ 00bcb150 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcaecc bytes 75440294
+ 00bcb150 bytes 78440294
- 00bcae90 ["INT_ADD", "register:40f0:8", ["const:bcae90:8", "const:4:8"]]
- 00bcae90 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcb114 ["INT_ADD", "register:40f0:8", ["const:bcb114:8", "const:4:8"]]
+ 00bcb114 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcae90 bytes 04430294
+ 00bcb114 bytes 07430294
- 00bcae9c ["INT_ADD", "register:40f0:8", ["const:bcae9c:8", "const:4:8"]]
- 00bcae9c ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bcb120 ["INT_ADD", "register:40f0:8", ["const:bcb120:8", "const:4:8"]]
+ 00bcb120 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bcae9c bytes 21440294
+ 00bcb120 bytes 24440294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1749d3c74f376b2b5df859a2aa94d72"></a>

### [`00bcb010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb010.md) → [`00bcb294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb294.md) FUN_00bcb294

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bcb2b0",
      "incomplete_value": false,
      "site": "00bcb2b4",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb02c",
      "incomplete_value": false,
      "site": "00bcb030",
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
            "const:8c8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcb2b4",
      "DATA",
      [
        "storage",
        "00c928c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00bcb2b4",
      "DATA",
      [
        "storage",
        "00c92b58",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb010.md#insn-00bcb024) · [`00bcb02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb010.md#insn-00bcb02c)
- 新版 [`00bcb2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb294.md#insn-00bcb2a8) · [`00bcb2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb294.md#insn-00bcb2b0)

~~~diff
- 00bcb024 ["INT_ADD", "register:40f0:8", ["const:bcb024:8", "const:4:8"]]
- 00bcb024 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcb2a8 ["INT_ADD", "register:40f0:8", ["const:bcb2a8:8", "const:4:8"]]
+ 00bcb2a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bcb024 bytes c3370294
+ 00bcb2a8 bytes c6370294
- 00bcb02c ["COPY", "tmp:0:8", ["const:8c8:8"]]
- 00bcb02c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcb02c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcb02c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2b0 ["COPY", "tmp:0:8", ["const:b58:8"]]
+ 00bcb2b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcb02c bytes 08212391
+ 00bcb2b0 bytes 08612d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53dd07fbfa7392af5c80e9d74094fe3e"></a>

### [`00bcb048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb048.md) → [`00bcb2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2cc.md) FUN_00bcb2cc

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bcb2d0",
      "incomplete_value": false,
      "site": "00bcb2d4",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb04c",
      "incomplete_value": false,
      "site": "00bcb050",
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
            "const:8c8:8"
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
      "00bcb2d4",
      "DATA",
      [
        "storage",
        "00c928c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00bcb2d4",
      "DATA",
      [
        "storage",
        "00c92b58",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb048.md#insn-00bcb04c)
- 新版 [`00bcb2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2cc.md#insn-00bcb2d0)

~~~diff
- 00bcb04c ["COPY", "tmp:0:8", ["const:8c8:8"]]
- 00bcb04c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcb04c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcb04c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2d0 ["COPY", "tmp:0:8", ["const:b58:8"]]
+ 00bcb2d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcb2d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcb04c bytes 08212391
+ 00bcb2d0 bytes 08612d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0871108c3d9de1eacc22b2f9e8129c2a"></a>

### [`00bcb068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb068.md) → [`00bcb2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md) FUN_00bcb2ec

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c670.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb308",
      "incomplete_value": true,
      "site": "00bcb310",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bcb084",
      "incomplete_value": true,
      "site": "00bcb08c",
      "value": [
        "LOAD",
        "8",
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
                "const:768:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcb308",
      "READ",
      [
        "storage",
        "01127768",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcb308",
      "READ",
      [
        "storage",
        "011279e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb068.md#insn-00bcb08c) · [`00bcb078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb068.md#insn-00bcb078) · [`00bcb084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb068.md#insn-00bcb084)
- 新版 [`00bcb310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb310) · [`00bcb2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb2fc) · [`00bcb308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb2ec.md#insn-00bcb308)

~~~diff
- 00bcb08c ["INT_ADD", "register:40f0:8", ["const:bcb08c:8", "const:4:8"]]
- 00bcb08c ["CALL", null, ["callee:0057505c:8"]]
+ 00bcb310 ["INT_ADD", "register:40f0:8", ["const:bcb310:8", "const:4:8"]]
+ 00bcb310 ["CALL", null, ["callee:0057505c:8"]]
- 00bcb08c bytes f0a7e697
+ 00bcb310 bytes 53a7e697
- 00bcb078 ["INT_ADD", "register:40f0:8", ["const:bcb078:8", "const:4:8"]]
- 00bcb078 ["CALL", null, ["callee:00c5c670:8"]]
+ 00bcb2fc ["INT_ADD", "register:40f0:8", ["const:bcb2fc:8", "const:4:8"]]
+ 00bcb2fc ["CALL", null, ["callee:00c5c670:8"]]
- 00bcb078 bytes da440294
+ 00bcb2fc bytes dd440294
- 00bcb084 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:768:8"]]
- 00bcb084 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcb308 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9e8:8"]]
+ 00bcb308 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcb084 bytes 02b543f9
+ 00bcb308 bytes 02f544f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ef4825a2bcec088f896e733bdef58e2"></a>

### [`00bcb248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb248.md) → [`00bcb4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb4cc.md) _ZN8firebase13remote_config32ConfigUpdateListenerRegistrationD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bcb4e8",
      "incomplete_value": true,
      "site": "00bcb4ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb264",
      "incomplete_value": true,
      "site": "00bcb268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcb4e0",
      "READ",
      [
        "storage",
        "00c9c9c8",
        null,
        "pointer"
      ]
    ],
    [
      "00bcb4ec",
      "DATA",
      [
        "storage",
        "00c92948",
        null,
        "undefined1[32]"
      ]
    ]
  ],
  "added": [
    [
      "00bcb4e0",
      "READ",
      [
        "storage",
        "00c9cc58",
        null,
        "pointer"
      ]
    ],
    [
      "00bcb4ec",
      "DATA",
      [
        "storage",
        "00c92bd8",
        null,
        "undefined1[32]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb248.md#insn-00bcb25c) · [`00bcb278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb248.md#insn-00bcb278)
- 新版 [`00bcb4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb4cc.md#insn-00bcb4e0) · [`00bcb4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb4cc.md#insn-00bcb4fc)

~~~diff
- 00bcb25c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9c8:8"]]
- 00bcb25c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcb4e0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c58:8"]]
+ 00bcb4e0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcb25c bytes 29e544f9
+ 00bcb4e0 bytes 292d46f9
- 00bcb278 ["INT_ADD", "register:40f0:8", ["const:bcb278:8", "const:4:8"]]
- 00bcb278 ["CALL", null, ["callee:00c5bf40:8"]]
+ 00bcb4fc ["INT_ADD", "register:40f0:8", ["const:bcb4fc:8", "const:4:8"]]
+ 00bcb4fc ["CALL", null, ["callee:00c5bf40:8"]]
- 00bcb278 bytes 8e420294
+ 00bcb4fc bytes 91420294
~~~


<a id="compare-07cf791c6265806e8800b92e52a1dbc0"></a>

### [`00bcb574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb574.md) → [`00bcb7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md) _ZN8firebase4auth4Auth7GetAuthEPNS_3AppEPNS_10InitResultE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ba60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba60.md) · 呼出先 8件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5bcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bcf0.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.17% / 新版 99.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bcb844",
      "incomplete_value": true,
      "site": "00bcb844",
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
      "definition_site": "00bcb5c0",
      "incomplete_value": true,
      "site": "00bcb5c0",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb824",
      "incomplete_value": true,
      "site": "00bcb828",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb5a0",
      "incomplete_value": true,
      "site": "00bcb5a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcb8ec",
      "incomplete_value": false,
      "site": "00bcb8f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:334:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb668",
      "incomplete_value": false,
      "site": "00bcb674",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:3bf:8"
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
      "00bcb814",
      "READ",
      [
        "storage",
        "00c9ca40",
        null,
        "pointer"
      ]
    ],
    [
      "00bcb820",
      "READ",
      [
        "storage",
        "011277e0",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "00bcb82c",
      "READ",
      [
        "storage",
        "011277e0",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcb814",
      "READ",
      [
        "storage",
        "00c9ccd0",
        null,
        "pointer"
      ]
    ],
    [
      "00bcb820",
      "READ",
      [
        "storage",
        "01127a60",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ],
    [
      "00bcb82c",
      "READ",
      [
        "storage",
        "01127a60",
        "_ZN8firebase4auth13g_auths_mutexE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb574.md#insn-00bcb5a4) · [`00bcb674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb574.md#insn-00bcb674) · [`00bcb590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb574.md#insn-00bcb590)
- 新版 [`00bcb828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb828) · [`00bcb8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb8f8) · [`00bcb814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f8.md#insn-00bcb814)

~~~diff
- 00bcb5a4 ["INT_ADD", "register:40f0:8", ["const:bcb5a4:8", "const:4:8"]]
- 00bcb5a4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcb828 ["INT_ADD", "register:40f0:8", ["const:bcb828:8", "const:4:8"]]
+ 00bcb828 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcb5a4 bytes 3f410294
+ 00bcb828 bytes 42410294
- 00bcb674 ["INT_ADD", "register:40f0:8", ["const:bcb674:8", "const:4:8"]]
- 00bcb674 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bcb8f8 ["INT_ADD", "register:40f0:8", ["const:bcb8f8:8", "const:4:8"]]
+ 00bcb8f8 ["CALL", null, ["callee:00c5c460:8"]]
- 00bcb674 bytes d7420294
+ 00bcb8f8 bytes da420294
- 00bcb590 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a40:8"]]
- 00bcb590 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcb814 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:cd0:8"]]
+ 00bcb814 ["LOAD", "register:40a8:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcb590 bytes b52245f9
+ 00bcb814 bytes b56a46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d137de43ea3d3b65a42b8e802f2254a3"></a>

### [`00bcb820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md) → [`00bcbaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md) _ZN8firebase4auth4AuthC1EPNS_3AppEPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5eb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb30.md) · 呼出先 10件 [`00bcce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc90.md)
- 新版 呼出元 1件 [`00c5edc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edc0.md) · 呼出先 10件 [`00bcd0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0c0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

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
      "definition_site": "00bcbaf4",
      "incomplete_value": false,
      "site": "00bcbaf8",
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
            "const:502:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb870",
      "incomplete_value": false,
      "site": "00bcb874",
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
            "const:58d:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcbb18",
      "incomplete_value": false,
      "site": "00bcbb24",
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
            "const:f6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcb894",
      "incomplete_value": false,
      "site": "00bcb8a0",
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
            "const:199:8"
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
      "definition_site": "00bcbb7c",
      "incomplete_value": false,
      "site": "00bcbb84",
      "value": [
        "leaf",
        "const:bcd0c0:8"
      ]
    },
    "old": {
      "definition_site": "00bcb8f8",
      "incomplete_value": false,
      "site": "00bcb900",
      "value": [
        "leaf",
        "const:bcce3c:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcbaf4",
      "PARAM",
      [
        "storage",
        "002af58d",
        null,
        "string"
      ]
    ],
    [
      "00bcbb18",
      "PARAM",
      [
        "storage",
        "002bc199",
        null,
        null
      ]
    ],
    [
      "00bcbb7c",
      "PARAM",
      [
        "storage",
        "00bcce3c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcbaf4",
      "PARAM",
      [
        "storage",
        "002af502",
        null,
        "string"
      ]
    ],
    [
      "00bcbb18",
      "PARAM",
      [
        "storage",
        "002bc0f6",
        null,
        null
      ]
    ],
    [
      "00bcbb7c",
      "PARAM",
      [
        "storage",
        "00bcd0c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcb874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md#insn-00bcb874) · [`00bcb8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md#insn-00bcb8a0) · [`00bcb900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md#insn-00bcb900)
- 新版 [`00bcbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbaf8) · [`00bcbb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbb24) · [`00bcbb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md#insn-00bcbb84)

~~~diff
- 00bcb874 ["INT_ADD", "register:40f0:8", ["const:bcb874:8", "const:4:8"]]
- 00bcb874 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcbaf8 ["INT_ADD", "register:40f0:8", ["const:bcbaf8:8", "const:4:8"]]
+ 00bcbaf8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcb874 bytes 0b420294
+ 00bcbaf8 bytes 0e420294
- 00bcb8a0 ["INT_ADD", "register:40f0:8", ["const:bcb8a0:8", "const:4:8"]]
- 00bcb8a0 ["CALL", null, ["callee:00c5d090:8"]]
+ 00bcbb24 ["INT_ADD", "register:40f0:8", ["const:bcbb24:8", "const:4:8"]]
+ 00bcbb24 ["CALL", null, ["callee:00c5d090:8"]]
- 00bcb8a0 bytes 58450294
+ 00bcbb24 bytes 5b450294
- 00bcb900 ["INT_ADD", "register:40f0:8", ["const:bcb900:8", "const:4:8"]]
- 00bcb900 ["CALL", null, ["callee:00c5bf30:8"]]
+ 00bcbb84 ["INT_ADD", "register:40f0:8", ["const:bcbb84:8", "const:4:8"]]
+ 00bcbb84 ["CALL", null, ["callee:00c5bf30:8"]]
- 00bcb900 bytes e8400294
+ 00bcbb84 bytes eb400294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d5b0cddda0028b5acb09c45e87ed88b"></a>

### [`00bcbe8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbe8c.md) → [`00bcc110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md) _ZN8firebase4auth4Auth3appEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5eb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb20.md) · 呼出先 1件 [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5edb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edb0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcc12c",
      "incomplete_value": false,
      "site": "00bcc130",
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
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcbea8",
      "incomplete_value": false,
      "site": "00bcbeac",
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
            "const:783:8"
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
      "00bcc12c",
      "PARAM",
      [
        "storage",
        "002b1783",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcc12c",
      "PARAM",
      [
        "storage",
        "002b16f8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcbeac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbe8c.md#insn-00bcbeac) · [`00bcbea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbe8c.md#insn-00bcbea8)
- 新版 [`00bcc130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md#insn-00bcc130) · [`00bcc12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc110.md#insn-00bcc12c)

~~~diff
- 00bcbeac ["INT_ADD", "register:40f0:8", ["const:bcbeac:8", "const:4:8"]]
- 00bcbeac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcc130 ["INT_ADD", "register:40f0:8", ["const:bcc130:8", "const:4:8"]]
+ 00bcc130 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcbeac bytes 7d400294
+ 00bcc130 bytes 80400294
- 00bcbea8 ["COPY", "tmp:0:8", ["const:783:8"]]
- 00bcbea8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcbea8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcbea8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcc12c ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 00bcc12c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcc12c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcc12c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcbea8 bytes 000c1e91
+ 00bcc12c bytes 00e01b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e33c93d9fb2c7a2c231aa4b66dccdc8"></a>

### [`00bcbec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbec4.md) → [`00bcc148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md) _ZN8firebase4auth4Auth20AddAuthStateListenerEPNS0_17AuthStateListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5eb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb90.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ee20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.08% / 新版 99.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcc2c0",
      "incomplete_value": false,
      "site": "00bcc2c4",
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
            "const:c53:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc03c",
      "incomplete_value": false,
      "site": "00bcc040",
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
            "const:ce7:8"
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
      "00bcc2c0",
      "PARAM",
      [
        "storage",
        "002b8ce7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcc2c0",
      "PARAM",
      [
        "storage",
        "002b8c53",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbec4.md#insn-00bcc040) · [`00bcbf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbec4.md#insn-00bcbf00) · [`00bcbf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbec4.md#insn-00bcbf84)
- 新版 [`00bcc2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc2c4) · [`00bcc184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc184) · [`00bcc208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc148.md#insn-00bcc208)

~~~diff
- 00bcc040 ["INT_ADD", "register:40f0:8", ["const:bcc040:8", "const:4:8"]]
- 00bcc040 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcc2c4 ["INT_ADD", "register:40f0:8", ["const:bcc2c4:8", "const:4:8"]]
+ 00bcc2c4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcc040 bytes 18400294
+ 00bcc2c4 bytes 1b400294
- 00bcbf00 ["INT_ADD", "register:40f0:8", ["const:bcbf00:8", "const:4:8"]]
- 00bcbf00 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcc184 ["INT_ADD", "register:40f0:8", ["const:bcc184:8", "const:4:8"]]
+ 00bcc184 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcbf00 bytes e83e0294
+ 00bcc184 bytes eb3e0294
- 00bcbf84 ["INT_ADD", "register:40f0:8", ["const:bcbf84:8", "const:4:8"]]
- 00bcbf84 ["CALL", null, ["callee:00c5ee20:8"]]
+ 00bcc208 ["INT_ADD", "register:40f0:8", ["const:bcc208:8", "const:4:8"]]
+ 00bcc208 ["CALL", null, ["callee:00c5ee20:8"]]
- 00bcbf84 bytes 034b0294
+ 00bcc208 bytes 064b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33d996e61960f08a4324aede4f02d222"></a>

### [`00bcc094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc094.md) → [`00bcc318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md) _ZN8firebase4auth4Auth18AddIdTokenListenerEPNS0_15IdTokenListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5ea80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea80.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5ed10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.10% / 新版 99.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcc498",
      "incomplete_value": false,
      "site": "00bcc49c",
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
            "const:c53:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc214",
      "incomplete_value": false,
      "site": "00bcc218",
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
            "const:ce7:8"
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
      "00bcc498",
      "PARAM",
      [
        "storage",
        "002b8ce7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcc498",
      "PARAM",
      [
        "storage",
        "002b8c53",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc094.md#insn-00bcc218) · [`00bcc0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc094.md#insn-00bcc0d0) · [`00bcc154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc094.md#insn-00bcc154)
- 新版 [`00bcc49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc49c) · [`00bcc354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc354) · [`00bcc3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc318.md#insn-00bcc3d8)

~~~diff
- 00bcc218 ["INT_ADD", "register:40f0:8", ["const:bcc218:8", "const:4:8"]]
- 00bcc218 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcc49c ["INT_ADD", "register:40f0:8", ["const:bcc49c:8", "const:4:8"]]
+ 00bcc49c ["CALL", null, ["callee:00c5c330:8"]]
- 00bcc218 bytes a23f0294
+ 00bcc49c bytes a53f0294
- 00bcc0d0 ["INT_ADD", "register:40f0:8", ["const:bcc0d0:8", "const:4:8"]]
- 00bcc0d0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcc354 ["INT_ADD", "register:40f0:8", ["const:bcc354:8", "const:4:8"]]
+ 00bcc354 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcc0d0 bytes 743e0294
+ 00bcc354 bytes 773e0294
- 00bcc154 ["INT_ADD", "register:40f0:8", ["const:bcc154:8", "const:4:8"]]
- 00bcc154 ["CALL", null, ["callee:00c5ee00:8"]]
+ 00bcc3d8 ["INT_ADD", "register:40f0:8", ["const:bcc3d8:8", "const:4:8"]]
+ 00bcc3d8 ["CALL", null, ["callee:00c5ee00:8"]]
- 00bcc154 bytes 874a0294
+ 00bcc3d8 bytes 8a4a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a404ce636f0d45e990039fefdec9de3"></a>

### [`00bcc5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc5e4.md) → [`00bcc868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md) _ZN8firebase4auth24NotifyAuthStateListenersEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eab0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md)
- 新版 呼出元 1件 [`00c5ed40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed40.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcc8b8",
      "incomplete_value": false,
      "site": "00bcc8bc",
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
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc634",
      "incomplete_value": false,
      "site": "00bcc638",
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
            "const:4b4:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcc8b8",
      "PARAM",
      [
        "storage",
        "002bd4b4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcc8b8",
      "PARAM",
      [
        "storage",
        "002bd420",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc5e4.md#insn-00bcc638) · [`00bcc610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc5e4.md#insn-00bcc610) · [`00bcc620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc5e4.md#insn-00bcc620)
- 新版 [`00bcc8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc8bc) · [`00bcc894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc894) · [`00bcc8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc868.md#insn-00bcc8a4)

~~~diff
- 00bcc638 ["INT_ADD", "register:40f0:8", ["const:bcc638:8", "const:4:8"]]
- 00bcc638 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bcc8bc ["INT_ADD", "register:40f0:8", ["const:bcc8bc:8", "const:4:8"]]
+ 00bcc8bc ["CALL", null, ["callee:00c5c460:8"]]
- 00bcc638 bytes e63e0294
+ 00bcc8bc bytes e93e0294
- 00bcc610 ["INT_ADD", "register:40f0:8", ["const:bcc610:8", "const:4:8"]]
- 00bcc610 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcc894 ["INT_ADD", "register:40f0:8", ["const:bcc894:8", "const:4:8"]]
+ 00bcc894 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcc610 bytes 243d0294
+ 00bcc894 bytes 273d0294
- 00bcc620 ["INT_ADD", "register:40f0:8", ["const:bcc620:8", "const:4:8"]]
- 00bcc620 ["CALL", null, ["callee:00c5ee30:8"]]
+ 00bcc8a4 ["INT_ADD", "register:40f0:8", ["const:bcc8a4:8", "const:4:8"]]
+ 00bcc8a4 ["CALL", null, ["callee:00c5ee30:8"]]
- 00bcc620 bytes 60490294
+ 00bcc8a4 bytes 63490294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4366783d8cc4f9c65ef9fccbe716bcde"></a>

### [`00bcc80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc80c.md) → [`00bcca90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md) _ZN8firebase4auth22NotifyIdTokenListenersEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea90.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1d0.md)
- 新版 呼出元 1件 [`00c5ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed20.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c460.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bccae0",
      "incomplete_value": false,
      "site": "00bccae4",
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
            "const:1cd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcc85c",
      "incomplete_value": false,
      "site": "00bcc860",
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
            "const:2e5:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bccae0",
      "PARAM",
      [
        "storage",
        "002a62e5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bccae0",
      "PARAM",
      [
        "storage",
        "002a61cd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcc860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc80c.md#insn-00bcc860) · [`00bcc838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc80c.md#insn-00bcc838) · [`00bcc848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc80c.md#insn-00bcc848)
- 新版 [`00bccae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bccae4) · [`00bccabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bccabc) · [`00bccacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcca90.md#insn-00bccacc)

~~~diff
- 00bcc860 ["INT_ADD", "register:40f0:8", ["const:bcc860:8", "const:4:8"]]
- 00bcc860 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bccae4 ["INT_ADD", "register:40f0:8", ["const:bccae4:8", "const:4:8"]]
+ 00bccae4 ["CALL", null, ["callee:00c5c460:8"]]
- 00bcc860 bytes 5c3e0294
+ 00bccae4 bytes 5f3e0294
- 00bcc838 ["INT_ADD", "register:40f0:8", ["const:bcc838:8", "const:4:8"]]
- 00bcc838 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bccabc ["INT_ADD", "register:40f0:8", ["const:bccabc:8", "const:4:8"]]
+ 00bccabc ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcc838 bytes 9a3c0294
+ 00bccabc bytes 9d3c0294
- 00bcc848 ["INT_ADD", "register:40f0:8", ["const:bcc848:8", "const:4:8"]]
- 00bcc848 ["CALL", null, ["callee:00c5ee10:8"]]
+ 00bccacc ["INT_ADD", "register:40f0:8", ["const:bccacc:8", "const:4:8"]]
+ 00bccacc ["CALL", null, ["callee:00c5ee10:8"]]
- 00bcc848 bytes ce480294
+ 00bccacc bytes d1480294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d9ec2f32271c4ab75af60ca00d3724f"></a>

### [`00bcce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce3c.md) → [`00bcd0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0c0.md) FUN_00bcd0c0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bcb820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb820.md) · 呼出先 2件 [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5ead0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ead0.md)
- 新版 呼出元 1件 [`00bcbaa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbaa4.md) · 呼出先 2件 [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd0d8",
      "incomplete_value": false,
      "site": "00bcd0e4",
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
            "const:c4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcce54",
      "incomplete_value": false,
      "site": "00bcce60",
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
            "const:cda:8"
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
      "00bcd0d8",
      "PARAM",
      [
        "storage",
        "002a3cda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcd0d8",
      "PARAM",
      [
        "storage",
        "002a3c4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcce60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce3c.md#insn-00bcce60) · [`00bcce54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce3c.md#insn-00bcce54)
- 新版 [`00bcd0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0c0.md#insn-00bcd0e4) · [`00bcd0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0c0.md#insn-00bcd0d8)

~~~diff
- 00bcce60 ["INT_ADD", "register:40f0:8", ["const:bcce60:8", "const:4:8"]]
- 00bcce60 ["CALL", null, ["callee:00c5c110:8"]]
+ 00bcd0e4 ["INT_ADD", "register:40f0:8", ["const:bcd0e4:8", "const:4:8"]]
+ 00bcd0e4 ["CALL", null, ["callee:00c5c110:8"]]
- 00bcce60 bytes 083c0294
+ 00bcd0e4 bytes 0b3c0294
- 00bcce54 ["COPY", "tmp:0:8", ["const:cda:8"]]
- 00bcce54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcce54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcce54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd0d8 ["COPY", "tmp:0:8", ["const:c4f:8"]]
+ 00bcd0d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd0d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd0d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcce54 bytes 00683391
+ 00bcd0d8 bytes 003c3191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-736aa4dc366eb43693878f3a90e0d8c8"></a>

### [`00bcceb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcceb4.md) → [`00bcd138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd138.md) _ZNSt6__ndk16vectorIPN8firebase4auth17AuthStateListenerENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5eb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb90.md) · 呼出先 5件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5ee20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee20.md) · 呼出先 5件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.39% / 新版 98.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd1a0",
      "incomplete_value": false,
      "site": "00bcd1a4",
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
            "const:6ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bccf1c",
      "incomplete_value": false,
      "site": "00bccf20",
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
            "const:777:8"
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
      "00bcd1a0",
      "PARAM",
      [
        "storage",
        "002a8777",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcd1a0",
      "PARAM",
      [
        "storage",
        "002a86ec",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bccf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcceb4.md#insn-00bccf20) · [`00bccf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcceb4.md#insn-00bccf1c) · [`00bccf2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcceb4.md#insn-00bccf2c)
- 新版 [`00bcd1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd138.md#insn-00bcd1a4) · [`00bcd1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd138.md#insn-00bcd1a0) · [`00bcd1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd138.md#insn-00bcd1b0)

~~~diff
- 00bccf20 ["INT_ADD", "register:40f0:8", ["const:bccf20:8", "const:4:8"]]
- 00bccf20 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bcd1a4 ["INT_ADD", "register:40f0:8", ["const:bcd1a4:8", "const:4:8"]]
+ 00bcd1a4 ["CALL", null, ["callee:00b415d4:8"]]
- 00bccf20 bytes 0cd1fd97
+ 00bcd1a4 bytes 0cd1fd97
- 00bccf1c ["COPY", "tmp:0:8", ["const:777:8"]]
- 00bccf1c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bccf1c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bccf1c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd1a0 ["COPY", "tmp:0:8", ["const:6ec:8"]]
+ 00bcd1a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd1a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd1a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bccf1c bytes 00dc1d91
+ 00bcd1a0 bytes 00b01b91
- 00bccf2c ["INT_ADD", "register:40f0:8", ["const:bccf2c:8", "const:4:8"]]
- 00bccf2c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcd1b0 ["INT_ADD", "register:40f0:8", ["const:bcd1b0:8", "const:4:8"]]
+ 00bcd1b0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bccf2c bytes 01300294
+ 00bcd1b0 bytes 04300294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71435f904b50515fa2342a2eca9dffe7"></a>

### [`00bccfac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccfac.md) → [`00bcd230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd230.md) _ZNSt6__ndk16vectorIPN8firebase4auth4AuthENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ebb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ebb0.md) · 呼出先 5件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5ee40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee40.md) · 呼出先 5件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.39% / 新版 98.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd298",
      "incomplete_value": false,
      "site": "00bcd29c",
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
            "const:6ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd014",
      "incomplete_value": false,
      "site": "00bcd018",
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
            "const:777:8"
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
      "00bcd298",
      "PARAM",
      [
        "storage",
        "002a8777",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcd298",
      "PARAM",
      [
        "storage",
        "002a86ec",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccfac.md#insn-00bcd018) · [`00bcd014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccfac.md#insn-00bcd014) · [`00bcd024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccfac.md#insn-00bcd024)
- 新版 [`00bcd29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd230.md#insn-00bcd29c) · [`00bcd298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd230.md#insn-00bcd298) · [`00bcd2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd230.md#insn-00bcd2a8)

~~~diff
- 00bcd018 ["INT_ADD", "register:40f0:8", ["const:bcd018:8", "const:4:8"]]
- 00bcd018 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bcd29c ["INT_ADD", "register:40f0:8", ["const:bcd29c:8", "const:4:8"]]
+ 00bcd29c ["CALL", null, ["callee:00b415d4:8"]]
- 00bcd018 bytes ced0fd97
+ 00bcd29c bytes ced0fd97
- 00bcd014 ["COPY", "tmp:0:8", ["const:777:8"]]
- 00bcd014 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd014 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd014 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd298 ["COPY", "tmp:0:8", ["const:6ec:8"]]
+ 00bcd298 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd298 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd298 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd014 bytes 00dc1d91
+ 00bcd298 bytes 00b01b91
- 00bcd024 ["INT_ADD", "register:40f0:8", ["const:bcd024:8", "const:4:8"]]
- 00bcd024 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcd2a8 ["INT_ADD", "register:40f0:8", ["const:bcd2a8:8", "const:4:8"]]
+ 00bcd2a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bcd024 bytes c32f0294
+ 00bcd2a8 bytes c62f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3475fa3f407eba22a0532883a08da754"></a>

### [`00bcd0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd0a4.md) → [`00bcd328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd328.md) _ZNSt6__ndk16vectorIPN8firebase4auth15IdTokenListenerENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5eb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb70.md) · 呼出先 5件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5ee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee00.md) · 呼出先 5件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.39% / 新版 98.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcd390",
      "incomplete_value": false,
      "site": "00bcd394",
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
            "const:6ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd10c",
      "incomplete_value": false,
      "site": "00bcd110",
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
            "const:777:8"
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
      "00bcd390",
      "PARAM",
      [
        "storage",
        "002a8777",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcd390",
      "PARAM",
      [
        "storage",
        "002a86ec",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd0a4.md#insn-00bcd110) · [`00bcd10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd0a4.md#insn-00bcd10c) · [`00bcd11c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd0a4.md#insn-00bcd11c)
- 新版 [`00bcd394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd328.md#insn-00bcd394) · [`00bcd390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd328.md#insn-00bcd390) · [`00bcd3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd328.md#insn-00bcd3a0)

~~~diff
- 00bcd110 ["INT_ADD", "register:40f0:8", ["const:bcd110:8", "const:4:8"]]
- 00bcd110 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bcd394 ["INT_ADD", "register:40f0:8", ["const:bcd394:8", "const:4:8"]]
+ 00bcd394 ["CALL", null, ["callee:00b415d4:8"]]
- 00bcd110 bytes 90d0fd97
+ 00bcd394 bytes 90d0fd97
- 00bcd10c ["COPY", "tmp:0:8", ["const:777:8"]]
- 00bcd10c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd10c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd10c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd390 ["COPY", "tmp:0:8", ["const:6ec:8"]]
+ 00bcd390 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd390 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd390 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd10c bytes 00dc1d91
+ 00bcd390 bytes 00b01b91
- 00bcd11c ["INT_ADD", "register:40f0:8", ["const:bcd11c:8", "const:4:8"]]
- 00bcd11c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcd3a0 ["INT_ADD", "register:40f0:8", ["const:bcd3a0:8", "const:4:8"]]
+ 00bcd3a0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bcd11c bytes 852f0294
+ 00bcd3a0 bytes 882f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9baa46a6473fa33c4a1f484d3f58770f"></a>

### [`00bcd19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd19c.md) → [`00bcd420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd420.md) _INIT_290

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00bcb560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb560.md) [`00bcb568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb568.md) [`00bcb56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb56c.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00bcb7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7e4.md) [`00bcb7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7ec.md) [`00bcb7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb7f0.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 75.68% / 新版 75.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 4件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bcd44c",
      "incomplete_value": false,
      "site": "00bcd44c",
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
            "const:a28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd1c8",
      "incomplete_value": false,
      "site": "00bcd1c8",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bcd44c",
      "incomplete_value": false,
      "site": "00bcd44c",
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
            "const:f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd1c8",
      "incomplete_value": false,
      "site": "00bcd1c8",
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
            "const:194:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bcd44c",
      "incomplete_value": false,
      "site": "00bcd44c",
      "value": [
        "INT_ADD",
        "8",
        [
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
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd1c8",
      "incomplete_value": false,
      "site": "00bcd1c8",
      "value": [
        "INT_ADD",
        "8",
        [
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
                "const:7a8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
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
      "00bcd43c",
      "PARAM",
      [
        "storage",
        "011277a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd44c",
      "WRITE",
      [
        "storage",
        "011277a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd44c",
      "DATA",
      [
        "storage",
        "002bc194",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcd43c",
      "PARAM",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd44c",
      "WRITE",
      [
        "storage",
        "01127a28",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd44c",
      "DATA",
      [
        "storage",
        "002bc0f1",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd19c.md#insn-00bcd1d4) · [`00bcd200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd19c.md#insn-00bcd200) · [`00bcd1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd19c.md#insn-00bcd1b8)
- 新版 [`00bcd458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd420.md#insn-00bcd458) · [`00bcd484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd420.md#insn-00bcd484) · [`00bcd43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd420.md#insn-00bcd43c)

~~~diff
- 00bcd1d4 ["INT_ADD", "register:40f0:8", ["const:bcd1d4:8", "const:4:8"]]
- 00bcd1d4 ["CALL", null, ["callee:00c5bef0:8"]]
+ 00bcd458 ["INT_ADD", "register:40f0:8", ["const:bcd458:8", "const:4:8"]]
+ 00bcd458 ["CALL", null, ["callee:00c5bef0:8"]]
- 00bcd1d4 bytes a33a0294
+ 00bcd458 bytes a63a0294
- 00bcd200 ["INT_ADD", "register:40f0:8", ["const:bcd200:8", "const:4:8"]]
- 00bcd200 ["CALL", null, ["callee:00c59160:8"]]
+ 00bcd484 ["INT_ADD", "register:40f0:8", ["const:bcd484:8", "const:4:8"]]
+ 00bcd484 ["CALL", null, ["callee:00c59160:8"]]
- 00bcd200 bytes 342f0294
+ 00bcd484 bytes 372f0294
- 00bcd1b8 ["COPY", "tmp:0:8", ["const:7a8:8"]]
- 00bcd1b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd1b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd1b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd43c ["COPY", "tmp:0:8", ["const:a28:8"]]
+ 00bcd43c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd43c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd43c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd1b8 bytes 00a01e91
+ 00bcd43c bytes 00a02891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-522cb40d83a59c266276c6a5fc6a29ce"></a>

### [`00bcd39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd39c.md) → [`00bcd620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd620.md) _ZN8firebase4auth4auth19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS_4util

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
      "definition_site": "00bcd64c",
      "incomplete_value": true,
      "site": "00bcd64c",
      "value": [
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
    "old": {
      "definition_site": "00bcd3c8",
      "incomplete_value": true,
      "site": "00bcd3c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "definition_site": "00bcd634",
      "incomplete_value": true,
      "site": "00bcd634",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd3b0",
      "incomplete_value": true,
      "site": "00bcd3b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd640",
      "incomplete_value": false,
      "site": "00bcd644",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd3bc",
      "incomplete_value": false,
      "site": "00bcd3c0",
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
            "const:2ad:8"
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
      "00bcd630",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd640",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd64c",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd630",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd640",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd64c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd39c.md#insn-00bcd3c0) · [`00bcd3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd39c.md#insn-00bcd3c8) · [`00bcd3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd39c.md#insn-00bcd3ac)
- 新版 [`00bcd644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd620.md#insn-00bcd644) · [`00bcd64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd620.md#insn-00bcd64c) · [`00bcd630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd620.md#insn-00bcd630)

~~~diff
- 00bcd3c0 ["INT_ADD", "register:40f0:8", ["const:bcd3c0:8", "const:4:8"]]
- 00bcd3c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd644 ["INT_ADD", "register:40f0:8", ["const:bcd644:8", "const:4:8"]]
+ 00bcd644 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd3c0 bytes fc3a0294
+ 00bcd644 bytes ff3a0294
- 00bcd3c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd3c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd64c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd64c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd3c8 bytes 60f603f9
+ 00bcd64c bytes 603605f9
- 00bcd3ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd3ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd630 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd3ac bytes 68f643f9
+ 00bcd630 bytes 683645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1abe6372b7bba8537f732ba2a0a24376"></a>

### [`00bcd3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd3dc.md) → [`00bcd660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd660.md) _ZN8firebase4auth4auth19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bcd68c",
      "incomplete_value": true,
      "site": "00bcd68c",
      "value": [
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
    "old": {
      "definition_site": "00bcd408",
      "incomplete_value": true,
      "site": "00bcd408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "definition_site": "00bcd674",
      "incomplete_value": true,
      "site": "00bcd674",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd3f0",
      "incomplete_value": true,
      "site": "00bcd3f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd67c",
      "incomplete_value": true,
      "site": "00bcd684",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd3f8",
      "incomplete_value": true,
      "site": "00bcd400",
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
            "const:2ad:8"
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
      "00bcd670",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd67c",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd68c",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd670",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd67c",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd68c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd3dc.md#insn-00bcd400) · [`00bcd408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd3dc.md#insn-00bcd408) · [`00bcd3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd3dc.md#insn-00bcd3ec)
- 新版 [`00bcd684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd660.md#insn-00bcd684) · [`00bcd68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd660.md#insn-00bcd68c) · [`00bcd670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd660.md#insn-00bcd670)

~~~diff
- 00bcd400 ["INT_ADD", "register:40f0:8", ["const:bcd400:8", "const:4:8"]]
- 00bcd400 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd684 ["INT_ADD", "register:40f0:8", ["const:bcd684:8", "const:4:8"]]
+ 00bcd684 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd400 bytes ec3a0294
+ 00bcd684 bytes ef3a0294
- 00bcd408 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd408 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd68c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd68c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd408 bytes 60f603f9
+ 00bcd68c bytes 603605f9
- 00bcd3ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd3ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd670 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd670 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd3ec bytes 68f643f9
+ 00bcd670 bytes 683645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da6070a6ff52a1b378e5a7e80225f374"></a>

### [`00bcd41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd41c.md) → [`00bcd6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6a0.md) _ZN8firebase4auth4auth10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bcd6d0",
      "incomplete_value": true,
      "site": "00bcd6d0",
      "value": [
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
    "old": {
      "definition_site": "00bcd44c",
      "incomplete_value": true,
      "site": "00bcd44c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "definition_site": "00bcd6b4",
      "incomplete_value": true,
      "site": "00bcd6b4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd430",
      "incomplete_value": true,
      "site": "00bcd430",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd6c0",
      "incomplete_value": false,
      "site": "00bcd6c8",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd43c",
      "incomplete_value": false,
      "site": "00bcd444",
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
            "const:2ad:8"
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
      "00bcd6b0",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd6c0",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd6d0",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd6b0",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd6c0",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd6d0",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd41c.md#insn-00bcd444) · [`00bcd44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd41c.md#insn-00bcd44c) · [`00bcd42c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd41c.md#insn-00bcd42c)
- 新版 [`00bcd6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6a0.md#insn-00bcd6c8) · [`00bcd6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6a0.md#insn-00bcd6d0) · [`00bcd6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6a0.md#insn-00bcd6b0)

~~~diff
- 00bcd444 ["INT_ADD", "register:40f0:8", ["const:bcd444:8", "const:4:8"]]
- 00bcd444 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd6c8 ["INT_ADD", "register:40f0:8", ["const:bcd6c8:8", "const:4:8"]]
+ 00bcd6c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd444 bytes db3a0294
+ 00bcd6c8 bytes de3a0294
- 00bcd44c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd44c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd6d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd6d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd44c bytes 60f603f9
+ 00bcd6d0 bytes 603605f9
- 00bcd42c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd42c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd6b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd6b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd42c bytes 68f643f9
+ 00bcd6b0 bytes 683645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebe4d15d37a630b4c9ec053fb6332527"></a>

### [`00bcd460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd460.md) → [`00bcd6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6e4.md) _ZN8firebase4auth4auth10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcd714",
      "incomplete_value": true,
      "site": "00bcd714",
      "value": [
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
    "old": {
      "definition_site": "00bcd490",
      "incomplete_value": true,
      "site": "00bcd490",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "definition_site": "00bcd6f8",
      "incomplete_value": true,
      "site": "00bcd6f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd474",
      "incomplete_value": true,
      "site": "00bcd474",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bcd474"
      ],
      [
        "FALL_THROUGH",
        "00bcd6f8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bcd6f8",
      "incomplete_value": true,
      "site": "00bcd714",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd474",
      "incomplete_value": true,
      "site": "00bcd490",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bcd6f4",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd700",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd714",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd6f4",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd700",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd714",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd460.md#insn-00bcd490) · [`00bcd470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd460.md#insn-00bcd470) · [`00bcd47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd460.md#insn-00bcd47c)
- 新版 [`00bcd714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6e4.md#insn-00bcd714) · [`00bcd6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6e4.md#insn-00bcd6f4) · [`00bcd700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd6e4.md#insn-00bcd700)

~~~diff
- 00bcd490 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd490 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd714 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd714 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd490 bytes 60f603f9
+ 00bcd714 bytes 603605f9
- 00bcd470 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7e8:8"]]
- 00bcd470 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd6f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:a68:8"]]
+ 00bcd6f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd470 bytes 68f643f9
+ 00bcd6f4 bytes 683645f9
- 00bcd47c ["COPY", "tmp:0:8", ["const:2ad:8"]]
- 00bcd47c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd47c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd47c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bcd700 ["COPY", "tmp:0:8", ["const:222:8"]]
+ 00bcd700 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcd700 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcd700 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bcd47c bytes 63b40a91
+ 00bcd700 bytes 63880891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-319cd2e4f18f96cfe4e6522ae7c30d1d"></a>

### [`00bcd4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd4b0.md) → [`00bcd734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd734.md) _ZN8firebase4auth4auth15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bcd78c",
      "incomplete_value": true,
      "site": "00bcd78c",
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
    "old": {
      "definition_site": "00bcd508",
      "incomplete_value": true,
      "site": "00bcd508",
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
            "const:7f0:8"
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
      "definition_site": "00bcd768",
      "incomplete_value": true,
      "site": "00bcd774",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bcd4e4",
      "incomplete_value": true,
      "site": "00bcd4f0",
      "value": [
        "LOAD",
        "8",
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
                "const:7e8:8"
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
      "00bcd748",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcd768",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd78c",
      "WRITE",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcd748",
      "READ",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcd768",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd78c",
      "WRITE",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd4b0.md#insn-00bcd4f0) · [`00bcd508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd4b0.md#insn-00bcd508) · [`00bcd4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd4b0.md#insn-00bcd4c4)
- 新版 [`00bcd774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd734.md#insn-00bcd774) · [`00bcd78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd734.md#insn-00bcd78c) · [`00bcd748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd734.md#insn-00bcd748)

~~~diff
- 00bcd4f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcd4f0 ["INT_ADD", "register:40f0:8", ["const:bcd4f0:8", "const:4:8"]]
- 00bcd4f0 ["CALLIND", null, ["register:0:8"]]
+ 00bcd774 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcd774 ["INT_ADD", "register:40f0:8", ["const:bcd774:8", "const:4:8"]]
+ 00bcd774 ["CALLIND", null, ["register:0:8"]]
- 00bcd4f0 bytes 00013fd6
+ 00bcd774 bytes 00013fd6
- 00bcd508 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bcd508 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7f0:8"]]
- 00bcd508 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bcd78c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bcd78c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:a70:8"]]
+ 00bcd78c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bcd508 bytes a0c21f39
+ 00bcd78c bytes a0c22939
- 00bcd4c4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7f0:8"]]
- 00bcd4c4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bcd4c4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bcd748 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a70:8"]]
+ 00bcd748 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd748 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bcd4c4 bytes a8c25f39
+ 00bcd748 bytes a8c26939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7f8c2d1b6b1f6393a9e7515c3e7c0fc"></a>

### [`00bcd51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd51c.md) → [`00bcd7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd7a0.md) _ZN8firebase4auth4auth12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bcd7dc",
      "incomplete_value": true,
      "site": "00bcd7dc",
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
    "old": {
      "definition_site": "00bcd558",
      "incomplete_value": true,
      "site": "00bcd558",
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
            "const:7f0:8"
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
      "definition_site": "00bcd7fc",
      "incomplete_value": true,
      "site": "00bcd7fc",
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
    "old": {
      "definition_site": "00bcd578",
      "incomplete_value": true,
      "site": "00bcd578",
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
            "const:7e8:8"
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
      "definition_site": "00bcd7b8",
      "incomplete_value": true,
      "site": "00bcd7b8",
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
      "definition_site": "00bcd534",
      "incomplete_value": true,
      "site": "00bcd534",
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
      "00bcd7b4",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7c0",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcd7dc",
      "WRITE",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcd7b4",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd7c0",
      "READ",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcd7dc",
      "WRITE",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd51c.md#insn-00bcd558) · [`00bcd574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd51c.md#insn-00bcd574) · [`00bcd578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd51c.md#insn-00bcd578)
- 新版 [`00bcd7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd7a0.md#insn-00bcd7dc) · [`00bcd7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd7a0.md#insn-00bcd7f8) · [`00bcd7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd7a0.md#insn-00bcd7fc)

~~~diff
- 00bcd558 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bcd558 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bcd558 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:7f0:8"]]
- 00bcd558 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bcd7dc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bcd7dc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bcd7dc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a70:8"]]
+ 00bcd7dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bcd558 bytes bfc21f39
+ 00bcd7dc bytes bfc22939
- 00bcd574 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcd574 ["INT_ADD", "register:40f0:8", ["const:bcd574:8", "const:4:8"]]
- 00bcd574 ["CALLIND", null, ["register:0:8"]]
+ 00bcd7f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcd7f8 ["INT_ADD", "register:40f0:8", ["const:bcd7f8:8", "const:4:8"]]
+ 00bcd7f8 ["CALLIND", null, ["register:0:8"]]
- 00bcd574 bytes 00013fd6
+ 00bcd7f8 bytes 00013fd6
- 00bcd578 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bcd578 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bcd578 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bcd7fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bcd7fc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bcd7fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bcd578 bytes 9ff603f9
+ 00bcd7fc bytes 9f3605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-678ac549119b3dbb9c8fd0046d177612"></a>

### [`00bcd58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd58c.md) → [`00bcd810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd810.md) _ZN8firebase4auth4auth14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcd850",
      "incomplete_value": true,
      "site": "00bcd850",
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
    "old": {
      "definition_site": "00bcd5cc",
      "incomplete_value": true,
      "site": "00bcd5cc",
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
            "const:7e8:8"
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
      "definition_site": "00bcd82c",
      "incomplete_value": true,
      "site": "00bcd82c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd5a8",
      "incomplete_value": true,
      "site": "00bcd5a8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd834",
      "incomplete_value": false,
      "site": "00bcd848",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd5b0",
      "incomplete_value": false,
      "site": "00bcd5c4",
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
            "const:2ad:8"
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
      "00bcd824",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd834",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd850",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd824",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd834",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd850",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd58c.md#insn-00bcd5c4) · [`00bcd5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd58c.md#insn-00bcd5cc) · [`00bcd5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd58c.md#insn-00bcd5a0)
- 新版 [`00bcd848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd810.md#insn-00bcd848) · [`00bcd850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd810.md#insn-00bcd850) · [`00bcd824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd810.md#insn-00bcd824)

~~~diff
- 00bcd5c4 ["INT_ADD", "register:40f0:8", ["const:bcd5c4:8", "const:4:8"]]
- 00bcd5c4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd848 ["INT_ADD", "register:40f0:8", ["const:bcd848:8", "const:4:8"]]
+ 00bcd848 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd5c4 bytes 7b3a0294
+ 00bcd848 bytes 7e3a0294
- 00bcd5cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bcd5cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd850 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bcd850 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd5cc bytes 80f603f9
+ 00bcd850 bytes 803605f9
- 00bcd5a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bcd5a0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd824 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bcd824 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd5a0 bytes 81f643f9
+ 00bcd824 bytes 813645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5637164af00d6187aa160d59794285b7"></a>

### [`00bcd5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd5fc.md) → [`00bcd880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd880.md) _ZN8firebase4auth4auth11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bcd89c",
      "incomplete_value": false,
      "site": "00bcd8a0",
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
      "definition_site": "00bcd618",
      "incomplete_value": false,
      "site": "00bcd61c",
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
      "00bcd89c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bcd8ac",
      "DATA",
      [
        "storage",
        "011277f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd89c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bcd8ac",
      "DATA",
      [
        "storage",
        "01127a78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd5fc.md#insn-00bcd61c) · [`00bcd618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd5fc.md#insn-00bcd618) · [`00bcd624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd5fc.md#insn-00bcd624)
- 新版 [`00bcd8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd880.md#insn-00bcd8a0) · [`00bcd89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd880.md#insn-00bcd89c) · [`00bcd8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd880.md#insn-00bcd8a8)

~~~diff
- 00bcd61c ["INT_ADD", "register:40f0:8", ["const:bcd61c:8", "const:4:8"]]
- 00bcd61c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcd8a0 ["INT_ADD", "register:40f0:8", ["const:bcd8a0:8", "const:4:8"]]
+ 00bcd8a0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcd61c bytes a13a0294
+ 00bcd8a0 bytes a43a0294
- 00bcd618 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bcd618 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd618 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd618 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd89c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bcd89c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd89c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd89c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd618 bytes 008c1191
+ 00bcd89c bytes 00600f91
- 00bcd624 ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 00bcd624 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd624 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd624 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcd8a8 ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 00bcd8a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcd8a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcd8a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcd624 bytes 08e11f91
+ 00bcd8a8 bytes 08e12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebcbb0a292118aa47bbf01f2562c6efb"></a>

### [`00bcd638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd638.md) → [`00bcd8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd8bc.md) _ZN8firebase4auth4auth13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcd8fc",
      "incomplete_value": true,
      "site": "00bcd8fc",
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
    "old": {
      "definition_site": "00bcd678",
      "incomplete_value": true,
      "site": "00bcd678",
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
            "const:7e8:8"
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
      "definition_site": "00bcd8d8",
      "incomplete_value": true,
      "site": "00bcd8d8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd654",
      "incomplete_value": true,
      "site": "00bcd654",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd8e0",
      "incomplete_value": false,
      "site": "00bcd8f4",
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
            "const:222:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd65c",
      "incomplete_value": false,
      "site": "00bcd670",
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
            "const:2ad:8"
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
      "00bcd8d0",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd8e0",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bcd8fc",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd8d0",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd8e0",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bcd8fc",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd638.md#insn-00bcd670) · [`00bcd678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd638.md#insn-00bcd678) · [`00bcd64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd638.md#insn-00bcd64c)
- 新版 [`00bcd8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd8bc.md#insn-00bcd8f4) · [`00bcd8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd8bc.md#insn-00bcd8fc) · [`00bcd8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd8bc.md#insn-00bcd8d0)

~~~diff
- 00bcd670 ["INT_ADD", "register:40f0:8", ["const:bcd670:8", "const:4:8"]]
- 00bcd670 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd8f4 ["INT_ADD", "register:40f0:8", ["const:bcd8f4:8", "const:4:8"]]
+ 00bcd8f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd670 bytes 503a0294
+ 00bcd8f4 bytes 533a0294
- 00bcd678 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bcd678 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd8fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bcd8fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd678 bytes 80f603f9
+ 00bcd8fc bytes 803605f9
- 00bcd64c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bcd64c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd8d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bcd8d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd64c bytes 81f643f9
+ 00bcd8d0 bytes 813645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1026fdbbbb1df921d60dfa13a320356e"></a>

### [`00bcd6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6a8.md) → [`00bcd92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd92c.md) _ZN8firebase4auth4auth10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bcd948",
      "incomplete_value": false,
      "site": "00bcd94c",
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
      "definition_site": "00bcd6c4",
      "incomplete_value": false,
      "site": "00bcd6c8",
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
      "definition_site": "00bcd958",
      "incomplete_value": true,
      "site": "00bcd964",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bcd6d4",
      "incomplete_value": true,
      "site": "00bcd6e0",
      "value": [
        "LOAD",
        "8",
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
      "00bcd948",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bcd958",
      "DATA",
      [
        "storage",
        "01127888",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcd948",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bcd958",
      "DATA",
      [
        "storage",
        "01127b08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6a8.md#insn-00bcd6c8) · [`00bcd6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6a8.md#insn-00bcd6c4) · [`00bcd6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6a8.md#insn-00bcd6d0)
- 新版 [`00bcd94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd92c.md#insn-00bcd94c) · [`00bcd948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd92c.md#insn-00bcd948) · [`00bcd954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd92c.md#insn-00bcd954)

~~~diff
- 00bcd6c8 ["INT_ADD", "register:40f0:8", ["const:bcd6c8:8", "const:4:8"]]
- 00bcd6c8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcd94c ["INT_ADD", "register:40f0:8", ["const:bcd94c:8", "const:4:8"]]
+ 00bcd94c ["CALL", null, ["callee:00c5c330:8"]]
- 00bcd6c8 bytes 763a0294
+ 00bcd94c bytes 793a0294
- 00bcd6c4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bcd6c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd6c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd6c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcd948 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bcd948 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd948 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcd948 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd6c4 bytes 00681891
+ 00bcd948 bytes 003c1691
- 00bcd6d0 ["COPY", "tmp:0:8", ["const:888:8"]]
- 00bcd6d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd6d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd6d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcd954 ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 00bcd954 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcd954 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcd954 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcd6d0 bytes 08212291
+ 00bcd954 bytes 08212c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a05e3fe9a8718f609b23cd40e45c93b"></a>

### [`00bcd6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6e4.md) → [`00bcd968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd968.md) _ZN8firebase4auth17signinmethodquery19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bcd994",
      "incomplete_value": true,
      "site": "00bcd994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd710",
      "incomplete_value": true,
      "site": "00bcd710",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "definition_site": "00bcd97c",
      "incomplete_value": true,
      "site": "00bcd97c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd6f8",
      "incomplete_value": true,
      "site": "00bcd6f8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd988",
      "incomplete_value": false,
      "site": "00bcd98c",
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
            "const:cb5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd704",
      "incomplete_value": false,
      "site": "00bcd708",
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
            "const:d40:8"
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
      "00bcd978",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd988",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcd994",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd978",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd988",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcd994",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6e4.md#insn-00bcd708) · [`00bcd710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6e4.md#insn-00bcd710) · [`00bcd6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd6e4.md#insn-00bcd6f4)
- 新版 [`00bcd98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd968.md#insn-00bcd98c) · [`00bcd994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd968.md#insn-00bcd994) · [`00bcd978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd968.md#insn-00bcd978)

~~~diff
- 00bcd708 ["INT_ADD", "register:40f0:8", ["const:bcd708:8", "const:4:8"]]
- 00bcd708 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd98c ["INT_ADD", "register:40f0:8", ["const:bcd98c:8", "const:4:8"]]
+ 00bcd98c ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd708 bytes 2a3a0294
+ 00bcd98c bytes 2d3a0294
- 00bcd710 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd710 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd994 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcd994 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd710 bytes 604a04f9
+ 00bcd994 bytes 608a05f9
- 00bcd6f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd6f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd978 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcd978 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd6f4 bytes 684a44f9
+ 00bcd978 bytes 688a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c276e5440b0edcc94239ff3a48ab9f3d"></a>

### [`00bcd724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd724.md) → [`00bcd9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9a8.md) _ZN8firebase4auth17signinmethodquery19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS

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
      "definition_site": "00bcd9d4",
      "incomplete_value": true,
      "site": "00bcd9d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd750",
      "incomplete_value": true,
      "site": "00bcd750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "definition_site": "00bcd9bc",
      "incomplete_value": true,
      "site": "00bcd9bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd738",
      "incomplete_value": true,
      "site": "00bcd738",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcd9c4",
      "incomplete_value": false,
      "site": "00bcd9cc",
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
            "const:cb5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd740",
      "incomplete_value": false,
      "site": "00bcd748",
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
            "const:d40:8"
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
      "00bcd9b8",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd9c4",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcd9d4",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd9b8",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcd9c4",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcd9d4",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd724.md#insn-00bcd748) · [`00bcd750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd724.md#insn-00bcd750) · [`00bcd734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd724.md#insn-00bcd734)
- 新版 [`00bcd9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9a8.md#insn-00bcd9cc) · [`00bcd9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9a8.md#insn-00bcd9d4) · [`00bcd9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9a8.md#insn-00bcd9b8)

~~~diff
- 00bcd748 ["INT_ADD", "register:40f0:8", ["const:bcd748:8", "const:4:8"]]
- 00bcd748 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcd9cc ["INT_ADD", "register:40f0:8", ["const:bcd9cc:8", "const:4:8"]]
+ 00bcd9cc ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd748 bytes 1a3a0294
+ 00bcd9cc bytes 1d3a0294
- 00bcd750 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd750 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcd9d4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcd9d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd750 bytes 604a04f9
+ 00bcd9d4 bytes 608a05f9
- 00bcd734 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd734 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd9b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcd9b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd734 bytes 684a44f9
+ 00bcd9b8 bytes 688a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5950a2acc1bdfd857d995551adcda347"></a>

### [`00bcd764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd764.md) → [`00bcd9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9e8.md) _ZN8firebase4auth17signinmethodquery10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bcda18",
      "incomplete_value": true,
      "site": "00bcda18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd794",
      "incomplete_value": true,
      "site": "00bcd794",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "definition_site": "00bcd9fc",
      "incomplete_value": true,
      "site": "00bcd9fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd778",
      "incomplete_value": true,
      "site": "00bcd778",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcda08",
      "incomplete_value": false,
      "site": "00bcda10",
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
            "const:cb5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd784",
      "incomplete_value": false,
      "site": "00bcd78c",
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
            "const:d40:8"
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
      "00bcd9f8",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcda08",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcda18",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcd9f8",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcda08",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcda18",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd764.md#insn-00bcd78c) · [`00bcd794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd764.md#insn-00bcd794) · [`00bcd774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd764.md#insn-00bcd774)
- 新版 [`00bcda10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9e8.md#insn-00bcda10) · [`00bcda18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9e8.md#insn-00bcda18) · [`00bcd9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd9e8.md#insn-00bcd9f8)

~~~diff
- 00bcd78c ["INT_ADD", "register:40f0:8", ["const:bcd78c:8", "const:4:8"]]
- 00bcd78c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcda10 ["INT_ADD", "register:40f0:8", ["const:bcda10:8", "const:4:8"]]
+ 00bcda10 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd78c bytes 093a0294
+ 00bcda10 bytes 0c3a0294
- 00bcd794 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd794 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcda18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcda18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd794 bytes 604a04f9
+ 00bcda18 bytes 608a05f9
- 00bcd774 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd774 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcd9f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcd9f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd774 bytes 684a44f9
+ 00bcd9f8 bytes 688a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d513fb8438f920d3ba66b4d79988ee6a"></a>

### [`00bcd7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7a8.md) → [`00bcda2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda2c.md) _ZN8firebase4auth17signinmethodquery10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcda5c",
      "incomplete_value": true,
      "site": "00bcda5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd7d8",
      "incomplete_value": true,
      "site": "00bcd7d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "definition_site": "00bcda40",
      "incomplete_value": true,
      "site": "00bcda40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd7bc",
      "incomplete_value": true,
      "site": "00bcd7bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcda48",
      "incomplete_value": false,
      "site": "00bcda54",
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
            "const:cb5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd7c4",
      "incomplete_value": false,
      "site": "00bcd7d0",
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
            "const:d40:8"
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
      "00bcda3c",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcda48",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcda5c",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcda3c",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcda48",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcda5c",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7a8.md#insn-00bcd7d0) · [`00bcd7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7a8.md#insn-00bcd7d8) · [`00bcd7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7a8.md#insn-00bcd7b8)
- 新版 [`00bcda54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda2c.md#insn-00bcda54) · [`00bcda5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda2c.md#insn-00bcda5c) · [`00bcda3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda2c.md#insn-00bcda3c)

~~~diff
- 00bcd7d0 ["INT_ADD", "register:40f0:8", ["const:bcd7d0:8", "const:4:8"]]
- 00bcd7d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcda54 ["INT_ADD", "register:40f0:8", ["const:bcda54:8", "const:4:8"]]
+ 00bcda54 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcd7d0 bytes f8390294
+ 00bcda54 bytes fb390294
- 00bcd7d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd7d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcda5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcda5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd7d8 bytes 604a04f9
+ 00bcda5c bytes 608a05f9
- 00bcd7b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:890:8"]]
- 00bcd7b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcda3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b10:8"]]
+ 00bcda3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd7b8 bytes 684a44f9
+ 00bcda3c bytes 688a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccf284e60da4bb0b3cc6555745d94b7d"></a>

### [`00bcd7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7f8.md) → [`00bcda7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda7c.md) _ZN8firebase4auth17signinmethodquery15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bcdad4",
      "incomplete_value": true,
      "site": "00bcdad4",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd850",
      "incomplete_value": true,
      "site": "00bcd850",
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
            "const:898:8"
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
      "definition_site": "00bcdab0",
      "incomplete_value": true,
      "site": "00bcdabc",
      "value": [
        "LOAD",
        "8",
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
                "const:b10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd82c",
      "incomplete_value": true,
      "site": "00bcd838",
      "value": [
        "LOAD",
        "8",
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
                "const:890:8"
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
      "00bcda90",
      "READ",
      [
        "storage",
        "01127898",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcdab0",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdad4",
      "WRITE",
      [
        "storage",
        "01127898",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcda90",
      "READ",
      [
        "storage",
        "01127b18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcdab0",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdad4",
      "WRITE",
      [
        "storage",
        "01127b18",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7f8.md#insn-00bcd838) · [`00bcd850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7f8.md#insn-00bcd850) · [`00bcd80c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd7f8.md#insn-00bcd80c)
- 新版 [`00bcdabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda7c.md#insn-00bcdabc) · [`00bcdad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda7c.md#insn-00bcdad4) · [`00bcda90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcda7c.md#insn-00bcda90)

~~~diff
- 00bcd838 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcd838 ["INT_ADD", "register:40f0:8", ["const:bcd838:8", "const:4:8"]]
- 00bcd838 ["CALLIND", null, ["register:0:8"]]
+ 00bcdabc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcdabc ["INT_ADD", "register:40f0:8", ["const:bcdabc:8", "const:4:8"]]
+ 00bcdabc ["CALLIND", null, ["register:0:8"]]
- 00bcd838 bytes 00013fd6
+ 00bcdabc bytes 00013fd6
- 00bcd850 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bcd850 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:898:8"]]
- 00bcd850 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bcdad4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bcdad4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b18:8"]]
+ 00bcdad4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bcd850 bytes a0622239
+ 00bcdad4 bytes a0622c39
- 00bcd80c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:898:8"]]
- 00bcd80c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bcd80c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bcda90 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b18:8"]]
+ 00bcda90 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bcda90 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bcd80c bytes a8626239
+ 00bcda90 bytes a8626c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69bfe2406a1e0a921ee5c01b29755466"></a>

### [`00bcd864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd864.md) → [`00bcdae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdae8.md) _ZN8firebase4auth17signinmethodquery12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bcdb24",
      "incomplete_value": true,
      "site": "00bcdb24",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd8a0",
      "incomplete_value": true,
      "site": "00bcd8a0",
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
            "const:898:8"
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
      "definition_site": "00bcdb44",
      "incomplete_value": true,
      "site": "00bcdb44",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd8c0",
      "incomplete_value": true,
      "site": "00bcd8c0",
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
            "const:890:8"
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
      "definition_site": "00bcdb00",
      "incomplete_value": true,
      "site": "00bcdb00",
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
      "definition_site": "00bcd87c",
      "incomplete_value": true,
      "site": "00bcd87c",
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
      "00bcdafc",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdb08",
      "READ",
      [
        "storage",
        "01127898",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcdb24",
      "WRITE",
      [
        "storage",
        "01127898",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcdafc",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdb08",
      "READ",
      [
        "storage",
        "01127b18",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcdb24",
      "WRITE",
      [
        "storage",
        "01127b18",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd864.md#insn-00bcd8a0) · [`00bcd8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd864.md#insn-00bcd8bc) · [`00bcd8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd864.md#insn-00bcd8c0)
- 新版 [`00bcdb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdae8.md#insn-00bcdb24) · [`00bcdb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdae8.md#insn-00bcdb40) · [`00bcdb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdae8.md#insn-00bcdb44)

~~~diff
- 00bcd8a0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bcd8a0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bcd8a0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:898:8"]]
- 00bcd8a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bcdb24 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bcdb24 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bcdb24 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b18:8"]]
+ 00bcdb24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bcd8a0 bytes bf622239
+ 00bcdb24 bytes bf622c39
- 00bcd8bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcd8bc ["INT_ADD", "register:40f0:8", ["const:bcd8bc:8", "const:4:8"]]
- 00bcd8bc ["CALLIND", null, ["register:0:8"]]
+ 00bcdb40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcdb40 ["INT_ADD", "register:40f0:8", ["const:bcdb40:8", "const:4:8"]]
+ 00bcdb40 ["CALLIND", null, ["register:0:8"]]
- 00bcd8bc bytes 00013fd6
+ 00bcdb40 bytes 00013fd6
- 00bcd8c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:890:8"]]
- 00bcd8c0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bcd8c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bcdb44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b10:8"]]
+ 00bcdb44 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bcdb44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bcd8c0 bytes 9f4a04f9
+ 00bcdb44 bytes 9f8a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c37dff2fa208c826a4434c495fd7f071"></a>

### [`00bcd8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd8d4.md) → [`00bcdb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdb58.md) _ZN8firebase4auth17signinmethodquery14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcdb98",
      "incomplete_value": true,
      "site": "00bcdb98",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd914",
      "incomplete_value": true,
      "site": "00bcd914",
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
            "const:890:8"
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
      "00bcdb6c",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdb7c",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcdb98",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdb6c",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdb7c",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcdb98",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd8d4.md#insn-00bcd914) · [`00bcd8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd8d4.md#insn-00bcd8e8) · [`00bcd8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd8d4.md#insn-00bcd8f8)
- 新版 [`00bcdb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdb58.md#insn-00bcdb98) · [`00bcdb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdb58.md#insn-00bcdb6c) · [`00bcdb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdb58.md#insn-00bcdb7c)

~~~diff
- 00bcd914 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:890:8"]]
- 00bcd914 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdb98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b10:8"]]
+ 00bcdb98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd914 bytes 804a04f9
+ 00bcdb98 bytes 808a05f9
- 00bcd8e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:890:8"]]
- 00bcd8e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdb6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b10:8"]]
+ 00bcdb6c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd8e8 bytes 814a44f9
+ 00bcdb6c bytes 818a45f9
- 00bcd8f8 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 00bcd8f8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd8f8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd8f8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bcdb7c ["COPY", "tmp:0:8", ["const:cb5:8"]]
+ 00bcdb7c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcdb7c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcdb7c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bcd8f8 bytes 63003591
+ 00bcdb7c bytes 63d43291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d1f751de3373f785b1c7efbfc3f278d"></a>

### [`00bcd944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd944.md) → [`00bcdbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdbc8.md) _ZN8firebase4auth17signinmethodquery11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bcdbe4",
      "incomplete_value": false,
      "site": "00bcdbe8",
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
      "definition_site": "00bcd960",
      "incomplete_value": false,
      "site": "00bcd964",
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
      "definition_site": "00bcdbf4",
      "incomplete_value": true,
      "site": "00bcdc00",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bcd970",
      "incomplete_value": true,
      "site": "00bcd97c",
      "value": [
        "LOAD",
        "8",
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
      "00bcdbe4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bcdbf4",
      "DATA",
      [
        "storage",
        "011278a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdbe4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bcdbf4",
      "DATA",
      [
        "storage",
        "01127b20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd944.md#insn-00bcd964) · [`00bcd960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd944.md#insn-00bcd960) · [`00bcd96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd944.md#insn-00bcd96c)
- 新版 [`00bcdbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdbc8.md#insn-00bcdbe8) · [`00bcdbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdbc8.md#insn-00bcdbe4) · [`00bcdbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdbc8.md#insn-00bcdbf0)

~~~diff
- 00bcd964 ["INT_ADD", "register:40f0:8", ["const:bcd964:8", "const:4:8"]]
- 00bcd964 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcdbe8 ["INT_ADD", "register:40f0:8", ["const:bcdbe8:8", "const:4:8"]]
+ 00bcdbe8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcd964 bytes cf390294
+ 00bcdbe8 bytes d2390294
- 00bcd960 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bcd960 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd960 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcd960 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcdbe4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bcdbe4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdbe4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdbe4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcd960 bytes 008c1191
+ 00bcdbe4 bytes 00600f91
- 00bcd96c ["COPY", "tmp:0:8", ["const:8a0:8"]]
- 00bcd96c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd96c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcd96c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcdbf0 ["COPY", "tmp:0:8", ["const:b20:8"]]
+ 00bcdbf0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdbf0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdbf0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcd96c bytes 08812291
+ 00bcdbf0 bytes 08812c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d62ba4c37413657d9881f6acf5a4ae78"></a>

### [`00bcd980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd980.md) → [`00bcdc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc04.md) _ZN8firebase4auth17signinmethodquery13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcdc44",
      "incomplete_value": true,
      "site": "00bcdc44",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd9c0",
      "incomplete_value": true,
      "site": "00bcd9c0",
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
            "const:890:8"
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
      "definition_site": "00bcdc20",
      "incomplete_value": true,
      "site": "00bcdc20",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd99c",
      "incomplete_value": true,
      "site": "00bcd99c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
        "00bcd99c"
      ],
      [
        "FALL_THROUGH",
        "00bcdc20"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bcdc20",
      "incomplete_value": true,
      "site": "00bcdc44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcd99c",
      "incomplete_value": true,
      "site": "00bcd9c0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bcdc18",
      "READ",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdc28",
      "PARAM",
      [
        "storage",
        "002a2d40",
        null,
        "string"
      ]
    ],
    [
      "00bcdc44",
      "WRITE",
      [
        "storage",
        "01127890",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdc18",
      "READ",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdc28",
      "PARAM",
      [
        "storage",
        "002a2cb5",
        null,
        "string"
      ]
    ],
    [
      "00bcdc44",
      "WRITE",
      [
        "storage",
        "01127b10",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcd9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd980.md#insn-00bcd9c0) · [`00bcd994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd980.md#insn-00bcd994) · [`00bcd9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd980.md#insn-00bcd9a4)
- 新版 [`00bcdc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc04.md#insn-00bcdc44) · [`00bcdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc04.md#insn-00bcdc18) · [`00bcdc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc04.md#insn-00bcdc28)

~~~diff
- 00bcd9c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:890:8"]]
- 00bcd9c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdc44 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b10:8"]]
+ 00bcdc44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcd9c0 bytes 804a04f9
+ 00bcdc44 bytes 808a05f9
- 00bcd994 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:890:8"]]
- 00bcd994 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdc18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b10:8"]]
+ 00bcdc18 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcd994 bytes 814a44f9
+ 00bcdc18 bytes 818a45f9
- 00bcd9a4 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 00bcd9a4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd9a4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bcd9a4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bcdc28 ["COPY", "tmp:0:8", ["const:cb5:8"]]
+ 00bcdc28 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcdc28 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bcdc28 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bcd9a4 bytes 63003591
+ 00bcdc28 bytes 63d43291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10e2464146d5c921d638559dae0c1951"></a>

### [`00bcd9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd9f0.md) → [`00bcdc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc74.md) _ZN8firebase4auth17signinmethodquery10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bcdc90",
      "incomplete_value": false,
      "site": "00bcdc94",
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
      "definition_site": "00bcda0c",
      "incomplete_value": false,
      "site": "00bcda10",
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
      "definition_site": "00bcdca0",
      "incomplete_value": true,
      "site": "00bcdcac",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bcda1c",
      "incomplete_value": true,
      "site": "00bcda28",
      "value": [
        "LOAD",
        "8",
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
      "00bcdc90",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bcdca0",
      "DATA",
      [
        "storage",
        "011278a8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcdc90",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bcdca0",
      "DATA",
      [
        "storage",
        "01127b28",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcda10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd9f0.md#insn-00bcda10) · [`00bcda0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd9f0.md#insn-00bcda0c) · [`00bcda18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd9f0.md#insn-00bcda18)
- 新版 [`00bcdc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc74.md#insn-00bcdc94) · [`00bcdc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc74.md#insn-00bcdc90) · [`00bcdc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdc74.md#insn-00bcdc9c)

~~~diff
- 00bcda10 ["INT_ADD", "register:40f0:8", ["const:bcda10:8", "const:4:8"]]
- 00bcda10 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcdc94 ["INT_ADD", "register:40f0:8", ["const:bcdc94:8", "const:4:8"]]
+ 00bcdc94 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcda10 bytes a4390294
+ 00bcdc94 bytes a7390294
- 00bcda0c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bcda0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcda0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcda0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcdc90 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bcdc90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdc90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdc90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcda0c bytes 00681891
+ 00bcdc90 bytes 003c1691
- 00bcda18 ["COPY", "tmp:0:8", ["const:8a8:8"]]
- 00bcda18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcda18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcda18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcdc9c ["COPY", "tmp:0:8", ["const:b28:8"]]
+ 00bcdc9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdc9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdc9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcda18 bytes 08a12291
+ 00bcdc9c bytes 08a12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68930e89aa2ef52c71f253b1d0cc6d99"></a>

### [`00bcda2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda2c.md) → [`00bcdcb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcb0.md) _ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bcdcdc",
      "incomplete_value": true,
      "site": "00bcdcdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda58",
      "incomplete_value": true,
      "site": "00bcda58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8b0:8"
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
      "definition_site": "00bcdcc4",
      "incomplete_value": true,
      "site": "00bcdcc4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda40",
      "incomplete_value": true,
      "site": "00bcda40",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcdcd0",
      "incomplete_value": false,
      "site": "00bcdcd4",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda4c",
      "incomplete_value": false,
      "site": "00bcda50",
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
            "const:ce9:8"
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
      "00bcdcc0",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdcd0",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdcdc",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdcc0",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdcd0",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdcdc",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcda50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda2c.md#insn-00bcda50) · [`00bcda58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda2c.md#insn-00bcda58) · [`00bcda3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda2c.md#insn-00bcda3c)
- 新版 [`00bcdcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcb0.md#insn-00bcdcd4) · [`00bcdcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcb0.md#insn-00bcdcdc) · [`00bcdcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcb0.md#insn-00bcdcc0)

~~~diff
- 00bcda50 ["INT_ADD", "register:40f0:8", ["const:bcda50:8", "const:4:8"]]
- 00bcda50 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcdcd4 ["INT_ADD", "register:40f0:8", ["const:bcdcd4:8", "const:4:8"]]
+ 00bcdcd4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcda50 bytes 58390294
+ 00bcdcd4 bytes 5b390294
- 00bcda58 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcda58 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdcdc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdcdc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcda58 bytes 605a04f9
+ 00bcdcdc bytes 609a05f9
- 00bcda3c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcda3c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdcc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdcc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcda3c bytes 685a44f9
+ 00bcdcc0 bytes 689a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e5f3b2267ac04195cfa895e2092ac2d"></a>

### [`00bcda6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda6c.md) → [`00bcdcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcf0.md) _ZN8firebase4auth11jnilistener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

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
      "definition_site": "00bcdd1c",
      "incomplete_value": true,
      "site": "00bcdd1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda98",
      "incomplete_value": true,
      "site": "00bcda98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8b0:8"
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
      "definition_site": "00bcdd04",
      "incomplete_value": true,
      "site": "00bcdd04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda80",
      "incomplete_value": true,
      "site": "00bcda80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcdd0c",
      "incomplete_value": true,
      "site": "00bcdd14",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcda88",
      "incomplete_value": true,
      "site": "00bcda90",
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
            "const:ce9:8"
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
      "00bcdd00",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd0c",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdd1c",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdd00",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd0c",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdd1c",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcda90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda6c.md#insn-00bcda90) · [`00bcda98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda6c.md#insn-00bcda98) · [`00bcda7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcda6c.md#insn-00bcda7c)
- 新版 [`00bcdd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcf0.md#insn-00bcdd14) · [`00bcdd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcf0.md#insn-00bcdd1c) · [`00bcdd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdcf0.md#insn-00bcdd00)

~~~diff
- 00bcda90 ["INT_ADD", "register:40f0:8", ["const:bcda90:8", "const:4:8"]]
- 00bcda90 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcdd14 ["INT_ADD", "register:40f0:8", ["const:bcdd14:8", "const:4:8"]]
+ 00bcdd14 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcda90 bytes 48390294
+ 00bcdd14 bytes 4b390294
- 00bcda98 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcda98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdd1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdd1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcda98 bytes 605a04f9
+ 00bcdd1c bytes 609a05f9
- 00bcda7c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcda7c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdd00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdd00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcda7c bytes 685a44f9
+ 00bcdd00 bytes 689a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d87fc59d72623154e15086a4a67a7774"></a>

### [`00bcdaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaac.md) → [`00bcdd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd30.md) _ZN8firebase4auth11jnilistener10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bcdd60",
      "incomplete_value": true,
      "site": "00bcdd60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdadc",
      "incomplete_value": true,
      "site": "00bcdadc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8b0:8"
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
      "definition_site": "00bcdd44",
      "incomplete_value": true,
      "site": "00bcdd44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdac0",
      "incomplete_value": true,
      "site": "00bcdac0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcdd50",
      "incomplete_value": false,
      "site": "00bcdd58",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdacc",
      "incomplete_value": false,
      "site": "00bcdad4",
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
            "const:ce9:8"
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
      "00bcdd40",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd50",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdd60",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdd40",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd50",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdd60",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaac.md#insn-00bcdad4) · [`00bcdadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaac.md#insn-00bcdadc) · [`00bcdabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaac.md#insn-00bcdabc)
- 新版 [`00bcdd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd30.md#insn-00bcdd58) · [`00bcdd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd30.md#insn-00bcdd60) · [`00bcdd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd30.md#insn-00bcdd40)

~~~diff
- 00bcdad4 ["INT_ADD", "register:40f0:8", ["const:bcdad4:8", "const:4:8"]]
- 00bcdad4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcdd58 ["INT_ADD", "register:40f0:8", ["const:bcdd58:8", "const:4:8"]]
+ 00bcdd58 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdad4 bytes 37390294
+ 00bcdd58 bytes 3a390294
- 00bcdadc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcdadc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdd60 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdd60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdadc bytes 605a04f9
+ 00bcdd60 bytes 609a05f9
- 00bcdabc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcdabc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdd40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdd40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdabc bytes 685a44f9
+ 00bcdd40 bytes 689a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e381e01b96954100f9ce907f7b34cbba"></a>

### [`00bcdaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaf0.md) → [`00bcdd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd74.md) _ZN8firebase4auth11jnilistener10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcdda4",
      "incomplete_value": true,
      "site": "00bcdda4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdb20",
      "incomplete_value": true,
      "site": "00bcdb20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8b0:8"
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
      "definition_site": "00bcdd88",
      "incomplete_value": true,
      "site": "00bcdd88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdb04",
      "incomplete_value": true,
      "site": "00bcdb04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcdd90",
      "incomplete_value": false,
      "site": "00bcdd9c",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdb0c",
      "incomplete_value": false,
      "site": "00bcdb18",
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
            "const:ce9:8"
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
      "00bcdd84",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd90",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdda4",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdd84",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdd90",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdda4",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaf0.md#insn-00bcdb18) · [`00bcdb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaf0.md#insn-00bcdb20) · [`00bcdb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdaf0.md#insn-00bcdb00)
- 新版 [`00bcdd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd74.md#insn-00bcdd9c) · [`00bcdda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd74.md#insn-00bcdda4) · [`00bcdd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdd74.md#insn-00bcdd84)

~~~diff
- 00bcdb18 ["INT_ADD", "register:40f0:8", ["const:bcdb18:8", "const:4:8"]]
- 00bcdb18 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcdd9c ["INT_ADD", "register:40f0:8", ["const:bcdd9c:8", "const:4:8"]]
+ 00bcdd9c ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdb18 bytes 26390294
+ 00bcdd9c bytes 29390294
- 00bcdb20 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcdb20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdda4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdda4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdb20 bytes 605a04f9
+ 00bcdda4 bytes 609a05f9
- 00bcdb00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8b0:8"]]
- 00bcdb00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdd84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b30:8"]]
+ 00bcdd84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdb00 bytes 685a44f9
+ 00bcdd84 bytes 689a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e92d326474a9eb12f1c4f452bbad6c0c"></a>

### [`00bcdb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdb40.md) → [`00bcddc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcddc4.md) _ZN8firebase4auth11jnilistener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bcde1c",
      "incomplete_value": true,
      "site": "00bcde1c",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdb98",
      "incomplete_value": true,
      "site": "00bcdb98",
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
            "const:8b8:8"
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
      "definition_site": "00bcddf8",
      "incomplete_value": true,
      "site": "00bcde04",
      "value": [
        "LOAD",
        "8",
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
                "const:b30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdb74",
      "incomplete_value": true,
      "site": "00bcdb80",
      "value": [
        "LOAD",
        "8",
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
                "const:8b0:8"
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
      "00bcddd8",
      "READ",
      [
        "storage",
        "011278b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcddf8",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcde1c",
      "WRITE",
      [
        "storage",
        "011278b8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcddd8",
      "READ",
      [
        "storage",
        "01127b38",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcddf8",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcde1c",
      "WRITE",
      [
        "storage",
        "01127b38",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdb40.md#insn-00bcdb80) · [`00bcdb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdb40.md#insn-00bcdb98) · [`00bcdb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdb40.md#insn-00bcdb54)
- 新版 [`00bcde04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcddc4.md#insn-00bcde04) · [`00bcde1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcddc4.md#insn-00bcde1c) · [`00bcddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcddc4.md#insn-00bcddd8)

~~~diff
- 00bcdb80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcdb80 ["INT_ADD", "register:40f0:8", ["const:bcdb80:8", "const:4:8"]]
- 00bcdb80 ["CALLIND", null, ["register:0:8"]]
+ 00bcde04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcde04 ["INT_ADD", "register:40f0:8", ["const:bcde04:8", "const:4:8"]]
+ 00bcde04 ["CALLIND", null, ["register:0:8"]]
- 00bcdb80 bytes 00013fd6
+ 00bcde04 bytes 00013fd6
- 00bcdb98 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bcdb98 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8b8:8"]]
- 00bcdb98 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bcde1c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bcde1c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b38:8"]]
+ 00bcde1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bcdb98 bytes a0e22239
+ 00bcde1c bytes a0e22c39
- 00bcdb54 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8b8:8"]]
- 00bcdb54 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bcdb54 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bcddd8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b38:8"]]
+ 00bcddd8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bcddd8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bcdb54 bytes a8e26239
+ 00bcddd8 bytes a8e26c39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d54c59da27c25f0873d2abac3155f7df"></a>

### [`00bcdbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdbac.md) → [`00bcde30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcde30.md) _ZN8firebase4auth11jnilistener12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bcde6c",
      "incomplete_value": true,
      "site": "00bcde6c",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdbe8",
      "incomplete_value": true,
      "site": "00bcdbe8",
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
            "const:8b8:8"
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
      "definition_site": "00bcde8c",
      "incomplete_value": true,
      "site": "00bcde8c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdc08",
      "incomplete_value": true,
      "site": "00bcdc08",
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
            "const:8b0:8"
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
      "definition_site": "00bcde48",
      "incomplete_value": true,
      "site": "00bcde48",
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
      "definition_site": "00bcdbc4",
      "incomplete_value": true,
      "site": "00bcdbc4",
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
      "00bcde44",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcde50",
      "READ",
      [
        "storage",
        "011278b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcde6c",
      "WRITE",
      [
        "storage",
        "011278b8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bcde44",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcde50",
      "READ",
      [
        "storage",
        "01127b38",
        null,
        "undefined1"
      ]
    ],
    [
      "00bcde6c",
      "WRITE",
      [
        "storage",
        "01127b38",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdbe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdbac.md#insn-00bcdbe8) · [`00bcdc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdbac.md#insn-00bcdc04) · [`00bcdc08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdbac.md#insn-00bcdc08)
- 新版 [`00bcde6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcde30.md#insn-00bcde6c) · [`00bcde88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcde30.md#insn-00bcde88) · [`00bcde8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcde30.md#insn-00bcde8c)

~~~diff
- 00bcdbe8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bcdbe8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bcdbe8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8b8:8"]]
- 00bcdbe8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bcde6c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bcde6c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bcde6c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b38:8"]]
+ 00bcde6c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bcdbe8 bytes bfe22239
+ 00bcde6c bytes bfe22c39
- 00bcdc04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcdc04 ["INT_ADD", "register:40f0:8", ["const:bcdc04:8", "const:4:8"]]
- 00bcdc04 ["CALLIND", null, ["register:0:8"]]
+ 00bcde88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcde88 ["INT_ADD", "register:40f0:8", ["const:bcde88:8", "const:4:8"]]
+ 00bcde88 ["CALLIND", null, ["register:0:8"]]
- 00bcdc04 bytes 00013fd6
+ 00bcde88 bytes 00013fd6
- 00bcdc08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8b0:8"]]
- 00bcdc08 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bcdc08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bcde8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b30:8"]]
+ 00bcde8c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bcde8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bcdc08 bytes 9f5a04f9
+ 00bcde8c bytes 9f9a05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a4b5e66c95e7c4439d91cad8dcadaa0"></a>

### [`00bcdc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc1c.md) → [`00bcdea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdea0.md) _ZN8firebase4auth11jnilistener14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bcdee0",
      "incomplete_value": true,
      "site": "00bcdee0",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdc5c",
      "incomplete_value": true,
      "site": "00bcdc5c",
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
            "const:8b0:8"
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
      "definition_site": "00bcdec4",
      "incomplete_value": false,
      "site": "00bcded8",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdc40",
      "incomplete_value": false,
      "site": "00bcdc54",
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
            "const:ce9:8"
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
      "00bcdeb4",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdec4",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdee0",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdeb4",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdec4",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdee0",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc1c.md#insn-00bcdc54) · [`00bcdc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc1c.md#insn-00bcdc5c) · [`00bcdc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc1c.md#insn-00bcdc30)
- 新版 [`00bcded8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdea0.md#insn-00bcded8) · [`00bcdee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdea0.md#insn-00bcdee0) · [`00bcdeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdea0.md#insn-00bcdeb4)

~~~diff
- 00bcdc54 ["INT_ADD", "register:40f0:8", ["const:bcdc54:8", "const:4:8"]]
- 00bcdc54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcded8 ["INT_ADD", "register:40f0:8", ["const:bcded8:8", "const:4:8"]]
+ 00bcded8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdc54 bytes d7380294
+ 00bcded8 bytes da380294
- 00bcdc5c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8b0:8"]]
- 00bcdc5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdee0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b30:8"]]
+ 00bcdee0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdc5c bytes 805a04f9
+ 00bcdee0 bytes 809a05f9
- 00bcdc30 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8b0:8"]]
- 00bcdc30 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdeb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b30:8"]]
+ 00bcdeb4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdc30 bytes 815a44f9
+ 00bcdeb4 bytes 819a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-756932ecc9de9e9d0e90f2a81cf5e08a"></a>

### [`00bcdc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc8c.md) → [`00bcdf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf10.md) _ZN8firebase4auth11jnilistener11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bcdf2c",
      "incomplete_value": false,
      "site": "00bcdf30",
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
      "definition_site": "00bcdca8",
      "incomplete_value": false,
      "site": "00bcdcac",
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
      "definition_site": "00bcdf3c",
      "incomplete_value": true,
      "site": "00bcdf48",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bcdcb8",
      "incomplete_value": true,
      "site": "00bcdcc4",
      "value": [
        "LOAD",
        "8",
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
      "00bcdf2c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bcdf3c",
      "DATA",
      [
        "storage",
        "011278c0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdf2c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bcdf3c",
      "DATA",
      [
        "storage",
        "01127b40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdcac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc8c.md#insn-00bcdcac) · [`00bcdca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc8c.md#insn-00bcdca8) · [`00bcdcb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdc8c.md#insn-00bcdcb4)
- 新版 [`00bcdf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf10.md#insn-00bcdf30) · [`00bcdf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf10.md#insn-00bcdf2c) · [`00bcdf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf10.md#insn-00bcdf38)

~~~diff
- 00bcdcac ["INT_ADD", "register:40f0:8", ["const:bcdcac:8", "const:4:8"]]
- 00bcdcac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcdf30 ["INT_ADD", "register:40f0:8", ["const:bcdf30:8", "const:4:8"]]
+ 00bcdf30 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcdcac bytes fd380294
+ 00bcdf30 bytes 00390294
- 00bcdca8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bcdca8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdca8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdca8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcdf2c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bcdf2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdf2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdf2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcdca8 bytes 008c1191
+ 00bcdf2c bytes 00600f91
- 00bcdcb4 ["COPY", "tmp:0:8", ["const:8c0:8"]]
- 00bcdcb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdcb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdcb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcdf38 ["COPY", "tmp:0:8", ["const:b40:8"]]
+ 00bcdf38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdf38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdf38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcdcb4 bytes 08012391
+ 00bcdf38 bytes 08012d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6899377d0cbc6f6dd2e56f1f30ebfdf6"></a>

### [`00bcdcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdcc8.md) → [`00bcdf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf4c.md) _ZN8firebase4auth11jnilistener13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bcdf8c",
      "incomplete_value": true,
      "site": "00bcdf8c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdd08",
      "incomplete_value": true,
      "site": "00bcdd08",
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
            "const:8b0:8"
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
      "definition_site": "00bcdf68",
      "incomplete_value": true,
      "site": "00bcdf68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdce4",
      "incomplete_value": true,
      "site": "00bcdce4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bcdf70",
      "incomplete_value": false,
      "site": "00bcdf84",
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
            "const:bca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdcec",
      "incomplete_value": false,
      "site": "00bcdd00",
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
            "const:ce9:8"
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
      "00bcdf60",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf70",
      "PARAM",
      [
        "storage",
        "002b5ce9",
        null,
        "string"
      ]
    ],
    [
      "00bcdf8c",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcdf60",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcdf70",
      "PARAM",
      [
        "storage",
        "002b5bca",
        null,
        "string"
      ]
    ],
    [
      "00bcdf8c",
      "WRITE",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdcc8.md#insn-00bcdd00) · [`00bcdd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdcc8.md#insn-00bcdd08) · [`00bcdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdcc8.md#insn-00bcdcdc)
- 新版 [`00bcdf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf4c.md#insn-00bcdf84) · [`00bcdf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf4c.md#insn-00bcdf8c) · [`00bcdf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdf4c.md#insn-00bcdf60)

~~~diff
- 00bcdd00 ["INT_ADD", "register:40f0:8", ["const:bcdd00:8", "const:4:8"]]
- 00bcdd00 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bcdf84 ["INT_ADD", "register:40f0:8", ["const:bcdf84:8", "const:4:8"]]
+ 00bcdf84 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdd00 bytes ac380294
+ 00bcdf84 bytes af380294
- 00bcdd08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8b0:8"]]
- 00bcdd08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bcdf8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b30:8"]]
+ 00bcdf8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdd08 bytes 805a04f9
+ 00bcdf8c bytes 809a05f9
- 00bcdcdc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8b0:8"]]
- 00bcdcdc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bcdf60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b30:8"]]
+ 00bcdf60 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdcdc bytes 815a44f9
+ 00bcdf60 bytes 819a45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afdaaaec162708e55da36884b90d0e57"></a>

### [`00bcdd38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd38.md) → [`00bcdfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdfbc.md) _ZN8firebase4auth11jnilistener10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bcdfd8",
      "incomplete_value": false,
      "site": "00bcdfdc",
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
      "definition_site": "00bcdd54",
      "incomplete_value": false,
      "site": "00bcdd58",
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
      "00bcdfd8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bcdfe8",
      "DATA",
      [
        "storage",
        "011278d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bcdfd8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bcdfe8",
      "DATA",
      [
        "storage",
        "01127b50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd38.md#insn-00bcdd58) · [`00bcdd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd38.md#insn-00bcdd54) · [`00bcdd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd38.md#insn-00bcdd60)
- 新版 [`00bcdfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdfbc.md#insn-00bcdfdc) · [`00bcdfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdfbc.md#insn-00bcdfd8) · [`00bcdfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdfbc.md#insn-00bcdfe4)

~~~diff
- 00bcdd58 ["INT_ADD", "register:40f0:8", ["const:bcdd58:8", "const:4:8"]]
- 00bcdd58 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcdfdc ["INT_ADD", "register:40f0:8", ["const:bcdfdc:8", "const:4:8"]]
+ 00bcdfdc ["CALL", null, ["callee:00c5c330:8"]]
- 00bcdd58 bytes d2380294
+ 00bcdfdc bytes d5380294
- 00bcdd54 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bcdd54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdd54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdd54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcdfd8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bcdfd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdfd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcdfd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcdd54 bytes 00681891
+ 00bcdfd8 bytes 003c1691
- 00bcdd60 ["COPY", "tmp:0:8", ["const:8d0:8"]]
- 00bcdd60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdd60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdd60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bcdfe4 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 00bcdfe4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdfe4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bcdfe4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcdd60 bytes 08412391
+ 00bcdfe4 bytes 08412d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f472cf7e0035e292fa529115bd8a14b1"></a>

### [`00bcdd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd74.md) → [`00bcdff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdff8.md) _ZN8firebase4auth21jni_id_token_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bce024",
      "incomplete_value": true,
      "site": "00bce024",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdda0",
      "incomplete_value": true,
      "site": "00bcdda0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8d8:8"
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
      "definition_site": "00bce00c",
      "incomplete_value": true,
      "site": "00bce00c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdd88",
      "incomplete_value": true,
      "site": "00bcdd88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce018",
      "incomplete_value": false,
      "site": "00bce01c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdd94",
      "incomplete_value": false,
      "site": "00bcdd98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce008",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce018",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce024",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce008",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce018",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce024",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd74.md#insn-00bcdd98) · [`00bcdda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd74.md#insn-00bcdda0) · [`00bcdd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdd74.md#insn-00bcdd84)
- 新版 [`00bce01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdff8.md#insn-00bce01c) · [`00bce024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdff8.md#insn-00bce024) · [`00bce008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcdff8.md#insn-00bce008)

~~~diff
- 00bcdd98 ["INT_ADD", "register:40f0:8", ["const:bcdd98:8", "const:4:8"]]
- 00bcdd98 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce01c ["INT_ADD", "register:40f0:8", ["const:bce01c:8", "const:4:8"]]
+ 00bce01c ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdd98 bytes 86380294
+ 00bce01c bytes 89380294
- 00bcdda0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcdda0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce024 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdda0 bytes 606e04f9
+ 00bce024 bytes 60ae05f9
- 00bcdd84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcdd84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce008 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce008 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdd84 bytes 686e44f9
+ 00bce008 bytes 68ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbeef66513216e97c75451f3069a3219"></a>

### [`00bcddb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddb4.md) → [`00bce038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce038.md) _ZN8firebase4auth21jni_id_token_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocat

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
      "definition_site": "00bce064",
      "incomplete_value": true,
      "site": "00bce064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdde0",
      "incomplete_value": true,
      "site": "00bcdde0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8d8:8"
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
      "definition_site": "00bce04c",
      "incomplete_value": true,
      "site": "00bce04c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcddc8",
      "incomplete_value": true,
      "site": "00bcddc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce054",
      "incomplete_value": false,
      "site": "00bce05c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcddd0",
      "incomplete_value": false,
      "site": "00bcddd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce048",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce054",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce064",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce048",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce054",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce064",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcddd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddb4.md#insn-00bcddd8) · [`00bcdde0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddb4.md#insn-00bcdde0) · [`00bcddc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddb4.md#insn-00bcddc4)
- 新版 [`00bce05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce038.md#insn-00bce05c) · [`00bce064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce038.md#insn-00bce064) · [`00bce048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce038.md#insn-00bce048)

~~~diff
- 00bcddd8 ["INT_ADD", "register:40f0:8", ["const:bcddd8:8", "const:4:8"]]
- 00bcddd8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce05c ["INT_ADD", "register:40f0:8", ["const:bce05c:8", "const:4:8"]]
+ 00bce05c ["CALL", null, ["callee:00c5c240:8"]]
- 00bcddd8 bytes 76380294
+ 00bce05c bytes 79380294
- 00bcdde0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcdde0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce064 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce064 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdde0 bytes 606e04f9
+ 00bce064 bytes 60ae05f9
- 00bcddc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcddc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce048 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcddc4 bytes 686e44f9
+ 00bce048 bytes 68ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66150f177f14fc820eaac430fce30516"></a>

### [`00bcddf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddf4.md) → [`00bce078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce078.md) _ZN8firebase4auth21jni_id_token_listener10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bce0a8",
      "incomplete_value": true,
      "site": "00bce0a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde24",
      "incomplete_value": true,
      "site": "00bcde24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8d8:8"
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
      "definition_site": "00bce08c",
      "incomplete_value": true,
      "site": "00bce08c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde08",
      "incomplete_value": true,
      "site": "00bcde08",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce098",
      "incomplete_value": false,
      "site": "00bce0a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde14",
      "incomplete_value": false,
      "site": "00bcde1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce088",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce098",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce0a8",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce088",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce098",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce0a8",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcde1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddf4.md#insn-00bcde1c) · [`00bcde24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddf4.md#insn-00bcde24) · [`00bcde04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcddf4.md#insn-00bcde04)
- 新版 [`00bce0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce078.md#insn-00bce0a0) · [`00bce0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce078.md#insn-00bce0a8) · [`00bce088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce078.md#insn-00bce088)

~~~diff
- 00bcde1c ["INT_ADD", "register:40f0:8", ["const:bcde1c:8", "const:4:8"]]
- 00bcde1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce0a0 ["INT_ADD", "register:40f0:8", ["const:bce0a0:8", "const:4:8"]]
+ 00bce0a0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcde1c bytes 65380294
+ 00bce0a0 bytes 68380294
- 00bcde24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcde24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce0a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce0a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcde24 bytes 606e04f9
+ 00bce0a8 bytes 60ae05f9
- 00bcde04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcde04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce088 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce088 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcde04 bytes 686e44f9
+ 00bce088 bytes 68ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f725d924926a2ecf6d291ee3a5b907ea"></a>

### [`00bcde38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde38.md) → [`00bce0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce0bc.md) _ZN8firebase4auth21jni_id_token_listener10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bce0ec",
      "incomplete_value": true,
      "site": "00bce0ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde68",
      "incomplete_value": true,
      "site": "00bcde68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8d8:8"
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
      "definition_site": "00bce0d0",
      "incomplete_value": true,
      "site": "00bce0d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde4c",
      "incomplete_value": true,
      "site": "00bcde4c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce0d8",
      "incomplete_value": false,
      "site": "00bce0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcde54",
      "incomplete_value": false,
      "site": "00bcde60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce0cc",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce0d8",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce0ec",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce0cc",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce0d8",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce0ec",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcde60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde38.md#insn-00bcde60) · [`00bcde68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde38.md#insn-00bcde68) · [`00bcde48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde38.md#insn-00bcde48)
- 新版 [`00bce0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce0bc.md#insn-00bce0e4) · [`00bce0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce0bc.md#insn-00bce0ec) · [`00bce0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce0bc.md#insn-00bce0cc)

~~~diff
- 00bcde60 ["INT_ADD", "register:40f0:8", ["const:bcde60:8", "const:4:8"]]
- 00bcde60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce0e4 ["INT_ADD", "register:40f0:8", ["const:bce0e4:8", "const:4:8"]]
+ 00bce0e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcde60 bytes 54380294
+ 00bce0e4 bytes 57380294
- 00bcde68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcde68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce0ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce0ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcde68 bytes 606e04f9
+ 00bce0ec bytes 60ae05f9
- 00bcde48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
- 00bcde48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce0cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:b58:8"]]
+ 00bce0cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcde48 bytes 686e44f9
+ 00bce0cc bytes 68ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0af199108e12164ffb59e42fd2ec370"></a>

### [`00bcde88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde88.md) → [`00bce10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce10c.md) _ZN8firebase4auth21jni_id_token_listener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bce164",
      "incomplete_value": true,
      "site": "00bce164",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdee0",
      "incomplete_value": true,
      "site": "00bcdee0",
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
            "const:8e0:8"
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
      "definition_site": "00bce140",
      "incomplete_value": true,
      "site": "00bce14c",
      "value": [
        "LOAD",
        "8",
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
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdebc",
      "incomplete_value": true,
      "site": "00bcdec8",
      "value": [
        "LOAD",
        "8",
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
                "const:8d8:8"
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
      "00bce120",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce140",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce164",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bce120",
      "READ",
      [
        "storage",
        "01127b60",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce140",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce164",
      "WRITE",
      [
        "storage",
        "01127b60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde88.md#insn-00bcdec8) · [`00bcdee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde88.md#insn-00bcdee0) · [`00bcde9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcde88.md#insn-00bcde9c)
- 新版 [`00bce14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce10c.md#insn-00bce14c) · [`00bce164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce10c.md#insn-00bce164) · [`00bce120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce10c.md#insn-00bce120)

~~~diff
- 00bcdec8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcdec8 ["INT_ADD", "register:40f0:8", ["const:bcdec8:8", "const:4:8"]]
- 00bcdec8 ["CALLIND", null, ["register:0:8"]]
+ 00bce14c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bce14c ["INT_ADD", "register:40f0:8", ["const:bce14c:8", "const:4:8"]]
+ 00bce14c ["CALLIND", null, ["register:0:8"]]
- 00bcdec8 bytes 00013fd6
+ 00bce14c bytes 00013fd6
- 00bcdee0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bcdee0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8e0:8"]]
- 00bcdee0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bce164 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bce164 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:b60:8"]]
+ 00bce164 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bcdee0 bytes a0822339
+ 00bce164 bytes a0822d39
- 00bcde9c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8e0:8"]]
- 00bcde9c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bcde9c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bce120 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:b60:8"]]
+ 00bce120 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bce120 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bcde9c bytes a8826339
+ 00bce120 bytes a8826d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8319a9d5c84f620f9439d62409fcf02a"></a>

### [`00bcdef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdef4.md) → [`00bce178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce178.md) _ZN8firebase4auth21jni_id_token_listener12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bce1b4",
      "incomplete_value": true,
      "site": "00bce1b4",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdf30",
      "incomplete_value": true,
      "site": "00bcdf30",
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
            "const:8e0:8"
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
      "definition_site": "00bce1d4",
      "incomplete_value": true,
      "site": "00bce1d4",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdf50",
      "incomplete_value": true,
      "site": "00bcdf50",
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
            "const:8d8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce1c4",
      "incomplete_value": true,
      "site": "00bce1d0",
      "value": [
        "LOAD",
        "8",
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
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:b58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdf40",
      "incomplete_value": true,
      "site": "00bcdf4c",
      "value": [
        "LOAD",
        "8",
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
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:8d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bce18c",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce198",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce1b4",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bce18c",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce198",
      "READ",
      [
        "storage",
        "01127b60",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce1b4",
      "WRITE",
      [
        "storage",
        "01127b60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdef4.md#insn-00bcdf30) · [`00bcdf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdef4.md#insn-00bcdf4c) · [`00bcdf50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdef4.md#insn-00bcdf50)
- 新版 [`00bce1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce178.md#insn-00bce1b4) · [`00bce1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce178.md#insn-00bce1d0) · [`00bce1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce178.md#insn-00bce1d4)

~~~diff
- 00bcdf30 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bcdf30 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bcdf30 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8e0:8"]]
- 00bcdf30 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bce1b4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bce1b4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bce1b4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:b60:8"]]
+ 00bce1b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bcdf30 bytes bf822339
+ 00bce1b4 bytes bf822d39
- 00bcdf4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcdf4c ["INT_ADD", "register:40f0:8", ["const:bcdf4c:8", "const:4:8"]]
- 00bcdf4c ["CALLIND", null, ["register:0:8"]]
+ 00bce1d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bce1d0 ["INT_ADD", "register:40f0:8", ["const:bce1d0:8", "const:4:8"]]
+ 00bce1d0 ["CALLIND", null, ["register:0:8"]]
- 00bcdf4c bytes 00013fd6
+ 00bce1d0 bytes 00013fd6
- 00bcdf50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bcdf50 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bcdf50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bce1d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bce1d4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bce1d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bcdf50 bytes 9f6e04f9
+ 00bce1d4 bytes 9fae05f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-293b85622bec120ed2868c1c8ffa5799"></a>

### [`00bcdf64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdf64.md) → [`00bce1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce1e8.md) _ZN8firebase4auth21jni_id_token_listener14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bce228",
      "incomplete_value": true,
      "site": "00bce228",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdfa4",
      "incomplete_value": true,
      "site": "00bcdfa4",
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
            "const:8d8:8"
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
      "definition_site": "00bce204",
      "incomplete_value": true,
      "site": "00bce204",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdf80",
      "incomplete_value": true,
      "site": "00bcdf80",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce20c",
      "incomplete_value": false,
      "site": "00bce220",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcdf88",
      "incomplete_value": false,
      "site": "00bcdf9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce1fc",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce20c",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce228",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce1fc",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce20c",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce228",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdf64.md#insn-00bcdf9c) · [`00bcdfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdf64.md#insn-00bcdfa4) · [`00bcdf78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdf64.md#insn-00bcdf78)
- 新版 [`00bce220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce1e8.md#insn-00bce220) · [`00bce228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce1e8.md#insn-00bce228) · [`00bce1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce1e8.md#insn-00bce1fc)

~~~diff
- 00bcdf9c ["INT_ADD", "register:40f0:8", ["const:bcdf9c:8", "const:4:8"]]
- 00bcdf9c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce220 ["INT_ADD", "register:40f0:8", ["const:bce220:8", "const:4:8"]]
+ 00bce220 ["CALL", null, ["callee:00c5c240:8"]]
- 00bcdf9c bytes 05380294
+ 00bce220 bytes 08380294
- 00bcdfa4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bcdfa4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce228 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bce228 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bcdfa4 bytes 806e04f9
+ 00bce228 bytes 80ae05f9
- 00bcdf78 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bcdf78 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce1fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bce1fc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bcdf78 bytes 816e44f9
+ 00bce1fc bytes 81ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0da14bd24ca281c1f8a708f669360b8d"></a>

### [`00bcdfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdfd4.md) → [`00bce258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce258.md) _ZN8firebase4auth21jni_id_token_listener11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bce274",
      "incomplete_value": false,
      "site": "00bce278",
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
      "definition_site": "00bcdff0",
      "incomplete_value": false,
      "site": "00bcdff4",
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
      "definition_site": "00bce284",
      "incomplete_value": true,
      "site": "00bce290",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bce000",
      "incomplete_value": true,
      "site": "00bce00c",
      "value": [
        "LOAD",
        "8",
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
      "00bce274",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bce284",
      "DATA",
      [
        "storage",
        "011278e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce274",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bce284",
      "DATA",
      [
        "storage",
        "01127b68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcdff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdfd4.md#insn-00bcdff4) · [`00bcdff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdfd4.md#insn-00bcdff0) · [`00bcdffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcdfd4.md#insn-00bcdffc)
- 新版 [`00bce278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce258.md#insn-00bce278) · [`00bce274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce258.md#insn-00bce274) · [`00bce280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce258.md#insn-00bce280)

~~~diff
- 00bcdff4 ["INT_ADD", "register:40f0:8", ["const:bcdff4:8", "const:4:8"]]
- 00bcdff4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bce278 ["INT_ADD", "register:40f0:8", ["const:bce278:8", "const:4:8"]]
+ 00bce278 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcdff4 bytes 2b380294
+ 00bce278 bytes 2e380294
- 00bcdff0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bcdff0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdff0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcdff0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bce274 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bce274 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bce274 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bce274 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcdff0 bytes 008c1191
+ 00bce274 bytes 00600f91
- 00bcdffc ["COPY", "tmp:0:8", ["const:8e8:8"]]
- 00bcdffc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdffc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bcdffc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bce280 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00bce280 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bce280 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bce280 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bcdffc bytes 08a12391
+ 00bce280 bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e06c838c5dcd9cb7cb53d117fec10013"></a>

### [`00bce010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce010.md) → [`00bce294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce294.md) _ZN8firebase4auth21jni_id_token_listener13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bce2d4",
      "incomplete_value": true,
      "site": "00bce2d4",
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
            "const:b58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce050",
      "incomplete_value": true,
      "site": "00bce050",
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
            "const:8d8:8"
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
      "definition_site": "00bce2b0",
      "incomplete_value": true,
      "site": "00bce2b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce02c",
      "incomplete_value": true,
      "site": "00bce02c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00bce2b8",
      "incomplete_value": false,
      "site": "00bce2cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce034",
      "incomplete_value": false,
      "site": "00bce048",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:9fb:8"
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
      "00bce2a8",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce2b8",
      "PARAM",
      [
        "storage",
        "002aa9fb",
        null,
        "string"
      ]
    ],
    [
      "00bce2d4",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce2a8",
      "READ",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce2b8",
      "PARAM",
      [
        "storage",
        "002aa970",
        null,
        "string"
      ]
    ],
    [
      "00bce2d4",
      "WRITE",
      [
        "storage",
        "01127b58",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce010.md#insn-00bce048) · [`00bce050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce010.md#insn-00bce050) · [`00bce024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce010.md#insn-00bce024)
- 新版 [`00bce2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce294.md#insn-00bce2cc) · [`00bce2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce294.md#insn-00bce2d4) · [`00bce2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce294.md#insn-00bce2a8)

~~~diff
- 00bce048 ["INT_ADD", "register:40f0:8", ["const:bce048:8", "const:4:8"]]
- 00bce048 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce2cc ["INT_ADD", "register:40f0:8", ["const:bce2cc:8", "const:4:8"]]
+ 00bce2cc ["CALL", null, ["callee:00c5c240:8"]]
- 00bce048 bytes da370294
+ 00bce2cc bytes dd370294
- 00bce050 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bce050 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce2d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bce2d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bce050 bytes 806e04f9
+ 00bce2d4 bytes 80ae05f9
- 00bce024 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
- 00bce024 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bce2a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b58:8"]]
+ 00bce2a8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bce024 bytes 816e44f9
+ 00bce2a8 bytes 81ae45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e50ba0afe8681707e3df3c697d534ab"></a>

### [`00bce080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce080.md) → [`00bce304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce304.md) _ZN8firebase4auth21jni_id_token_listener10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bce320",
      "incomplete_value": false,
      "site": "00bce324",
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
      "definition_site": "00bce09c",
      "incomplete_value": false,
      "site": "00bce0a0",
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
      "definition_site": "00bce330",
      "incomplete_value": true,
      "site": "00bce33c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bce0ac",
      "incomplete_value": true,
      "site": "00bce0b8",
      "value": [
        "LOAD",
        "8",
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
      "00bce320",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bce330",
      "DATA",
      [
        "storage",
        "011278f8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bce320",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bce330",
      "DATA",
      [
        "storage",
        "01127b78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce080.md#insn-00bce0a0) · [`00bce09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce080.md#insn-00bce09c) · [`00bce0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce080.md#insn-00bce0a8)
- 新版 [`00bce324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce304.md#insn-00bce324) · [`00bce320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce304.md#insn-00bce320) · [`00bce32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce304.md#insn-00bce32c)

~~~diff
- 00bce0a0 ["INT_ADD", "register:40f0:8", ["const:bce0a0:8", "const:4:8"]]
- 00bce0a0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bce324 ["INT_ADD", "register:40f0:8", ["const:bce324:8", "const:4:8"]]
+ 00bce324 ["CALL", null, ["callee:00c5c330:8"]]
- 00bce0a0 bytes 00380294
+ 00bce324 bytes 03380294
- 00bce09c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bce09c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bce09c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bce09c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bce320 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bce320 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bce320 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bce320 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bce09c bytes 00681891
+ 00bce320 bytes 003c1691
- 00bce0a8 ["COPY", "tmp:0:8", ["const:8f8:8"]]
- 00bce0a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bce0a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bce0a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bce32c ["COPY", "tmp:0:8", ["const:b78:8"]]
+ 00bce32c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bce32c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bce32c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bce0a8 bytes 08e12391
+ 00bce32c bytes 08e12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7c242b8f842e0cada458461737935fc"></a>

### [`00bce0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce0bc.md) → [`00bce340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce340.md) _ZN8firebase4auth18CacheAuthMethodIdsEP7_JNIEnvP8_jobjectRKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS5_9allocatorIS8_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ece0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ece0.md) · 呼出先 3件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef70.md) · 呼出先 3件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 81.43% / 新版 81.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 16件, `store_condition` 1件, `store_destination` 6件

アドレスに依存する影響 `branch_value` 3件, `call_argument_candidate` 2件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bce38c",
      "incomplete_value": true,
      "site": "00bce38c",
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
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce108",
      "incomplete_value": true,
      "site": "00bce108",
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
            "const:7e8:8"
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
      "definition_site": "00bce3e4",
      "incomplete_value": true,
      "site": "00bce3e4",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce160",
      "incomplete_value": true,
      "site": "00bce160",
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
            "const:890:8"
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
      "definition_site": "00bce43c",
      "incomplete_value": true,
      "site": "00bce43c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce1b8",
      "incomplete_value": true,
      "site": "00bce1b8",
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
            "const:8b0:8"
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
      "00bce35c",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce370",
      "PARAM",
      [
        "storage",
        "002ac2ad",
        null,
        "string"
      ]
    ],
    [
      "00bce38c",
      "WRITE",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce35c",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce370",
      "PARAM",
      [
        "storage",
        "002ac222",
        null,
        "string"
      ]
    ],
    [
      "00bce38c",
      "WRITE",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce0bc.md#insn-00bce108) · [`00bce12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce0bc.md#insn-00bce12c) · [`00bce158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce0bc.md#insn-00bce158)
- 新版 [`00bce38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce340.md#insn-00bce38c) · [`00bce3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce340.md#insn-00bce3b0) · [`00bce3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce340.md#insn-00bce3dc)

~~~diff
- 00bce108 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:7e8:8"]]
- 00bce108 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bce38c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:a68:8"]]
+ 00bce38c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bce108 bytes c0f603f9
+ 00bce38c bytes c03605f9
- 00bce12c ["INT_ADD", "register:40f0:8", ["const:bce12c:8", "const:4:8"]]
- 00bce12c ["CALL", null, ["callee:00c5c260:8"]]
+ 00bce3b0 ["INT_ADD", "register:40f0:8", ["const:bce3b0:8", "const:4:8"]]
+ 00bce3b0 ["CALL", null, ["callee:00c5c260:8"]]
- 00bce12c bytes a9370294
+ 00bce3b0 bytes ac370294
- 00bce158 ["INT_ADD", "register:40f0:8", ["const:bce158:8", "const:4:8"]]
- 00bce158 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bce3dc ["INT_ADD", "register:40f0:8", ["const:bce3dc:8", "const:4:8"]]
+ 00bce3dc ["CALL", null, ["callee:00c5c240:8"]]
- 00bce158 bytes 96370294
+ 00bce3dc bytes 99370294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff4f3cfdbdf25775f6d6a37b685559ab"></a>

### [`00bce2ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce2ec.md) → [`00bce570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce570.md) _ZN8firebase4auth18ReleaseAuthClassesEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ed00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed00.md) · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00c5ef90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef90.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.88% / 新版 85.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 8件

アドレスに依存する影響 `branch_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bce5ac",
      "incomplete_value": true,
      "site": "00bce5ac",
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
    "old": {
      "definition_site": "00bce328",
      "incomplete_value": true,
      "site": "00bce328",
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
            "const:7f0:8"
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
      "definition_site": "00bce5cc",
      "incomplete_value": true,
      "site": "00bce5cc",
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
    "old": {
      "definition_site": "00bce348",
      "incomplete_value": true,
      "site": "00bce348",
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
            "const:7e8:8"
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
      "definition_site": "00bce5f8",
      "incomplete_value": true,
      "site": "00bce5f8",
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
            "const:b18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce374",
      "incomplete_value": true,
      "site": "00bce374",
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
            "const:898:8"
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
      "00bce584",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce594",
      "READ",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce5ac",
      "WRITE",
      [
        "storage",
        "011277f0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bce584",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce594",
      "READ",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ],
    [
      "00bce5ac",
      "WRITE",
      [
        "storage",
        "01127a70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce2ec.md#insn-00bce328) · [`00bce344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce2ec.md#insn-00bce344) · [`00bce348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce2ec.md#insn-00bce348)
- 新版 [`00bce5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce570.md#insn-00bce5ac) · [`00bce5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce570.md#insn-00bce5c8) · [`00bce5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce570.md#insn-00bce5cc)

~~~diff
- 00bce328 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bce328 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bce328 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:7f0:8"]]
- 00bce328 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bce5ac ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bce5ac ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bce5ac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:a70:8"]]
+ 00bce5ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bce328 bytes bfc21f39
+ 00bce5ac bytes bfc22939
- 00bce344 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bce344 ["INT_ADD", "register:40f0:8", ["const:bce344:8", "const:4:8"]]
- 00bce344 ["CALLIND", null, ["register:0:8"]]
+ 00bce5c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bce5c8 ["INT_ADD", "register:40f0:8", ["const:bce5c8:8", "const:4:8"]]
+ 00bce5c8 ["CALLIND", null, ["register:0:8"]]
- 00bce344 bytes 00013fd6
+ 00bce5c8 bytes 00013fd6
- 00bce348 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7e8:8"]]
- 00bce348 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bce348 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bce5cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 00bce5cc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bce5cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bce348 bytes 9ff603f9
+ 00bce5cc bytes 9f3605f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c39023ab167de74de31364cd8bb2cb1e"></a>

### [`00bce440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce440.md) → [`00bce6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce6c4.md) _ZN8firebase4auth17UpdateCurrentUserEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecd0.md) · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 1件 [`00c5ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef60.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.50% / 新版 97.50%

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
      "definition_site": "00bce6fc",
      "incomplete_value": true,
      "site": "00bce704",
      "value": [
        "LOAD",
        "8",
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
                "const:a80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce478",
      "incomplete_value": true,
      "site": "00bce480",
      "value": [
        "LOAD",
        "8",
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
                "const:800:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce73c",
      "incomplete_value": false,
      "site": "00bce744",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce4b8",
      "incomplete_value": false,
      "site": "00bce4c0",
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
            "const:d04:8"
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
      "00bce6fc",
      "READ",
      [
        "storage",
        "01127800",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce73c",
      "PARAM",
      [
        "storage",
        "002b8d04",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bce6fc",
      "READ",
      [
        "storage",
        "01127a80",
        null,
        "undefined8"
      ]
    ],
    [
      "00bce73c",
      "PARAM",
      [
        "storage",
        "002b8c70",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce440.md#insn-00bce480) · [`00bce4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce440.md#insn-00bce4c0) · [`00bce45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce440.md#insn-00bce45c)
- 新版 [`00bce704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce6c4.md#insn-00bce704) · [`00bce744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce6c4.md#insn-00bce744) · [`00bce6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce6c4.md#insn-00bce6e0)

~~~diff
- 00bce480 ["INT_ADD", "register:40f0:8", ["const:bce480:8", "const:4:8"]]
- 00bce480 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bce704 ["INT_ADD", "register:40f0:8", ["const:bce704:8", "const:4:8"]]
+ 00bce704 ["CALL", null, ["callee:00497ba4:8"]]
- 00bce480 bytes c525e397
+ 00bce704 bytes 2825e397
- 00bce4c0 ["INT_ADD", "register:40f0:8", ["const:bce4c0:8", "const:4:8"]]
- 00bce4c0 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bce744 ["INT_ADD", "register:40f0:8", ["const:bce744:8", "const:4:8"]]
+ 00bce744 ["CALL", null, ["callee:00c5c460:8"]]
- 00bce4c0 bytes 44370294
+ 00bce744 bytes 47370294
- 00bce45c ["INT_ADD", "register:40f0:8", ["const:bce45c:8", "const:4:8"]]
- 00bce45c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bce6e0 ["INT_ADD", "register:40f0:8", ["const:bce6e0:8", "const:4:8"]]
+ 00bce6e0 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bce45c bytes 31370294
+ 00bce6e0 bytes 34370294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6537bef6a264b16700bcbf967eaf0d9e"></a>

### [`00bce4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce4fc.md) → [`00bce780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce780.md) _ZN8firebase4auth14SetEmulatorJniEPNS0_8AuthDataEPKcj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce7c0",
      "incomplete_value": true,
      "site": "00bce7d4",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bce53c",
      "incomplete_value": true,
      "site": "00bce550",
      "value": [
        "LOAD",
        "8",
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
                "const:848:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bce7c0",
      "READ",
      [
        "storage",
        "01127848",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce7c0",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce4fc.md#insn-00bce550) · [`00bce51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce4fc.md#insn-00bce51c) · [`00bce530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce4fc.md#insn-00bce530)
- 新版 [`00bce7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce780.md#insn-00bce7d4) · [`00bce7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce780.md#insn-00bce7a0) · [`00bce7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce780.md#insn-00bce7b4)

~~~diff
- 00bce550 ["INT_ADD", "register:40f0:8", ["const:bce550:8", "const:4:8"]]
- 00bce550 ["CALL", null, ["callee:0057505c:8"]]
+ 00bce7d4 ["INT_ADD", "register:40f0:8", ["const:bce7d4:8", "const:4:8"]]
+ 00bce7d4 ["CALL", null, ["callee:0057505c:8"]]
- 00bce550 bytes bf9ae697
+ 00bce7d4 bytes 229ae697
- 00bce51c ["INT_ADD", "register:40f0:8", ["const:bce51c:8", "const:4:8"]]
- 00bce51c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bce7a0 ["INT_ADD", "register:40f0:8", ["const:bce7a0:8", "const:4:8"]]
+ 00bce7a0 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bce51c bytes 01370294
+ 00bce7a0 bytes 04370294
- 00bce530 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bce530 ["INT_ADD", "register:40f0:8", ["const:bce530:8", "const:4:8"]]
- 00bce530 ["CALLIND", null, ["register:0:8"]]
+ 00bce7b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bce7b4 ["INT_ADD", "register:40f0:8", ["const:bce7b4:8", "const:4:8"]]
+ 00bce7b4 ["CALLIND", null, ["register:0:8"]]
- 00bce530 bytes 00013fd6
+ 00bce7b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2121397415a2a970af7c22f2427d3ecd"></a>

### [`00bce57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce57c.md) → [`00bce800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce800.md) _ZN8firebase4auth13CheckEmulatorEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ecc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecc0.md) · 呼出先 9件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59100.md) [`00c5a940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a940.md)
- 新版 呼出元 1件 [`00c5ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef50.md) · 呼出先 9件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md) [`00c5abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5abd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.68% / 新版 92.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce878",
      "incomplete_value": false,
      "site": "00bce87c",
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
            "const:70e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce5f4",
      "incomplete_value": false,
      "site": "00bce5f8",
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
            "const:799:8"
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
      "definition_site": "00bce8c4",
      "incomplete_value": false,
      "site": "00bce8d0",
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
            "const:105:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce640",
      "incomplete_value": false,
      "site": "00bce64c",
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
            "const:1a8:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce8dc",
      "incomplete_value": true,
      "site": "00bce8f0",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bce658",
      "incomplete_value": true,
      "site": "00bce66c",
      "value": [
        "LOAD",
        "8",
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
                "const:848:8"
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
      "00bce824",
      "PARAM",
      [
        "storage",
        "002baf9d",
        null,
        "string"
      ]
    ],
    [
      "00bce844",
      "PARAM",
      [
        "storage",
        "002bd4e0",
        null,
        null
      ]
    ],
    [
      "00bce878",
      "PARAM",
      [
        "storage",
        "002b1799",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bce824",
      "PARAM",
      [
        "storage",
        "002baefa",
        null,
        "string"
      ]
    ],
    [
      "00bce844",
      "PARAM",
      [
        "storage",
        "002bd44c",
        null,
        null
      ]
    ],
    [
      "00bce878",
      "PARAM",
      [
        "storage",
        "002b170e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce57c.md#insn-00bce5f8) · [`00bce64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce57c.md#insn-00bce64c) · [`00bce66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce57c.md#insn-00bce66c)
- 新版 [`00bce87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce800.md#insn-00bce87c) · [`00bce8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce800.md#insn-00bce8d0) · [`00bce8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce800.md#insn-00bce8f0)

~~~diff
- 00bce5f8 ["INT_ADD", "register:40f0:8", ["const:bce5f8:8", "const:4:8"]]
- 00bce5f8 ["CALL", null, ["callee:00c5abd0:8"]]
+ 00bce87c ["INT_ADD", "register:40f0:8", ["const:bce87c:8", "const:4:8"]]
+ 00bce87c ["CALL", null, ["callee:00c5abd0:8"]]
- 00bce5f8 bytes d2300294
+ 00bce87c bytes d5300294
- 00bce64c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bce64c ["INT_ADD", "register:40f0:8", ["const:bce64c:8", "const:4:8"]]
- 00bce64c ["CALLIND", null, ["register:0:8"]]
+ 00bce8d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bce8d0 ["INT_ADD", "register:40f0:8", ["const:bce8d0:8", "const:4:8"]]
+ 00bce8d0 ["CALLIND", null, ["register:0:8"]]
- 00bce64c bytes 00013fd6
+ 00bce8d0 bytes 00013fd6
- 00bce66c ["INT_ADD", "register:40f0:8", ["const:bce66c:8", "const:4:8"]]
- 00bce66c ["CALL", null, ["callee:0057505c:8"]]
+ 00bce8f0 ["INT_ADD", "register:40f0:8", ["const:bce8f0:8", "const:4:8"]]
+ 00bce8f0 ["CALL", null, ["callee:0057505c:8"]]
- 00bce66c bytes 789ae697
+ 00bce8f0 bytes db99e697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a00a64129c7981f7ee3b5b47c70d6dbb"></a>

### [`00bce6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce6e4.md) → [`00bce968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce968.md) _ZN8firebase4auth18CreatePlatformAuthEPNS_3AppE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea70.md) · 呼出先 21件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5bf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf40.md)
- 新版 呼出元 1件 [`00c5ed00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed00.md) · 呼出先 21件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c1d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bce9ac",
      "incomplete_value": true,
      "site": "00bce9ac",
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
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce728",
      "incomplete_value": true,
      "site": "00bce728",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce9bc",
      "incomplete_value": true,
      "site": "00bce9d0",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bce738",
      "incomplete_value": true,
      "site": "00bce74c",
      "value": [
        "LOAD",
        "8",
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
                "const:7e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bce9c0",
      "incomplete_value": true,
      "site": "00bce9d0",
      "value": [
        "LOAD",
        "8",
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
                "const:a78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce73c",
      "incomplete_value": true,
      "site": "00bce74c",
      "value": [
        "LOAD",
        "8",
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
                "const:7f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bce998",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined4"
      ]
    ],
    [
      "00bce9ac",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined4"
      ]
    ],
    [
      "00bce9bc",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bce998",
      "READ",
      [
        "storage",
        "01127b80",
        null,
        "undefined4"
      ]
    ],
    [
      "00bce9ac",
      "WRITE",
      [
        "storage",
        "01127b80",
        null,
        "undefined4"
      ]
    ],
    [
      "00bce9bc",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce6e4.md#insn-00bce728) · [`00bce74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce6e4.md#insn-00bce74c) · [`00bce70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce6e4.md#insn-00bce70c)
- 新版 [`00bce9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce968.md#insn-00bce9ac) · [`00bce9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce968.md#insn-00bce9d0) · [`00bce990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bce968.md#insn-00bce990)

~~~diff
- 00bce728 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:900:8"]]
- 00bce728 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 00bce9ac ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:b80:8"]]
+ 00bce9ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00bce728 bytes e80209b9
+ 00bce9ac bytes e8820bb9
- 00bce74c ["INT_ADD", "register:40f0:8", ["const:bce74c:8", "const:4:8"]]
- 00bce74c ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bce9d0 ["INT_ADD", "register:40f0:8", ["const:bce9d0:8", "const:4:8"]]
+ 00bce9d0 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bce74c bytes 3d350294
+ 00bce9d0 bytes 40350294
- 00bce70c ["INT_ADD", "register:40f0:8", ["const:bce70c:8", "const:4:8"]]
- 00bce70c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bce990 ["INT_ADD", "register:40f0:8", ["const:bce990:8", "const:4:8"]]
+ 00bce990 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bce70c bytes 85360294
+ 00bce990 bytes 88360294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d11b5c03b6865dbb1de0d3293bd7497"></a>

### [`00bce920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce920.md) → [`00bceba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceba4.md) _ZN8firebase4auth4Auth16InitPlatformAuthEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5eae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eae0.md) · 呼出先 6件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5ecc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecc0.md) [`00c5ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecd0.md)
- 新版 呼出元 1件 [`00c5ed70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed70.md) · 呼出先 6件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef50.md) [`00c5ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcebc8",
      "incomplete_value": true,
      "site": "00bcebd8",
      "value": [
        "LOAD",
        "8",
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
                "const:b30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce944",
      "incomplete_value": true,
      "site": "00bce954",
      "value": [
        "LOAD",
        "8",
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
                "const:8b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcebcc",
      "incomplete_value": true,
      "site": "00bcebd8",
      "value": [
        "LOAD",
        "8",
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
                "const:b40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce948",
      "incomplete_value": true,
      "site": "00bce954",
      "value": [
        "LOAD",
        "8",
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
                "const:8c0:8"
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
      "definition_site": "00bcebe8",
      "incomplete_value": true,
      "site": "00bcebf8",
      "value": [
        "LOAD",
        "8",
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
                "const:aa0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bce964",
      "incomplete_value": true,
      "site": "00bce974",
      "value": [
        "LOAD",
        "8",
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
                "const:820:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcebc8",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcebcc",
      "READ",
      [
        "storage",
        "011278c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcebe8",
      "READ",
      [
        "storage",
        "01127820",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcebc8",
      "READ",
      [
        "storage",
        "01127b30",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcebcc",
      "READ",
      [
        "storage",
        "01127b40",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcebe8",
      "READ",
      [
        "storage",
        "01127aa0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bce954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce920.md#insn-00bce954) · [`00bce974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce920.md#insn-00bce974) · [`00bce9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce920.md#insn-00bce9a0)
- 新版 [`00bcebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceba4.md#insn-00bcebd8) · [`00bcebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceba4.md#insn-00bcebf8) · [`00bcec24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceba4.md#insn-00bcec24)

~~~diff
- 00bce954 ["INT_ADD", "register:40f0:8", ["const:bce954:8", "const:4:8"]]
- 00bce954 ["CALL", null, ["callee:00589a64:8"]]
+ 00bcebd8 ["INT_ADD", "register:40f0:8", ["const:bcebd8:8", "const:4:8"]]
+ 00bcebd8 ["CALL", null, ["callee:00589a64:8"]]
- 00bce954 bytes 40ece697
+ 00bcebd8 bytes a3ebe697
- 00bce974 ["INT_ADD", "register:40f0:8", ["const:bce974:8", "const:4:8"]]
- 00bce974 ["CALL", null, ["callee:0057505c:8"]]
+ 00bcebf8 ["INT_ADD", "register:40f0:8", ["const:bcebf8:8", "const:4:8"]]
+ 00bcebf8 ["CALL", null, ["callee:0057505c:8"]]
- 00bce974 bytes b699e697
+ 00bcebf8 bytes 1999e697
- 00bce9a0 ["INT_ADD", "register:40f0:8", ["const:bce9a0:8", "const:4:8"]]
- 00bce9a0 ["CALL", null, ["callee:00589a64:8"]]
+ 00bcec24 ["INT_ADD", "register:40f0:8", ["const:bcec24:8", "const:4:8"]]
+ 00bcec24 ["CALL", null, ["callee:00589a64:8"]]
- 00bce9a0 bytes 2dece697
+ 00bcec24 bytes 90ebe697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5513eef73262c2b65d14e7f323109496"></a>

### [`00bce9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce9e8.md) → [`00bcec6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcec6c.md) _ZN8firebase4auth4Auth19DestroyPlatformAuthEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5eaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eaf0.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5bfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfa0.md) [`00c5c070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c070.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 1件 [`00c5ed80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed80.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md) [`00c5c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c300.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 91.95% / 新版 91.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bced74",
      "incomplete_value": true,
      "site": "00bced74",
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
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bceaf0",
      "incomplete_value": true,
      "site": "00bceaf0",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcecb8",
      "incomplete_value": true,
      "site": "00bcecc4",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bcea34",
      "incomplete_value": true,
      "site": "00bcea40",
      "value": [
        "LOAD",
        "8",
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
                "const:8c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcecd4",
      "incomplete_value": true,
      "site": "00bcece4",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bcea50",
      "incomplete_value": true,
      "site": "00bcea60",
      "value": [
        "LOAD",
        "8",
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
                "const:828:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcecb8",
      "READ",
      [
        "storage",
        "011278c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcecd4",
      "READ",
      [
        "storage",
        "01127828",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcecf0",
      "READ",
      [
        "storage",
        "011278f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcecb8",
      "READ",
      [
        "storage",
        "01127b48",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcecd4",
      "READ",
      [
        "storage",
        "01127aa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcecf0",
      "READ",
      [
        "storage",
        "01127b70",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcea40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce9e8.md#insn-00bcea40) · [`00bcea60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce9e8.md#insn-00bcea60) · [`00bcea78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bce9e8.md#insn-00bcea78)
- 新版 [`00bcecc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcec6c.md#insn-00bcecc4) · [`00bcece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcec6c.md#insn-00bcece4) · [`00bcecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcec6c.md#insn-00bcecfc)

~~~diff
- 00bcea40 ["INT_ADD", "register:40f0:8", ["const:bcea40:8", "const:4:8"]]
- 00bcea40 ["CALL", null, ["callee:0057505c:8"]]
+ 00bcecc4 ["INT_ADD", "register:40f0:8", ["const:bcecc4:8", "const:4:8"]]
+ 00bcecc4 ["CALL", null, ["callee:0057505c:8"]]
- 00bcea40 bytes 8399e697
+ 00bcecc4 bytes e698e697
- 00bcea60 ["INT_ADD", "register:40f0:8", ["const:bcea60:8", "const:4:8"]]
- 00bcea60 ["CALL", null, ["callee:0057505c:8"]]
+ 00bcece4 ["INT_ADD", "register:40f0:8", ["const:bcece4:8", "const:4:8"]]
+ 00bcece4 ["CALL", null, ["callee:0057505c:8"]]
- 00bcea60 bytes 7b99e697
+ 00bcece4 bytes de98e697
- 00bcea78 ["INT_ADD", "register:40f0:8", ["const:bcea78:8", "const:4:8"]]
- 00bcea78 ["CALL", null, ["callee:0057505c:8"]]
+ 00bcecfc ["INT_ADD", "register:40f0:8", ["const:bcecfc:8", "const:4:8"]]
+ 00bcecfc ["CALL", null, ["callee:0057505c:8"]]
- 00bcea78 bytes 7599e697
+ 00bcecfc bytes d898e697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-572a75f92b049f43e02db8142dc7c1b4"></a>

### [`00bceb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bceb44.md) → [`00bcedc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcedc8.md) _ZN8firebase4auth12LogHeartbeatEPNS0_4AuthE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea30.md) · 呼出先 5件 [`00c5bc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc40.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5cf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf90.md) [`00c5eb20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb20.md)
- 新版 呼出元 1件 [`00c5ecc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecc0.md) · 呼出先 5件 [`00c5bed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bed0.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d220.md) [`00c5edb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcee00",
      "incomplete_value": true,
      "site": "00bcee14",
      "value": [
        "LOAD",
        "8",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bceb7c",
      "incomplete_value": true,
      "site": "00bceb90",
      "value": [
        "LOAD",
        "8",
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
                "const:7e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcee04",
      "incomplete_value": true,
      "site": "00bcee14",
      "value": [
        "LOAD",
        "8",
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
                "const:a78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bceb80",
      "incomplete_value": true,
      "site": "00bceb90",
      "value": [
        "LOAD",
        "8",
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
                "const:7f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcee00",
      "READ",
      [
        "storage",
        "011277e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcee04",
      "READ",
      [
        "storage",
        "011277f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcee00",
      "READ",
      [
        "storage",
        "01127a68",
        null,
        "undefined8"
      ]
    ],
    [
      "00bcee04",
      "READ",
      [
        "storage",
        "01127a78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bceb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bceb44.md#insn-00bceb90) · [`00bceb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bceb44.md#insn-00bceb60) · [`00bceb6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bceb44.md#insn-00bceb6c)
- 新版 [`00bcee14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcedc8.md#insn-00bcee14) · [`00bcede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcedc8.md#insn-00bcede4) · [`00bcedf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcedc8.md#insn-00bcedf0)

~~~diff
- 00bceb90 ["INT_ADD", "register:40f0:8", ["const:bceb90:8", "const:4:8"]]
- 00bceb90 ["CALL", null, ["callee:00c5bed0:8"]]
+ 00bcee14 ["INT_ADD", "register:40f0:8", ["const:bcee14:8", "const:4:8"]]
+ 00bcee14 ["CALL", null, ["callee:00c5bed0:8"]]
- 00bceb90 bytes 2c340294
+ 00bcee14 bytes 2f340294
- 00bceb60 ["INT_ADD", "register:40f0:8", ["const:bceb60:8", "const:4:8"]]
- 00bceb60 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bcede4 ["INT_ADD", "register:40f0:8", ["const:bcede4:8", "const:4:8"]]
+ 00bcede4 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bceb60 bytes 70350294
+ 00bcede4 bytes 73350294
- 00bceb6c ["INT_ADD", "register:40f0:8", ["const:bceb6c:8", "const:4:8"]]
- 00bceb6c ["CALL", null, ["callee:00c5edb0:8"]]
+ 00bcedf0 ["INT_ADD", "register:40f0:8", ["const:bcedf0:8", "const:4:8"]]
+ 00bcedf0 ["CALL", null, ["callee:00c5edb0:8"]]
- 00bceb6c bytes ed3f0294
+ 00bcedf0 bytes f03f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ee74c42106aad0cbd2d501690e74814"></a>

### [`00bcef44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcef44.md) → [`00bcf1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf1c8.md) FUN_00bcf1c8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bcec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcec40.md) · 呼出先 10件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 1件 [`00bceec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceec4.md) · 呼出先 10件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.25% / 新版 99.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcf230",
      "incomplete_value": true,
      "site": "00bcf23c",
      "value": [
        "LOAD",
        "8",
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
                "const:b20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcefac",
      "incomplete_value": true,
      "site": "00bcefb8",
      "value": [
        "LOAD",
        "8",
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
                "const:8a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bcf230",
      "READ",
      [
        "storage",
        "011278a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bcf230",
      "READ",
      [
        "storage",
        "01127b20",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcefb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcef44.md#insn-00bcefb8) · [`00bcef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcef44.md#insn-00bcef88) · [`00bcefa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcef44.md#insn-00bcefa0)
- 新版 [`00bcf23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf1c8.md#insn-00bcf23c) · [`00bcf20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf1c8.md#insn-00bcf20c) · [`00bcf224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf1c8.md#insn-00bcf224)

~~~diff
- 00bcefb8 ["INT_ADD", "register:40f0:8", ["const:bcefb8:8", "const:4:8"]]
- 00bcefb8 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bcf23c ["INT_ADD", "register:40f0:8", ["const:bcf23c:8", "const:4:8"]]
+ 00bcf23c ["CALL", null, ["callee:00497ba4:8"]]
- 00bcefb8 bytes f722e397
+ 00bcf23c bytes 5a22e397
- 00bcef88 ["INT_ADD", "register:40f0:8", ["const:bcef88:8", "const:4:8"]]
- 00bcef88 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bcf20c ["INT_ADD", "register:40f0:8", ["const:bcf20c:8", "const:4:8"]]
+ 00bcf20c ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bcef88 bytes 66340294
+ 00bcf20c bytes 69340294
- 00bcefa0 ["INT_ADD", "register:40f0:8", ["const:bcefa0:8", "const:4:8"]]
- 00bcefa0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcf224 ["INT_ADD", "register:40f0:8", ["const:bcf224:8", "const:4:8"]]
+ 00bcf224 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcefa0 bytes 40340294
+ 00bcf224 bytes 43340294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa4ba94df04d75262eb2fc38a5181f2a"></a>

### [`00bcfb0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb0c.md) → [`00bcfd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfd90.md) _ZN8firebase4auth4Auth18SignInWithProviderEPNS0_21FederatedAuthProviderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5bc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc30.md) · 呼出先 3件 [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5bec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bec0.md) · 呼出先 3件 [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bcfdcc",
      "incomplete_value": false,
      "site": "00bcfdd0",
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
            "const:bb2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcfb48",
      "incomplete_value": false,
      "site": "00bcfb4c",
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
            "const:cd1:8"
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
      "00bcfdcc",
      "PARAM",
      [
        "storage",
        "002b5cd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bcfdcc",
      "PARAM",
      [
        "storage",
        "002b5bb2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcfb4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb0c.md#insn-00bcfb4c) · [`00bcfb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb0c.md#insn-00bcfb48) · [`00bcfb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb0c.md#insn-00bcfb58)
- 新版 [`00bcfdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfd90.md#insn-00bcfdd0) · [`00bcfdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfd90.md#insn-00bcfdcc) · [`00bcfddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfd90.md#insn-00bcfddc)

~~~diff
- 00bcfb4c ["INT_ADD", "register:40f0:8", ["const:bcfb4c:8", "const:4:8"]]
- 00bcfb4c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bcfdd0 ["INT_ADD", "register:40f0:8", ["const:bcfdd0:8", "const:4:8"]]
+ 00bcfdd0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bcfb4c bytes 55310294
+ 00bcfdd0 bytes 58310294
- 00bcfb48 ["COPY", "tmp:0:8", ["const:cd1:8"]]
- 00bcfb48 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bcfb48 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bcfb48 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bcfdcc ["COPY", "tmp:0:8", ["const:bb2:8"]]
+ 00bcfdcc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcfdcc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bcfdcc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bcfb48 bytes 00443391
+ 00bcfdcc bytes 00c82e91
- 00bcfb58 ["INT_ADD", "register:40f0:8", ["const:bcfb58:8", "const:4:8"]]
- 00bcfb58 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcfddc ["INT_ADD", "register:40f0:8", ["const:bcfddc:8", "const:4:8"]]
+ 00bcfddc ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bcfb58 bytes 6e300294
+ 00bcfddc bytes 71300294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68f3b7f3dd696ac1ee6679c8f708bc6b"></a>

### [`00bcfd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md) → [`00bcffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md) _ZN8firebase4auth4Auth26SignInWithEmailAndPasswordEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bd0dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md) [`00bd58bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.30% / 新版 99.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bd00e4",
      "incomplete_value": true,
      "site": "00bd00e4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bcfe60",
      "incomplete_value": true,
      "site": "00bcfe60",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ac0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0050",
      "incomplete_value": true,
      "site": "00bd0068",
      "value": [
        "LOAD",
        "8",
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
                "const:af0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcfdcc",
      "incomplete_value": true,
      "site": "00bcfde4",
      "value": [
        "LOAD",
        "8",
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
                "const:870:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0124",
      "incomplete_value": false,
      "site": "00bd0138",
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
            "const:263:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bcfea0",
      "incomplete_value": false,
      "site": "00bcfeb4",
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
            "const:2ee:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd0050",
      "READ",
      [
        "storage",
        "01127870",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd00e0",
      "READ",
      [
        "storage",
        "00c9cac0",
        null,
        "pointer"
      ]
    ],
    [
      "00bd00e4",
      "DATA",
      [
        "storage",
        "00bd58bc",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd0050",
      "READ",
      [
        "storage",
        "01127af0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd00e0",
      "READ",
      [
        "storage",
        "00c9cd50",
        null,
        "pointer"
      ]
    ],
    [
      "00bd00e4",
      "DATA",
      [
        "storage",
        "00bd5b40",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bcfde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md#insn-00bcfde4) · [`00bcfeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md#insn-00bcfeb4) · [`00bcff1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md#insn-00bcff1c)
- 新版 [`00bd0068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md#insn-00bd0068) · [`00bd0138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md#insn-00bd0138) · [`00bd01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md#insn-00bd01a0)

~~~diff
- 00bcfde4 ["INT_ADD", "register:40f0:8", ["const:bcfde4:8", "const:4:8"]]
- 00bcfde4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd0068 ["INT_ADD", "register:40f0:8", ["const:bd0068:8", "const:4:8"]]
+ 00bd0068 ["CALL", null, ["callee:00497ba4:8"]]
- 00bcfde4 bytes 6c1fe397
+ 00bd0068 bytes cf1ee397
- 00bcfeb4 ["INT_ADD", "register:40f0:8", ["const:bcfeb4:8", "const:4:8"]]
- 00bcfeb4 ["CALL", null, ["callee:00c5eef0:8"]]
+ 00bd0138 ["INT_ADD", "register:40f0:8", ["const:bd0138:8", "const:4:8"]]
+ 00bd0138 ["CALL", null, ["callee:00c5eef0:8"]]
- 00bcfeb4 bytes 6b3b0294
+ 00bd0138 bytes 6e3b0294
- 00bcff1c ["INT_ADD", "register:40f0:8", ["const:bcff1c:8", "const:4:8"]]
- 00bcff1c ["CALL", null, ["callee:00c5c270:8"]]
+ 00bd01a0 ["INT_ADD", "register:40f0:8", ["const:bd01a0:8", "const:4:8"]]
+ 00bd01a0 ["CALL", null, ["callee:00c5c270:8"]]
- 00bcff1c bytes 31300294
+ 00bd01a0 bytes 34300294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4aae473269370f4e65b1dd0d6e00fab"></a>

### [`00bcffa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md) → [`00bd022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md) _ZN8firebase4auth4Auth30CreateUserWithEmailAndPasswordEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bd0dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md) [`00bd58bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd58bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) [`00bd5b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5b40.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.30% / 新版 99.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bd0370",
      "incomplete_value": true,
      "site": "00bd0370",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bd00ec",
      "incomplete_value": true,
      "site": "00bd00ec",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ac0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd02dc",
      "incomplete_value": true,
      "site": "00bd02f4",
      "value": [
        "LOAD",
        "8",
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
                "const:af8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd0058",
      "incomplete_value": true,
      "site": "00bd0070",
      "value": [
        "LOAD",
        "8",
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
                "const:878:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd03b0",
      "incomplete_value": false,
      "site": "00bd03c4",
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
            "const:263:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd012c",
      "incomplete_value": false,
      "site": "00bd0140",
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
            "const:2ee:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd02dc",
      "READ",
      [
        "storage",
        "01127878",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd036c",
      "READ",
      [
        "storage",
        "00c9cac0",
        null,
        "pointer"
      ]
    ],
    [
      "00bd0370",
      "DATA",
      [
        "storage",
        "00bd58bc",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ],
  "added": [
    [
      "00bd02dc",
      "READ",
      [
        "storage",
        "01127af8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd036c",
      "READ",
      [
        "storage",
        "00c9cd50",
        null,
        "pointer"
      ]
    ],
    [
      "00bd0370",
      "DATA",
      [
        "storage",
        "00bd5b40",
        "_ZN8firebase4auth14ReadAuthResultEP8_jobjectPNS0_18FutureCallbackDataINS0_10AuthResultEEEbPv",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd0070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md#insn-00bd0070) · [`00bd0140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md#insn-00bd0140) · [`00bd01a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md#insn-00bd01a8)
- 新版 [`00bd02f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md#insn-00bd02f4) · [`00bd03c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md#insn-00bd03c4) · [`00bd042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md#insn-00bd042c)

~~~diff
- 00bd0070 ["INT_ADD", "register:40f0:8", ["const:bd0070:8", "const:4:8"]]
- 00bd0070 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd02f4 ["INT_ADD", "register:40f0:8", ["const:bd02f4:8", "const:4:8"]]
+ 00bd02f4 ["CALL", null, ["callee:00497ba4:8"]]
- 00bd0070 bytes c91ee397
+ 00bd02f4 bytes 2c1ee397
- 00bd0140 ["INT_ADD", "register:40f0:8", ["const:bd0140:8", "const:4:8"]]
- 00bd0140 ["CALL", null, ["callee:00c5eef0:8"]]
+ 00bd03c4 ["INT_ADD", "register:40f0:8", ["const:bd03c4:8", "const:4:8"]]
+ 00bd03c4 ["CALL", null, ["callee:00c5eef0:8"]]
- 00bd0140 bytes c83a0294
+ 00bd03c4 bytes cb3a0294
- 00bd01a8 ["INT_ADD", "register:40f0:8", ["const:bd01a8:8", "const:4:8"]]
- 00bd01a8 ["CALL", null, ["callee:00c5c270:8"]]
+ 00bd042c ["INT_ADD", "register:40f0:8", ["const:bd042c:8", "const:4:8"]]
+ 00bd042c ["CALL", null, ["callee:00c5c270:8"]]
- 00bd01a8 bytes 8e2f0294
+ 00bd042c bytes 912f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ba9f965073702da11ffa05ab81f95a7"></a>

### [`00bd0540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0540.md) → [`00bd07c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd07c4.md) _ZN8firebase4auth4Auth22SendPasswordResetEmailEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bd1550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.19% / 新版 99.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0864",
      "incomplete_value": true,
      "site": "00bd0878",
      "value": [
        "LOAD",
        "8",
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
                "const:b00:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd05e0",
      "incomplete_value": true,
      "site": "00bd05f4",
      "value": [
        "LOAD",
        "8",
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
                "const:880:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0900",
      "incomplete_value": false,
      "site": "00bd0914",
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
            "const:709:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bd067c",
      "incomplete_value": false,
      "site": "00bd0690",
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
            "const:794:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd093c",
      "incomplete_value": true,
      "site": "00bd094c",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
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
      "definition_site": "00bd06b8",
      "incomplete_value": true,
      "site": "00bd06c8",
      "value": [
        "LOAD",
        "8",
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
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ab8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd0864",
      "READ",
      [
        "storage",
        "01127880",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd0900",
      "PARAM",
      [
        "storage",
        "002b3794",
        null,
        "string"
      ]
    ],
    [
      "00bd093c",
      "READ",
      [
        "storage",
        "00c9cab8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bd0864",
      "READ",
      [
        "storage",
        "01127b00",
        null,
        "undefined8"
      ]
    ],
    [
      "00bd0900",
      "PARAM",
      [
        "storage",
        "002b3709",
        null,
        "string"
      ]
    ],
    [
      "00bd093c",
      "READ",
      [
        "storage",
        "00c9cd48",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd05f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0540.md#insn-00bd05f4) · [`00bd0690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0540.md#insn-00bd0690) · [`00bd06c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0540.md#insn-00bd06c8)
- 新版 [`00bd0878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd07c4.md#insn-00bd0878) · [`00bd0914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd07c4.md#insn-00bd0914) · [`00bd094c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd07c4.md#insn-00bd094c)

~~~diff
- 00bd05f4 ["INT_ADD", "register:40f0:8", ["const:bd05f4:8", "const:4:8"]]
- 00bd05f4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bd0878 ["INT_ADD", "register:40f0:8", ["const:bd0878:8", "const:4:8"]]
+ 00bd0878 ["CALL", null, ["callee:00497ba4:8"]]
- 00bd05f4 bytes 681de397
+ 00bd0878 bytes cb1ce397
- 00bd0690 ["INT_ADD", "register:40f0:8", ["const:bd0690:8", "const:4:8"]]
- 00bd0690 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00bd0914 ["INT_ADD", "register:40f0:8", ["const:bd0914:8", "const:4:8"]]
+ 00bd0914 ["CALL", null, ["callee:00c5c0d0:8"]]
- 00bd0690 bytes ec2d0294
+ 00bd0914 bytes ef2d0294
- 00bd06c8 ["INT_ADD", "register:40f0:8", ["const:bd06c8:8", "const:4:8"]]
- 00bd06c8 ["CALL", null, ["callee:00c5c270:8"]]
+ 00bd094c ["INT_ADD", "register:40f0:8", ["const:bd094c:8", "const:4:8"]]
+ 00bd094c ["CALL", null, ["callee:00c5c270:8"]]
- 00bd06c8 bytes 462e0294
+ 00bd094c bytes 492e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5b1bf0e0bc42cbb34d941899369b1ee"></a>

### [`00bd0890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0890.md) → [`00bd0b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0b14.md) _ZN8firebase4auth4Auth11UseEmulatorENSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bd0b64",
      "incomplete_value": true,
      "site": "00bd0b78",
      "value": [
        "LOAD",
        "8",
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
    "old": {
      "definition_site": "00bd08e0",
      "incomplete_value": true,
      "site": "00bd08f4",
      "value": [
        "LOAD",
        "8",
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
                "const:848:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bd0b64",
      "READ",
      [
        "storage",
        "01127848",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bd0b64",
      "READ",
      [
        "storage",
        "01127ac8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bd08f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0890.md#insn-00bd08f4) · [`00bd08c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0890.md#insn-00bd08c0) · [`00bd08d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0890.md#insn-00bd08d4)
- 新版 [`00bd0b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0b14.md#insn-00bd0b78) · [`00bd0b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0b14.md#insn-00bd0b44) · [`00bd0b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0b14.md#insn-00bd0b58)

~~~diff
- 00bd08f4 ["INT_ADD", "register:40f0:8", ["const:bd08f4:8", "const:4:8"]]
- 00bd08f4 ["CALL", null, ["callee:0057505c:8"]]
+ 00bd0b78 ["INT_ADD", "register:40f0:8", ["const:bd0b78:8", "const:4:8"]]
+ 00bd0b78 ["CALL", null, ["callee:0057505c:8"]]
- 00bd08f4 bytes d691e697
+ 00bd0b78 bytes 3991e697
- 00bd08c0 ["INT_ADD", "register:40f0:8", ["const:bd08c0:8", "const:4:8"]]
- 00bd08c0 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bd0b44 ["INT_ADD", "register:40f0:8", ["const:bd0b44:8", "const:4:8"]]
+ 00bd0b44 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bd08c0 bytes 182e0294
+ 00bd0b44 bytes 1b2e0294
- 00bd08d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd08d4 ["INT_ADD", "register:40f0:8", ["const:bd08d4:8", "const:4:8"]]
- 00bd08d4 ["CALLIND", null, ["register:0:8"]]
+ 00bd0b58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd0b58 ["INT_ADD", "register:40f0:8", ["const:bd0b58:8", "const:4:8"]]
+ 00bd0b58 ["CALLIND", null, ["register:0:8"]]
- 00bd08d4 bytes 00013fd6
+ 00bd0b58 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76b4c5c00e7dcd3bc04fac95721cc857"></a>

### [`00bd09b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd09b4.md) → [`00bd0c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0c38.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth4Auth20FetchProvidersResultEEEvRKNS_12FutureHand

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec70.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ef00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef00.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bd0c9c",
      "incomplete_value": false,
      "site": "00bd0ca0",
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
      "definition_site": "00bd0a18",
      "incomplete_value": false,
      "site": "00bd0a1c",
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
      "00bd0c9c",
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
      "00bd0c9c",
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

- 旧版 [`00bd0a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd09b4.md#insn-00bd0a1c) · [`00bd09e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd09b4.md#insn-00bd09e0) · [`00bd09ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd09b4.md#insn-00bd09ec)
- 新版 [`00bd0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0c38.md#insn-00bd0ca0) · [`00bd0c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0c38.md#insn-00bd0c64) · [`00bd0c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0c38.md#insn-00bd0c70)

~~~diff
- 00bd0a1c ["INT_ADD", "register:40f0:8", ["const:bd0a1c:8", "const:4:8"]]
- 00bd0a1c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd0ca0 ["INT_ADD", "register:40f0:8", ["const:bd0ca0:8", "const:4:8"]]
+ 00bd0ca0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd0a1c bytes a12d0294
+ 00bd0ca0 bytes a42d0294
- 00bd09e0 ["INT_ADD", "register:40f0:8", ["const:bd09e0:8", "const:4:8"]]
- 00bd09e0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd0c64 ["INT_ADD", "register:40f0:8", ["const:bd0c64:8", "const:4:8"]]
+ 00bd0c64 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd09e0 bytes 302c0294
+ 00bd0c64 bytes 332c0294
- 00bd09ec ["INT_ADD", "register:40f0:8", ["const:bd09ec:8", "const:4:8"]]
- 00bd09ec ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd0c70 ["INT_ADD", "register:40f0:8", ["const:bd0c70:8", "const:4:8"]]
+ 00bd0c70 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd09ec bytes 4d2d0294
+ 00bd0c70 bytes 502d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85f96c21d9cb28e57f25273f601b6e3f"></a>

### [`00bd0b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0b90.md) → [`00bd0e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0e14.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth4Auth20FetchProvidersResultEZNS2_14FutureCallbackIS4_EEvP7_JNIEnvP8_jobje

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec40.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eed0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bd0e80",
      "incomplete_value": false,
      "site": "00bd0e84",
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
      "definition_site": "00bd0bfc",
      "incomplete_value": false,
      "site": "00bd0c00",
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
      "00bd0e80",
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
      "00bd0e80",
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

- 旧版 [`00bd0c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0b90.md#insn-00bd0c00) · [`00bd0bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0b90.md#insn-00bd0bc4) · [`00bd0bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0b90.md#insn-00bd0bd0)
- 新版 [`00bd0e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0e14.md#insn-00bd0e84) · [`00bd0e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0e14.md#insn-00bd0e48) · [`00bd0e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0e14.md#insn-00bd0e54)

~~~diff
- 00bd0c00 ["INT_ADD", "register:40f0:8", ["const:bd0c00:8", "const:4:8"]]
- 00bd0c00 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd0e84 ["INT_ADD", "register:40f0:8", ["const:bd0e84:8", "const:4:8"]]
+ 00bd0e84 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd0c00 bytes 282d0294
+ 00bd0e84 bytes 2b2d0294
- 00bd0bc4 ["INT_ADD", "register:40f0:8", ["const:bd0bc4:8", "const:4:8"]]
- 00bd0bc4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd0e48 ["INT_ADD", "register:40f0:8", ["const:bd0e48:8", "const:4:8"]]
+ 00bd0e48 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd0bc4 bytes b72b0294
+ 00bd0e48 bytes ba2b0294
- 00bd0bd0 ["INT_ADD", "register:40f0:8", ["const:bd0bd0:8", "const:4:8"]]
- 00bd0bd0 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd0e54 ["INT_ADD", "register:40f0:8", ["const:bd0e54:8", "const:4:8"]]
+ 00bd0e54 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd0bd0 bytes d42c0294
+ 00bd0e54 bytes d72c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7784322214a82b459398598d1c6582ed"></a>

### [`00bd0ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0ea8.md) → [`00bd112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd112c.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalINS_4auth10AuthResultEZNS2_14FutureCallbackIS3_EEvP7_JNIEnvP8_jobjectNS_4util12Fut

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec30.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5eec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eec0.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bd1198",
      "incomplete_value": false,
      "site": "00bd119c",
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
      "definition_site": "00bd0f14",
      "incomplete_value": false,
      "site": "00bd0f18",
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
      "00bd1198",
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
      "00bd1198",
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

- 旧版 [`00bd0f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0ea8.md#insn-00bd0f18) · [`00bd0edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0ea8.md#insn-00bd0edc) · [`00bd0ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0ea8.md#insn-00bd0ee8)
- 新版 [`00bd119c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd112c.md#insn-00bd119c) · [`00bd1160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd112c.md#insn-00bd1160) · [`00bd116c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd112c.md#insn-00bd116c)

~~~diff
- 00bd0f18 ["INT_ADD", "register:40f0:8", ["const:bd0f18:8", "const:4:8"]]
- 00bd0f18 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd119c ["INT_ADD", "register:40f0:8", ["const:bd119c:8", "const:4:8"]]
+ 00bd119c ["CALL", null, ["callee:00c5c330:8"]]
- 00bd0f18 bytes 622c0294
+ 00bd119c bytes 652c0294
- 00bd0edc ["INT_ADD", "register:40f0:8", ["const:bd0edc:8", "const:4:8"]]
- 00bd0edc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd1160 ["INT_ADD", "register:40f0:8", ["const:bd1160:8", "const:4:8"]]
+ 00bd1160 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd0edc bytes f12a0294
+ 00bd1160 bytes f42a0294
- 00bd0ee8 ["INT_ADD", "register:40f0:8", ["const:bd0ee8:8", "const:4:8"]]
- 00bd0ee8 ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd116c ["INT_ADD", "register:40f0:8", ["const:bd116c:8", "const:4:8"]]
+ 00bd116c ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd0ee8 bytes 0e2c0294
+ 00bd116c bytes 112c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3c7c55684b2e7a9144c6f0e28e7d6cc"></a>

### [`00bd1094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1094.md) → [`00bd1318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1318.md) _ZN8firebase26ReferenceCountedFutureImpl16CompleteInternalIvZNS0_16CompleteInternalINS_4auth4UserEEEvRKNS_12FutureHandleEiPKcEUlPvE_EEvS7_iS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ec80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec80.md) · 呼出先 10件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bed0.md) [`00c5bef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bef0.md) [`00c5bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf00.md)
- 新版 呼出元 1件 [`00c5ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef10.md) · 呼出先 10件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c160.md) [`00c5c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c180.md) [`00c5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c190.md)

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
      "definition_site": "00bd137c",
      "incomplete_value": false,
      "site": "00bd1380",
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
      "definition_site": "00bd10f8",
      "incomplete_value": false,
      "site": "00bd10fc",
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
      "00bd137c",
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
      "00bd137c",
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

- 旧版 [`00bd10fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1094.md#insn-00bd10fc) · [`00bd10c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1094.md#insn-00bd10c0) · [`00bd10cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1094.md#insn-00bd10cc)
- 新版 [`00bd1380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1318.md#insn-00bd1380) · [`00bd1344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1318.md#insn-00bd1344) · [`00bd1350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1318.md#insn-00bd1350)

~~~diff
- 00bd10fc ["INT_ADD", "register:40f0:8", ["const:bd10fc:8", "const:4:8"]]
- 00bd10fc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bd1380 ["INT_ADD", "register:40f0:8", ["const:bd1380:8", "const:4:8"]]
+ 00bd1380 ["CALL", null, ["callee:00c5c330:8"]]
- 00bd10fc bytes e92b0294
+ 00bd1380 bytes ec2b0294
- 00bd10c0 ["INT_ADD", "register:40f0:8", ["const:bd10c0:8", "const:4:8"]]
- 00bd10c0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bd1344 ["INT_ADD", "register:40f0:8", ["const:bd1344:8", "const:4:8"]]
+ 00bd1344 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bd10c0 bytes 782a0294
+ 00bd1344 bytes 7b2a0294
- 00bd10cc ["INT_ADD", "register:40f0:8", ["const:bd10cc:8", "const:4:8"]]
- 00bd10cc ["CALL", null, ["callee:00c5c1b0:8"]]
+ 00bd1350 ["INT_ADD", "register:40f0:8", ["const:bd1350:8", "const:4:8"]]
+ 00bd1350 ["CALL", null, ["callee:00c5c1b0:8"]]
- 00bd10cc bytes 952b0294
+ 00bd1350 bytes 982b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

