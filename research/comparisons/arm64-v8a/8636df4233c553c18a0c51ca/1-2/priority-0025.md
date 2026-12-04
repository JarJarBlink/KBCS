# v16.0.3 → v16.0.4 · 最優先の変更候補 (25)

[一覧の目次](README.md)

<a id="compare-83dbc726621e2a3ab10ab5dafe0b271c"></a>

### [`005e5c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e5/005e5c0c.md) → [`005e5c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5c1c.md) FUN_005e5c1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00b29fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29fe4.md) · 呼出先 14件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00487c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c7c.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00487ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487ee0.md) [`00488180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00488/00488180.md)
- 新版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487ef0.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e5c5c",
      "incomplete_value": true,
      "site": "005e5c68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e5c4c",
      "incomplete_value": true,
      "site": "005e5c58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e5c90",
      "incomplete_value": true,
      "site": "005e5ca0",
      "value": [
        "LOAD",
        "16",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:4ef:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e5c80",
      "incomplete_value": true,
      "site": "005e5c90",
      "value": [
        "LOAD",
        "16",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:592:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e5ca4",
      "incomplete_value": true,
      "site": "005e5ca4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e5c94",
      "incomplete_value": true,
      "site": "005e5c94",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e5c68",
      "DATA",
      [
        "storage",
        "00c65dd8",
        null,
        "undefined *"
      ]
    ],
    [
      "005e5c90",
      "READ",
      [
        "storage",
        "002ba592",
        null,
        "string"
      ]
    ],
    [
      "005e5c94",
      "READ",
      [
        "storage",
        "002ba5a1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e5c68",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "005e5c90",
      "READ",
      [
        "storage",
        "002ba4ef",
        null,
        "string"
      ]
    ],
    [
      "005e5c94",
      "READ",
      [
        "storage",
        "002ba4fe",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e5c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e5/005e5c0c.md#insn-005e5c48) · [`005e5c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e5/005e5c0c.md#insn-005e5c40) · [`005e5c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e5/005e5c0c.md#insn-005e5c4c)
- 新版 [`005e5c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5c1c.md#insn-005e5c58) · [`005e5c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5c1c.md#insn-005e5c50) · [`005e5c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e5/005e5c1c.md#insn-005e5c5c)

~~~diff
- 005e5c48 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 005e5c58 ["COPY", "register:4040:8", ["const:c66000:8"]]
- 005e5c48 bytes 08340090
+ 005e5c58 bytes 083400b0
- 005e5c40 ["INT_ADD", "register:40f0:8", ["const:5e5c40:8", "const:4:8"]]
- 005e5c40 ["CALL", null, ["callee:00488190:8"]]
+ 005e5c50 ["INT_ADD", "register:40f0:8", ["const:5e5c50:8", "const:4:8"]]
+ 005e5c50 ["CALL", null, ["callee:00488190:8"]]
- 005e5c40 bytes 5089fa97
+ 005e5c50 bytes 5089fa97
- 005e5c4c ["COPY", "tmp:0:8", ["const:dd8:8"]]
- 005e5c4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005e5c4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005e5c4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005e5c5c ["COPY", "tmp:0:8", ["const:68:8"]]
+ 005e5c5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005e5c5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005e5c5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005e5c4c bytes 08613791
+ 005e5c5c bytes 08a10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fbf16d4954caf96ff6df3d446be96a2"></a>

### [`005e6e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e6e18.md) → [`005e6e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e6/005e6e28.md) _INIT_70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.01% / 新版 87.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e6e64",
      "incomplete_value": true,
      "site": "005e6e80",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e6e54",
      "incomplete_value": true,
      "site": "005e6e70",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:35:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e6ea8",
      "incomplete_value": true,
      "site": "005e6ec4",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e6e98",
      "incomplete_value": true,
      "site": "005e6eb4",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:e3d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e6ec8",
      "incomplete_value": true,
      "site": "005e6ee0",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e6eb8",
      "incomplete_value": true,
      "site": "005e6ed0",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e6e64",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005e6e88",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005e6ea8",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e6e64",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005e6e88",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005e6ea8",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e6e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e6e18.md#insn-005e6e44) · [`005e6e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e6e18.md#insn-005e6e4c) · [`005e6e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e6e18.md#insn-005e6e50)
- 新版 [`005e6e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e6/005e6e28.md#insn-005e6e54) · [`005e6e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e6/005e6e28.md#insn-005e6e60)

~~~diff
- 005e6e44 ["COPY", "tmp:0:8", ["const:9f0:8"]]
- 005e6e44 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005e6e44 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005e6e44 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005e6e54 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 005e6e54 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005e6e54 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005e6e54 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005e6e44 bytes 73c22791
+ 005e6e54 bytes 73c23191
- 005e6e4c ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005e6e4c bytes 89e6ffd0
- 005e6e50 ["COPY", "tmp:0:8", ["const:35:8"]]
- 005e6e50 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005e6e50 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005e6e50 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005e6e60 ["COPY", "tmp:0:8", ["const:fa1:8"]]
+ 005e6e60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005e6e60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005e6e60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005e6e50 bytes 29d50091
+ 005e6e60 bytes 29853e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1efb3281d7105f12f3c764dc5abab99b"></a>

### [`005e7480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7480.md) → [`005e7490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7490.md) _INIT_71

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.53% / 新版 91.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005e76b0",
      "incomplete_value": false,
      "site": "005e76c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e76a0",
      "incomplete_value": false,
      "site": "005e76b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1d0:8"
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
      "definition_site": "005e76b8",
      "incomplete_value": false,
      "site": "005e76c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e76a8",
      "incomplete_value": false,
      "site": "005e76b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:a08:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005e76c0",
      "incomplete_value": false,
      "site": "005e76c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e76b0",
      "incomplete_value": false,
      "site": "005e76b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "005e74cc",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005e74f0",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005e7510",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e74cc",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005e74f0",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005e7510",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e76b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7480.md#insn-005e76b4) · [`005e74ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7480.md#insn-005e74ac) · [`005e74b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7480.md#insn-005e74b4)
- 新版 [`005e76c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7490.md#insn-005e76c4) · [`005e74bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7490.md#insn-005e74bc)

~~~diff
- 005e76b4 ["INT_ADD", "register:40f0:8", ["const:5e76b4:8", "const:4:8"]]
- 005e76b4 ["CALL", null, ["callee:00c59160:8"]]
+ 005e76c4 ["INT_ADD", "register:40f0:8", ["const:5e76c4:8", "const:4:8"]]
+ 005e76c4 ["CALL", null, ["callee:00c59160:8"]]
- 005e76b4 bytes 07c61994
+ 005e76c4 bytes a7c61994
- 005e74ac ["COPY", "tmp:0:8", ["const:a08:8"]]
- 005e74ac ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005e74ac ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005e74ac ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005e74bc ["COPY", "tmp:0:8", ["const:c88:8"]]
+ 005e74bc ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005e74bc ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005e74bc ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005e74ac bytes 73222891
+ 005e74bc bytes 73223291
- 005e74b4 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005e74b4 bytes 89e6ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-790f618f486b7fce117c8b5d0f9fa732"></a>

### [`005e8088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8088.md) → [`005e8098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8098.md) FUN_005e8098

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 6件 [`005e7fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7fc0.md) [`005e8030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8030.md) [`005e8450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8450.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00a53028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a53/00a53028.md) · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005e1f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1f08.md) [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`009375c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00937/009375c4.md)
- 新版 呼出元 6件 [`005e7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7fd0.md) [`005e8040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8040.md) [`005e8460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8460.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00a532ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a53/00a532ac.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005e1f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1f18.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0093792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e8140",
      "incomplete_value": true,
      "site": "005e8160",
      "value": [
        "LOAD",
        "16",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:e14:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e8130",
      "incomplete_value": true,
      "site": "005e8150",
      "value": [
        "LOAD",
        "16",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:e9f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e8140",
      "incomplete_value": true,
      "site": "005e8160",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "005e8130",
      "incomplete_value": true,
      "site": "005e8150",
      "value": [
        "LOAD",
        "16",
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
              [
                "leaf",
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e8140",
      "READ",
      [
        "storage",
        "002b1e9f",
        null,
        "string"
      ]
    ],
    [
      "005e8140",
      "READ",
      [
        "storage",
        "002b1eaf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e8140",
      "READ",
      [
        "storage",
        "002b1e14",
        null,
        "string"
      ]
    ],
    [
      "005e8140",
      "READ",
      [
        "storage",
        "002b1e24",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e80c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8088.md#insn-005e80c0) · [`005e80c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8088.md#insn-005e80c4) · [`005e80cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8088.md#insn-005e80cc)
- 新版 [`005e80d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8098.md#insn-005e80d0) · [`005e80d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8098.md#insn-005e80d4) · [`005e80dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8098.md#insn-005e80dc)

~~~diff
- 005e80c0 ["INT_ADD", "register:40f0:8", ["const:5e80c0:8", "const:4:8"]]
- 005e80c0 ["CALL", null, ["callee:005e1f18:8"]]
+ 005e80d0 ["INT_ADD", "register:40f0:8", ["const:5e80d0:8", "const:4:8"]]
+ 005e80d0 ["CALL", null, ["callee:005e1f18:8"]]
- 005e80c0 bytes 92e7ff97
+ 005e80d0 bytes 92e7ff97
- 005e80c4 ["INT_ADD", "register:40f0:8", ["const:5e80c4:8", "const:4:8"]]
- 005e80c4 ["CALL", null, ["callee:00664bc0:8"]]
+ 005e80d4 ["INT_ADD", "register:40f0:8", ["const:5e80d4:8", "const:4:8"]]
+ 005e80d4 ["CALL", null, ["callee:00664bc0:8"]]
- 005e80c4 bytes bbf20194
+ 005e80d4 bytes bbf20194
- 005e80cc ["INT_ADD", "register:40f0:8", ["const:5e80cc:8", "const:4:8"]]
- 005e80cc ["CALL", null, ["callee:00c59280:8"]]
+ 005e80dc ["INT_ADD", "register:40f0:8", ["const:5e80dc:8", "const:4:8"]]
+ 005e80dc ["CALL", null, ["callee:00c59280:8"]]
- 005e80cc bytes c9c31994
+ 005e80dc bytes 69c41994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-799febadb95bed51ccdcf3481421187c"></a>

### [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md) → [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) FUN_005e8598

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 37件 [`005e7864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7864.md) [`005e7a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7a90.md) [`005e7d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7d30.md) [`005e7da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7da8.md) [`006bf164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bf164.md) · 呼出先 6件 [`0046de60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59440.md) [`00c59450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59450.md)
- 新版 呼出元 37件 [`005e7874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7874.md) [`005e7aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7aa0.md) [`005e7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7d40.md) [`005e7db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7db8.md) [`006bf170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bf170.md) · 呼出先 6件 [`0046de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596d0.md) [`00c596e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e85e0",
      "incomplete_value": true,
      "site": "005e85e0",
      "value": [
        "LOAD",
        "8",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:e04:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e85d0",
      "incomplete_value": true,
      "site": "005e85d0",
      "value": [
        "LOAD",
        "8",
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
                "const:2b8000:8"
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
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e85c0",
      "READ",
      [
        "storage",
        "002b8e98",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e85c0",
      "READ",
      [
        "storage",
        "002b8e04",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e85e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md#insn-005e85e0) · [`005e85a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md#insn-005e85a8) · [`005e85f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md#insn-005e85f0)
- 新版 [`005e85f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md#insn-005e85f0) · [`005e85b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md#insn-005e85b8) · [`005e8600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md#insn-005e8600)

~~~diff
- 005e85e0 ["INT_ADD", "register:40f0:8", ["const:5e85e0:8", "const:4:8"]]
- 005e85e0 ["CALL", null, ["callee:00c596d0:8"]]
+ 005e85f0 ["INT_ADD", "register:40f0:8", ["const:5e85f0:8", "const:4:8"]]
+ 005e85f0 ["CALL", null, ["callee:00c596d0:8"]]
- 005e85e0 bytes 98c31994
+ 005e85f0 bytes 38c41994
- 005e85a8 ["COPY", "tmp:0:8", ["const:e98:8"]]
- 005e85a8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005e85a8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005e85a8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005e85b8 ["COPY", "tmp:0:8", ["const:e04:8"]]
+ 005e85b8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005e85b8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005e85b8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005e85a8 bytes 4a613a91
+ 005e85b8 bytes 4a113891
- 005e85f0 ["INT_ADD", "register:40f0:8", ["const:5e85f0:8", "const:4:8"]]
- 005e85f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005e8600 ["INT_ADD", "register:40f0:8", ["const:5e8600:8", "const:4:8"]]
+ 005e8600 ["CALL", null, ["callee:00c591e0:8"]]
- 005e85f0 bytes 58c21994
+ 005e8600 bytes f8c21994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee8d76f7f5447167a6327ebf2f27ca30"></a>

### [`005e873c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e873c.md) → [`005e874c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e874c.md) _INIT_72

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.96% / 新版 90.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e87ac",
      "incomplete_value": true,
      "site": "005e87c8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e879c",
      "incomplete_value": true,
      "site": "005e87b8",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:48:8"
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
      "definition_site": "005e896c",
      "incomplete_value": true,
      "site": "005e8980",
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
    "old": {
      "definition_site": "005e895c",
      "incomplete_value": true,
      "site": "005e8970",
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
            "const:1d0:8"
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
      "definition_site": "005e8974",
      "incomplete_value": false,
      "site": "005e8980",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e8964",
      "incomplete_value": false,
      "site": "005e8970",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:a20:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e8788",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005e87ac",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005e87cc",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005e8788",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005e87ac",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005e87cc",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e8970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e873c.md#insn-005e8970) · [`005e8768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e873c.md#insn-005e8768) · [`005e8770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e873c.md#insn-005e8770)
- 新版 [`005e8980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e874c.md#insn-005e8980) · [`005e8778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e874c.md#insn-005e8778)

~~~diff
- 005e8970 ["INT_ADD", "register:40f0:8", ["const:5e8970:8", "const:4:8"]]
- 005e8970 ["CALL", null, ["callee:00c59160:8"]]
+ 005e8980 ["INT_ADD", "register:40f0:8", ["const:5e8980:8", "const:4:8"]]
+ 005e8980 ["CALL", null, ["callee:00c59160:8"]]
- 005e8970 bytes 58c11994
+ 005e8980 bytes f8c11994
- 005e8768 ["COPY", "tmp:0:8", ["const:a20:8"]]
- 005e8768 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005e8768 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005e8768 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005e8778 ["COPY", "tmp:0:8", ["const:ca0:8"]]
+ 005e8778 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005e8778 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005e8778 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005e8768 bytes 73822891
+ 005e8778 bytes 73823291
- 005e8770 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005e8770 bytes 89e6ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0199d6381c483604bcd653adc84b3b12"></a>

### [`005e98e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md) → [`005e98f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md) FUN_005e98f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005e94c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e94c4.md) [`005e98e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md) · 呼出先 43件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) [`0046ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ecd0.md)
- 新版 呼出元 2件 [`005e94d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e94d4.md) [`005e98f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md) · 呼出先 43件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046ece0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ece0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 98.09% / 新版 98.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件, `store_condition` 2件, `store_destination` 1件, `store_value` 8件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005e9934",
      "incomplete_value": false,
      "site": "005e993c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e9924",
      "incomplete_value": false,
      "site": "005e992c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005e9960",
      "incomplete_value": true,
      "site": "005e9960",
      "value": [
        "LOAD",
        "8",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:ad8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005e9950",
      "incomplete_value": true,
      "site": "005e9950",
      "value": [
        "LOAD",
        "8",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:b63:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ea0a4",
      "incomplete_value": true,
      "site": "005ea0b0",
      "value": [
        "LOAD",
        "8",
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
                "register:4050:8"
              ],
              [
                "leaf",
                "const:991:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ea094",
      "incomplete_value": true,
      "site": "005ea0a0",
      "value": [
        "LOAD",
        "8",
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
                "register:4050:8"
              ],
              [
                "leaf",
                "const:a1c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 68,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005e993c",
      "DATA",
      [
        "storage",
        "00c65dd8",
        null,
        "undefined *"
      ]
    ],
    [
      "005e9954",
      "READ",
      [
        "storage",
        "002aeb63",
        null,
        "string"
      ]
    ],
    [
      "005e9b44",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005e993c",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "005e9954",
      "READ",
      [
        "storage",
        "002aead8",
        null,
        "string"
      ]
    ],
    [
      "005e9b44",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005e991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md#insn-005e991c) · [`005e9940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md#insn-005e9940) · [`005e9b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md#insn-005e9b28)
- 新版 [`005e992c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md#insn-005e992c) · [`005e9950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md#insn-005e9950) · [`005e9b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md#insn-005e9b38)

~~~diff
- 005e991c ["INT_ADD", "register:40f0:8", ["const:5e991c:8", "const:4:8"]]
- 005e991c ["CALL", null, ["callee:00488190:8"]]
+ 005e992c ["INT_ADD", "register:40f0:8", ["const:5e992c:8", "const:4:8"]]
+ 005e992c ["CALL", null, ["callee:00488190:8"]]
- 005e991c bytes 197afa97
+ 005e992c bytes 197afa97
- 005e9940 ["COPY", "tmp:0:8", ["const:b63:8"]]
- 005e9940 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005e9940 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005e9940 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005e9950 ["COPY", "tmp:0:8", ["const:ad8:8"]]
+ 005e9950 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005e9950 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005e9950 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005e9940 bytes 088d2d91
+ 005e9950 bytes 08612b91
- 005e9b28 ["INT_ADD", "register:40f0:8", ["const:5e9b28:8", "const:4:8"]]
- 005e9b28 ["CALL", null, ["callee:00c591e0:8"]]
+ 005e9b38 ["INT_ADD", "register:40f0:8", ["const:5e9b38:8", "const:4:8"]]
+ 005e9b38 ["CALL", null, ["callee:00c591e0:8"]]
- 005e9b28 bytes 0abd1994
+ 005e9b38 bytes aabd1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90f07826faaa536db43b94181163d3ee"></a>

### [`005ef99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md) → [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) FUN_005ef9ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 34件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`00468520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468520.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 34件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468530.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.25% / 新版 99.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005ef9f4",
      "incomplete_value": true,
      "site": "005ef9f4",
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
      "definition_site": "005ef9e4",
      "incomplete_value": true,
      "site": "005ef9e4",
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
      "definition_site": "005ef9fc",
      "incomplete_value": false,
      "site": "005efa0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ef9ec",
      "incomplete_value": false,
      "site": "005ef9fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:ef8:8"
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
      "definition_site": "005efa04",
      "incomplete_value": false,
      "site": "005efa0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ef9f4",
      "incomplete_value": false,
      "site": "005ef9fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:a18:8"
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
      "005ef9e4",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ],
    [
      "005ef9fc",
      "PARAM",
      [
        "storage",
        "00c66ef8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005efa04",
      "PARAM",
      [
        "storage",
        "00c72a18",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005ef9e4",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "005ef9fc",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005efa04",
      "PARAM",
      [
        "storage",
        "00c72ca8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ef9d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md#insn-005ef9d4) · [`005ef9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md#insn-005ef9ec) · [`005ef9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md#insn-005ef9f4)
- 新版 [`005ef9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md#insn-005ef9e4) · [`005ef9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md#insn-005ef9fc) · [`005efa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md#insn-005efa04)

~~~diff
- 005ef9d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a38:8"]]
- 005ef9d4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 005ef9e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
+ 005ef9e4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005ef9d4 bytes 001d45f9
+ 005ef9e4 bytes 005d46f9
- 005ef9ec ["COPY", "tmp:0:8", ["const:ef8:8"]]
- 005ef9ec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005ef9ec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005ef9ec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005ef9fc ["COPY", "tmp:0:8", ["const:188:8"]]
+ 005ef9fc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005ef9fc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005ef9fc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005ef9ec bytes 21e03b91
+ 005ef9fc bytes 21200691
- 005ef9f4 ["COPY", "tmp:0:8", ["const:a18:8"]]
- 005ef9f4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005ef9f4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005ef9f4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005efa04 ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 005efa04 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005efa04 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005efa04 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005ef9f4 bytes 42602891
+ 005efa04 bytes 42a03291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-529f426a038ff602f51e0f807e578713"></a>

### [`005f0344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0344.md) → [`005f0354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0354.md) FUN_005f0354

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005e98e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e98e4.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`005e98f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e98f4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "005f0360",
      "incomplete_value": false,
      "site": "005f0364",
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
      "definition_site": "005f0350",
      "incomplete_value": false,
      "site": "005f0354",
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
      "005f0360",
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
      "005f0360",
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

- 旧版 [`005f0354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0344.md#insn-005f0354) · [`005f034c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0344.md#insn-005f034c) · [`005f0350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0344.md#insn-005f0350)
- 新版 [`005f0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0354.md#insn-005f0364) · [`005f035c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0354.md#insn-005f035c) · [`005f0360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0354.md#insn-005f0360)

~~~diff
- 005f0354 ["INT_ADD", "register:40f0:8", ["const:5f0354:8", "const:4:8"]]
- 005f0354 ["CALL", null, ["callee:00442ca0:8"]]
+ 005f0364 ["INT_ADD", "register:40f0:8", ["const:5f0364:8", "const:4:8"]]
+ 005f0364 ["CALL", null, ["callee:00442ca0:8"]]
- 005f0354 bytes 4f4af997
+ 005f0364 bytes 4f4af997
- 005f034c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005f035c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005f034c bytes 40e6ff90
+ 005f035c bytes 20e6fff0
- 005f0350 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005f0350 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f0350 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f0350 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f0360 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005f0360 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f0360 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f0360 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f0350 bytes 006c0191
+ 005f0360 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89aefc4abc3f81344c51d3922ce73559"></a>

### [`005f0588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0588.md) → [`005f0598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0598.md) FUN_005f0598

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005f0358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0358.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`005f0368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0368.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005f05a4",
      "incomplete_value": false,
      "site": "005f05a8",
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
      "definition_site": "005f0594",
      "incomplete_value": false,
      "site": "005f0598",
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
      "005f05a4",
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
      "005f05a4",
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

- 旧版 [`005f0598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0588.md#insn-005f0598) · [`005f0590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0588.md#insn-005f0590) · [`005f0594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0588.md#insn-005f0594)
- 新版 [`005f05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0598.md#insn-005f05a8) · [`005f05a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0598.md#insn-005f05a0) · [`005f05a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0598.md#insn-005f05a4)

~~~diff
- 005f0598 ["INT_ADD", "register:40f0:8", ["const:5f0598:8", "const:4:8"]]
- 005f0598 ["CALL", null, ["callee:0043bae8:8"]]
+ 005f05a8 ["INT_ADD", "register:40f0:8", ["const:5f05a8:8", "const:4:8"]]
+ 005f05a8 ["CALL", null, ["callee:0043bae8:8"]]
- 005f0598 bytes 502df997
+ 005f05a8 bytes 502df997
- 005f0590 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005f05a0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005f0590 bytes 40e6ff90
+ 005f05a0 bytes 20e6fff0
- 005f0594 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005f0594 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f0594 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f0594 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f05a4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005f05a4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f05a4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f05a4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f0594 bytes 006c0191
+ 005f05a4 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f1ff3fb9509ab394a6663c1a0661896"></a>

### [`005f059c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f059c.md) → [`005f05ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f05ac.md) FUN_005f05ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`005e94c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e9/005e94c4.md) [`005ec664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ec/005ec664.md) [`005ede6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ed/005ede6c.md) [`005ee9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ee/005ee9c0.md) [`005ef99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ef/005ef99c.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 5件 [`005e94d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e9/005e94d4.md) [`005ec674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ec/005ec674.md) [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "005f05b8",
      "incomplete_value": false,
      "site": "005f05bc",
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
      "definition_site": "005f05a8",
      "incomplete_value": false,
      "site": "005f05ac",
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
      "005f05b8",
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
      "005f05b8",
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

- 旧版 [`005f05ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f059c.md#insn-005f05ac) · [`005f05a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f059c.md#insn-005f05a4) · [`005f05a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f059c.md#insn-005f05a8)
- 新版 [`005f05bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f05ac.md#insn-005f05bc) · [`005f05b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f05ac.md#insn-005f05b4) · [`005f05b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f05ac.md#insn-005f05b8)

~~~diff
- 005f05ac ["INT_ADD", "register:40f0:8", ["const:5f05ac:8", "const:4:8"]]
- 005f05ac ["CALL", null, ["callee:00442ca0:8"]]
+ 005f05bc ["INT_ADD", "register:40f0:8", ["const:5f05bc:8", "const:4:8"]]
+ 005f05bc ["CALL", null, ["callee:00442ca0:8"]]
- 005f05ac bytes b949f997
+ 005f05bc bytes b949f997
- 005f05a4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005f05b4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005f05a4 bytes 40e6ff90
+ 005f05b4 bytes 20e6fff0
- 005f05a8 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005f05a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f05a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f05a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f05b8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005f05b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f05b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f05b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f05a8 bytes 006c0191
+ 005f05b8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e55c355cec6d0669804034bd6987e260"></a>

### [`005f0e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0e80.md) → [`005f0e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0e90.md) FUN_005f0e90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005f05b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f05b0.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`005f05c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f05c0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005f0e9c",
      "incomplete_value": false,
      "site": "005f0ea0",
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
      "definition_site": "005f0e8c",
      "incomplete_value": false,
      "site": "005f0e90",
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
      "005f0e9c",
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
      "005f0e9c",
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

- 旧版 [`005f0e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0e80.md#insn-005f0e90) · [`005f0e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0e80.md#insn-005f0e88) · [`005f0e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f0/005f0e80.md#insn-005f0e8c)
- 新版 [`005f0ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0e90.md#insn-005f0ea0) · [`005f0e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0e90.md#insn-005f0e98) · [`005f0e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f0/005f0e90.md#insn-005f0e9c)

~~~diff
- 005f0e90 ["INT_ADD", "register:40f0:8", ["const:5f0e90:8", "const:4:8"]]
- 005f0e90 ["CALL", null, ["callee:0043bae8:8"]]
+ 005f0ea0 ["INT_ADD", "register:40f0:8", ["const:5f0ea0:8", "const:4:8"]]
+ 005f0ea0 ["CALL", null, ["callee:0043bae8:8"]]
- 005f0e90 bytes 122bf997
+ 005f0ea0 bytes 122bf997
- 005f0e88 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005f0e98 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005f0e88 bytes 40e6ff90
+ 005f0e98 bytes 20e6fff0
- 005f0e8c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005f0e8c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f0e8c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f0e8c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f0e9c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005f0e9c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f0e9c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f0e9c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f0e8c bytes 006c0191
+ 005f0e9c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e7e5cb53ecde923bbcbb414eb9e8142"></a>

### [`005f1340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1340.md) → [`005f1350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1350.md) _INIT_73

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f13f0",
      "incomplete_value": true,
      "site": "005f1408",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f13e0",
      "incomplete_value": true,
      "site": "005f13f8",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f138c",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005f13b0",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005f13d0",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005f138c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005f13b0",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005f13d0",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f136c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1340.md#insn-005f136c) · [`005f1374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1340.md#insn-005f1374) · [`005f1378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1340.md#insn-005f1378)
- 新版 [`005f137c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1350.md#insn-005f137c) · [`005f1388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1350.md#insn-005f1388)

~~~diff
- 005f136c ["COPY", "tmp:0:8", ["const:a38:8"]]
- 005f136c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005f136c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005f136c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005f137c ["COPY", "tmp:0:8", ["const:cb8:8"]]
+ 005f137c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005f137c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005f137c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005f136c bytes 73e22891
+ 005f137c bytes 73e23291
- 005f1374 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005f1374 bytes 29e6fff0
- 005f1378 ["COPY", "tmp:0:8", ["const:35:8"]]
- 005f1378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005f1378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005f1378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005f1388 ["COPY", "tmp:0:8", ["const:fa1:8"]]
+ 005f1388 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005f1388 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005f1388 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005f1378 bytes 29d50091
+ 005f1388 bytes 29853e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f1452d74be91bdc7196a16ef2d3f3cc"></a>

### [`005f16d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f16d0.md) → [`005f16e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f16e0.md) _INIT_74

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f1780",
      "incomplete_value": true,
      "site": "005f1798",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f1770",
      "incomplete_value": true,
      "site": "005f1788",
      "value": [
        "LOAD",
        "16",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f179c",
      "incomplete_value": true,
      "site": "005f17b8",
      "value": [
        "LOAD",
        "16",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:5b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f178c",
      "incomplete_value": true,
      "site": "005f17a8",
      "value": [
        "LOAD",
        "16",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:643:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f1900",
      "incomplete_value": false,
      "site": "005f1914",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f18f0",
      "incomplete_value": false,
      "site": "005f1904",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1d0:8"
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
      "005f171c",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005f1740",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005f1760",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005f171c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005f1740",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005f1760",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f1904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f16d0.md#insn-005f1904) · [`005f16fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f16d0.md#insn-005f16fc) · [`005f1704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f16d0.md#insn-005f1704)
- 新版 [`005f1914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f16e0.md#insn-005f1914) · [`005f170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f16e0.md#insn-005f170c)

~~~diff
- 005f1904 ["INT_ADD", "register:40f0:8", ["const:5f1904:8", "const:4:8"]]
- 005f1904 ["CALL", null, ["callee:00c59160:8"]]
+ 005f1914 ["INT_ADD", "register:40f0:8", ["const:5f1914:8", "const:4:8"]]
+ 005f1914 ["CALL", null, ["callee:00c59160:8"]]
- 005f1904 bytes 739d1994
+ 005f1914 bytes 139e1994
- 005f16fc ["COPY", "tmp:0:8", ["const:a50:8"]]
- 005f16fc ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005f16fc ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005f16fc ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005f170c ["COPY", "tmp:0:8", ["const:cd0:8"]]
+ 005f170c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005f170c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005f170c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005f16fc bytes 73422991
+ 005f170c bytes 73423391
- 005f1704 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005f1704 bytes 29e6fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7267ad4aa1e5889062e919a09bc3abf0"></a>

### [`005f1ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1ec4.md) → [`005f1ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1ed4.md) FUN_005f1ed4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 4件 [`0046f164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f164.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) [`005e05dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e0/005e05dc.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 4件 [`0046f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f174.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) [`005e05ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e05ec.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f1f1c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f1f0c",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "005f1f1c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "005f1f1c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f1f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1ec4.md#insn-005f1f0c) · [`005f1f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1ec4.md#insn-005f1f14) · [`005f1f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f1/005f1ec4.md#insn-005f1f28)
- 新版 [`005f1f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1ed4.md#insn-005f1f1c) · [`005f1f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1ed4.md#insn-005f1f24) · [`005f1f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f1/005f1ed4.md#insn-005f1f38)

~~~diff
- 005f1f0c ["INT_ADD", "register:40f0:8", ["const:5f1f0c:8", "const:4:8"]]
- 005f1f0c ["CALL", null, ["ram:47b054:8"]]
+ 005f1f1c ["INT_ADD", "register:40f0:8", ["const:5f1f1c:8", "const:4:8"]]
+ 005f1f1c ["CALL", null, ["ram:47b064:8"]]
- 005f1f0c bytes 5224fa97
+ 005f1f1c bytes 5224fa97
- 005f1f14 ["INT_ADD", "register:40f0:8", ["const:5f1f14:8", "const:4:8"]]
- 005f1f14 ["CALL", null, ["callee:0047d14c:8"]]
+ 005f1f24 ["INT_ADD", "register:40f0:8", ["const:5f1f24:8", "const:4:8"]]
+ 005f1f24 ["CALL", null, ["callee:0047d14c:8"]]
- 005f1f14 bytes 8a2cfa97
+ 005f1f24 bytes 8a2cfa97
- 005f1f28 ["INT_ADD", "register:40f0:8", ["const:5f1f28:8", "const:4:8"]]
- 005f1f28 ["CALL", null, ["callee:0046f174:8"]]
+ 005f1f38 ["INT_ADD", "register:40f0:8", ["const:5f1f38:8", "const:4:8"]]
+ 005f1f38 ["CALL", null, ["callee:0046f174:8"]]
- 005f1f28 bytes 8ff4f997
+ 005f1f38 bytes 8ff4f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1acb398395cd8f31e21d4f02955fcae3"></a>

### [`005f24fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f24fc.md) → [`005f250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f250c.md) FUN_005f250c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 4件 [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 4件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f2574",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f2564",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "005f2574",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "005f2574",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f2564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f24fc.md#insn-005f2564) · [`005f256c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f24fc.md#insn-005f256c) · [`005f2588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f24fc.md#insn-005f2588)
- 新版 [`005f2574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f250c.md#insn-005f2574) · [`005f257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f250c.md#insn-005f257c) · [`005f2598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f250c.md#insn-005f2598)

~~~diff
- 005f2564 ["INT_ADD", "register:40f0:8", ["const:5f2564:8", "const:4:8"]]
- 005f2564 ["CALL", null, ["ram:47b054:8"]]
+ 005f2574 ["INT_ADD", "register:40f0:8", ["const:5f2574:8", "const:4:8"]]
+ 005f2574 ["CALL", null, ["ram:47b064:8"]]
- 005f2564 bytes bc22fa97
+ 005f2574 bytes bc22fa97
- 005f256c ["INT_ADD", "register:40f0:8", ["const:5f256c:8", "const:4:8"]]
- 005f256c ["CALL", null, ["callee:0047d14c:8"]]
+ 005f257c ["INT_ADD", "register:40f0:8", ["const:5f257c:8", "const:4:8"]]
+ 005f257c ["CALL", null, ["callee:0047d14c:8"]]
- 005f256c bytes f42afa97
+ 005f257c bytes f42afa97
- 005f2588 ["INT_ADD", "register:40f0:8", ["const:5f2588:8", "const:4:8"]]
- 005f2588 ["CALL", null, ["callee:0046f0fc:8"]]
+ 005f2598 ["INT_ADD", "register:40f0:8", ["const:5f2598:8", "const:4:8"]]
+ 005f2598 ["CALL", null, ["callee:0046f0fc:8"]]
- 005f2588 bytes d9f2f997
+ 005f2598 bytes d9f2f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36e6ab8514345e696b05f84f031c9885"></a>

### [`005f2730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2730.md) → [`005f2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2740.md) FUN_005f2740

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 4件 [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 4件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f27a8",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f2798",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "005f27a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "005f27a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f2798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2730.md#insn-005f2798) · [`005f27a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2730.md#insn-005f27a0) · [`005f27bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2730.md#insn-005f27bc)
- 新版 [`005f27a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2740.md#insn-005f27a8) · [`005f27b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2740.md#insn-005f27b0) · [`005f27cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2740.md#insn-005f27cc)

~~~diff
- 005f2798 ["INT_ADD", "register:40f0:8", ["const:5f2798:8", "const:4:8"]]
- 005f2798 ["CALL", null, ["ram:47b054:8"]]
+ 005f27a8 ["INT_ADD", "register:40f0:8", ["const:5f27a8:8", "const:4:8"]]
+ 005f27a8 ["CALL", null, ["ram:47b064:8"]]
- 005f2798 bytes 2f22fa97
+ 005f27a8 bytes 2f22fa97
- 005f27a0 ["INT_ADD", "register:40f0:8", ["const:5f27a0:8", "const:4:8"]]
- 005f27a0 ["CALL", null, ["callee:0047d14c:8"]]
+ 005f27b0 ["INT_ADD", "register:40f0:8", ["const:5f27b0:8", "const:4:8"]]
+ 005f27b0 ["CALL", null, ["callee:0047d14c:8"]]
- 005f27a0 bytes 672afa97
+ 005f27b0 bytes 672afa97
- 005f27bc ["INT_ADD", "register:40f0:8", ["const:5f27bc:8", "const:4:8"]]
- 005f27bc ["CALL", null, ["callee:0046f0fc:8"]]
+ 005f27cc ["INT_ADD", "register:40f0:8", ["const:5f27cc:8", "const:4:8"]]
+ 005f27cc ["CALL", null, ["callee:0046f0fc:8"]]
- 005f27bc bytes 4cf2f997
+ 005f27cc bytes 4cf2f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69f321aab51301a76470e8f8ad00a647"></a>

### [`005f2b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2b88.md) → [`005f2b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2b98.md) FUN_005f2b98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 4件 [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 4件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f2c04",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f2bf4",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "005f2c04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "005f2c04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f2bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2b88.md#insn-005f2bf4) · [`005f2bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2b88.md#insn-005f2bfc) · [`005f2c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2b88.md#insn-005f2c18)
- 新版 [`005f2c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2b98.md#insn-005f2c04) · [`005f2c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2b98.md#insn-005f2c0c) · [`005f2c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2b98.md#insn-005f2c28)

~~~diff
- 005f2bf4 ["INT_ADD", "register:40f0:8", ["const:5f2bf4:8", "const:4:8"]]
- 005f2bf4 ["CALL", null, ["ram:47b054:8"]]
+ 005f2c04 ["INT_ADD", "register:40f0:8", ["const:5f2c04:8", "const:4:8"]]
+ 005f2c04 ["CALL", null, ["ram:47b064:8"]]
- 005f2bf4 bytes 1821fa97
+ 005f2c04 bytes 1821fa97
- 005f2bfc ["INT_ADD", "register:40f0:8", ["const:5f2bfc:8", "const:4:8"]]
- 005f2bfc ["CALL", null, ["callee:0047d14c:8"]]
+ 005f2c0c ["INT_ADD", "register:40f0:8", ["const:5f2c0c:8", "const:4:8"]]
+ 005f2c0c ["CALL", null, ["callee:0047d14c:8"]]
- 005f2bfc bytes 5029fa97
+ 005f2c0c bytes 5029fa97
- 005f2c18 ["INT_ADD", "register:40f0:8", ["const:5f2c18:8", "const:4:8"]]
- 005f2c18 ["CALL", null, ["callee:0046f0fc:8"]]
+ 005f2c28 ["INT_ADD", "register:40f0:8", ["const:5f2c28:8", "const:4:8"]]
+ 005f2c28 ["CALL", null, ["callee:0046f0fc:8"]]
- 005f2c18 bytes 35f1f997
+ 005f2c28 bytes 35f1f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e21bc604cf81a6fbaef0c7a08f2cfbd9"></a>

### [`005f2dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2dc8.md) → [`005f2dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2dd8.md) _INIT_75

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.14% / 新版 88.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f2e14",
      "incomplete_value": true,
      "site": "005f2e30",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f2e04",
      "incomplete_value": true,
      "site": "005f2e20",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:35:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f2e38",
      "incomplete_value": true,
      "site": "005f2e54",
      "value": [
        "LOAD",
        "16",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f2e28",
      "incomplete_value": true,
      "site": "005f2e44",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:48:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005f2e58",
      "incomplete_value": true,
      "site": "005f2e74",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f2e48",
      "incomplete_value": true,
      "site": "005f2e64",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:e3d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f2e14",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005f2e38",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005f2e58",
      "READ",
      [
        "storage",
        "002b8e3d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005f2e14",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005f2e38",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005f2e58",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f2ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2dc8.md#insn-005f2ffc) · [`005f2df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2dc8.md#insn-005f2df4) · [`005f2dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f2/005f2dc8.md#insn-005f2dfc)
- 新版 [`005f300c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2dd8.md#insn-005f300c) · [`005f2e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f2/005f2dd8.md#insn-005f2e04)

~~~diff
- 005f2ffc ["INT_ADD", "register:40f0:8", ["const:5f2ffc:8", "const:4:8"]]
- 005f2ffc ["CALL", null, ["callee:00c59160:8"]]
+ 005f300c ["INT_ADD", "register:40f0:8", ["const:5f300c:8", "const:4:8"]]
+ 005f300c ["CALL", null, ["callee:00c59160:8"]]
- 005f2ffc bytes b5971994
+ 005f300c bytes 55981994
- 005f2df4 ["COPY", "tmp:0:8", ["const:a68:8"]]
- 005f2df4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005f2df4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005f2df4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005f2e04 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 005f2e04 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005f2e04 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005f2e04 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005f2df4 bytes 73a22991
+ 005f2e04 bytes 73a23391
- 005f2dfc ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005f2dfc bytes 29e6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62f3b71a7e6e398d2d30810ba0035d9b"></a>

### [`005f4a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f4/005f4a9c.md) → [`005f4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md) FUN_005f4aac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) [`0070e7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0070e/0070e7b4.md) · 呼出先 19件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`00467de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467de8.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`0046830c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/0046830c.md) [`0046835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/0046835c.md)
- 新版 呼出元 2件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`0070e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e7c0.md) · 呼出先 19件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467df8.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`0046831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046831c.md) [`0046836c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046836c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.56% / 新版 98.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f4b10",
      "incomplete_value": false,
      "site": "005f4b14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f4b00",
      "incomplete_value": false,
      "site": "005f4b04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:d30:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f4b10",
      "PARAM",
      [
        "storage",
        "00ca5d30",
        null,
        "undefined8"
      ]
    ],
    [
      "005f4b68",
      "READ",
      [
        "storage",
        "00c9c548",
        null,
        "pointer"
      ]
    ],
    [
      "005f4b7c",
      "DATA",
      [
        "storage",
        "00ca5524",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005f4b10",
      "PARAM",
      [
        "storage",
        "00ca5fb0",
        null,
        "undefined8"
      ]
    ],
    [
      "005f4b68",
      "READ",
      [
        "storage",
        "00c9c7d8",
        null,
        "pointer"
      ]
    ],
    [
      "005f4b7c",
      "DATA",
      [
        "storage",
        "00ca57b4",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f4af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f4/005f4a9c.md#insn-005f4af4) · [`005f4b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f4/005f4a9c.md#insn-005f4b04) · [`005f4b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f4/005f4a9c.md#insn-005f4b00)
- 新版 [`005f4b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md#insn-005f4b04) · [`005f4b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md#insn-005f4b14) · [`005f4b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md#insn-005f4b10)

~~~diff
- 005f4af4 ["INT_ADD", "register:40f0:8", ["const:5f4af4:8", "const:4:8"]]
- 005f4af4 ["CALL", null, ["callee:00467bd0:8"]]
+ 005f4b04 ["INT_ADD", "register:40f0:8", ["const:5f4b04:8", "const:4:8"]]
+ 005f4b04 ["CALL", null, ["callee:00467bd0:8"]]
- 005f4af4 bytes 33ccf997
+ 005f4b04 bytes 33ccf997
- 005f4b04 ["INT_ADD", "register:40f0:8", ["const:5f4b04:8", "const:4:8"]]
- 005f4b04 ["CALL", null, ["callee:0046cecc:8"]]
+ 005f4b14 ["INT_ADD", "register:40f0:8", ["const:5f4b14:8", "const:4:8"]]
+ 005f4b14 ["CALL", null, ["callee:0046cecc:8"]]
- 005f4b04 bytes eee0f997
+ 005f4b14 bytes eee0f997
- 005f4b00 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005f4b00 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f4b00 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f4b00 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f4b10 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 005f4b10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f4b10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f4b10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f4b00 bytes 00c03491
+ 005f4b10 bytes 00c03e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49e3e297fd357baac4ae0cee177a0000"></a>

### [`005f515c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f5/005f515c.md) → [`005f516c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f516c.md) FUN_005f516c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 9件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`00467de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467de8.md) [`00469f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469f64.md) [`0046b26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b26c.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 9件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467df8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b27c.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.28% / 新版 99.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f51b8",
      "incomplete_value": true,
      "site": "005f51bc",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f51a8",
      "incomplete_value": true,
      "site": "005f51ac",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f51b8",
      "PARAM",
      [
        "storage",
        "00ca5d30",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005f51b8",
      "PARAM",
      [
        "storage",
        "00ca5fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f519c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f5/005f515c.md#insn-005f519c) · [`005f51ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f5/005f515c.md#insn-005f51ac) · [`005f51a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f5/005f515c.md#insn-005f51a8)
- 新版 [`005f51ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f516c.md#insn-005f51ac) · [`005f51bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f516c.md#insn-005f51bc) · [`005f51b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f516c.md#insn-005f51b8)

~~~diff
- 005f519c ["INT_ADD", "register:40f0:8", ["const:5f519c:8", "const:4:8"]]
- 005f519c ["CALL", null, ["callee:00467bd0:8"]]
+ 005f51ac ["INT_ADD", "register:40f0:8", ["const:5f51ac:8", "const:4:8"]]
+ 005f51ac ["CALL", null, ["callee:00467bd0:8"]]
- 005f519c bytes 89caf997
+ 005f51ac bytes 89caf997
- 005f51ac ["INT_ADD", "register:40f0:8", ["const:5f51ac:8", "const:4:8"]]
- 005f51ac ["CALL", null, ["callee:0046cecc:8"]]
+ 005f51bc ["INT_ADD", "register:40f0:8", ["const:5f51bc:8", "const:4:8"]]
+ 005f51bc ["CALL", null, ["callee:0046cecc:8"]]
- 005f51ac bytes 44dff997
+ 005f51bc bytes 44dff997
- 005f51a8 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005f51a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005f51a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005f51a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005f51b8 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 005f51b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005f51b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005f51b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005f51a8 bytes 00c03491
+ 005f51b8 bytes 00c03e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20b2e9962fc1b751ddbae968724d5ded"></a>

### [`005f69bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f6/005f69bc.md) → [`005f69cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f6/005f69cc.md) FUN_005f69cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005f5b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f5/005f5b80.md) · 呼出先 10件 [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`005b0abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md) [`005e7e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e7e18.md)
- 新版 呼出元 1件 [`005f5b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f5/005f5b90.md) · 呼出先 10件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`005b0acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md) [`005e7e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7e28.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f6ad8",
      "incomplete_value": true,
      "site": "005f6ae8",
      "value": [
        "LOAD",
        "16",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:86c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f6ac8",
      "incomplete_value": true,
      "site": "005f6ad8",
      "value": [
        "LOAD",
        "16",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:984:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f6aec",
      "incomplete_value": true,
      "site": "005f6aec",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f6adc",
      "incomplete_value": true,
      "site": "005f6adc",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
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
      "005f6ad8",
      "READ",
      [
        "storage",
        "002a6984",
        null,
        "string"
      ]
    ],
    [
      "005f6adc",
      "READ",
      [
        "storage",
        "002a6993",
        null,
        "string"
      ]
    ],
    [
      "005f6b3c",
      "READ",
      [
        "storage",
        "00c9c550",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005f6ad8",
      "READ",
      [
        "storage",
        "002a686c",
        null,
        "string"
      ]
    ],
    [
      "005f6adc",
      "READ",
      [
        "storage",
        "002a687b",
        null,
        "string"
      ]
    ],
    [
      "005f6b3c",
      "READ",
      [
        "storage",
        "00c9c7e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f6a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f6/005f69bc.md#insn-005f6a0c) · [`005f6a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f6/005f69bc.md#insn-005f6a24) · [`005f6a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f6/005f69bc.md#insn-005f6a50)
- 新版 [`005f6a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f6/005f69cc.md#insn-005f6a1c) · [`005f6a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f6/005f69cc.md#insn-005f6a34) · [`005f6a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f6/005f69cc.md#insn-005f6a60)

~~~diff
- 005f6a0c ["INT_ADD", "register:40f0:8", ["const:5f6a0c:8", "const:4:8"]]
- 005f6a0c ["CALL", null, ["callee:005b0acc:8"]]
+ 005f6a1c ["INT_ADD", "register:40f0:8", ["const:5f6a1c:8", "const:4:8"]]
+ 005f6a1c ["CALL", null, ["callee:005b0acc:8"]]
- 005f6a0c bytes 2ce8fe97
+ 005f6a1c bytes 2ce8fe97
- 005f6a24 ["INT_ADD", "register:40f0:8", ["const:5f6a24:8", "const:4:8"]]
- 005f6a24 ["CALL", null, ["callee:005e7e28:8"]]
+ 005f6a34 ["INT_ADD", "register:40f0:8", ["const:5f6a34:8", "const:4:8"]]
+ 005f6a34 ["CALL", null, ["callee:005e7e28:8"]]
- 005f6a24 bytes fdc4ff97
+ 005f6a34 bytes fdc4ff97
- 005f6a50 ["INT_ADD", "register:40f0:8", ["const:5f6a50:8", "const:4:8"]]
- 005f6a50 ["CALL", null, ["callee:005e7f50:8"]]
+ 005f6a60 ["INT_ADD", "register:40f0:8", ["const:5f6a60:8", "const:4:8"]]
+ 005f6a60 ["CALL", null, ["callee:005e7f50:8"]]
- 005f6a50 bytes 3cc5ff97
+ 005f6a60 bytes 3cc5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98c894a986810fca1d4c8d8c70e23e1a"></a>

### [`005f7014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7014.md) → [`005f7024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7024.md) FUN_005f7024

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 1件 [`00a66e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a66/00a66e50.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 1件 [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7040",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7030",
      "value": [
        "leaf",
        "ram:a66e50:8"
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
      "005f7040",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ]
  ],
  "added": [
    [
      "005f7040",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f7030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7014.md#insn-005f7030)
- 新版 [`005f7040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7024.md#insn-005f7040)

~~~diff
- 005f7030 ["INT_ADD", "register:40f0:8", ["const:5f7030:8", "const:4:8"]]
- 005f7030 ["CALL", null, ["ram:a66e50:8"]]
+ 005f7040 ["INT_ADD", "register:40f0:8", ["const:5f7040:8", "const:4:8"]]
+ 005f7040 ["CALL", null, ["ram:a670d4:8"]]
- 005f7030 bytes 88bf1194
+ 005f7040 bytes 25c01194
~~~


<a id="compare-6fe2a139b5567761f1bceb7b21b56598"></a>

### [`005f7044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7044.md) → [`005f7054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7054.md) FUN_005f7054

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) [`0070ea8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0070e/0070ea8c.md) · 呼出先 8件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cebc.md) [`0046cf7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cf7c.md)
- 新版 呼出元 2件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`0070ea98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ea98.md) · 呼出先 8件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0046cf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cf8c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.33% / 新版 98.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7084",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7074",
      "value": [
        "leaf",
        "ram:a66e50:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f72f8",
      "incomplete_value": true,
      "site": "005f72fc",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "005f72e8",
      "incomplete_value": true,
      "site": "005f72ec",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f74ac",
      "incomplete_value": true,
      "site": "005f74b0",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "005f749c",
      "incomplete_value": true,
      "site": "005f74a0",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 30,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f7084",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ],
    [
      "005f72f4",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "005f72f8",
      "PARAM",
      [
        "storage",
        "00ca5d30",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005f7084",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "005f72f4",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "005f72f8",
      "PARAM",
      [
        "storage",
        "00ca5fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f7074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7044.md#insn-005f7074) · [`005f7084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7044.md#insn-005f7084) · [`005f72ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7044.md#insn-005f72ec)
- 新版 [`005f7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7054.md#insn-005f7084) · [`005f7094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7054.md#insn-005f7094) · [`005f72fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7054.md#insn-005f72fc)

~~~diff
- 005f7074 ["INT_ADD", "register:40f0:8", ["const:5f7074:8", "const:4:8"]]
- 005f7074 ["CALL", null, ["ram:a66e50:8"]]
+ 005f7084 ["INT_ADD", "register:40f0:8", ["const:5f7084:8", "const:4:8"]]
+ 005f7084 ["CALL", null, ["ram:a670d4:8"]]
- 005f7074 bytes 77bf1194
+ 005f7084 bytes 14c01194
- 005f7084 ["INT_ADD", "register:40f0:8", ["const:5f7084:8", "const:4:8"]]
- 005f7084 ["CALL", null, ["callee:00467bd0:8"]]
+ 005f7094 ["INT_ADD", "register:40f0:8", ["const:5f7094:8", "const:4:8"]]
+ 005f7094 ["CALL", null, ["callee:00467bd0:8"]]
- 005f7084 bytes cfc2f997
+ 005f7094 bytes cfc2f997
- 005f72ec ["INT_ADD", "register:40f0:8", ["const:5f72ec:8", "const:4:8"]]
- 005f72ec ["CALL", null, ["callee:0046cecc:8"]]
+ 005f72fc ["INT_ADD", "register:40f0:8", ["const:5f72fc:8", "const:4:8"]]
+ 005f72fc ["CALL", null, ["callee:0046cecc:8"]]
- 005f72ec bytes f4d6f997
+ 005f72fc bytes f4d6f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfb0e8b39306aeb8db3a74adba1b4437"></a>

### [`005f74f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f74f0.md) → [`005f7500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7500.md) FUN_005f7500

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 1件 [`00a66e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a66/00a66e50.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 1件 [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f751c",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f750c",
      "value": [
        "leaf",
        "ram:a66e50:8"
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
      "005f751c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ]
  ],
  "added": [
    [
      "005f751c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f750c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f74f0.md#insn-005f750c)
- 新版 [`005f751c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7500.md#insn-005f751c)

~~~diff
- 005f750c ["INT_ADD", "register:40f0:8", ["const:5f750c:8", "const:4:8"]]
- 005f750c ["CALL", null, ["ram:a66e50:8"]]
+ 005f751c ["INT_ADD", "register:40f0:8", ["const:5f751c:8", "const:4:8"]]
+ 005f751c ["CALL", null, ["ram:a670d4:8"]]
- 005f750c bytes 51be1194
+ 005f751c bytes eebe1194
~~~


<a id="compare-2473d4c0bc8cbf3b61ca84e2d9768f0c"></a>

### [`005f7520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7520.md) → [`005f7530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7530.md) FUN_005f7530

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) [`0070e920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0070e/0070e920.md) · 呼出先 11件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`00469f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469f64.md) [`0046b278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b278.md) [`0046ce6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce6c.md)
- 新版 呼出元 2件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`0070e92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e92c.md) · 呼出先 11件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`00469f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469f74.md) [`0046b288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b288.md) [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.54% / 新版 97.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7578",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f7568",
      "value": [
        "leaf",
        "ram:a66e50:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f75d0",
      "incomplete_value": true,
      "site": "005f75d4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "005f75c0",
      "incomplete_value": true,
      "site": "005f75c4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f7710",
      "incomplete_value": true,
      "site": "005f771c",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "005f7700",
      "incomplete_value": true,
      "site": "005f770c",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 16,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f7578",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ],
    [
      "005f75cc",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "005f75d0",
      "PARAM",
      [
        "storage",
        "00ca5d30",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005f7578",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "005f75cc",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "005f75d0",
      "PARAM",
      [
        "storage",
        "00ca5fb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f7568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7520.md#insn-005f7568) · [`005f7578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7520.md#insn-005f7578) · [`005f75c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7520.md#insn-005f75c4)
- 新版 [`005f7578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7530.md#insn-005f7578) · [`005f7588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7530.md#insn-005f7588) · [`005f75d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7530.md#insn-005f75d4)

~~~diff
- 005f7568 ["INT_ADD", "register:40f0:8", ["const:5f7568:8", "const:4:8"]]
- 005f7568 ["CALL", null, ["ram:a66e50:8"]]
+ 005f7578 ["INT_ADD", "register:40f0:8", ["const:5f7578:8", "const:4:8"]]
+ 005f7578 ["CALL", null, ["ram:a670d4:8"]]
- 005f7568 bytes 3abe1194
+ 005f7578 bytes d7be1194
- 005f7578 ["INT_ADD", "register:40f0:8", ["const:5f7578:8", "const:4:8"]]
- 005f7578 ["CALL", null, ["callee:00467bd0:8"]]
+ 005f7588 ["INT_ADD", "register:40f0:8", ["const:5f7588:8", "const:4:8"]]
+ 005f7588 ["CALL", null, ["callee:00467bd0:8"]]
- 005f7578 bytes 92c1f997
+ 005f7588 bytes 92c1f997
- 005f75c4 ["INT_ADD", "register:40f0:8", ["const:5f75c4:8", "const:4:8"]]
- 005f75c4 ["CALL", null, ["callee:0046ce7c:8"]]
+ 005f75d4 ["INT_ADD", "register:40f0:8", ["const:5f75d4:8", "const:4:8"]]
+ 005f75d4 ["CALL", null, ["callee:0046ce7c:8"]]
- 005f75c4 bytes 2ad6f997
+ 005f75d4 bytes 2ad6f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-196217bbc78e6ebc01856efa85187257"></a>

### [`005f7994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7994.md) → [`005f79a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f79a4.md) FUN_005f79a4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 8件 [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`005e1158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1158.md) [`009375c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00937/009375c4.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 8件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005e1168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1168.md) [`0093792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/0093792c.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 95.43% / 新版 95.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f7a74",
      "incomplete_value": true,
      "site": "005f7a7c",
      "value": [
        "LOAD",
        "16",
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
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:4bf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f7a64",
      "incomplete_value": true,
      "site": "005f7a6c",
      "value": [
        "LOAD",
        "16",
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
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:54a:8"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "005f79f4",
      "incomplete_value": true,
      "site": "005f79f4",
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
      "definition_site": "005f79e4",
      "incomplete_value": true,
      "site": "005f79e4",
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
      "definition_site": "005f79fc",
      "incomplete_value": false,
      "site": "005f7a0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f79ec",
      "incomplete_value": false,
      "site": "005f79fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:ef8:8"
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
      "005f79e4",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ],
    [
      "005f79fc",
      "PARAM",
      [
        "storage",
        "00c66ef8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005f7a04",
      "PARAM",
      [
        "storage",
        "00c72a18",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005f79e4",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "005f79fc",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005f7a04",
      "PARAM",
      [
        "storage",
        "00c72ca8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f79d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7994.md#insn-005f79d4) · [`005f79ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7994.md#insn-005f79ec) · [`005f79f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7994.md#insn-005f79f4)
- 新版 [`005f79e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f79a4.md#insn-005f79e4) · [`005f79fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f79a4.md#insn-005f79fc) · [`005f7a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f79a4.md#insn-005f7a04)

~~~diff
- 005f79d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a38:8"]]
- 005f79d4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 005f79e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
+ 005f79e4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005f79d4 bytes 001d45f9
+ 005f79e4 bytes 005d46f9
- 005f79ec ["COPY", "tmp:0:8", ["const:ef8:8"]]
- 005f79ec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005f79ec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005f79ec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005f79fc ["COPY", "tmp:0:8", ["const:188:8"]]
+ 005f79fc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005f79fc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005f79fc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005f79ec bytes 21e03b91
+ 005f79fc bytes 21200691
- 005f79f4 ["COPY", "tmp:0:8", ["const:a18:8"]]
- 005f79f4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005f79f4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005f79f4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005f7a04 ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 005f7a04 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005f7a04 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005f7a04 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005f79f4 bytes 42602891
+ 005f7a04 bytes 42a03291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d88f10544f36e5cbb033ea82fd94c936"></a>

### [`005f7d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7d30.md) → [`005f7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7d40.md) FUN_005f7d40

採用 · 移動量 `+0x10` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 18件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005e0d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e0/005e0d10.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005e0d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e0/005e0d20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.10% / 新版 98.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f7f6c",
      "incomplete_value": true,
      "site": "005f7f7c",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:db4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f7f5c",
      "incomplete_value": true,
      "site": "005f7f6c",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:e3f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f8234",
      "incomplete_value": true,
      "site": "005f8244",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:db4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f8224",
      "incomplete_value": true,
      "site": "005f8234",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:e3f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005f7eb0",
      "incomplete_value": true,
      "site": "005f7ec4",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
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
      "definition_site": "005f7ea0",
      "incomplete_value": true,
      "site": "005f7eb4",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:a38:8"
              ]
            ]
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
      "005f7e20",
      "READ",
      [
        "storage",
        "00c9c510",
        null,
        "pointer"
      ]
    ],
    [
      "005f7eac",
      "PARAM",
      [
        "storage",
        "00c66ef8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005f7eb0",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005f7e20",
      "READ",
      [
        "storage",
        "00c9c7a0",
        null,
        "pointer"
      ]
    ],
    [
      "005f7eac",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005f7eb0",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f7eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7d30.md#insn-005f7eb4) · [`005f81cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7d30.md#insn-005f81cc) · [`005f81dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7d30.md#insn-005f81dc)
- 新版 [`005f7ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7d40.md#insn-005f7ec4) · [`005f81dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7d40.md#insn-005f81dc) · [`005f81ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7d40.md#insn-005f81ec)

~~~diff
- 005f7eb4 ["INT_ADD", "register:40f0:8", ["const:5f7eb4:8", "const:4:8"]]
- 005f7eb4 ["CALL", null, ["callee:00c59940:8"]]
+ 005f7ec4 ["INT_ADD", "register:40f0:8", ["const:5f7ec4:8", "const:4:8"]]
+ 005f7ec4 ["CALL", null, ["callee:00c59940:8"]]
- 005f7eb4 bytes ff851994
+ 005f7ec4 bytes 9f861994
- 005f81cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a38:8"]]
- 005f81cc ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 005f81dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
+ 005f81dc ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005f81cc bytes 001d45f9
+ 005f81dc bytes 005d46f9
- 005f81dc ["INT_ADD", "register:40f0:8", ["const:5f81dc:8", "const:4:8"]]
- 005f81dc ["CALL", null, ["callee:00c59940:8"]]
+ 005f81ec ["INT_ADD", "register:40f0:8", ["const:5f81ec:8", "const:4:8"]]
+ 005f81ec ["CALL", null, ["callee:00c59940:8"]]
- 005f81dc bytes 35851994
+ 005f81ec bytes d5851994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67f736d5d149aaa296a4853f49ff33ed"></a>

### [`005f8c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md) → [`005f8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md) FUN_005f8c20

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.54% / 新版 97.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8d0c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8cfc",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8f14",
      "value": [
        "leaf",
        "ram:7153a0:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8f04",
      "value": [
        "leaf",
        "ram:715394:8"
      ]
    },
    "ordinal": 8,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8fb0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005f8fa0",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 10,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f8c48",
      "DATA",
      [
        "storage",
        "00344400",
        null,
        "qword"
      ]
    ],
    [
      "005f8c4c",
      "DATA",
      [
        "storage",
        "003443f8",
        null,
        "dword"
      ]
    ],
    [
      "005f8c64",
      "READ",
      [
        "storage",
        "00c9c520",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005f8c48",
      "DATA",
      [
        "storage",
        "00344400",
        null,
        "dword"
      ]
    ],
    [
      "005f8c4c",
      "DATA",
      [
        "storage",
        "003443f8",
        null,
        "qword"
      ]
    ],
    [
      "005f8c64",
      "READ",
      [
        "storage",
        "00c9c7b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f8cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md#insn-005f8cfc) · [`005f8d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md#insn-005f8d0c) · [`005f8f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md#insn-005f8f04)
- 新版 [`005f8d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md#insn-005f8d0c) · [`005f8d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md#insn-005f8d1c) · [`005f8f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md#insn-005f8f14)

~~~diff
- 005f8cfc ["INT_ADD", "register:40f0:8", ["const:5f8cfc:8", "const:4:8"]]
- 005f8cfc ["CALL", null, ["ram:47b054:8"]]
+ 005f8d0c ["INT_ADD", "register:40f0:8", ["const:5f8d0c:8", "const:4:8"]]
+ 005f8d0c ["CALL", null, ["ram:47b064:8"]]
- 005f8cfc bytes d608fa97
+ 005f8d0c bytes d608fa97
- 005f8d0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:528:8"]]
- 005f8d0c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005f8d1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7b8:8"]]
+ 005f8d1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005f8d0c bytes 089542f9
+ 005f8d1c bytes 08dd43f9
- 005f8f04 ["INT_ADD", "register:40f0:8", ["const:5f8f04:8", "const:4:8"]]
- 005f8f04 ["CALL", null, ["ram:715394:8"]]
+ 005f8f14 ["INT_ADD", "register:40f0:8", ["const:5f8f14:8", "const:4:8"]]
+ 005f8f14 ["CALL", null, ["ram:7153a0:8"]]
- 005f8f04 bytes 24710494
+ 005f8f14 bytes 23710494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b404240f2093663971d0e19f38fb27fe"></a>

### [`005f9aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9aa0.md) → [`005f9ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9ab0.md) FUN_005f9ab0

採用 · 移動量 `+0x10` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 17件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`0046de34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de34.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d13c.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 17件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046de44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de44.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d14c.md)

変更の種類 call, call_argument_candidate, call_target, constant, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 93.16% / 新版 93.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 15件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005f9cf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f9d00",
      "incomplete_value": true,
      "site": "005f9d0c",
      "value": [
        "LOAD",
        "16",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:2ff:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f9cf0",
      "incomplete_value": true,
      "site": "005f9cfc",
      "value": [
        "LOAD",
        "16",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:38a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005f9d10",
      "incomplete_value": true,
      "site": "005f9d10",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005f9d00",
      "incomplete_value": true,
      "site": "005f9d00",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 46,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005f9ae4",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "byte[23]"
      ]
    ],
    [
      "005f9b40",
      "READ",
      [
        "storage",
        "002b7665",
        null,
        "string"
      ]
    ],
    [
      "005f9b44",
      "READ",
      [
        "storage",
        "002b7674",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005f9ae4",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "dword"
      ]
    ],
    [
      "005f9b40",
      "READ",
      [
        "storage",
        "002b75d1",
        null,
        "string"
      ]
    ],
    [
      "005f9b44",
      "READ",
      [
        "storage",
        "002b75e0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005f9cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9aa0.md#insn-005f9cf8) · [`005f9db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9aa0.md#insn-005f9db4)
- 新版 [`005f9d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9ab0.md#insn-005f9d08)

~~~diff
- 005f9cf8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 005f9cf8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 005f9cf8 ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:17:8"]]
- 005f9cf8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 005f9cf8 bytes 1f5c0039
+ 005f9d08 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 005f9d08 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 005f9d08 ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:17:8"]]
+ 005f9d08 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 005f9d08 bytes 1f5c0039
- 005f9db4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 005f9db4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 005f9db4 ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:17:8"]]
- 005f9db4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 005f9db4 bytes 1f5c0039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb513f50b02782d71297a57f0aa52f6e"></a>

### [`005fa8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fa8e8.md) → [`005fa8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fa8f8.md) FUN_005fa8f8

採用 · 移動量 `+0x10` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 10件 [`00467bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467bc0.md) [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md) [`005fe674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe674.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 10件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md) [`005fe684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe684.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005faac4",
      "incomplete_value": true,
      "site": "005faacc",
      "value": [
        "LOAD",
        "16",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:e92:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005faab4",
      "incomplete_value": true,
      "site": "005faabc",
      "value": [
        "LOAD",
        "16",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:f1d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005faac4",
      "incomplete_value": true,
      "site": "005faad0",
      "value": [
        "LOAD",
        "16",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:e92:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005faab4",
      "incomplete_value": true,
      "site": "005faac0",
      "value": [
        "LOAD",
        "16",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:f1d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005faad4",
      "incomplete_value": true,
      "site": "005faad4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005faac4",
      "incomplete_value": true,
      "site": "005faac4",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005fa944",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "byte[23]"
      ]
    ],
    [
      "005faa18",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "byte[23]"
      ]
    ],
    [
      "005faa68",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "byte[23]"
      ]
    ]
  ],
  "added": [
    [
      "005fa944",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "dword"
      ]
    ],
    [
      "005faa18",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "dword"
      ]
    ],
    [
      "005faa68",
      "DATA",
      [
        "storage",
        "00344430",
        null,
        "dword"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005fa930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fa8e8.md#insn-005fa930) · [`005fa9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fa8e8.md#insn-005fa9c0) · [`005faa04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fa8e8.md#insn-005faa04)
- 新版 [`005fa940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fa8f8.md#insn-005fa940) · [`005fa9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fa8f8.md#insn-005fa9d0) · [`005faa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fa8f8.md#insn-005faa14)

~~~diff
- 005fa930 ["INT_ADD", "register:40f0:8", ["const:5fa930:8", "const:4:8"]]
- 005fa930 ["CALL", null, ["callee:00467bd0:8"]]
+ 005fa940 ["INT_ADD", "register:40f0:8", ["const:5fa940:8", "const:4:8"]]
+ 005fa940 ["CALL", null, ["callee:00467bd0:8"]]
- 005fa930 bytes a4b4f997
+ 005fa940 bytes a4b4f997
- 005fa9c0 ["INT_ADD", "register:40f0:8", ["const:5fa9c0:8", "const:4:8"]]
- 005fa9c0 ["CALL", null, ["callee:00470424:8"]]
+ 005fa9d0 ["INT_ADD", "register:40f0:8", ["const:5fa9d0:8", "const:4:8"]]
+ 005fa9d0 ["CALL", null, ["callee:00470424:8"]]
- 005fa9c0 bytes 95d6f997
+ 005fa9d0 bytes 95d6f997
- 005faa04 ["INT_ADD", "register:40f0:8", ["const:5faa04:8", "const:4:8"]]
- 005faa04 ["CALL", null, ["callee:0046c0c4:8"]]
+ 005faa14 ["INT_ADD", "register:40f0:8", ["const:5faa14:8", "const:4:8"]]
+ 005faa14 ["CALL", null, ["callee:0046c0c4:8"]]
- 005faa04 bytes acc5f997
+ 005faa14 bytes acc5f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76c8ee597ff3bb89d4dbd2235bc10d28"></a>

### [`005fb728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fb728.md) → [`005fb738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fb738.md) FUN_005fb738

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 2件 [`0046f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f0ec.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 2件 [`0046f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f0fc.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005fb750",
      "incomplete_value": true,
      "site": "005fb750",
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
      "definition_site": "005fb740",
      "incomplete_value": true,
      "site": "005fb740",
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
      "definition_site": "005fb758",
      "incomplete_value": false,
      "site": "005fb76c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005fb748",
      "incomplete_value": false,
      "site": "005fb75c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:ef8:8"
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
      "definition_site": "005fb760",
      "incomplete_value": false,
      "site": "005fb76c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005fb750",
      "incomplete_value": false,
      "site": "005fb75c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:a18:8"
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
      "005fb74c",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ],
    [
      "005fb758",
      "PARAM",
      [
        "storage",
        "00c66ef8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005fb760",
      "PARAM",
      [
        "storage",
        "00c72a18",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "005fb74c",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "005fb758",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "005fb760",
      "PARAM",
      [
        "storage",
        "00c72ca8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005fb750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fb728.md#insn-005fb750) · [`005fb75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fb728.md#insn-005fb75c) · [`005fb73c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fb728.md#insn-005fb73c)
- 新版 [`005fb760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fb738.md#insn-005fb760) · [`005fb76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fb738.md#insn-005fb76c) · [`005fb74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fb738.md#insn-005fb74c)

~~~diff
- 005fb750 ["COPY", "tmp:0:8", ["const:a18:8"]]
- 005fb750 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005fb750 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005fb750 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005fb760 ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 005fb760 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005fb760 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005fb760 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005fb750 bytes 42602891
+ 005fb760 bytes 42a03291
- 005fb75c ["INT_ADD", "register:40f0:8", ["const:5fb75c:8", "const:4:8"]]
- 005fb75c ["CALL", null, ["callee:00c59940:8"]]
+ 005fb76c ["INT_ADD", "register:40f0:8", ["const:5fb76c:8", "const:4:8"]]
+ 005fb76c ["CALL", null, ["callee:00c59940:8"]]
- 005fb75c bytes d5771994
+ 005fb76c bytes 75781994
- 005fb73c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a38:8"]]
- 005fb73c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005fb74c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
+ 005fb74c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005fb73c bytes 081d45f9
+ 005fb74c bytes 085d46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b1d2dbfd80f3b99a1b989ac1baf606e"></a>

### [`005fbd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fbd2c.md) → [`005fbd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fbd3c.md) FUN_005fbd3c

採用 · 移動量 `+0x10` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005fb830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fb830.md) · 呼出先 52件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md) [`0046de1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de1c.md) [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md)
- 新版 呼出元 1件 [`005fb840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fb840.md) · 呼出先 52件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`0046de2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de2c.md) [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.00% / 新版 99.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005fc08c",
      "incomplete_value": false,
      "site": "005fc094",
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
            "const:26d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005fc07c",
      "incomplete_value": false,
      "site": "005fc084",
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
            "const:38c:8"
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005fc164",
      "incomplete_value": false,
      "site": "005fc170",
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
            "const:26d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005fc154",
      "incomplete_value": false,
      "site": "005fc160",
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
            "const:38c:8"
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005fc244",
      "incomplete_value": false,
      "site": "005fc24c",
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
            "const:374:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005fc234",
      "incomplete_value": false,
      "site": "005fc23c",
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
            "const:408:8"
          ]
        ]
      ]
    },
    "ordinal": 50,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005fc08c",
      "PARAM",
      [
        "storage",
        "002b638c",
        null,
        "string"
      ]
    ],
    [
      "005fc164",
      "PARAM",
      [
        "storage",
        "002b638c",
        null,
        "string"
      ]
    ],
    [
      "005fc244",
      "PARAM",
      [
        "storage",
        "002b8408",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005fc08c",
      "PARAM",
      [
        "storage",
        "002b626d",
        null,
        "string"
      ]
    ],
    [
      "005fc164",
      "PARAM",
      [
        "storage",
        "002b626d",
        null,
        "string"
      ]
    ],
    [
      "005fc244",
      "PARAM",
      [
        "storage",
        "002b8374",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005fc084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fbd2c.md#insn-005fc084) · [`005fc094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fbd2c.md#insn-005fc094) · [`005fc160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fb/005fbd2c.md#insn-005fc160)
- 新版 [`005fc094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fbd3c.md#insn-005fc094) · [`005fc0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fbd3c.md#insn-005fc0a4) · [`005fc170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fb/005fbd3c.md#insn-005fc170)

~~~diff
- 005fc084 ["INT_ADD", "register:40f0:8", ["const:5fc084:8", "const:4:8"]]
- 005fc084 ["CALL", null, ["callee:00c593e0:8"]]
+ 005fc094 ["INT_ADD", "register:40f0:8", ["const:5fc094:8", "const:4:8"]]
+ 005fc094 ["CALL", null, ["callee:00c593e0:8"]]
- 005fc084 bytes 33741994
+ 005fc094 bytes d3741994
- 005fc094 ["INT_ADD", "register:40f0:8", ["const:5fc094:8", "const:4:8"]]
- 005fc094 ["CALL", null, ["callee:00af65ac:8"]]
+ 005fc0a4 ["INT_ADD", "register:40f0:8", ["const:5fc0a4:8", "const:4:8"]]
+ 005fc0a4 ["CALL", null, ["callee:00af65ac:8"]]
- 005fc094 bytes a5e81394
+ 005fc0a4 bytes 42e91394
- 005fc160 ["INT_ADD", "register:40f0:8", ["const:5fc160:8", "const:4:8"]]
- 005fc160 ["CALL", null, ["callee:00c593e0:8"]]
+ 005fc170 ["INT_ADD", "register:40f0:8", ["const:5fc170:8", "const:4:8"]]
+ 005fc170 ["CALL", null, ["callee:00c593e0:8"]]
- 005fc160 bytes fc731994
+ 005fc170 bytes 9c741994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61a584b38491bdf88d44f21a9478b3a8"></a>

### [`005fe048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe048.md) → [`005fe058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe058.md) FUN_005fe058

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00718b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00718/00718b7c.md) · 呼出先 28件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`005e1380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1380.md) [`005e1f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1f08.md) [`005e1f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1f20.md)
- 新版 呼出元 2件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00718b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00718/00718b88.md) · 呼出先 28件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005e1390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1390.md) [`005e1f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1f18.md) [`005e1f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1f30.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.49% / 新版 97.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe094",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe084",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe0f8",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe0e8",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe118",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005fe108",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 10,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005fe094",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "005fe0f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "005fe118",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "005fe094",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "005fe0f8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "005fe118",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005fe084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe048.md#insn-005fe084) · [`005fe0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe048.md#insn-005fe0d8) · [`005fe0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe048.md#insn-005fe0e8)
- 新版 [`005fe094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe058.md#insn-005fe094) · [`005fe0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe058.md#insn-005fe0e8) · [`005fe0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe058.md#insn-005fe0f8)

~~~diff
- 005fe084 ["INT_ADD", "register:40f0:8", ["const:5fe084:8", "const:4:8"]]
- 005fe084 ["CALL", null, ["ram:47b054:8"]]
+ 005fe094 ["INT_ADD", "register:40f0:8", ["const:5fe094:8", "const:4:8"]]
+ 005fe094 ["CALL", null, ["ram:47b064:8"]]
- 005fe084 bytes f4f3f997
+ 005fe094 bytes f4f3f997
- 005fe0d8 ["INT_ADD", "register:40f0:8", ["const:5fe0d8:8", "const:4:8"]]
- 005fe0d8 ["CALL", null, ["callee:00af3c8c:8"]]
+ 005fe0e8 ["INT_ADD", "register:40f0:8", ["const:5fe0e8:8", "const:4:8"]]
+ 005fe0e8 ["CALL", null, ["callee:00af3c8c:8"]]
- 005fe0d8 bytes 4cd61394
+ 005fe0e8 bytes e9d61394
- 005fe0e8 ["INT_ADD", "register:40f0:8", ["const:5fe0e8:8", "const:4:8"]]
- 005fe0e8 ["CALL", null, ["ram:47b054:8"]]
+ 005fe0f8 ["INT_ADD", "register:40f0:8", ["const:5fe0f8:8", "const:4:8"]]
+ 005fe0f8 ["CALL", null, ["ram:47b064:8"]]
- 005fe0e8 bytes dbf3f997
+ 005fe0f8 bytes dbf3f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ead29bf09c6b69d716d8b33f30faf5f1"></a>

### [`005fe624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe624.md) → [`005fe634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe634.md) FUN_005fe634

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005f7d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f7/005f7d30.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`005f7d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f7/005f7d40.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005fe640",
      "incomplete_value": false,
      "site": "005fe644",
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
      "definition_site": "005fe630",
      "incomplete_value": false,
      "site": "005fe634",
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
      "005fe640",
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
      "005fe640",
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

- 旧版 [`005fe634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe624.md#insn-005fe634) · [`005fe62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe624.md#insn-005fe62c) · [`005fe630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe624.md#insn-005fe630)
- 新版 [`005fe644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe634.md#insn-005fe644) · [`005fe63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe634.md#insn-005fe63c) · [`005fe640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe634.md#insn-005fe640)

~~~diff
- 005fe634 ["INT_ADD", "register:40f0:8", ["const:5fe634:8", "const:4:8"]]
- 005fe634 ["CALL", null, ["callee:0043bae8:8"]]
+ 005fe644 ["INT_ADD", "register:40f0:8", ["const:5fe644:8", "const:4:8"]]
+ 005fe644 ["CALL", null, ["callee:0043bae8:8"]]
- 005fe634 bytes 29f5f897
+ 005fe644 bytes 29f5f897
- 005fe62c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005fe63c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005fe62c bytes c0e5ffd0
+ 005fe63c bytes c0e5ffb0
- 005fe630 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005fe630 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005fe630 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005fe630 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005fe640 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005fe640 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe640 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe640 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005fe630 bytes 006c0191
+ 005fe640 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81101190982bc080618c1d766648f180"></a>

### [`005fe638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe638.md) → [`005fe648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe648.md) FUN_005fe648

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`005f8c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f8/005f8c10.md) [`005f9084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9084.md) [`005f9270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9270.md) [`00713760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00713/00713760.md) [`00714664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00714/00714664.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 8件 [`005f8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f8/005f8c20.md) [`005f9094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9094.md) [`005f9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9280.md) [`0071376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00713/0071376c.md) [`00714670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714670.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "005fe654",
      "incomplete_value": false,
      "site": "005fe658",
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
      "definition_site": "005fe644",
      "incomplete_value": false,
      "site": "005fe648",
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
      "005fe654",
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
      "005fe654",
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

- 旧版 [`005fe648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe638.md#insn-005fe648) · [`005fe640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe638.md#insn-005fe640) · [`005fe644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe638.md#insn-005fe644)
- 新版 [`005fe658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe648.md#insn-005fe658) · [`005fe650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe648.md#insn-005fe650) · [`005fe654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe648.md#insn-005fe654)

~~~diff
- 005fe648 ["INT_ADD", "register:40f0:8", ["const:5fe648:8", "const:4:8"]]
- 005fe648 ["CALL", null, ["callee:00442ca0:8"]]
+ 005fe658 ["INT_ADD", "register:40f0:8", ["const:5fe658:8", "const:4:8"]]
+ 005fe658 ["CALL", null, ["callee:00442ca0:8"]]
- 005fe648 bytes 9211f997
+ 005fe658 bytes 9211f997
- 005fe640 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005fe650 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005fe640 bytes c0e5ffd0
+ 005fe650 bytes c0e5ffb0
- 005fe644 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005fe644 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005fe644 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005fe644 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005fe654 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005fe654 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe654 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe654 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005fe644 bytes 006c0191
+ 005fe654 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58992caecf0b56b078df306121bf0d9c"></a>

### [`005fe64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe64c.md) → [`005fe65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe65c.md) FUN_005fe65c

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`005f9270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9270.md) [`00713760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00713/00713760.md) [`0071452c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00714/0071452c.md) [`00714664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00714/00714664.md) [`00715908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00715/00715908.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 5件 [`005f9280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9280.md) [`0071376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00713/0071376c.md) [`00714538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714538.md) [`00714670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00714/00714670.md) [`00715914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00715/00715914.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005fe668",
      "incomplete_value": false,
      "site": "005fe66c",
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
      "definition_site": "005fe658",
      "incomplete_value": false,
      "site": "005fe65c",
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
      "005fe668",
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
      "005fe668",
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

- 旧版 [`005fe65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe64c.md#insn-005fe65c) · [`005fe654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe64c.md#insn-005fe654) · [`005fe658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe64c.md#insn-005fe658)
- 新版 [`005fe66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe65c.md#insn-005fe66c) · [`005fe664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe65c.md#insn-005fe664) · [`005fe668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe65c.md#insn-005fe668)

~~~diff
- 005fe65c ["INT_ADD", "register:40f0:8", ["const:5fe65c:8", "const:4:8"]]
- 005fe65c ["CALL", null, ["callee:0043bae8:8"]]
+ 005fe66c ["INT_ADD", "register:40f0:8", ["const:5fe66c:8", "const:4:8"]]
+ 005fe66c ["CALL", null, ["callee:0043bae8:8"]]
- 005fe65c bytes 1ff5f897
+ 005fe66c bytes 1ff5f897
- 005fe654 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005fe664 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005fe654 bytes c0e5ffd0
+ 005fe664 bytes c0e5ffb0
- 005fe658 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005fe658 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005fe658 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005fe658 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005fe668 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005fe668 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe668 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe668 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005fe658 bytes 006c0191
+ 005fe668 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fccf9fb481a1bf226632c13fea772447"></a>

### [`005fe660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe660.md) → [`005fe670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe670.md) FUN_005fe670

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005f993c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f993c.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`005f994c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f994c.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "005fe67c",
      "incomplete_value": false,
      "site": "005fe680",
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
      "definition_site": "005fe66c",
      "incomplete_value": false,
      "site": "005fe670",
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
      "005fe67c",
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
      "005fe67c",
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

- 旧版 [`005fe670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe660.md#insn-005fe670) · [`005fe668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe660.md#insn-005fe668) · [`005fe66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe660.md#insn-005fe66c)
- 新版 [`005fe680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe670.md#insn-005fe680) · [`005fe678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe670.md#insn-005fe678) · [`005fe67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe670.md#insn-005fe67c)

~~~diff
- 005fe670 ["INT_ADD", "register:40f0:8", ["const:5fe670:8", "const:4:8"]]
- 005fe670 ["CALL", null, ["callee:00442ca0:8"]]
+ 005fe680 ["INT_ADD", "register:40f0:8", ["const:5fe680:8", "const:4:8"]]
+ 005fe680 ["CALL", null, ["callee:00442ca0:8"]]
- 005fe670 bytes 8811f997
+ 005fe680 bytes 8811f997
- 005fe668 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005fe678 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005fe668 bytes c0e5ffd0
+ 005fe678 bytes c0e5ffb0
- 005fe66c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005fe66c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005fe66c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005fe66c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005fe67c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005fe67c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe67c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe67c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005fe66c bytes 006c0191
+ 005fe67c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b3faee7309e0e21dc827ce5641ee6ca"></a>

### [`005fe674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe674.md) → [`005fe684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe684.md) FUN_005fe684

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`005f9aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f9/005f9aa0.md) [`005fa8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fa8e8.md) [`00715808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00715/00715808.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 3件 [`005f9ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f9/005f9ab0.md) [`005fa8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fa8f8.md) [`00715814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00715/00715814.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "005fe690",
      "incomplete_value": false,
      "site": "005fe694",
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
      "definition_site": "005fe680",
      "incomplete_value": false,
      "site": "005fe684",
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
      "005fe690",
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
      "005fe690",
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

- 旧版 [`005fe684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe674.md#insn-005fe684) · [`005fe67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe674.md#insn-005fe67c) · [`005fe680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fe674.md#insn-005fe680)
- 新版 [`005fe694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe684.md#insn-005fe694) · [`005fe68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe684.md#insn-005fe68c) · [`005fe690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fe684.md#insn-005fe690)

~~~diff
- 005fe684 ["INT_ADD", "register:40f0:8", ["const:5fe684:8", "const:4:8"]]
- 005fe684 ["CALL", null, ["callee:00442ca0:8"]]
+ 005fe694 ["INT_ADD", "register:40f0:8", ["const:5fe694:8", "const:4:8"]]
+ 005fe694 ["CALL", null, ["callee:00442ca0:8"]]
- 005fe684 bytes 8311f997
+ 005fe694 bytes 8311f997
- 005fe67c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005fe68c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005fe67c bytes c0e5ffd0
+ 005fe68c bytes c0e5ffb0
- 005fe680 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005fe680 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005fe680 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005fe680 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005fe690 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005fe690 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe690 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005fe690 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005fe680 bytes 006c0191
+ 005fe690 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed9284df75bbc6f8d5287cd28c2b1645"></a>

### [`00605594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605594.md) → [`006055a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/006055a4.md) FUN_006055a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) · 呼出先 4件 [`00616548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616548.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) · 呼出先 4件 [`00616558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616558.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060561c",
      "incomplete_value": true,
      "site": "00605620",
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
      "definition_site": "0060560c",
      "incomplete_value": true,
      "site": "00605610",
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
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006055d0",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ],
    [
      "006055dc",
      "DATA",
      [
        "storage",
        "00c8c850",
        null,
        "undefined *"
      ]
    ],
    [
      "00605614",
      "READ",
      [
        "storage",
        "00c9c408",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "006055d0",
      "READ",
      [
        "storage",
        "00c9c6a0",
        null,
        "pointer"
      ]
    ],
    [
      "006055dc",
      "DATA",
      [
        "storage",
        "00c8cae0",
        null,
        "undefined *"
      ]
    ],
    [
      "00605614",
      "READ",
      [
        "storage",
        "00c9c698",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006055c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605594.md#insn-006055c0) · [`006055dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605594.md#insn-006055dc) · [`006055f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605594.md#insn-006055f0)
- 新版 [`006055d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/006055a4.md#insn-006055d0) · [`006055ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/006055a4.md#insn-006055ec) · [`00605600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/006055a4.md#insn-00605600)

~~~diff
- 006055c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 006055c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 006055d0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6a0:8"]]
+ 006055d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 006055c0 bytes 080942f9
+ 006055d0 bytes 085143f9
- 006055dc ["INT_ADD", "register:40f0:8", ["const:6055dc:8", "const:4:8"]]
- 006055dc ["CALL", null, ["callee:00c55020:8"]]
+ 006055ec ["INT_ADD", "register:40f0:8", ["const:6055ec:8", "const:4:8"]]
+ 006055ec ["CALL", null, ["callee:00c55020:8"]]
- 006055dc bytes ed3d1994
+ 006055ec bytes 8d3e1994
- 006055f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 006055f0 ["INT_ADD", "register:40f0:8", ["const:6055f0:8", "const:4:8"]]
- 006055f0 ["CALLIND", null, ["register:0:8"]]
+ 00605600 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00605600 ["INT_ADD", "register:40f0:8", ["const:605600:8", "const:4:8"]]
+ 00605600 ["CALLIND", null, ["register:0:8"]]
- 006055f0 bytes 00013fd6
+ 00605600 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46475588112745f259e728d7af19f6f0"></a>

### [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) → [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) FUN_00605654

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 61件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cfd4.md) [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 61件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cfe4.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.78% / 新版 98.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006056b8",
      "value": [
        "leaf",
        "ram:803c88:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006056a8",
      "value": [
        "leaf",
        "ram:803b48:8"
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00605700",
      "value": [
        "leaf",
        "ram:a6b084:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006056f0",
      "value": [
        "leaf",
        "ram:a6ae00:8"
      ]
    },
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0060575c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0060574c",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 14,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006056b8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00803b48"
      ]
    ],
    [
      "00605700",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6ae00"
      ]
    ],
    [
      "0060575c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "006056b8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00803c88"
      ]
    ],
    [
      "00605700",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6b084"
      ]
    ],
    [
      "0060575c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006056a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md#insn-006056a8) · [`006056e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md#insn-006056e0) · [`006056f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md#insn-006056f0)
- 新版 [`006056b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md#insn-006056b8) · [`006056f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md#insn-006056f0) · [`00605700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md#insn-00605700)

~~~diff
- 006056a8 ["INT_ADD", "register:40f0:8", ["const:6056a8:8", "const:4:8"]]
- 006056a8 ["CALL", null, ["ram:803b48:8"]]
+ 006056b8 ["INT_ADD", "register:40f0:8", ["const:6056b8:8", "const:4:8"]]
+ 006056b8 ["CALL", null, ["ram:803c88:8"]]
- 006056a8 bytes 28f90794
+ 006056b8 bytes 74f90794
- 006056e0 ["INT_ADD", "register:40f0:8", ["const:6056e0:8", "const:4:8"]]
- 006056e0 ["CALL", null, ["callee:00a6aa70:8"]]
+ 006056f0 ["INT_ADD", "register:40f0:8", ["const:6056f0:8", "const:4:8"]]
+ 006056f0 ["CALL", null, ["callee:00a6aa70:8"]]
- 006056e0 bytes 43941194
+ 006056f0 bytes e0941194
- 006056f0 ["INT_ADD", "register:40f0:8", ["const:6056f0:8", "const:4:8"]]
- 006056f0 ["CALL", null, ["ram:a6ae00:8"]]
+ 00605700 ["INT_ADD", "register:40f0:8", ["const:605700:8", "const:4:8"]]
+ 00605700 ["CALL", null, ["ram:a6b084:8"]]
- 006056f0 bytes c4951194
+ 00605700 bytes 61961194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffd12619abd5add0f963f1db770c4c48"></a>

### [`006068c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/006068c4.md) → [`006068d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md) FUN_006068d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 22件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cebc.md) [`0046cfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cfd4.md) [`0048a2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2ac.md) [`00616548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616548.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 22件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0046cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cfe4.md) [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`00616558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616558.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006069e8",
      "incomplete_value": false,
      "site": "006069e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006069d8",
      "incomplete_value": false,
      "site": "006069d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:d68:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00606cd4",
      "incomplete_value": false,
      "site": "00606cd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00606cc4",
      "incomplete_value": false,
      "site": "00606cc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:de8:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00606914",
      "incomplete_value": true,
      "site": "00606914",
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
      "definition_site": "00606904",
      "incomplete_value": true,
      "site": "00606904",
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
      "00606910",
      "READ",
      [
        "storage",
        "00ca5a38",
        null,
        "undefined8"
      ]
    ],
    [
      "0060691c",
      "PARAM",
      [
        "storage",
        "00c66ef8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00606924",
      "PARAM",
      [
        "storage",
        "00c72a18",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00606910",
      "READ",
      [
        "storage",
        "00ca5cb8",
        null,
        "undefined8"
      ]
    ],
    [
      "0060691c",
      "PARAM",
      [
        "storage",
        "00c67188",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00606924",
      "PARAM",
      [
        "storage",
        "00c72ca8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0060690c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/006068c4.md#insn-0060690c) · [`00606914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/006068c4.md#insn-00606914) · [`0060691c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/006068c4.md#insn-0060691c)
- 新版 [`0060691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md#insn-0060691c) · [`00606924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md#insn-00606924) · [`0060692c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md#insn-0060692c)

~~~diff
- 0060690c ["COPY", "tmp:0:8", ["const:ef8:8"]]
- 0060690c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0060690c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0060690c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0060691c ["COPY", "tmp:0:8", ["const:188:8"]]
+ 0060691c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0060691c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0060691c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0060690c bytes 21e03b91
+ 0060691c bytes 21200691
- 00606914 ["COPY", "tmp:0:8", ["const:a18:8"]]
- 00606914 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00606914 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00606914 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00606924 ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 00606924 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00606924 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00606924 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00606914 bytes 42602891
+ 00606924 bytes 42a03291
- 0060691c ["INT_ADD", "register:40f0:8", ["const:60691c:8", "const:4:8"]]
- 0060691c ["CALL", null, ["callee:00c59940:8"]]
+ 0060692c ["INT_ADD", "register:40f0:8", ["const:60692c:8", "const:4:8"]]
+ 0060692c ["CALL", null, ["callee:00c59940:8"]]
- 0060691c bytes 654b1994
+ 0060692c bytes 054c1994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e10c671b6b20654585b333a5cb91db95"></a>

### [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) → [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) FUN_00606ee4

採用 · 移動量 `+0x10` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 149件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0043eb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 149件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.81% / 新版 95.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 30件, `call_target` 25件, `store_value` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00607260",
      "incomplete_value": true,
      "site": "00607260",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00607250",
      "incomplete_value": true,
      "site": "00607250",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "ordinal": 44,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00607294",
      "incomplete_value": false,
      "site": "00607294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:278:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00607284",
      "incomplete_value": false,
      "site": "00607284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "ordinal": 46,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00607458",
      "incomplete_value": false,
      "site": "00607460",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00607448",
      "incomplete_value": false,
      "site": "00607450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:9f8:8"
          ]
        ]
      ]
    },
    "ordinal": 51,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00606f60",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "00606f70",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "00607124",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "00606f60",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "00606f70",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "00607124",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00607114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md#insn-00607114) · [`00607240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md#insn-00607240) · [`00607274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md#insn-00607274)
- 新版 [`00607124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md#insn-00607124) · [`00607250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md#insn-00607250) · [`00607284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md#insn-00607284)

~~~diff
- 00607114 ["INT_ADD", "register:40f0:8", ["const:607114:8", "const:4:8"]]
- 00607114 ["CALL", null, ["ram:47b054:8"]]
+ 00607124 ["INT_ADD", "register:40f0:8", ["const:607124:8", "const:4:8"]]
+ 00607124 ["CALL", null, ["ram:47b064:8"]]
- 00607114 bytes d0cff997
+ 00607124 bytes d0cff997
- 00607240 ["INT_ADD", "register:40f0:8", ["const:607240:8", "const:4:8"]]
- 00607240 ["CALL", null, ["callee:0048d1c4:8"]]
+ 00607250 ["INT_ADD", "register:40f0:8", ["const:607250:8", "const:4:8"]]
+ 00607250 ["CALL", null, ["callee:0048d1c4:8"]]
- 00607240 bytes dd17fa97
+ 00607250 bytes dd17fa97
- 00607274 ["INT_ADD", "register:40f0:8", ["const:607274:8", "const:4:8"]]
- 00607274 ["CALL", null, ["callee:008bc034:8"]]
+ 00607284 ["INT_ADD", "register:40f0:8", ["const:607284:8", "const:4:8"]]
+ 00607284 ["CALL", null, ["callee:008bc034:8"]]
- 00607274 bytes 96d20a94
+ 00607284 bytes 6cd30a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d6c80cc0cf1f70de9250e455e13e188"></a>

### [`0060da14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060da14.md) → [`0060da24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060da24.md) FUN_0060da24

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 8件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`00493168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md) [`00615b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615b38.md) [`0071d53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071d/0071d53c.md)
- 新版 呼出元 2件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) [`00615b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615b48.md) [`0071d548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071d/0071d548.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.54% / 新版 95.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060da5c",
      "incomplete_value": true,
      "site": "0060da74",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:e09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060da4c",
      "incomplete_value": true,
      "site": "0060da64",
      "value": [
        "LOAD",
        "16",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:e94:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060da78",
      "incomplete_value": true,
      "site": "0060da78",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060da68",
      "incomplete_value": true,
      "site": "0060da68",
      "value": [
        "LOAD",
        "8",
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
              [
                "leaf",
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060db40",
      "incomplete_value": true,
      "site": "0060db4c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:eca:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060db30",
      "incomplete_value": true,
      "site": "0060db3c",
      "value": [
        "LOAD",
        "8",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:f55:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0060da5c",
      "READ",
      [
        "storage",
        "002b0e94",
        null,
        "string"
      ]
    ],
    [
      "0060da60",
      "READ",
      [
        "storage",
        "002b0ea2",
        null,
        "string"
      ]
    ],
    [
      "0060db24",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071d53c"
      ]
    ]
  ],
  "added": [
    [
      "0060da5c",
      "READ",
      [
        "storage",
        "002b0e09",
        null,
        "string"
      ]
    ],
    [
      "0060da60",
      "READ",
      [
        "storage",
        "002b0e17",
        null,
        "string"
      ]
    ],
    [
      "0060db24",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0071d548"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0060db14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060da14.md#insn-0060db14) · [`0060db2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060da14.md#insn-0060db2c) · [`0060da40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060d/0060da14.md#insn-0060da40)
- 新版 [`0060db24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060da24.md#insn-0060db24) · [`0060db3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060da24.md#insn-0060db3c) · [`0060da50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060d/0060da24.md#insn-0060da50)

~~~diff
- 0060db14 ["INT_ADD", "register:40f0:8", ["const:60db14:8", "const:4:8"]]
- 0060db14 ["CALL", null, ["ram:71d53c:8"]]
+ 0060db24 ["INT_ADD", "register:40f0:8", ["const:60db24:8", "const:4:8"]]
+ 0060db24 ["CALL", null, ["ram:71d548:8"]]
- 0060db14 bytes 8a3e0494
+ 0060db24 bytes 893e0494
- 0060db2c ["COPY", "tmp:0:8", ["const:f55:8"]]
- 0060db2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0060db2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0060db2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0060db3c ["COPY", "tmp:0:8", ["const:eca:8"]]
+ 0060db3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0060db3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0060db3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0060db2c bytes 08553d91
+ 0060db3c bytes 08293b91
- 0060da40 ["COPY", "tmp:0:8", ["const:e94:8"]]
- 0060da40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0060da40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0060da40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0060da50 ["COPY", "tmp:0:8", ["const:e09:8"]]
+ 0060da50 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0060da50 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0060da50 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0060da40 bytes 29513a91
+ 0060da50 bytes 29253891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dd1b66c325e8f7dc74af7d0f68b7b9e"></a>

### [`0060e4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md) → [`0060e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md) FUN_0060e4c4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`0061749c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061749c.md) [`00935604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00935/00935604.md) · 呼出先 37件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0046de1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de1c.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md)
- 新版 呼出元 4件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`006174ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md) [`0093596c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/0093596c.md) · 呼出先 37件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0046de2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de2c.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.21% / 新版 97.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060e8a0",
      "incomplete_value": true,
      "site": "0060e8b4",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:3a2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060e890",
      "incomplete_value": true,
      "site": "0060e8a4",
      "value": [
        "LOAD",
        "16",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:436:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0060e8a4",
      "incomplete_value": true,
      "site": "0060e8b8",
      "value": [
        "LOAD",
        "16",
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
              [
                "leaf",
                "const:c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060e894",
      "incomplete_value": true,
      "site": "0060e8a8",
      "value": [
        "LOAD",
        "16",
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
              [
                "leaf",
                "const:c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0060e8ec",
      "incomplete_value": false,
      "site": "0060e8ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:4a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060e8dc",
      "incomplete_value": false,
      "site": "0060e8dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0060e5b8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ],
    [
      "0060e5e0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00805030"
      ]
    ],
    [
      "0060e69c",
      "DATA",
      [
        "storage",
        "0039b810",
        null,
        "dword"
      ]
    ]
  ],
  "added": [
    [
      "0060e5b8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "0060e5e0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00805170"
      ]
    ],
    [
      "0060e69c",
      "DATA",
      [
        "storage",
        "0039b810",
        null,
        "qword"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0060e5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md#insn-0060e5a8) · [`0060e5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md#insn-0060e5d0) · [`0060e8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md#insn-0060e8cc)
- 新版 [`0060e5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md#insn-0060e5b8) · [`0060e5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md#insn-0060e5e0) · [`0060e8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md#insn-0060e8dc)

~~~diff
- 0060e5a8 ["INT_ADD", "register:40f0:8", ["const:60e5a8:8", "const:4:8"]]
- 0060e5a8 ["CALL", null, ["ram:a66e50:8"]]
+ 0060e5b8 ["INT_ADD", "register:40f0:8", ["const:60e5b8:8", "const:4:8"]]
+ 0060e5b8 ["CALL", null, ["ram:a670d4:8"]]
- 0060e5a8 bytes 2a621194
+ 0060e5b8 bytes c7621194
- 0060e5d0 ["INT_ADD", "register:40f0:8", ["const:60e5d0:8", "const:4:8"]]
- 0060e5d0 ["CALL", null, ["ram:805030:8"]]
+ 0060e5e0 ["INT_ADD", "register:40f0:8", ["const:60e5e0:8", "const:4:8"]]
+ 0060e5e0 ["CALL", null, ["ram:805170:8"]]
- 0060e5d0 bytes 98da0794
+ 0060e5e0 bytes e4da0794
- 0060e8cc ["INT_ADD", "register:40f0:8", ["const:60e8cc:8", "const:4:8"]]
- 0060e8cc ["CALL", null, ["callee:0048d1c4:8"]]
+ 0060e8dc ["INT_ADD", "register:40f0:8", ["const:60e8dc:8", "const:4:8"]]
+ 0060e8dc ["CALL", null, ["callee:0048d1c4:8"]]
- 0060e8cc bytes 3afaf997
+ 0060e8dc bytes 3afaf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6d132f53eb23940ad0d08c0d7510166"></a>

### [`0060ef40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060ef40.md) → [`0060ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md) FUN_0060ef50

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 38件 [`00467e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e50.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`00468fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468fc8.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 38件 [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468fd8.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.03% / 新版 98.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0060ff4c",
      "incomplete_value": true,
      "site": "0060ff50",
      "value": [
        "LOAD",
        "8",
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
                "const:cb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060ff3c",
      "incomplete_value": true,
      "site": "0060ff40",
      "value": [
        "LOAD",
        "8",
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
                "const:a38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 114,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0060ff38",
      "incomplete_value": false,
      "site": "0060ff50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060ff28",
      "incomplete_value": false,
      "site": "0060ff40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 114,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0060ff44",
      "incomplete_value": false,
      "site": "0060ff50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0060ff34",
      "incomplete_value": false,
      "site": "0060ff40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:f08:8"
          ]
        ]
      ]
    },
    "ordinal": 114,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0060f000",
      "DATA",
      [
        "storage",
        "0038f342",
        null,
        "byte[63]"
      ]
    ],
    [
      "0060f004",
      "DATA",
      [
        "storage",
        "0038f343",
        null,
        "byte[63]"
      ]
    ],
    [
      "0060f01c",
      "DATA",
      [
        "storage",
        "0038f341",
        null,
        "byte[63]"
      ]
    ]
  ],
  "added": [
    [
      "0060f000",
      "DATA",
      [
        "storage",
        "0038f342",
        null,
        "byte[11]"
      ]
    ],
    [
      "0060f004",
      "DATA",
      [
        "storage",
        "0038f343",
        null,
        "byte[11]"
      ]
    ],
    [
      "0060f01c",
      "DATA",
      [
        "storage",
        "0038f341",
        null,
        "byte[11]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0060ff30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060ef40.md#insn-0060ff30) · [`0060ff40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060ef40.md#insn-0060ff40) · [`0060ff50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060ef40.md#insn-0060ff50)
- 新版 [`0060ff40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md#insn-0060ff40) · [`0060ff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md#insn-0060ff50) · [`0060ff60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md#insn-0060ff60)

~~~diff
- 0060ff30 ["COPY", "register:4010:8", ["const:c66000:8"]]
+ 0060ff40 ["COPY", "register:4010:8", ["const:c67000:8"]]
- 0060ff30 bytes a23200f0
+ 0060ff40 bytes c2320090
- 0060ff40 ["INT_ADD", "register:40f0:8", ["const:60ff40:8", "const:4:8"]]
- 0060ff40 ["CALL", null, ["callee:00c59940:8"]]
+ 0060ff50 ["INT_ADD", "register:40f0:8", ["const:60ff50:8", "const:4:8"]]
+ 0060ff50 ["CALL", null, ["callee:00c59940:8"]]
- 0060ff40 bytes dc251994
+ 0060ff50 bytes 7c261994
- 0060ff50 ["INT_ADD", "register:40f0:8", ["const:60ff50:8", "const:4:8"]]
- 0060ff50 ["CALL", null, ["callee:008bb098:8"]]
+ 0060ff60 ["INT_ADD", "register:40f0:8", ["const:60ff60:8", "const:4:8"]]
+ 0060ff60 ["CALL", null, ["callee:008bb098:8"]]
- 0060ff50 bytes 78ab0a94
+ 0060ff60 bytes 4eac0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be19c812e1ca1c4e7e7600f16a25b7ad"></a>

### [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) → [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) FUN_006107bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 68件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cde4.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 68件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cdf4.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 16件, `call_target` 12件, `store_destination` 4件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006108e4",
      "incomplete_value": false,
      "site": "006108e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006108d4",
      "incomplete_value": false,
      "site": "006108d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:cf8:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00610f00",
      "incomplete_value": false,
      "site": "00610f00",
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
                "const:ca6000:8"
              ],
              [
                "leaf",
                "const:240:8"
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
      "definition_site": "00610ef0",
      "incomplete_value": false,
      "site": "00610ef0",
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
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:fc0:8"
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
    "ordinal": 69,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00610f04",
      "incomplete_value": false,
      "site": "00610f04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00610ef4",
      "incomplete_value": false,
      "site": "00610ef4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
          ]
        ]
      ]
    },
    "ordinal": 70,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006108a8",
      "READ",
      [
        "storage",
        "002a8f28",
        null,
        "string"
      ]
    ],
    [
      "006108ac",
      "READ",
      [
        "storage",
        "002a8f32",
        null,
        "string"
      ]
    ],
    [
      "006108e4",
      "DATA",
      [
        "storage",
        "00c73cf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006108a8",
      "READ",
      [
        "storage",
        "002a8e9d",
        null,
        "string"
      ]
    ],
    [
      "006108ac",
      "READ",
      [
        "storage",
        "002a8ea7",
        null,
        "string"
      ]
    ],
    [
      "006108e4",
      "DATA",
      [
        "storage",
        "00c73f88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006108c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md#insn-006108c4) · [`0061095c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md#insn-0061095c) · [`006109dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md#insn-006109dc)
- 新版 [`006108d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md#insn-006108d4) · [`0061096c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md#insn-0061096c) · [`006109ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md#insn-006109ec)

~~~diff
- 006108c4 ["INT_ADD", "register:40f0:8", ["const:6108c4:8", "const:4:8"]]
- 006108c4 ["CALL", null, ["callee:0048d1c4:8"]]
+ 006108d4 ["INT_ADD", "register:40f0:8", ["const:6108d4:8", "const:4:8"]]
+ 006108d4 ["CALL", null, ["callee:0048d1c4:8"]]
- 006108c4 bytes 3cf2f997
+ 006108d4 bytes 3cf2f997
- 0061095c ["INT_ADD", "register:40f0:8", ["const:61095c:8", "const:4:8"]]
- 0061095c ["CALL", null, ["ram:a66e50:8"]]
+ 0061096c ["INT_ADD", "register:40f0:8", ["const:61096c:8", "const:4:8"]]
+ 0061096c ["CALL", null, ["ram:a670d4:8"]]
- 0061095c bytes 3d591194
+ 0061096c bytes da591194
- 006109dc ["INT_ADD", "register:40f0:8", ["const:6109dc:8", "const:4:8"]]
- 006109dc ["CALL", null, ["ram:6053dc:8"]]
+ 006109ec ["INT_ADD", "register:40f0:8", ["const:6109ec:8", "const:4:8"]]
+ 006109ec ["CALL", null, ["ram:6053ec:8"]]
- 006109dc bytes 80d2ff97
+ 006109ec bytes 80d2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-281db75ebe7fa0850f8c7d9b2924aa61"></a>

### [`00612250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md) → [`00612260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md) FUN_00612260

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`006268b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00626/006268b4.md) · 呼出先 15件 [`005e64f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e6/005e64f4.md) [`0071c868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071c/0071c868.md) [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00803c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803c64.md) [`00803e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803e9c.md)
- 新版 呼出元 2件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`006268c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/006268c4.md) · 呼出先 15件 [`005e6504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e6/005e6504.md) [`0071c874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c874.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`00803fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803fdc.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.48% / 新版 93.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00612338",
      "incomplete_value": false,
      "site": "00612344",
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
            "const:5e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00612328",
      "incomplete_value": false,
      "site": "00612334",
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
            "const:67d:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00612370",
      "incomplete_value": false,
      "site": "00612374",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00612360",
      "incomplete_value": false,
      "site": "00612364",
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
            "const:ec3:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006123b8",
      "incomplete_value": false,
      "site": "006123c0",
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
            "const:b2b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006123a8",
      "incomplete_value": false,
      "site": "006123b0",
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
            "const:bb6:8"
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
      "00612318",
      "DATA",
      [
        "storage",
        "002aeb6f",
        null,
        "string"
      ]
    ],
    [
      "00612344",
      "DATA",
      [
        "storage",
        "002b767d",
        null,
        "string"
      ]
    ],
    [
      "00612374",
      "DATA",
      [
        "storage",
        "002b1ec3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00612318",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "00612344",
      "DATA",
      [
        "storage",
        "002b75e9",
        null,
        "string"
      ]
    ],
    [
      "00612374",
      "DATA",
      [
        "storage",
        "002b1e38",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00612344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md#insn-00612344) · [`00612354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md#insn-00612354) · [`006123ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md#insn-006123ec)
- 新版 [`00612354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md#insn-00612354) · [`00612364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md#insn-00612364) · [`006123fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md#insn-006123fc)

~~~diff
- 00612344 ["INT_ADD", "register:40f0:8", ["const:612344:8", "const:4:8"]]
- 00612344 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00612354 ["INT_ADD", "register:40f0:8", ["const:612354:8", "const:4:8"]]
+ 00612354 ["CALL", null, ["callee:00c5bb60:8"]]
- 00612344 bytes 63251994
+ 00612354 bytes 03261994
- 00612354 ["INT_ADD", "register:40f0:8", ["const:612354:8", "const:4:8"]]
- 00612354 ["CALL", null, ["callee:00803c54:8"]]
+ 00612364 ["INT_ADD", "register:40f0:8", ["const:612364:8", "const:4:8"]]
+ 00612364 ["CALL", null, ["callee:00803c54:8"]]
- 00612354 bytes f0c50794
+ 00612364 bytes 3cc60794
- 006123ec ["INT_ADD", "register:40f0:8", ["const:6123ec:8", "const:4:8"]]
- 006123ec ["CALL", null, ["callee:00c5bb60:8"]]
+ 006123fc ["INT_ADD", "register:40f0:8", ["const:6123fc:8", "const:4:8"]]
+ 006123fc ["CALL", null, ["callee:00c5bb60:8"]]
- 006123ec bytes 39251994
+ 006123fc bytes d9251994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-443b41f21d18995078597eb4e7c5ee5e"></a>

### [`006126d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md) → [`006126e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md) FUN_006126e4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 22件 [`00467e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e50.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`0046827c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/0046827c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`00468b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468b64.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 22件 [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`0046828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046828c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.58% / 新版 98.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00613170",
      "incomplete_value": true,
      "site": "00613178",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "00613160",
      "incomplete_value": true,
      "site": "00613168",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 57,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006128a4",
      "READ",
      [
        "storage",
        "00c9c5a0",
        null,
        "pointer"
      ]
    ],
    [
      "006128bc",
      "READ",
      [
        "storage",
        "00ca51bc",
        null,
        "undefined4"
      ]
    ],
    [
      "00612900",
      "READ",
      [
        "storage",
        "00c9c590",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "006128a4",
      "READ",
      [
        "storage",
        "00c9c830",
        null,
        "pointer"
      ]
    ],
    [
      "006128bc",
      "READ",
      [
        "storage",
        "00ca544c",
        null,
        "undefined4"
      ]
    ],
    [
      "00612900",
      "READ",
      [
        "storage",
        "00c9c820",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00613168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md#insn-00613168) · [`00612730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md#insn-00612730) · [`0061273c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md#insn-0061273c)
- 新版 [`00613178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md#insn-00613178) · [`00612740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md#insn-00612740) · [`0061274c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md#insn-0061274c)

~~~diff
- 00613168 ["INT_ADD", "register:40f0:8", ["const:613168:8", "const:4:8"]]
- 00613168 ["CALL", null, ["callee:0046cfe4:8"]]
+ 00613178 ["INT_ADD", "register:40f0:8", ["const:613178:8", "const:4:8"]]
+ 00613178 ["CALL", null, ["callee:0046cfe4:8"]]
- 00613168 bytes 9b67f997
+ 00613178 bytes 9b67f997
- 00612730 ["INT_ADD", "register:40f0:8", ["const:612730:8", "const:4:8"]]
- 00612730 ["CALL", null, ["callee:00467e9c:8"]]
+ 00612740 ["INT_ADD", "register:40f0:8", ["const:612740:8", "const:4:8"]]
+ 00612740 ["CALL", null, ["callee:00467e9c:8"]]
- 00612730 bytes d755f997
+ 00612740 bytes d755f997
- 0061273c ["INT_ADD", "register:40f0:8", ["const:61273c:8", "const:4:8"]]
- 0061273c ["CALL", null, ["callee:0046cd34:8"]]
+ 0061274c ["INT_ADD", "register:40f0:8", ["const:61274c:8", "const:4:8"]]
+ 0061274c ["CALL", null, ["callee:0046cd34:8"]]
- 0061273c bytes 7a69f997
+ 0061274c bytes 7a69f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22253857f5e0ea25f30b85614de612b6"></a>

### [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) → [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) FUN_0061344c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 43件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047ccc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047ccc8.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 43件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047ccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 92.53% / 新版 92.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `call_target` 6件, `store_destination` 2件, `store_value` 6件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006137dc",
      "incomplete_value": false,
      "site": "006137dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006137cc",
      "incomplete_value": false,
      "site": "006137cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e88:8"
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006139b0",
      "incomplete_value": true,
      "site": "006139c0",
      "value": [
        "LOAD",
        "16",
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
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:d51:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006139a0",
      "incomplete_value": true,
      "site": "006139b0",
      "value": [
        "LOAD",
        "16",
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
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:ddc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 50,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00613abc",
      "incomplete_value": true,
      "site": "00613ac4",
      "value": [
        "LOAD",
        "16",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:b35:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00613aac",
      "incomplete_value": true,
      "site": "00613ab4",
      "value": [
        "LOAD",
        "16",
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
                "const:2a7000:8"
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
    "ordinal": 61,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006134c8",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "006134d4",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "006135b0",
      "READ",
      [
        "storage",
        "00ca5048",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "006134c8",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "006134d4",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "006135b0",
      "READ",
      [
        "storage",
        "00ca52d8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00613610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md#insn-00613610) · [`00613684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md#insn-00613684) · [`0061368c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md#insn-0061368c)
- 新版 [`00613620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md#insn-00613620) · [`00613694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md#insn-00613694) · [`0061369c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md#insn-0061369c)

~~~diff
- 00613610 ["INT_ADD", "register:40f0:8", ["const:613610:8", "const:4:8"]]
- 00613610 ["CALL", null, ["ram:48d058:8"]]
+ 00613620 ["INT_ADD", "register:40f0:8", ["const:613620:8", "const:4:8"]]
+ 00613620 ["CALL", null, ["ram:48d068:8"]]
- 00613610 bytes 92e6f997
+ 00613620 bytes 92e6f997
- 00613684 ["COPY", "tmp:0:8", ["const:ef8:8"]]
- 00613684 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00613684 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00613684 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00613694 ["COPY", "tmp:0:8", ["const:188:8"]]
+ 00613694 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00613694 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00613694 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00613684 bytes 21e03b91
+ 00613694 bytes 21200691
- 0061368c ["COPY", "tmp:0:8", ["const:a18:8"]]
- 0061368c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 0061368c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 0061368c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 0061369c ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 0061369c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 0061369c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 0061369c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 0061368c bytes 42602891
+ 0061369c bytes 42a03291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-099a4f742a9d18377c57b0d2a5a60dcc"></a>

### [`00614054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md) → [`00614064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md) FUN_00614064

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 25件 [`00467e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e50.md) [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md) [`004699bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004699bc.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 25件 [`00467e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e60.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md) [`004699cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004699cc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.22% / 新版 98.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "006147bc",
      "incomplete_value": true,
      "site": "006147c4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
      "definition_site": "006147ac",
      "incomplete_value": true,
      "site": "006147b4",
      "value": [
        "LOAD",
        "8",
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
                "const:c9b000:8"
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
    "ordinal": 54,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00614888",
      "incomplete_value": true,
      "site": "0061488c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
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
      "definition_site": "00614878",
      "incomplete_value": true,
      "site": "0061487c",
      "value": [
        "LOAD",
        "8",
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
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:a38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 62,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00614874",
      "incomplete_value": false,
      "site": "0061488c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:188:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00614864",
      "incomplete_value": false,
      "site": "0061487c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 62,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006140f4",
      "READ",
      [
        "storage",
        "00c9c588",
        null,
        "pointer"
      ]
    ],
    [
      "0061410c",
      "READ",
      [
        "storage",
        "00ca510c",
        null,
        "undefined4"
      ]
    ],
    [
      "00614168",
      "READ",
      [
        "storage",
        "00ca510c",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "006140f4",
      "READ",
      [
        "storage",
        "00c9c818",
        null,
        "pointer"
      ]
    ],
    [
      "0061410c",
      "READ",
      [
        "storage",
        "00ca539c",
        null,
        "undefined4"
      ]
    ],
    [
      "00614168",
      "READ",
      [
        "storage",
        "00ca539c",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006147b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md#insn-006147b4) · [`0061486c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md#insn-0061486c) · [`0061487c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/00614054.md#insn-0061487c)
- 新版 [`006147c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md#insn-006147c4) · [`0061487c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md#insn-0061487c) · [`0061488c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/00614064.md#insn-0061488c)

~~~diff
- 006147b4 ["INT_ADD", "register:40f0:8", ["const:6147b4:8", "const:4:8"]]
- 006147b4 ["CALL", null, ["callee:0046cfe4:8"]]
+ 006147c4 ["INT_ADD", "register:40f0:8", ["const:6147c4:8", "const:4:8"]]
+ 006147c4 ["CALL", null, ["callee:0046cfe4:8"]]
- 006147b4 bytes 0862f997
+ 006147c4 bytes 0862f997
- 0061486c ["COPY", "register:4010:8", ["const:c66000:8"]]
+ 0061487c ["COPY", "register:4010:8", ["const:c67000:8"]]
- 0061486c bytes 823200d0
+ 0061487c bytes 823200f0
- 0061487c ["INT_ADD", "register:40f0:8", ["const:61487c:8", "const:4:8"]]
- 0061487c ["CALL", null, ["callee:00c59940:8"]]
+ 0061488c ["INT_ADD", "register:40f0:8", ["const:61488c:8", "const:4:8"]]
+ 0061488c ["CALL", null, ["callee:00c59940:8"]]
- 0061487c bytes 8d131994
+ 0061488c bytes 2d141994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8dc34d59290861e0f40ce5819355895"></a>

### [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) → [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) FUN_0061492c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) · 呼出先 55件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`0046cfd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cfd4.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md)
- 新版 呼出元 1件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 55件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`0046cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cfe4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.44% / 新版 97.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 4件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00614c18",
      "incomplete_value": false,
      "site": "00614c20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:198:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00614c08",
      "incomplete_value": false,
      "site": "00614c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f08:8"
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00614c54",
      "incomplete_value": false,
      "site": "00614c54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00614c44",
      "incomplete_value": false,
      "site": "00614c44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f88:8"
          ]
        ]
      ]
    },
    "ordinal": 43,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006152ac",
      "incomplete_value": false,
      "site": "006152b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:298:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061529c",
      "incomplete_value": false,
      "site": "006152a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 73,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006149bc",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "006149c8",
      "DATA",
      [
        "storage",
        "003c764c",
        "fde_003c764c",
        "dword"
      ]
    ],
    [
      "00614a28",
      "DATA",
      [
        "storage",
        "00393ca8",
        null,
        "qword"
      ]
    ]
  ],
  "added": [
    [
      "006149bc",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "006149c8",
      "DATA",
      [
        "storage",
        "003c764c",
        null,
        "qword"
      ]
    ],
    [
      "00614a28",
      "DATA",
      [
        "storage",
        "00393ca8",
        null,
        "byte[83]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00614a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md#insn-00614a20) · [`00614b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md#insn-00614b44) · [`00614bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md#insn-00614bb8)
- 新版 [`00614a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md#insn-00614a30) · [`00614b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md#insn-00614b54) · [`00614bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md#insn-00614bc8)

~~~diff
- 00614a20 ["INT_ADD", "register:40f0:8", ["const:614a20:8", "const:4:8"]]
- 00614a20 ["CALL", null, ["ram:6053dc:8"]]
+ 00614a30 ["INT_ADD", "register:40f0:8", ["const:614a30:8", "const:4:8"]]
+ 00614a30 ["CALL", null, ["ram:6053ec:8"]]
- 00614a20 bytes 6fc2ff97
+ 00614a30 bytes 6fc2ff97
- 00614b44 ["INT_ADD", "register:40f0:8", ["const:614b44:8", "const:4:8"]]
- 00614b44 ["CALL", null, ["ram:47b054:8"]]
+ 00614b54 ["INT_ADD", "register:40f0:8", ["const:614b54:8", "const:4:8"]]
+ 00614b54 ["CALL", null, ["ram:47b064:8"]]
- 00614b44 bytes 4499f997
+ 00614b54 bytes 4499f997
- 00614bb8 ["INT_ADD", "register:40f0:8", ["const:614bb8:8", "const:4:8"]]
- 00614bb8 ["CALL", null, ["callee:0046cfe4:8"]]
+ 00614bc8 ["INT_ADD", "register:40f0:8", ["const:614bc8:8", "const:4:8"]]
+ 00614bc8 ["CALL", null, ["callee:0046cfe4:8"]]
- 00614bb8 bytes 0761f997
+ 00614bc8 bytes 0761f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f86458c34f877e7e3ab1e8eb3946ee43"></a>

### [`00615d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615d00.md) → [`00615d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md) FUN_00615d10

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`006053dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/006053dc.md) [`007cc59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc59c.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`00ad7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad7/00ad7aec.md) · 呼出先 12件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00801334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/00801334.md) [`008015e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/008015e8.md) [`008035ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008035ec.md)
- 新版 呼出元 4件 [`006053ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/006053ec.md) [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`00ad7d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad7/00ad7d70.md) · 呼出先 12件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00801728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801728.md) [`0080372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.36% / 新版 99.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00615e70",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00615e60",
      "value": [
        "leaf",
        "ram:a66e50:8"
      ]
    },
    "ordinal": 8,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00615dc0",
      "DATA",
      [
        "storage",
        "003c76a0",
        null,
        "dword"
      ]
    ],
    [
      "00615e08",
      "DATA",
      [
        "storage",
        "003c76a0",
        null,
        "dword"
      ]
    ],
    [
      "00615e70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a66e50"
      ]
    ]
  ],
  "added": [
    [
      "00615dc0",
      "DATA",
      [
        "storage",
        "003c76a0",
        null,
        "byte[15]"
      ]
    ],
    [
      "00615e08",
      "DATA",
      [
        "storage",
        "003c76a0",
        null,
        "byte[15]"
      ]
    ],
    [
      "00615e70",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00615e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615d00.md#insn-00615e60) · [`00615d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615d00.md#insn-00615d2c) · [`00615d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615d00.md#insn-00615d40)
- 新版 [`00615e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md#insn-00615e70) · [`00615d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md#insn-00615d3c) · [`00615d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md#insn-00615d50)

~~~diff
- 00615e60 ["INT_ADD", "register:40f0:8", ["const:615e60:8", "const:4:8"]]
- 00615e60 ["CALL", null, ["ram:a66e50:8"]]
+ 00615e70 ["INT_ADD", "register:40f0:8", ["const:615e70:8", "const:4:8"]]
+ 00615e70 ["CALL", null, ["ram:a670d4:8"]]
- 00615e60 bytes fc431194
+ 00615e70 bytes 99441194
- 00615d2c ["INT_ADD", "register:40f0:8", ["const:615d2c:8", "const:4:8"]]
- 00615d2c ["CALL", null, ["callee:00801474:8"]]
+ 00615d3c ["INT_ADD", "register:40f0:8", ["const:615d3c:8", "const:4:8"]]
+ 00615d3c ["CALL", null, ["callee:00801474:8"]]
- 00615d2c bytes 82ad0794
+ 00615d3c bytes cead0794
- 00615d40 ["INT_ADD", "register:40f0:8", ["const:615d40:8", "const:4:8"]]
- 00615d40 ["CALL", null, ["callee:00801728:8"]]
+ 00615d50 ["INT_ADD", "register:40f0:8", ["const:615d50:8", "const:4:8"]]
+ 00615d50 ["CALL", null, ["callee:00801728:8"]]
- 00615d40 bytes 2aae0794
+ 00615d50 bytes 76ae0794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a3b6951678477d59bc8b7a2a4bdd9fd"></a>

### [`006162bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md) → [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) FUN_006162cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 7件 [`006160c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006160c0.md) [`006162d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162d0.md) [`006416ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00641/006416ec.md) [`00790a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00790/00790a90.md) [`00793d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00793/00793d3c.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 7件 [`006160d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006160d0.md) [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) [`006416fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/006416fc.md) [`00790a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00790/00790a9c.md) [`00793d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00793/00793d48.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "006162d8",
      "incomplete_value": false,
      "site": "006162dc",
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
      "definition_site": "006162c8",
      "incomplete_value": false,
      "site": "006162cc",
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
      "006162d8",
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
      "006162d8",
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

- 旧版 [`006162cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md#insn-006162cc) · [`006162c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md#insn-006162c4) · [`006162c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md#insn-006162c8)
- 新版 [`006162dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md#insn-006162dc) · [`006162d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md#insn-006162d4) · [`006162d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md#insn-006162d8)

~~~diff
- 006162cc ["INT_ADD", "register:40f0:8", ["const:6162cc:8", "const:4:8"]]
- 006162cc ["CALL", null, ["callee:0043bae8:8"]]
+ 006162dc ["INT_ADD", "register:40f0:8", ["const:6162dc:8", "const:4:8"]]
+ 006162dc ["CALL", null, ["callee:0043bae8:8"]]
- 006162cc bytes 0396f897
+ 006162dc bytes 0396f897
- 006162c4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 006162d4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 006162c4 bytes 00e5ffd0
+ 006162d4 bytes 00e5ffb0
- 006162c8 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 006162c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 006162c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 006162c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 006162d8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 006162d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 006162d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 006162d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 006162c8 bytes 006c0191
+ 006162d8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2533dcb624d5480707a110d2d4357c18"></a>

### [`006165dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006165dc.md) → [`006165ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006165ec.md) FUN_006165ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0061660c",
      "incomplete_value": false,
      "site": "00616610",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006165fc",
      "incomplete_value": false,
      "site": "00616600",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:a58:8"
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
      "00616610",
      "DATA",
      [
        "storage",
        "00c72a58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616610",
      "DATA",
      [
        "storage",
        "00c72ce8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006165f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006165dc.md#insn-006165f0) · [`006165fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006165dc.md#insn-006165fc)
- 新版 [`00616600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006165ec.md#insn-00616600) · [`0061660c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006165ec.md#insn-0061660c)

~~~diff
- 006165f0 ["INT_ADD", "register:40f0:8", ["const:6165f0:8", "const:4:8"]]
- 006165f0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00616600 ["INT_ADD", "register:40f0:8", ["const:616600:8", "const:4:8"]]
+ 00616600 ["CALL", null, ["callee:00c591c0:8"]]
- 006165f0 bytes 500a1994
+ 00616600 bytes f00a1994
- 006165fc ["COPY", "tmp:0:8", ["const:a58:8"]]
- 006165fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006165fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006165fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061660c ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0061660c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061660c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061660c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006165fc bytes 08612991
+ 0061660c bytes 08a13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a2eca782fe27f01963687f148f188a0"></a>

### [`00616634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616634.md) → [`00616644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616644.md) FUN_00616644

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 18件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`0052e060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e060.md)
- 新版 呼出元 0件  · 呼出先 18件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.14% / 新版 96.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616850",
      "incomplete_value": false,
      "site": "00616850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:d58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616840",
      "incomplete_value": false,
      "site": "00616840",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616688",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616678",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006166a4",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616694",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00616688",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "006166a4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "006166f0",
      "READ",
      [
        "storage",
        "002b1ef1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00616688",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006166a4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006166f0",
      "READ",
      [
        "storage",
        "002b1e66",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616634.md#insn-00616678) · [`00616694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616634.md#insn-00616694) · [`00616830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616634.md#insn-00616830)
- 新版 [`00616688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616644.md#insn-00616688) · [`006166a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616644.md#insn-006166a4) · [`00616840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616644.md#insn-00616840)

~~~diff
- 00616678 ["INT_ADD", "register:40f0:8", ["const:616678:8", "const:4:8"]]
- 00616678 ["CALL", null, ["ram:47b054:8"]]
+ 00616688 ["INT_ADD", "register:40f0:8", ["const:616688:8", "const:4:8"]]
+ 00616688 ["CALL", null, ["ram:47b064:8"]]
- 00616678 bytes 7792f997
+ 00616688 bytes 7792f997
- 00616694 ["INT_ADD", "register:40f0:8", ["const:616694:8", "const:4:8"]]
- 00616694 ["CALL", null, ["ram:47b054:8"]]
+ 006166a4 ["INT_ADD", "register:40f0:8", ["const:6166a4:8", "const:4:8"]]
+ 006166a4 ["CALL", null, ["ram:47b064:8"]]
- 00616694 bytes 7092f997
+ 006166a4 bytes 7092f997
- 00616830 ["INT_ADD", "register:40f0:8", ["const:616830:8", "const:4:8"]]
- 00616830 ["CALL", null, ["callee:005cd4f0:8"]]
+ 00616840 ["INT_ADD", "register:40f0:8", ["const:616840:8", "const:4:8"]]
+ 00616840 ["CALL", null, ["callee:005cd4f0:8"]]
- 00616830 bytes 2cdbfe97
+ 00616840 bytes 2cdbfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-caf32944ca27029d1018aafaed3e6bde"></a>

### [`00616aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616aa4.md) → [`00616ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ab4.md) FUN_00616ab4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616ad8",
      "incomplete_value": false,
      "site": "00616adc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:d58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616ac8",
      "incomplete_value": false,
      "site": "00616acc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00616adc",
      "DATA",
      [
        "storage",
        "00c72ac8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616adc",
      "DATA",
      [
        "storage",
        "00c72d58",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616aa4.md#insn-00616ab8) · [`00616ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616aa4.md#insn-00616ac8)
- 新版 [`00616ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ab4.md#insn-00616ac8) · [`00616ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ab4.md#insn-00616ad8)

~~~diff
- 00616ab8 ["INT_ADD", "register:40f0:8", ["const:616ab8:8", "const:4:8"]]
- 00616ab8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00616ac8 ["INT_ADD", "register:40f0:8", ["const:616ac8:8", "const:4:8"]]
+ 00616ac8 ["CALL", null, ["callee:00c591c0:8"]]
- 00616ab8 bytes 1e091994
+ 00616ac8 bytes be091994
- 00616ac8 ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00616ac8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00616ac8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00616ac8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00616ad8 ["COPY", "tmp:0:8", ["const:d58:8"]]
+ 00616ad8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00616ad8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00616ad8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00616ac8 bytes 08212b91
+ 00616ad8 bytes 08613591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1e8281973ecd2b3be97e277f2b399ae"></a>

### [`00616ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616ae4.md) → [`00616af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616af4.md) FUN_00616af4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616af8",
      "incomplete_value": false,
      "site": "00616afc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:d58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616ae8",
      "incomplete_value": false,
      "site": "00616aec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00616afc",
      "DATA",
      [
        "storage",
        "00c72ac8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616afc",
      "DATA",
      [
        "storage",
        "00c72d58",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616ae4.md#insn-00616ae8)
- 新版 [`00616af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616af4.md#insn-00616af8)

~~~diff
- 00616ae8 ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00616ae8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00616ae8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00616ae8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00616af8 ["COPY", "tmp:0:8", ["const:d58:8"]]
+ 00616af8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00616af8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00616af8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00616ae8 bytes 08212b91
+ 00616af8 bytes 08613591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42938b9c6ea0cf60869d912fce166aa7"></a>

### [`00616b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616b0c.md) → [`00616b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md) FUN_00616b1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`0047d188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d188.md) [`00616d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d38.md) [`00616d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d3c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md) [`00616d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d48.md) [`00616d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d4c.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.29% / 新版 95.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616be8",
      "incomplete_value": false,
      "site": "00616be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616bd8",
      "incomplete_value": false,
      "site": "00616bd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:b38:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616b60",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616b50",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616bc8",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00616bb8",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "00616b60",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "00616bc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "00616be8",
      "DATA",
      [
        "storage",
        "00c72b38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616b60",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00616bc8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00616be8",
      "DATA",
      [
        "storage",
        "00c72dc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616b0c.md#insn-00616b50) · [`00616ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616b0c.md#insn-00616ba8) · [`00616bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616b0c.md#insn-00616bb8)
- 新版 [`00616b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md#insn-00616b60) · [`00616bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md#insn-00616bb8) · [`00616bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md#insn-00616bc8)

~~~diff
- 00616b50 ["INT_ADD", "register:40f0:8", ["const:616b50:8", "const:4:8"]]
- 00616b50 ["CALL", null, ["ram:47b054:8"]]
+ 00616b60 ["INT_ADD", "register:40f0:8", ["const:616b60:8", "const:4:8"]]
+ 00616b60 ["CALL", null, ["ram:47b064:8"]]
- 00616b50 bytes 4191f997
+ 00616b60 bytes 4191f997
- 00616ba8 ["INT_ADD", "register:40f0:8", ["const:616ba8:8", "const:4:8"]]
- 00616ba8 ["CALL", null, ["callee:008b8284:8"]]
+ 00616bb8 ["INT_ADD", "register:40f0:8", ["const:616bb8:8", "const:4:8"]]
+ 00616bb8 ["CALL", null, ["callee:008b8284:8"]]
- 00616ba8 bytes dd840a94
+ 00616bb8 bytes b3850a94
- 00616bb8 ["INT_ADD", "register:40f0:8", ["const:616bb8:8", "const:4:8"]]
- 00616bb8 ["CALL", null, ["ram:47b054:8"]]
+ 00616bc8 ["INT_ADD", "register:40f0:8", ["const:616bc8:8", "const:4:8"]]
+ 00616bc8 ["CALL", null, ["ram:47b064:8"]]
- 00616bb8 bytes 2791f997
+ 00616bc8 bytes 2791f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d851119cfc21e4762539c5e7ce657113"></a>

### [`00616cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616cd8.md) → [`00616ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ce8.md) FUN_00616ce8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616d0c",
      "incomplete_value": false,
      "site": "00616d10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616cfc",
      "incomplete_value": false,
      "site": "00616d00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:b38:8"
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
      "00616d10",
      "DATA",
      [
        "storage",
        "00c72b38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616d10",
      "DATA",
      [
        "storage",
        "00c72dc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616cd8.md#insn-00616cec) · [`00616cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616cd8.md#insn-00616cfc)
- 新版 [`00616cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ce8.md#insn-00616cfc) · [`00616d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616ce8.md#insn-00616d0c)

~~~diff
- 00616cec ["INT_ADD", "register:40f0:8", ["const:616cec:8", "const:4:8"]]
- 00616cec ["CALL", null, ["callee:00c591c0:8"]]
+ 00616cfc ["INT_ADD", "register:40f0:8", ["const:616cfc:8", "const:4:8"]]
+ 00616cfc ["CALL", null, ["callee:00c591c0:8"]]
- 00616cec bytes 91081994
+ 00616cfc bytes 31091994
- 00616cfc ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00616cfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00616cfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00616cfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00616d0c ["COPY", "tmp:0:8", ["const:dc8:8"]]
+ 00616d0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00616d0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00616d0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00616cfc bytes 08e12c91
+ 00616d0c bytes 08213791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c427a423d80db7d7d20e06f59cd650e5"></a>

### [`00616d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d18.md) → [`00616d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d28.md) FUN_00616d28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616d2c",
      "incomplete_value": false,
      "site": "00616d30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616d1c",
      "incomplete_value": false,
      "site": "00616d20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:b38:8"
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
      "00616d30",
      "DATA",
      [
        "storage",
        "00c72b38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00616d30",
      "DATA",
      [
        "storage",
        "00c72dc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d18.md#insn-00616d1c)
- 新版 [`00616d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d28.md#insn-00616d2c)

~~~diff
- 00616d1c ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00616d1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00616d1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00616d1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00616d2c ["COPY", "tmp:0:8", ["const:dc8:8"]]
+ 00616d2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00616d2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00616d2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00616d1c bytes 08e12c91
+ 00616d2c bytes 08213791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd10629b3ce49539cec11a5b28194f33"></a>

### [`00616d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d40.md) → [`00616d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md) FUN_00616d50

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 23件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`0047d268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d268.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0047d278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.57% / 新版 94.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616ea8",
      "incomplete_value": false,
      "site": "00616ea8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616e98",
      "incomplete_value": false,
      "site": "00616e98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ba8:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00616f34",
      "incomplete_value": true,
      "site": "00616f48",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:f7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616f24",
      "incomplete_value": true,
      "site": "00616f38",
      "value": [
        "LOAD",
        "16",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:18b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00616f68",
      "incomplete_value": false,
      "site": "00616f68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00616f58",
      "incomplete_value": false,
      "site": "00616f58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00616d8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "00616dbc",
      "DATA",
      [
        "storage",
        "00436b50",
        null,
        "byte[47]"
      ]
    ],
    [
      "00616dd0",
      "DATA",
      [
        "storage",
        "00436b50",
        null,
        "byte[47]"
      ]
    ]
  ],
  "added": [
    [
      "00616d8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00616dbc",
      "DATA",
      [
        "storage",
        "00436b50",
        null,
        "uleb128"
      ]
    ],
    [
      "00616dd0",
      "DATA",
      [
        "storage",
        "00436b50",
        null,
        "uleb128"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00616d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d40.md#insn-00616d7c) · [`00616dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d40.md#insn-00616dc8) · [`00616f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/00616d40.md#insn-00616f48)
- 新版 [`00616d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md#insn-00616d8c) · [`00616dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md#insn-00616dd8) · [`00616f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md#insn-00616f58)

~~~diff
- 00616d7c ["INT_ADD", "register:40f0:8", ["const:616d7c:8", "const:4:8"]]
- 00616d7c ["CALL", null, ["ram:47b054:8"]]
+ 00616d8c ["INT_ADD", "register:40f0:8", ["const:616d8c:8", "const:4:8"]]
+ 00616d8c ["CALL", null, ["ram:47b064:8"]]
- 00616d7c bytes b690f997
+ 00616d8c bytes b690f997
- 00616dc8 ["INT_ADD", "register:40f0:8", ["const:616dc8:8", "const:4:8"]]
- 00616dc8 ["CALL", null, ["ram:47b054:8"]]
+ 00616dd8 ["INT_ADD", "register:40f0:8", ["const:616dd8:8", "const:4:8"]]
+ 00616dd8 ["CALL", null, ["ram:47b064:8"]]
- 00616dc8 bytes a390f997
+ 00616dd8 bytes a390f997
- 00616f48 ["INT_ADD", "register:40f0:8", ["const:616f48:8", "const:4:8"]]
- 00616f48 ["CALL", null, ["callee:0048d1c4:8"]]
+ 00616f58 ["INT_ADD", "register:40f0:8", ["const:616f58:8", "const:4:8"]]
+ 00616f58 ["CALL", null, ["callee:0048d1c4:8"]]
- 00616f48 bytes 9bd8f997
+ 00616f58 bytes 9bd8f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edd0fa89d67fca31160258c5a78f6678"></a>

### [`0061723c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061723c.md) → [`0061724c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061724c.md) FUN_0061724c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0061726c",
      "incomplete_value": false,
      "site": "00617270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061725c",
      "incomplete_value": false,
      "site": "00617260",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ba8:8"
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
      "00617270",
      "DATA",
      [
        "storage",
        "00c72ba8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00617270",
      "DATA",
      [
        "storage",
        "00c72e38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061723c.md#insn-00617250) · [`0061725c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061723c.md#insn-0061725c)
- 新版 [`00617260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061724c.md#insn-00617260) · [`0061726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061724c.md#insn-0061726c)

~~~diff
- 00617250 ["INT_ADD", "register:40f0:8", ["const:617250:8", "const:4:8"]]
- 00617250 ["CALL", null, ["callee:00c591c0:8"]]
+ 00617260 ["INT_ADD", "register:40f0:8", ["const:617260:8", "const:4:8"]]
+ 00617260 ["CALL", null, ["callee:00c591c0:8"]]
- 00617250 bytes 38071994
+ 00617260 bytes d8071994
- 0061725c ["COPY", "tmp:0:8", ["const:ba8:8"]]
- 0061725c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061725c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061725c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061726c ["COPY", "tmp:0:8", ["const:e38:8"]]
+ 0061726c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061726c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061726c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061725c bytes 08a12e91
+ 0061726c bytes 08e13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-028c1b08903bcc6af5ec305c7dbe81cb"></a>

### [`00617274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617274.md) → [`00617284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617284.md) FUN_00617284

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00617288",
      "incomplete_value": false,
      "site": "0061728c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00617278",
      "incomplete_value": false,
      "site": "0061727c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ba8:8"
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
      "0061728c",
      "DATA",
      [
        "storage",
        "00c72ba8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061728c",
      "DATA",
      [
        "storage",
        "00c72e38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617274.md#insn-00617278)
- 新版 [`00617288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617284.md#insn-00617288)

~~~diff
- 00617278 ["COPY", "tmp:0:8", ["const:ba8:8"]]
- 00617278 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00617278 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00617278 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00617288 ["COPY", "tmp:0:8", ["const:e38:8"]]
+ 00617288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00617288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00617288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00617278 bytes 08a12e91
+ 00617288 bytes 08e13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab236dca150c64acdec0eb1c35dff8b7"></a>

### [`006172f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006172f4.md) → [`00617304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617304.md) FUN_00617304

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00617324",
      "incomplete_value": true,
      "site": "00617328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00617314",
      "incomplete_value": true,
      "site": "00617318",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:c28:8"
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
      "00617328",
      "DATA",
      [
        "storage",
        "00c72c28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00617328",
      "DATA",
      [
        "storage",
        "00c72eb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006172f4.md#insn-00617308) · [`00617314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006172f4.md#insn-00617314)
- 新版 [`00617318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617304.md#insn-00617318) · [`00617324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617304.md#insn-00617324)

~~~diff
- 00617308 ["INT_ADD", "register:40f0:8", ["const:617308:8", "const:4:8"]]
- 00617308 ["CALL", null, ["callee:00c591c0:8"]]
+ 00617318 ["INT_ADD", "register:40f0:8", ["const:617318:8", "const:4:8"]]
+ 00617318 ["CALL", null, ["callee:00c591c0:8"]]
- 00617308 bytes 0a071994
+ 00617318 bytes aa071994
- 00617314 ["COPY", "tmp:0:8", ["const:c28:8"]]
- 00617314 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00617314 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00617314 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00617324 ["COPY", "tmp:0:8", ["const:eb8:8"]]
+ 00617324 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00617324 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00617324 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00617314 bytes 08a13091
+ 00617324 bytes 08e13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1198179463149fc543823d727850bb24"></a>

### [`0061732c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061732c.md) → [`0061733c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061733c.md) FUN_0061733c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00617340",
      "incomplete_value": false,
      "site": "00617344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00617330",
      "incomplete_value": false,
      "site": "00617334",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:c28:8"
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
      "00617344",
      "DATA",
      [
        "storage",
        "00c72c28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00617344",
      "DATA",
      [
        "storage",
        "00c72eb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061732c.md#insn-00617330)
- 新版 [`00617340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061733c.md#insn-00617340)

~~~diff
- 00617330 ["COPY", "tmp:0:8", ["const:c28:8"]]
- 00617330 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00617330 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00617330 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00617340 ["COPY", "tmp:0:8", ["const:eb8:8"]]
+ 00617340 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00617340 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00617340 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00617330 bytes 08a13091
+ 00617340 bytes 08e13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b5db39e6d1656f37316cd1e66e2df9e"></a>

### [`0061734c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061734c.md) → [`0061735c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061735c.md) FUN_0061735c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061738c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061737c",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061738c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061738c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061734c.md#insn-0061737c) · [`00617388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061734c.md#insn-00617388) · [`00617390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061734c.md#insn-00617390)
- 新版 [`0061738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061735c.md#insn-0061738c) · [`00617398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061735c.md#insn-00617398) · [`006173a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/0061735c.md#insn-006173a0)

~~~diff
- 0061737c ["INT_ADD", "register:40f0:8", ["const:61737c:8", "const:4:8"]]
- 0061737c ["CALL", null, ["ram:47b054:8"]]
+ 0061738c ["INT_ADD", "register:40f0:8", ["const:61738c:8", "const:4:8"]]
+ 0061738c ["CALL", null, ["ram:47b064:8"]]
- 0061737c bytes 368ff997
+ 0061738c bytes 368ff997
- 00617388 ["INT_ADD", "register:40f0:8", ["const:617388:8", "const:4:8"]]
- 00617388 ["CALL", null, ["callee:0047d144:8"]]
+ 00617398 ["INT_ADD", "register:40f0:8", ["const:617398:8", "const:4:8"]]
+ 00617398 ["CALL", null, ["callee:0047d144:8"]]
- 00617388 bytes 6b97f997
+ 00617398 bytes 6b97f997
- 00617390 ["INT_ADD", "register:40f0:8", ["const:617390:8", "const:4:8"]]
- 00617390 ["CALL", null, ["callee:008ba4e4:8"]]
+ 006173a0 ["INT_ADD", "register:40f0:8", ["const:6173a0:8", "const:4:8"]]
+ 006173a0 ["CALL", null, ["callee:008ba4e4:8"]]
- 00617390 bytes 7b8b0a94
+ 006173a0 bytes 518c0a94
~~~


<a id="compare-4a3b9f2e1432fa07d0e2c6941be7b247"></a>

### [`006173e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006173e0.md) → [`006173f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006173f0.md) FUN_006173f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00617404",
      "incomplete_value": false,
      "site": "00617408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006173f4",
      "incomplete_value": false,
      "site": "006173f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:cd8:8"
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
      "00617408",
      "DATA",
      [
        "storage",
        "00c72cd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00617408",
      "DATA",
      [
        "storage",
        "00c72f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006173ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006173e0.md#insn-006173ec) · [`006173f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/006173e0.md#insn-006173f4)
- 新版 [`006173fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006173f0.md#insn-006173fc) · [`00617404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006173f0.md#insn-00617404)

~~~diff
- 006173ec ["INT_ADD", "register:40f0:8", ["const:6173ec:8", "const:4:8"]]
- 006173ec ["CALL", null, ["callee:00c591c0:8"]]
+ 006173fc ["INT_ADD", "register:40f0:8", ["const:6173fc:8", "const:4:8"]]
+ 006173fc ["CALL", null, ["callee:00c591c0:8"]]
- 006173ec bytes d1061994
+ 006173fc bytes 71071994
- 006173f4 ["COPY", "tmp:0:8", ["const:cd8:8"]]
- 006173f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 006173f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 006173f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00617404 ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 00617404 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00617404 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00617404 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 006173f4 bytes 08613391
+ 00617404 bytes 08a13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2d06a414672f1ef8b4449506fc79a27"></a>

### [`00617480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617480.md) → [`00617490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617490.md) FUN_00617490

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061749c",
      "incomplete_value": false,
      "site": "0061749c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ff8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061748c",
      "incomplete_value": false,
      "site": "0061748c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:d68:8"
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
      "0061749c",
      "DATA",
      [
        "storage",
        "00c72d68",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061749c",
      "DATA",
      [
        "storage",
        "00c72ff8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617480.md#insn-00617488)
- 新版 [`00617498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617490.md#insn-00617498)

~~~diff
- 00617488 ["COPY", "tmp:0:8", ["const:d68:8"]]
- 00617488 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00617488 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00617488 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00617498 ["COPY", "tmp:0:8", ["const:ff8:8"]]
+ 00617498 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00617498 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00617498 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00617488 bytes 29a13591
+ 00617498 bytes 29e13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56be81a773ef363c6c53a5246be3879e"></a>

### [`0061749c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061749c.md) → [`006174ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md) FUN_006174ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`0060e4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md) [`008210b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/008210b8.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0060e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md) [`008211f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/008211f8.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006174d0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006174c0",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006174ec",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006174dc",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006174d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "006174ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "006174d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006174ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006174c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061749c.md#insn-006174c0) · [`006174dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061749c.md#insn-006174dc) · [`006174e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061749c.md#insn-006174e8)
- 新版 [`006174d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md#insn-006174d0) · [`006174ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md#insn-006174ec) · [`006174f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md#insn-006174f8)

~~~diff
- 006174c0 ["INT_ADD", "register:40f0:8", ["const:6174c0:8", "const:4:8"]]
- 006174c0 ["CALL", null, ["ram:47b054:8"]]
+ 006174d0 ["INT_ADD", "register:40f0:8", ["const:6174d0:8", "const:4:8"]]
+ 006174d0 ["CALL", null, ["ram:47b064:8"]]
- 006174c0 bytes e58ef997
+ 006174d0 bytes e58ef997
- 006174dc ["INT_ADD", "register:40f0:8", ["const:6174dc:8", "const:4:8"]]
- 006174dc ["CALL", null, ["ram:47b054:8"]]
+ 006174ec ["INT_ADD", "register:40f0:8", ["const:6174ec:8", "const:4:8"]]
+ 006174ec ["CALL", null, ["ram:47b064:8"]]
- 006174dc bytes de8ef997
+ 006174ec bytes de8ef997
- 006174e8 ["INT_ADD", "register:40f0:8", ["const:6174e8:8", "const:4:8"]]
- 006174e8 ["CALL", null, ["callee:0047d144:8"]]
+ 006174f8 ["INT_ADD", "register:40f0:8", ["const:6174f8:8", "const:4:8"]]
+ 006174f8 ["CALL", null, ["callee:0047d144:8"]]
- 006174e8 bytes 1397f997
+ 006174f8 bytes 1397f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f926a79d1f593127c053b2fa991888f"></a>

### [`00617760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md) → [`00617770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md) FUN_00617770

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0061759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/0061759c.md) [`00617760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md) [`0061bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md) · 呼出先 21件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md)
- 新版 呼出元 3件 [`006175ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006175ac.md) [`00617770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md) [`0061bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md) · 呼出先 21件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.39% / 新版 99.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00617998",
      "incomplete_value": false,
      "site": "006179a0",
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
            "const:dd7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00617988",
      "incomplete_value": false,
      "site": "00617990",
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
            "const:ef6:8"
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
      "006178e0",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "00617998",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "00617ec8",
      "PARAM",
      [
        "storage",
        "002a64e7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "006178e0",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "00617998",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "00617ec8",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00617990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md#insn-00617990) · [`006177dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md#insn-006177dc) · [`00617860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00617/00617760.md#insn-00617860)
- 新版 [`006179a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md#insn-006179a0) · [`006177ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md#insn-006177ec) · [`00617870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/00617770.md#insn-00617870)

~~~diff
- 00617990 ["INT_ADD", "register:40f0:8", ["const:617990:8", "const:4:8"]]
- 00617990 ["CALL", null, ["callee:00442204:8"]]
+ 006179a0 ["INT_ADD", "register:40f0:8", ["const:6179a0:8", "const:4:8"]]
+ 006179a0 ["CALL", null, ["callee:00442204:8"]]
- 00617990 bytes 19aaf897
+ 006179a0 bytes 19aaf897
- 006177dc ["INT_ADD", "register:40f0:8", ["const:6177dc:8", "const:4:8"]]
- 006177dc ["CALL", null, ["callee:00c59300:8"]]
+ 006177ec ["INT_ADD", "register:40f0:8", ["const:6177ec:8", "const:4:8"]]
+ 006177ec ["CALL", null, ["callee:00c59300:8"]]
- 006177dc bytes 25061994
+ 006177ec bytes c5061994
- 00617860 ["INT_ADD", "register:40f0:8", ["const:617860:8", "const:4:8"]]
- 00617860 ["CALL", null, ["callee:00c59270:8"]]
+ 00617870 ["INT_ADD", "register:40f0:8", ["const:617870:8", "const:4:8"]]
+ 00617870 ["CALL", null, ["callee:00c59270:8"]]
- 00617860 bytes e0051994
+ 00617870 bytes 80061994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7be70fbdcb7ccec1fbe725f09cd4649"></a>

### [`00618334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618334.md) → [`00618344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618344.md) FUN_00618344

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00618368",
      "incomplete_value": false,
      "site": "00618368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00618358",
      "incomplete_value": false,
      "site": "00618358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:de8:8"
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
      "00618368",
      "DATA",
      [
        "storage",
        "00c72de8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00618368",
      "DATA",
      [
        "storage",
        "00c73078",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00618348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618334.md#insn-00618348) · [`00618350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618334.md#insn-00618350) · [`00618354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618334.md#insn-00618354)
- 新版 [`00618358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618344.md#insn-00618358) · [`00618360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618344.md#insn-00618360) · [`00618364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618344.md#insn-00618364)

~~~diff
- 00618348 ["INT_ADD", "register:40f0:8", ["const:618348:8", "const:4:8"]]
- 00618348 ["CALL", null, ["callee:00c591c0:8"]]
+ 00618358 ["INT_ADD", "register:40f0:8", ["const:618358:8", "const:4:8"]]
+ 00618358 ["CALL", null, ["callee:00c591c0:8"]]
- 00618348 bytes fa021994
+ 00618358 bytes 9a031994
- 00618350 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 00618360 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 00618350 bytes c83200d0
+ 00618360 bytes c83200f0
- 00618354 ["COPY", "tmp:0:8", ["const:de8:8"]]
- 00618354 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00618354 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00618354 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00618364 ["COPY", "tmp:0:8", ["const:78:8"]]
+ 00618364 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00618364 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00618364 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00618354 bytes 08a13791
+ 00618364 bytes 08e10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-016beb8312f628c0b3554f0daa13ddfc"></a>

### [`00618368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618368.md) → [`00618378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618378.md) FUN_00618378

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00618384",
      "incomplete_value": true,
      "site": "00618384",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
          ],
          [
            "leaf",
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00618374",
      "incomplete_value": true,
      "site": "00618374",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
          ],
          [
            "leaf",
            "const:de8:8"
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
      "00618384",
      "DATA",
      [
        "storage",
        "00c72de8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00618384",
      "DATA",
      [
        "storage",
        "00c73078",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061836c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618368.md#insn-0061836c) · [`00618370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618368.md#insn-00618370)
- 新版 [`0061837c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618378.md#insn-0061837c) · [`00618380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618378.md#insn-00618380)

~~~diff
- 0061836c ["COPY", "register:4048:8", ["const:c72000:8"]]
+ 0061837c ["COPY", "register:4048:8", ["const:c73000:8"]]
- 0061836c bytes c93200d0
+ 0061837c bytes c93200f0
- 00618370 ["COPY", "tmp:0:8", ["const:de8:8"]]
- 00618370 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00618370 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00618370 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00618380 ["COPY", "tmp:0:8", ["const:78:8"]]
+ 00618380 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00618380 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00618380 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00618370 bytes 29a13791
+ 00618380 bytes 29e10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f85b2a9f6f11347e7f91dcd795e947bb"></a>

### [`00618384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618384.md) → [`00618394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618394.md) FUN_00618394

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`005979a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979a4.md) [`006185b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185b8.md) [`006185bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185bc.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`005979b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b4.md) [`006185c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185c8.md) [`006185cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185cc.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006183d0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006183c0",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006183ec",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "006183dc",
      "value": [
        "leaf",
        "ram:47b054:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "006183d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "006183ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "00618484",
      "DATA",
      [
        "storage",
        "00c72e58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006183d0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "006183ec",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00618484",
      "DATA",
      [
        "storage",
        "00c730e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006183c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618384.md#insn-006183c0) · [`006183dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618384.md#insn-006183dc) · [`00618420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618384.md#insn-00618420)
- 新版 [`006183d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618394.md#insn-006183d0) · [`006183ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618394.md#insn-006183ec) · [`00618430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618394.md#insn-00618430)

~~~diff
- 006183c0 ["INT_ADD", "register:40f0:8", ["const:6183c0:8", "const:4:8"]]
- 006183c0 ["CALL", null, ["ram:47b054:8"]]
+ 006183d0 ["INT_ADD", "register:40f0:8", ["const:6183d0:8", "const:4:8"]]
+ 006183d0 ["CALL", null, ["ram:47b064:8"]]
- 006183c0 bytes 258bf997
+ 006183d0 bytes 258bf997
- 006183dc ["INT_ADD", "register:40f0:8", ["const:6183dc:8", "const:4:8"]]
- 006183dc ["CALL", null, ["ram:47b054:8"]]
+ 006183ec ["INT_ADD", "register:40f0:8", ["const:6183ec:8", "const:4:8"]]
+ 006183ec ["CALL", null, ["ram:47b064:8"]]
- 006183dc bytes 1e8bf997
+ 006183ec bytes 1e8bf997
- 00618420 ["INT_ADD", "register:40f0:8", ["const:618420:8", "const:4:8"]]
- 00618420 ["CALL", null, ["callee:008b8d34:8"]]
+ 00618430 ["INT_ADD", "register:40f0:8", ["const:618430:8", "const:4:8"]]
+ 00618430 ["CALL", null, ["callee:008b8d34:8"]]
- 00618420 bytes 6b810a94
+ 00618430 bytes 41820a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c79212032b05b9c01bba7f4fb58fa82"></a>

### [`00618558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618558.md) → [`00618568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618568.md) FUN_00618568

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061858c",
      "incomplete_value": false,
      "site": "00618590",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061857c",
      "incomplete_value": false,
      "site": "00618580",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:e58:8"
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
      "00618590",
      "DATA",
      [
        "storage",
        "00c72e58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00618590",
      "DATA",
      [
        "storage",
        "00c730e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061856c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618558.md#insn-0061856c) · [`00618578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618558.md#insn-00618578) · [`0061857c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618558.md#insn-0061857c)
- 新版 [`0061857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618568.md#insn-0061857c) · [`00618588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618568.md#insn-00618588) · [`0061858c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618568.md#insn-0061858c)

~~~diff
- 0061856c ["INT_ADD", "register:40f0:8", ["const:61856c:8", "const:4:8"]]
- 0061856c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061857c ["INT_ADD", "register:40f0:8", ["const:61857c:8", "const:4:8"]]
+ 0061857c ["CALL", null, ["callee:00c591c0:8"]]
- 0061856c bytes 71021994
+ 0061857c bytes 11031994
- 00618578 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 00618588 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 00618578 bytes c83200d0
+ 00618588 bytes c83200f0
- 0061857c ["COPY", "tmp:0:8", ["const:e58:8"]]
- 0061857c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061857c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061857c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061858c ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 0061858c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061858c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061858c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061857c bytes 08613991
+ 0061858c bytes 08a10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a21e51fa6f4ace9f7f726117ac60f62e"></a>

### [`00618598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618598.md) → [`006185a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185a8.md) FUN_006185a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006185ac",
      "incomplete_value": false,
      "site": "006185b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061859c",
      "incomplete_value": false,
      "site": "006185a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:e58:8"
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
      "006185b0",
      "DATA",
      [
        "storage",
        "00c72e58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "006185b0",
      "DATA",
      [
        "storage",
        "00c730e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00618598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618598.md#insn-00618598) · [`0061859c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/00618598.md#insn-0061859c)
- 新版 [`006185a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185a8.md#insn-006185a8) · [`006185ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185a8.md#insn-006185ac)

~~~diff
- 00618598 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 006185a8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 00618598 bytes c83200d0
+ 006185a8 bytes c83200f0
- 0061859c ["COPY", "tmp:0:8", ["const:e58:8"]]
- 0061859c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061859c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061859c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 006185ac ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 006185ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 006185ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 006185ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061859c bytes 08613991
+ 006185ac bytes 08a10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53801764e3343a82e0c16387830d11e0"></a>

### [`006185f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md) → [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) FUN_00618600

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006185c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185c0.md) · 呼出先 31件 [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`0043eb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043eb88.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`00550f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f88.md)
- 新版 呼出元 1件 [`006185d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/006185d0.md) · 呼出先 31件 [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0043eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043eb98.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00550f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f98.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.66% / 新版 93.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件, `call_target` 3件, `store_value` 11件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "006186c4",
      "incomplete_value": false,
      "site": "006186c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006186b4",
      "incomplete_value": false,
      "site": "006186b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0061884c",
      "incomplete_value": true,
      "site": "0061884c",
      "value": [
        "LOAD",
        "8",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:615:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061883c",
      "incomplete_value": true,
      "site": "0061883c",
      "value": [
        "LOAD",
        "8",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:6a9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "006188c8",
      "incomplete_value": true,
      "site": "006188c8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:8f4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "006188b8",
      "incomplete_value": true,
      "site": "006188b8",
      "value": [
        "LOAD",
        "8",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:a0c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00618630",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "00618640",
      "READ",
      [
        "storage",
        "00ca5d38",
        null,
        "undefined4"
      ]
    ],
    [
      "00618640",
      "READ",
      [
        "storage",
        "00ca5d3c",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00618630",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00618640",
      "READ",
      [
        "storage",
        "00ca5fb8",
        null,
        "undefined4"
      ]
    ],
    [
      "00618640",
      "READ",
      [
        "storage",
        "00ca5fbc",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`006186c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md#insn-006186c4) · [`00618794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md#insn-00618794) · [`006187a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00618/006185f0.md#insn-006187a4)
- 新版 [`006186d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md#insn-006186d4) · [`006187a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md#insn-006187a4) · [`006187b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md#insn-006187b4)

~~~diff
- 006186c4 ["INT_ADD", "register:40f0:8", ["const:6186c4:8", "const:4:8"]]
- 006186c4 ["CALL", null, ["callee:005517d4:8"]]
+ 006186d4 ["INT_ADD", "register:40f0:8", ["const:6186d4:8", "const:4:8"]]
+ 006186d4 ["CALL", null, ["callee:005517d4:8"]]
- 006186c4 bytes 40e4fc97
+ 006186d4 bytes 40e4fc97
- 00618794 ["INT_ADD", "register:40f0:8", ["const:618794:8", "const:4:8"]]
- 00618794 ["CALL", null, ["ram:803b48:8"]]
+ 006187a4 ["INT_ADD", "register:40f0:8", ["const:6187a4:8", "const:4:8"]]
+ 006187a4 ["CALL", null, ["ram:803c88:8"]]
- 00618794 bytes edac0794
+ 006187a4 bytes 39ad0794
- 006187a4 ["INT_ADD", "register:40f0:8", ["const:6187a4:8", "const:4:8"]]
- 006187a4 ["CALL", null, ["ram:8049f4:8"]]
+ 006187b4 ["INT_ADD", "register:40f0:8", ["const:6187b4:8", "const:4:8"]]
+ 006187b4 ["CALL", null, ["ram:804b34:8"]]
- 006187a4 bytes 94b00794
+ 006187b4 bytes e0b00794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-746171c3e2f04e793974fa706a4e3800"></a>

### [`0061a464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a464.md) → [`0061a474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a474.md) FUN_0061a474

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0061a494",
      "incomplete_value": false,
      "site": "0061a498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061a484",
      "incomplete_value": false,
      "site": "0061a488",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "0061a498",
      "DATA",
      [
        "storage",
        "00c72ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061a498",
      "DATA",
      [
        "storage",
        "00c73158",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061a478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a464.md#insn-0061a478) · [`0061a480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a464.md#insn-0061a480) · [`0061a484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a464.md#insn-0061a484)
- 新版 [`0061a488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a474.md#insn-0061a488) · [`0061a490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a474.md#insn-0061a490) · [`0061a494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a474.md#insn-0061a494)

~~~diff
- 0061a478 ["INT_ADD", "register:40f0:8", ["const:61a478:8", "const:4:8"]]
- 0061a478 ["CALL", null, ["callee:00c591c0:8"]]
+ 0061a488 ["INT_ADD", "register:40f0:8", ["const:61a488:8", "const:4:8"]]
+ 0061a488 ["CALL", null, ["callee:00c591c0:8"]]
- 0061a478 bytes aefa1894
+ 0061a488 bytes 4efb1894
- 0061a480 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 0061a490 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 0061a480 bytes c8320090
+ 0061a490 bytes c83200b0
- 0061a484 ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 0061a484 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061a484 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061a484 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061a494 ["COPY", "tmp:0:8", ["const:158:8"]]
+ 0061a494 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061a494 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061a494 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061a484 bytes 08213b91
+ 0061a494 bytes 08610591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b26620257a9a327a631b59fc31f29e48"></a>

### [`0061a49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a49c.md) → [`0061a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4ac.md) FUN_0061a4ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0061a4b0",
      "incomplete_value": false,
      "site": "0061a4b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061a4a0",
      "incomplete_value": false,
      "site": "0061a4a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "0061a4b4",
      "DATA",
      [
        "storage",
        "00c72ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061a4b4",
      "DATA",
      [
        "storage",
        "00c73158",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061a49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a49c.md#insn-0061a49c) · [`0061a4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a49c.md#insn-0061a4a0)
- 新版 [`0061a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4ac.md#insn-0061a4ac) · [`0061a4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4ac.md#insn-0061a4b0)

~~~diff
- 0061a49c ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 0061a4ac ["COPY", "register:4040:8", ["const:c73000:8"]]
- 0061a49c bytes c8320090
+ 0061a4ac bytes c83200b0
- 0061a4a0 ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 0061a4a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061a4a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061a4a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061a4b0 ["COPY", "tmp:0:8", ["const:158:8"]]
+ 0061a4b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061a4b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061a4b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061a4a0 bytes 08213b91
+ 0061a4b0 bytes 08610591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a36458a10db6c7ce98dc894f64a2ba7e"></a>

### [`0061a704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md) → [`0061a714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md) FUN_0061a714

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0061a538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a538.md) [`0061a704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md) [`0097d4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0097d/0097d4a8.md) · 呼出先 21件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`0044204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md)
- 新版 呼出元 3件 [`0061a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a548.md) [`0061a714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md) [`0097d810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0097d/0097d810.md) · 呼出先 21件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.39% / 新版 99.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0061a888",
      "incomplete_value": false,
      "site": "0061a894",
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
            "const:fce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061a878",
      "incomplete_value": false,
      "site": "0061a884",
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
            "const:62:8"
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
      "definition_site": "0061ae78",
      "incomplete_value": false,
      "site": "0061ae84",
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
            "const:3cf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061ae68",
      "incomplete_value": false,
      "site": "0061ae74",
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
            "const:4e7:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0061af24",
      "incomplete_value": false,
      "site": "0061af2c",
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
            "const:3ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061af14",
      "incomplete_value": false,
      "site": "0061af1c",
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
            "const:4e6:8"
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0061a888",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "0061a940",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "0061ae78",
      "PARAM",
      [
        "storage",
        "002a64e7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0061a888",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "0061a940",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "0061ae78",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061a874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md#insn-0061a874) · [`0061a884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md#insn-0061a884) · [`0061ae74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md#insn-0061ae74)
- 新版 [`0061a884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md#insn-0061a884) · [`0061a894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md#insn-0061a894) · [`0061ae84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md#insn-0061ae84)

~~~diff
- 0061a874 ["COPY", "register:4008:8", ["const:2b8000:8"]]
+ 0061a884 ["COPY", "register:4008:8", ["const:2b7000:8"]]
- 0061a874 bytes e1e4ffd0
+ 0061a884 bytes e1e4ffb0
- 0061a884 ["INT_ADD", "register:40f0:8", ["const:61a884:8", "const:4:8"]]
- 0061a884 ["CALL", null, ["callee:00442204:8"]]
+ 0061a894 ["INT_ADD", "register:40f0:8", ["const:61a894:8", "const:4:8"]]
+ 0061a894 ["CALL", null, ["callee:00442204:8"]]
- 0061a884 bytes 5c9ef897
+ 0061a894 bytes 5c9ef897
- 0061ae74 ["INT_ADD", "register:40f0:8", ["const:61ae74:8", "const:4:8"]]
- 0061ae74 ["CALL", null, ["callee:0044205c:8"]]
+ 0061ae84 ["INT_ADD", "register:40f0:8", ["const:61ae84:8", "const:4:8"]]
+ 0061ae84 ["CALL", null, ["callee:0044205c:8"]]
- 0061ae74 bytes 769cf897
+ 0061ae84 bytes 769cf897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec3faa7cfe9e172d0eddacda07726c00"></a>

### [`0061b2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061b2e8.md) → [`0061b2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md) FUN_0061b2f8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`0061a704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a704.md) [`0061b2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061b2e8.md) [`0072c788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072c/0072c788.md) [`007f1d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f1/007f1d90.md) · 呼出先 22件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`00441618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441618.md)
- 新版 呼出元 4件 [`0061a714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a714.md) [`0061b2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md) [`0072c794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072c/0072c794.md) [`007f1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1ed0.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`00441628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441628.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.32% / 新版 99.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0061b454",
      "incomplete_value": true,
      "site": "0061b45c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4008:8"
          ],
          [
            "leaf",
            "const:fce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061b444",
      "incomplete_value": true,
      "site": "0061b44c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4008:8"
          ],
          [
            "leaf",
            "const:62:8"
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
      "definition_site": "0061b5ac",
      "incomplete_value": false,
      "site": "0061b5b4",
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
            "const:dd7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061b59c",
      "incomplete_value": false,
      "site": "0061b5a4",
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
            "const:ef6:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0061b654",
      "incomplete_value": false,
      "site": "0061b660",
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
            "const:3cf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061b644",
      "incomplete_value": false,
      "site": "0061b650",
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
            "const:4e7:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0061b454",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "0061b5ac",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "0061b654",
      "PARAM",
      [
        "storage",
        "002a64e7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0061b454",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "0061b5ac",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "0061b654",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061b44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061b2e8.md#insn-0061b44c) · [`0061b45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061b2e8.md#insn-0061b45c) · [`0061b5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061b2e8.md#insn-0061b5a4)
- 新版 [`0061b45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md#insn-0061b45c) · [`0061b46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md#insn-0061b46c) · [`0061b5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061b2f8.md#insn-0061b5b4)

~~~diff
- 0061b44c ["INT_ADD", "register:40f0:8", ["const:61b44c:8", "const:4:8"]]
- 0061b44c ["CALL", null, ["callee:00442204:8"]]
+ 0061b45c ["INT_ADD", "register:40f0:8", ["const:61b45c:8", "const:4:8"]]
+ 0061b45c ["CALL", null, ["callee:00442204:8"]]
- 0061b44c bytes 6a9bf897
+ 0061b45c bytes 6a9bf897
- 0061b45c ["INT_ADD", "register:40f0:8", ["const:61b45c:8", "const:4:8"]]
- 0061b45c ["CALL", null, ["callee:00c59280:8"]]
+ 0061b46c ["INT_ADD", "register:40f0:8", ["const:61b46c:8", "const:4:8"]]
+ 0061b46c ["CALL", null, ["callee:00c59280:8"]]
- 0061b45c bytes e5f61894
+ 0061b46c bytes 85f71894
- 0061b5a4 ["INT_ADD", "register:40f0:8", ["const:61b5a4:8", "const:4:8"]]
- 0061b5a4 ["CALL", null, ["callee:00442204:8"]]
+ 0061b5b4 ["INT_ADD", "register:40f0:8", ["const:61b5b4:8", "const:4:8"]]
+ 0061b5b4 ["CALL", null, ["callee:00442204:8"]]
- 0061b5a4 bytes 149bf897
+ 0061b5b4 bytes 149bf897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3f5a8766c0c3b9987c1ee5722779f3f"></a>

### [`0061bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md) → [`0061bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md) FUN_0061bfd0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0061bd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bd8c.md) [`0061bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md) [`00b32be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b32/00b32be8.md) · 呼出先 21件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`0044204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md)
- 新版 呼出元 3件 [`0061bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bd9c.md) [`0061bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md) [`00b32e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b32/00b32e6c.md) · 呼出先 21件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.46% / 新版 99.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0061c144",
      "incomplete_value": false,
      "site": "0061c14c",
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
            "const:fce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061c134",
      "incomplete_value": false,
      "site": "0061c13c",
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
            "const:62:8"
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
      "definition_site": "0061c1f8",
      "incomplete_value": false,
      "site": "0061c200",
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
            "const:dd7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061c1e8",
      "incomplete_value": false,
      "site": "0061c1f0",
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
            "const:ef6:8"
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
      "definition_site": "0061c7cc",
      "incomplete_value": false,
      "site": "0061c7d8",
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
            "const:3cf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061c7bc",
      "incomplete_value": false,
      "site": "0061c7c8",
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
            "const:4e7:8"
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0061c144",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "0061c1f8",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "0061c7cc",
      "PARAM",
      [
        "storage",
        "002a64e7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0061c144",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "0061c1f8",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "0061c7cc",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061c13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md#insn-0061c13c) · [`0061c1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md#insn-0061c1f0) · [`0061c7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061b/0061bfc0.md#insn-0061c7c8)
- 新版 [`0061c14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md#insn-0061c14c) · [`0061c200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md#insn-0061c200) · [`0061c7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061b/0061bfd0.md#insn-0061c7d8)

~~~diff
- 0061c13c ["INT_ADD", "register:40f0:8", ["const:61c13c:8", "const:4:8"]]
- 0061c13c ["CALL", null, ["callee:00442204:8"]]
+ 0061c14c ["INT_ADD", "register:40f0:8", ["const:61c14c:8", "const:4:8"]]
+ 0061c14c ["CALL", null, ["callee:00442204:8"]]
- 0061c13c bytes 2e98f897
+ 0061c14c bytes 2e98f897
- 0061c1f0 ["INT_ADD", "register:40f0:8", ["const:61c1f0:8", "const:4:8"]]
- 0061c1f0 ["CALL", null, ["callee:00442204:8"]]
+ 0061c200 ["INT_ADD", "register:40f0:8", ["const:61c200:8", "const:4:8"]]
+ 0061c200 ["CALL", null, ["callee:00442204:8"]]
- 0061c1f0 bytes 0198f897
+ 0061c200 bytes 0198f897
- 0061c7c8 ["INT_ADD", "register:40f0:8", ["const:61c7c8:8", "const:4:8"]]
- 0061c7c8 ["CALL", null, ["callee:0044205c:8"]]
+ 0061c7d8 ["INT_ADD", "register:40f0:8", ["const:61c7d8:8", "const:4:8"]]
+ 0061c7d8 ["CALL", null, ["callee:0044205c:8"]]
- 0061c7c8 bytes 2196f897
+ 0061c7d8 bytes 2196f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97de52bad3d07f19e529bbc1e2b3b361"></a>

### [`0061cdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cdf0.md) → [`0061ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce00.md) FUN_0061ce00

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061ce04",
      "incomplete_value": false,
      "site": "0061ce08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061cdf4",
      "incomplete_value": false,
      "site": "0061cdf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:f68:8"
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
      "0061ce08",
      "DATA",
      [
        "storage",
        "00c72f68",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061ce08",
      "DATA",
      [
        "storage",
        "00c731f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061cdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cdf0.md#insn-0061cdf0) · [`0061cdf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cdf0.md#insn-0061cdf4)
- 新版 [`0061ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce00.md#insn-0061ce00) · [`0061ce04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce00.md#insn-0061ce04)

~~~diff
- 0061cdf0 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 0061ce00 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 0061cdf0 bytes a83200d0
+ 0061ce00 bytes a83200f0
- 0061cdf4 ["COPY", "tmp:0:8", ["const:f68:8"]]
- 0061cdf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061cdf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061cdf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061ce04 ["COPY", "tmp:0:8", ["const:1f8:8"]]
+ 0061ce04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061ce04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061ce04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061cdf4 bytes 08a13d91
+ 0061ce04 bytes 08e10791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1890d0ed659c457666eeda1b8e7ebb95"></a>

### [`0061ce08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce08.md) → [`0061ce18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce18.md) FUN_0061ce18

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061ce3c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061ce2c",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061ce3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061ce3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061ce2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce08.md#insn-0061ce2c) · [`0061ce38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce08.md#insn-0061ce38)
- 新版 [`0061ce3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce18.md#insn-0061ce3c) · [`0061ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce18.md#insn-0061ce48)

~~~diff
- 0061ce2c ["INT_ADD", "register:40f0:8", ["const:61ce2c:8", "const:4:8"]]
- 0061ce2c ["CALL", null, ["ram:47b054:8"]]
+ 0061ce3c ["INT_ADD", "register:40f0:8", ["const:61ce3c:8", "const:4:8"]]
+ 0061ce3c ["CALL", null, ["ram:47b064:8"]]
- 0061ce2c bytes 8a78f997
+ 0061ce3c bytes 8a78f997
- 0061ce38 ["INT_ADD", "register:40f0:8", ["const:61ce38:8", "const:4:8"]]
- 0061ce38 ["CALL", null, ["callee:0047d144:8"]]
+ 0061ce48 ["INT_ADD", "register:40f0:8", ["const:61ce48:8", "const:4:8"]]
+ 0061ce48 ["CALL", null, ["callee:0047d144:8"]]
- 0061ce38 bytes bf80f997
+ 0061ce48 bytes bf80f997
~~~


<a id="compare-5af032086433e88ad89920175fb9599c"></a>

### [`0061ce7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce7c.md) → [`0061ce8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce8c.md) FUN_0061ce8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061ceb0",
      "incomplete_value": false,
      "site": "0061ceb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:278:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061cea0",
      "incomplete_value": false,
      "site": "0061cea0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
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
      "0061ceb0",
      "DATA",
      [
        "storage",
        "00c72fe8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061ceb0",
      "DATA",
      [
        "storage",
        "00c73278",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061ce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce7c.md#insn-0061ce90) · [`0061ce98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce7c.md#insn-0061ce98) · [`0061ce9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ce7c.md#insn-0061ce9c)
- 新版 [`0061cea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce8c.md#insn-0061cea0) · [`0061cea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce8c.md#insn-0061cea8) · [`0061ceac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061ce8c.md#insn-0061ceac)

~~~diff
- 0061ce90 ["INT_ADD", "register:40f0:8", ["const:61ce90:8", "const:4:8"]]
- 0061ce90 ["CALL", null, ["callee:00c591c0:8"]]
+ 0061cea0 ["INT_ADD", "register:40f0:8", ["const:61cea0:8", "const:4:8"]]
+ 0061cea0 ["CALL", null, ["callee:00c591c0:8"]]
- 0061ce90 bytes 28f01894
+ 0061cea0 bytes c8f01894
- 0061ce98 ["COPY", "register:4040:8", ["const:c72000:8"]]
+ 0061cea8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 0061ce98 bytes a83200d0
+ 0061cea8 bytes a83200f0
- 0061ce9c ["COPY", "tmp:0:8", ["const:fe8:8"]]
- 0061ce9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061ce9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061ce9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061ceac ["COPY", "tmp:0:8", ["const:278:8"]]
+ 0061ceac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061ceac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061ceac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061ce9c bytes 08a13f91
+ 0061ceac bytes 08e10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dadc2dcc80c920cfd8a71094662caa2f"></a>

### [`0061ceb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ceb0.md) → [`0061cec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cec0.md) FUN_0061cec0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061cecc",
      "incomplete_value": false,
      "site": "0061cecc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:278:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061cebc",
      "incomplete_value": false,
      "site": "0061cebc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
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
      "0061cecc",
      "DATA",
      [
        "storage",
        "00c72fe8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061cecc",
      "DATA",
      [
        "storage",
        "00c73278",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061ceb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ceb0.md#insn-0061ceb4) · [`0061ceb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061ceb0.md#insn-0061ceb8)
- 新版 [`0061cec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cec0.md#insn-0061cec4) · [`0061cec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cec0.md#insn-0061cec8)

~~~diff
- 0061ceb4 ["COPY", "register:4048:8", ["const:c72000:8"]]
+ 0061cec4 ["COPY", "register:4048:8", ["const:c73000:8"]]
- 0061ceb4 bytes a93200d0
+ 0061cec4 bytes a93200f0
- 0061ceb8 ["COPY", "tmp:0:8", ["const:fe8:8"]]
- 0061ceb8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0061ceb8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0061ceb8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0061cec8 ["COPY", "tmp:0:8", ["const:278:8"]]
+ 0061cec8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0061cec8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0061cec8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0061ceb8 bytes 29a13f91
+ 0061cec8 bytes 29e10991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e69855295393b54e205496710badfa5"></a>

### [`0061cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf10.md) → [`0061cf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf20.md) FUN_0061cf20

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061cf34",
      "incomplete_value": false,
      "site": "0061cf38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061cf24",
      "incomplete_value": false,
      "site": "0061cf28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:78:8"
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
      "0061cf38",
      "DATA",
      [
        "storage",
        "00c73078",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061cf38",
      "DATA",
      [
        "storage",
        "00c73308",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061cf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf10.md#insn-0061cf1c) · [`0061cf24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf10.md#insn-0061cf24)
- 新版 [`0061cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf20.md#insn-0061cf2c) · [`0061cf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf20.md#insn-0061cf34)

~~~diff
- 0061cf1c ["INT_ADD", "register:40f0:8", ["const:61cf1c:8", "const:4:8"]]
- 0061cf1c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061cf2c ["INT_ADD", "register:40f0:8", ["const:61cf2c:8", "const:4:8"]]
+ 0061cf2c ["CALL", null, ["callee:00c591c0:8"]]
- 0061cf1c bytes 05f01894
+ 0061cf2c bytes a5f01894
- 0061cf24 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0061cf24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061cf24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061cf24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061cf34 ["COPY", "tmp:0:8", ["const:308:8"]]
+ 0061cf34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061cf34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061cf34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061cf24 bytes 08e10191
+ 0061cf34 bytes 08210c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c9607057aab3bdf5750a9a6ab4c44fa"></a>

### [`0061cf34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf34.md) → [`0061cf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf44.md) FUN_0061cf44

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061cf48",
      "incomplete_value": false,
      "site": "0061cf4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061cf38",
      "incomplete_value": false,
      "site": "0061cf3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:78:8"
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
      "0061cf4c",
      "DATA",
      [
        "storage",
        "00c73078",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061cf4c",
      "DATA",
      [
        "storage",
        "00c73308",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061cf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf34.md#insn-0061cf38)
- 新版 [`0061cf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf44.md#insn-0061cf48)

~~~diff
- 0061cf38 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0061cf38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061cf38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061cf38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061cf48 ["COPY", "tmp:0:8", ["const:308:8"]]
+ 0061cf48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061cf48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061cf48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061cf38 bytes 08e10191
+ 0061cf48 bytes 08210c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10e740af2dc7bf7b202f95a3ba8f906b"></a>

### [`0061cf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf4c.md) → [`0061cf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf5c.md) FUN_0061cf5c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061cf84",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061cf74",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061cf84",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061cf84",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061cf74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf4c.md#insn-0061cf74) · [`0061cf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf4c.md#insn-0061cf80) · [`0061cf98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061c/0061cf4c.md#insn-0061cf98)
- 新版 [`0061cf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf5c.md#insn-0061cf84) · [`0061cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf5c.md#insn-0061cf90) · [`0061cfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061c/0061cf5c.md#insn-0061cfa8)

~~~diff
- 0061cf74 ["INT_ADD", "register:40f0:8", ["const:61cf74:8", "const:4:8"]]
- 0061cf74 ["CALL", null, ["ram:47b054:8"]]
+ 0061cf84 ["INT_ADD", "register:40f0:8", ["const:61cf84:8", "const:4:8"]]
+ 0061cf84 ["CALL", null, ["ram:47b064:8"]]
- 0061cf74 bytes 3878f997
+ 0061cf84 bytes 3878f997
- 0061cf80 ["INT_ADD", "register:40f0:8", ["const:61cf80:8", "const:4:8"]]
- 0061cf80 ["CALL", null, ["callee:0047d144:8"]]
+ 0061cf90 ["INT_ADD", "register:40f0:8", ["const:61cf90:8", "const:4:8"]]
+ 0061cf90 ["CALL", null, ["callee:0047d144:8"]]
- 0061cf80 bytes 6d80f997
+ 0061cf90 bytes 6d80f997
- 0061cf98 ["INT_ADD", "register:40f0:8", ["const:61cf98:8", "const:4:8"]]
- 0061cf98 ["CALL", null, ["callee:00852654:8"]]
+ 0061cfa8 ["INT_ADD", "register:40f0:8", ["const:61cfa8:8", "const:4:8"]]
+ 0061cfa8 ["CALL", null, ["callee:00852654:8"]]
- 0061cf98 bytes 59d50894
+ 0061cfa8 bytes abd50894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8c91cffe6aebd0ff3f2e5ddb5e4cd6b"></a>

### [`0061d0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0cc.md) → [`0061d0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0dc.md) FUN_0061d0dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d0e0",
      "incomplete_value": false,
      "site": "0061d0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:388:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d0d0",
      "incomplete_value": false,
      "site": "0061d0d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f8:8"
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
      "0061d0e4",
      "DATA",
      [
        "storage",
        "00c730f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d0e4",
      "DATA",
      [
        "storage",
        "00c73388",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0cc.md#insn-0061d0d0)
- 新版 [`0061d0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0dc.md#insn-0061d0e0)

~~~diff
- 0061d0d0 ["COPY", "tmp:0:8", ["const:f8:8"]]
- 0061d0d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d0d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d0d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d0e0 ["COPY", "tmp:0:8", ["const:388:8"]]
+ 0061d0e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d0e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d0e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d0d0 bytes 08e10391
+ 0061d0e0 bytes 08210e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a9b1e84b997d60fd403cc49fba4ce56"></a>

### [`0061d0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0e4.md) → [`0061d0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0f4.md) FUN_0061d0f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d11c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d10c",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061d11c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061d11c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0e4.md#insn-0061d10c) · [`0061d118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0e4.md#insn-0061d118) · [`0061d130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d0e4.md#insn-0061d130)
- 新版 [`0061d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0f4.md#insn-0061d11c) · [`0061d128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0f4.md#insn-0061d128) · [`0061d140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d0f4.md#insn-0061d140)

~~~diff
- 0061d10c ["INT_ADD", "register:40f0:8", ["const:61d10c:8", "const:4:8"]]
- 0061d10c ["CALL", null, ["ram:47b054:8"]]
+ 0061d11c ["INT_ADD", "register:40f0:8", ["const:61d11c:8", "const:4:8"]]
+ 0061d11c ["CALL", null, ["ram:47b064:8"]]
- 0061d10c bytes d277f997
+ 0061d11c bytes d277f997
- 0061d118 ["INT_ADD", "register:40f0:8", ["const:61d118:8", "const:4:8"]]
- 0061d118 ["CALL", null, ["callee:0047d144:8"]]
+ 0061d128 ["INT_ADD", "register:40f0:8", ["const:61d128:8", "const:4:8"]]
+ 0061d128 ["CALL", null, ["callee:0047d144:8"]]
- 0061d118 bytes 0780f997
+ 0061d128 bytes 0780f997
- 0061d130 ["INT_ADD", "register:40f0:8", ["const:61d130:8", "const:4:8"]]
- 0061d130 ["CALL", null, ["callee:00852654:8"]]
+ 0061d140 ["INT_ADD", "register:40f0:8", ["const:61d140:8", "const:4:8"]]
+ 0061d140 ["CALL", null, ["callee:00852654:8"]]
- 0061d130 bytes f3d40894
+ 0061d140 bytes 45d50894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a87c0607c7c2e26517d47e256a46af6"></a>

### [`0061d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d240.md) → [`0061d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d250.md) FUN_0061d250

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d264",
      "incomplete_value": false,
      "site": "0061d268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d254",
      "incomplete_value": false,
      "site": "0061d258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:178:8"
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
      "0061d268",
      "DATA",
      [
        "storage",
        "00c73178",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d268",
      "DATA",
      [
        "storage",
        "00c73408",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d240.md#insn-0061d24c) · [`0061d254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d240.md#insn-0061d254)
- 新版 [`0061d25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d250.md#insn-0061d25c) · [`0061d264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d250.md#insn-0061d264)

~~~diff
- 0061d24c ["INT_ADD", "register:40f0:8", ["const:61d24c:8", "const:4:8"]]
- 0061d24c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061d25c ["INT_ADD", "register:40f0:8", ["const:61d25c:8", "const:4:8"]]
+ 0061d25c ["CALL", null, ["callee:00c591c0:8"]]
- 0061d24c bytes 39ef1894
+ 0061d25c bytes d9ef1894
- 0061d254 ["COPY", "tmp:0:8", ["const:178:8"]]
- 0061d254 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d254 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d254 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d264 ["COPY", "tmp:0:8", ["const:408:8"]]
+ 0061d264 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d264 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d264 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d254 bytes 08e10591
+ 0061d264 bytes 08211091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4330905cccfc3d2c16610ae0a56823eb"></a>

### [`0061d264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d264.md) → [`0061d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d274.md) FUN_0061d274

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d278",
      "incomplete_value": false,
      "site": "0061d27c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d268",
      "incomplete_value": false,
      "site": "0061d26c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:178:8"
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
      "0061d27c",
      "DATA",
      [
        "storage",
        "00c73178",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d27c",
      "DATA",
      [
        "storage",
        "00c73408",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d264.md#insn-0061d268)
- 新版 [`0061d278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d274.md#insn-0061d278)

~~~diff
- 0061d268 ["COPY", "tmp:0:8", ["const:178:8"]]
- 0061d268 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d268 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d268 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d278 ["COPY", "tmp:0:8", ["const:408:8"]]
+ 0061d278 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d278 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d278 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d268 bytes 08e10591
+ 0061d278 bytes 08211091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26fd7a282870d8e99d4ea5940d3e8c48"></a>

### [`0061d27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d27c.md) → [`0061d28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d28c.md) FUN_0061d28c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d2b4",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d2a4",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061d2b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061d2b4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d27c.md#insn-0061d2a4) · [`0061d2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d27c.md#insn-0061d2b0) · [`0061d2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d27c.md#insn-0061d2c8)
- 新版 [`0061d2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d28c.md#insn-0061d2b4) · [`0061d2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d28c.md#insn-0061d2c0) · [`0061d2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d28c.md#insn-0061d2d8)

~~~diff
- 0061d2a4 ["INT_ADD", "register:40f0:8", ["const:61d2a4:8", "const:4:8"]]
- 0061d2a4 ["CALL", null, ["ram:47b054:8"]]
+ 0061d2b4 ["INT_ADD", "register:40f0:8", ["const:61d2b4:8", "const:4:8"]]
+ 0061d2b4 ["CALL", null, ["ram:47b064:8"]]
- 0061d2a4 bytes 6c77f997
+ 0061d2b4 bytes 6c77f997
- 0061d2b0 ["INT_ADD", "register:40f0:8", ["const:61d2b0:8", "const:4:8"]]
- 0061d2b0 ["CALL", null, ["callee:0047d144:8"]]
+ 0061d2c0 ["INT_ADD", "register:40f0:8", ["const:61d2c0:8", "const:4:8"]]
+ 0061d2c0 ["CALL", null, ["callee:0047d144:8"]]
- 0061d2b0 bytes a17ff997
+ 0061d2c0 bytes a17ff997
- 0061d2c8 ["INT_ADD", "register:40f0:8", ["const:61d2c8:8", "const:4:8"]]
- 0061d2c8 ["CALL", null, ["callee:00852654:8"]]
+ 0061d2d8 ["INT_ADD", "register:40f0:8", ["const:61d2d8:8", "const:4:8"]]
+ 0061d2d8 ["CALL", null, ["callee:00852654:8"]]
- 0061d2c8 bytes 8dd40894
+ 0061d2d8 bytes dfd40894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25ff9e20ab05dfa33fd565aed405cd7a"></a>

### [`0061d3d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d3d8.md) → [`0061d3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d3e8.md) FUN_0061d3e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d3fc",
      "incomplete_value": false,
      "site": "0061d400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d3ec",
      "incomplete_value": false,
      "site": "0061d3f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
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
      "0061d400",
      "DATA",
      [
        "storage",
        "00c731f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d400",
      "DATA",
      [
        "storage",
        "00c73488",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d3d8.md#insn-0061d3e4) · [`0061d3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d3d8.md#insn-0061d3ec)
- 新版 [`0061d3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d3e8.md#insn-0061d3f4) · [`0061d3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d3e8.md#insn-0061d3fc)

~~~diff
- 0061d3e4 ["INT_ADD", "register:40f0:8", ["const:61d3e4:8", "const:4:8"]]
- 0061d3e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0061d3f4 ["INT_ADD", "register:40f0:8", ["const:61d3f4:8", "const:4:8"]]
+ 0061d3f4 ["CALL", null, ["callee:00c591c0:8"]]
- 0061d3e4 bytes d3ee1894
+ 0061d3f4 bytes 73ef1894
- 0061d3ec ["COPY", "tmp:0:8", ["const:1f8:8"]]
- 0061d3ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d3ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d3ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d3fc ["COPY", "tmp:0:8", ["const:488:8"]]
+ 0061d3fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d3fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d3fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d3ec bytes 08e10791
+ 0061d3fc bytes 08211291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa48765389e5983a99ca920505bebd6a"></a>

### [`0061d3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d3fc.md) → [`0061d40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d40c.md) FUN_0061d40c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d410",
      "incomplete_value": false,
      "site": "0061d414",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d400",
      "incomplete_value": false,
      "site": "0061d404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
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
      "0061d414",
      "DATA",
      [
        "storage",
        "00c731f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d414",
      "DATA",
      [
        "storage",
        "00c73488",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d3fc.md#insn-0061d400)
- 新版 [`0061d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d40c.md#insn-0061d410)

~~~diff
- 0061d400 ["COPY", "tmp:0:8", ["const:1f8:8"]]
- 0061d400 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d400 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d400 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d410 ["COPY", "tmp:0:8", ["const:488:8"]]
+ 0061d410 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d410 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d410 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d400 bytes 08e10791
+ 0061d410 bytes 08211291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6cf142dce674620685a7625d1a20f46"></a>

### [`0061d414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d414.md) → [`0061d424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d424.md) FUN_0061d424

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d44c",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d43c",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061d44c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061d44c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d414.md#insn-0061d43c) · [`0061d448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d414.md#insn-0061d448) · [`0061d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d414.md#insn-0061d460)
- 新版 [`0061d44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d424.md#insn-0061d44c) · [`0061d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d424.md#insn-0061d458) · [`0061d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d424.md#insn-0061d470)

~~~diff
- 0061d43c ["INT_ADD", "register:40f0:8", ["const:61d43c:8", "const:4:8"]]
- 0061d43c ["CALL", null, ["ram:47b054:8"]]
+ 0061d44c ["INT_ADD", "register:40f0:8", ["const:61d44c:8", "const:4:8"]]
+ 0061d44c ["CALL", null, ["ram:47b064:8"]]
- 0061d43c bytes 0677f997
+ 0061d44c bytes 0677f997
- 0061d448 ["INT_ADD", "register:40f0:8", ["const:61d448:8", "const:4:8"]]
- 0061d448 ["CALL", null, ["callee:0047d144:8"]]
+ 0061d458 ["INT_ADD", "register:40f0:8", ["const:61d458:8", "const:4:8"]]
+ 0061d458 ["CALL", null, ["callee:0047d144:8"]]
- 0061d448 bytes 3b7ff997
+ 0061d458 bytes 3b7ff997
- 0061d460 ["INT_ADD", "register:40f0:8", ["const:61d460:8", "const:4:8"]]
- 0061d460 ["CALL", null, ["callee:00852654:8"]]
+ 0061d470 ["INT_ADD", "register:40f0:8", ["const:61d470:8", "const:4:8"]]
+ 0061d470 ["CALL", null, ["callee:00852654:8"]]
- 0061d460 bytes 27d40894
+ 0061d470 bytes 79d40894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87a540b14b2ad071ef6a0d46f396e6f8"></a>

### [`0061d570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d570.md) → [`0061d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d580.md) FUN_0061d580

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d594",
      "incomplete_value": false,
      "site": "0061d598",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:508:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d584",
      "incomplete_value": false,
      "site": "0061d588",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:278:8"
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
      "0061d598",
      "DATA",
      [
        "storage",
        "00c73278",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d598",
      "DATA",
      [
        "storage",
        "00c73508",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d570.md#insn-0061d57c) · [`0061d584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d570.md#insn-0061d584)
- 新版 [`0061d58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d580.md#insn-0061d58c) · [`0061d594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d580.md#insn-0061d594)

~~~diff
- 0061d57c ["INT_ADD", "register:40f0:8", ["const:61d57c:8", "const:4:8"]]
- 0061d57c ["CALL", null, ["callee:00c591c0:8"]]
+ 0061d58c ["INT_ADD", "register:40f0:8", ["const:61d58c:8", "const:4:8"]]
+ 0061d58c ["CALL", null, ["callee:00c591c0:8"]]
- 0061d57c bytes 6dee1894
+ 0061d58c bytes 0def1894
- 0061d584 ["COPY", "tmp:0:8", ["const:278:8"]]
- 0061d584 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d584 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d584 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d594 ["COPY", "tmp:0:8", ["const:508:8"]]
+ 0061d594 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d594 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d594 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d584 bytes 08e10991
+ 0061d594 bytes 08211491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3f08ae0bf5ba002c6e7d19222e78343"></a>

### [`0061d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d5ac.md) → [`0061d5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d5bc.md) FUN_0061d5bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d5e4",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0061d5d4",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "0061d5e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "0061d5e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d5ac.md#insn-0061d5d4) · [`0061d5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d5ac.md#insn-0061d5e0) · [`0061d5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d5ac.md#insn-0061d5f8)
- 新版 [`0061d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d5bc.md#insn-0061d5e4) · [`0061d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d5bc.md#insn-0061d5f0) · [`0061d608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d5bc.md#insn-0061d608)

~~~diff
- 0061d5d4 ["INT_ADD", "register:40f0:8", ["const:61d5d4:8", "const:4:8"]]
- 0061d5d4 ["CALL", null, ["ram:47b054:8"]]
+ 0061d5e4 ["INT_ADD", "register:40f0:8", ["const:61d5e4:8", "const:4:8"]]
+ 0061d5e4 ["CALL", null, ["ram:47b064:8"]]
- 0061d5d4 bytes a076f997
+ 0061d5e4 bytes a076f997
- 0061d5e0 ["INT_ADD", "register:40f0:8", ["const:61d5e0:8", "const:4:8"]]
- 0061d5e0 ["CALL", null, ["callee:0047d144:8"]]
+ 0061d5f0 ["INT_ADD", "register:40f0:8", ["const:61d5f0:8", "const:4:8"]]
+ 0061d5f0 ["CALL", null, ["callee:0047d144:8"]]
- 0061d5e0 bytes d57ef997
+ 0061d5f0 bytes d57ef997
- 0061d5f8 ["INT_ADD", "register:40f0:8", ["const:61d5f8:8", "const:4:8"]]
- 0061d5f8 ["CALL", null, ["callee:00852654:8"]]
+ 0061d608 ["INT_ADD", "register:40f0:8", ["const:61d608:8", "const:4:8"]]
+ 0061d608 ["CALL", null, ["callee:00852654:8"]]
- 0061d5f8 bytes c1d30894
+ 0061d608 bytes 13d40894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52eaccf65807da439b68fcde11c1cf64"></a>

### [`0061d708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d708.md) → [`0061d718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d718.md) FUN_0061d718

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0061d72c",
      "incomplete_value": true,
      "site": "0061d730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0061d71c",
      "incomplete_value": true,
      "site": "0061d720",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:2f8:8"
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
      "0061d730",
      "DATA",
      [
        "storage",
        "00c732f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0061d730",
      "DATA",
      [
        "storage",
        "00c73588",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0061d714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d708.md#insn-0061d714) · [`0061d71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061d/0061d708.md#insn-0061d71c)
- 新版 [`0061d724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d718.md#insn-0061d724) · [`0061d72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061d/0061d718.md#insn-0061d72c)

~~~diff
- 0061d714 ["INT_ADD", "register:40f0:8", ["const:61d714:8", "const:4:8"]]
- 0061d714 ["CALL", null, ["callee:00c591c0:8"]]
+ 0061d724 ["INT_ADD", "register:40f0:8", ["const:61d724:8", "const:4:8"]]
+ 0061d724 ["CALL", null, ["callee:00c591c0:8"]]
- 0061d714 bytes 07ee1894
+ 0061d724 bytes a7ee1894
- 0061d71c ["COPY", "tmp:0:8", ["const:2f8:8"]]
- 0061d71c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0061d71c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0061d71c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0061d72c ["COPY", "tmp:0:8", ["const:588:8"]]
+ 0061d72c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d72c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0061d72c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0061d71c bytes 08e10b91
+ 0061d72c bytes 08211691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

