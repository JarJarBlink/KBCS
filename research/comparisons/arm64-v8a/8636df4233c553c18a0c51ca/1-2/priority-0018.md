# v16.0.3 → v16.0.4 · 最優先の変更候補 (18)

[一覧の目次](README.md)

<a id="compare-c7b6e4dd9b2b5f87563ee5b15f4f1608"></a>

### [`005886b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005886b4.md) → [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) FUN_005886c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00585a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md) [`00586270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00586f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md)
- 新版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005886dc",
      "incomplete_value": false,
      "site": "005886e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005886cc",
      "incomplete_value": false,
      "site": "005886d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005886ec",
      "incomplete_value": false,
      "site": "005886f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005886dc",
      "incomplete_value": false,
      "site": "005886e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005886e0",
      "DATA",
      [
        "storage",
        "00c6dc60",
        null,
        "pointer"
      ]
    ],
    [
      "005886f8",
      "DATA",
      [
        "storage",
        "00c6d938",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005886e0",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ],
    [
      "005886f8",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005886cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005886b4.md#insn-005886cc) · [`005886d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005886b4.md#insn-005886d8)
- 新版 [`005886e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md#insn-005886e8) · [`005886dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md#insn-005886dc)

~~~diff
+ 005886e8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 005886e8 bytes 283700b0
- 005886cc ["COPY", "tmp:0:8", ["const:c60:8"]]
- 005886cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005886cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005886cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005886dc ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 005886dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005886dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005886dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005886cc bytes 29813191
+ 005886dc bytes 29c13b91
- 005886d8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 005886d8 bytes 283700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02d79e23e54cbf096580a4bbd305036a"></a>

### [`00588784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588784.md) → [`00588794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md) _INIT_32

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0058367c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/0058367c.md) [`005836ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836ac.md) [`005836dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836dc.md) [`005836e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836e4.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0058368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058368c.md) [`005836bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836bc.md) [`005836ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836ec.md) [`005836f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836f4.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 29.27% / 新版 29.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 8件, `store_value` 2件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005887bc",
      "incomplete_value": false,
      "site": "005887bc",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:600:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005887ac",
      "incomplete_value": false,
      "site": "005887ac",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:380:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005887d8",
      "incomplete_value": false,
      "site": "005887d8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:630:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005887c8",
      "incomplete_value": false,
      "site": "005887c8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:3b0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005887f8",
      "incomplete_value": false,
      "site": "005887f8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005887e8",
      "incomplete_value": false,
      "site": "005887e8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:3e0:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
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
      "005887ac",
      "PARAM",
      [
        "storage",
        "00ca7380",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:005887a4",
      "PARAM",
      [
        "storage",
        "0058367c",
        null,
        null
      ]
    ],
    [
      "005887b8",
      "PARAM",
      [
        "storage",
        "00c64030",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005887ac",
      "PARAM",
      [
        "storage",
        "00ca7600",
        null,
        "undefined8"
      ]
    ],
    [
      "005887b4",
      "PARAM",
      [
        "storage",
        "0058368c",
        null,
        null
      ]
    ],
    [
      "005887b8",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058879c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588784.md#insn-0058879c) · [`005887b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588784.md#insn-005887b0) · [`005887b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588784.md#insn-005887b8)
- 新版 [`005887ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md#insn-005887ac) · [`005887c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md#insn-005887c8)

~~~diff
- 0058879c ["COPY", "tmp:0:8", ["const:380:8"]]
- 0058879c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058879c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058879c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005887ac ["COPY", "tmp:0:8", ["const:600:8"]]
+ 005887ac ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005887ac ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005887ac ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058879c bytes 21000e91
+ 005887ac bytes 21001891
- 005887b0 ["INT_ADD", "register:40f0:8", ["const:5887b0:8", "const:4:8"]]
- 005887b0 ["CALL", null, ["callee:00c59160:8"]]
- 005887b0 bytes c8411b94
- 005887b8 ["COPY", "tmp:0:8", ["const:3b0:8"]]
- 005887b8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005887b8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005887b8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005887c8 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 005887c8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005887c8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005887c8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005887b8 bytes 21c00e91
+ 005887c8 bytes 21c01891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39988fc9b62116287f1645b3ca58e3e5"></a>

### [`00588828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588828.md) → [`00588838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md) FUN_00588838

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059795c.md) · 呼出先 2件 [`00594c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00594/00594c98.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0059796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059796c.md) · 呼出先 2件 [`00594ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588870",
      "incomplete_value": false,
      "site": "0058887c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588860",
      "incomplete_value": false,
      "site": "0058886c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058887c",
      "DATA",
      [
        "storage",
        "00c6dcb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058887c",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058887c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588828.md#insn-0058887c) · [`00588854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588828.md#insn-00588854) · [`00588860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588828.md#insn-00588860)
- 新版 [`0058888c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-0058888c) · [`00588864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-00588864) · [`00588870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-00588870)

~~~diff
- 0058887c ["INT_ADD", "register:40f0:8", ["const:58887c:8", "const:4:8"]]
- 0058887c ["CALL", null, ["callee:00594ca8:8"]]
+ 0058888c ["INT_ADD", "register:40f0:8", ["const:58888c:8", "const:4:8"]]
+ 0058888c ["CALL", null, ["callee:00594ca8:8"]]
- 0058887c bytes 07310094
+ 0058888c bytes 07310094
- 00588854 ["INT_ADD", "register:40f0:8", ["const:588854:8", "const:4:8"]]
- 00588854 ["CALL", null, ["callee:00c591c0:8"]]
+ 00588864 ["INT_ADD", "register:40f0:8", ["const:588864:8", "const:4:8"]]
+ 00588864 ["CALL", null, ["callee:00c591c0:8"]]
- 00588854 bytes b7411b94
+ 00588864 bytes 57421b94
- 00588860 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 00588860 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588860 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588860 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588870 ["COPY", "tmp:0:8", ["const:f40:8"]]
+ 00588870 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588870 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588870 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588860 bytes 08c13291
+ 00588870 bytes 08013d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83de590aed6b984eeb0fdf241a889ad6"></a>

### [`005888bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005888bc.md) → [`005888cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888cc.md) FUN_005888cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)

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
      "definition_site": "005888d0",
      "incomplete_value": false,
      "site": "005888d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005888c0",
      "incomplete_value": false,
      "site": "005888c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "005888d4",
      "DATA",
      [
        "storage",
        "00c6dcb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005888d4",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005888c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005888bc.md#insn-005888c0)
- 新版 [`005888d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888cc.md#insn-005888d0)

~~~diff
- 005888c0 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 005888c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005888c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005888c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005888d0 ["COPY", "tmp:0:8", ["const:f40:8"]]
+ 005888d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005888d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005888d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005888c0 bytes 08c13291
+ 005888d0 bytes 08013d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d52f1aaec0adf0ac71eda11e4fae4120"></a>

### [`005888cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005888cc.md) → [`005888dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md) FUN_005888dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005888ec",
      "incomplete_value": false,
      "site": "005888f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005888dc",
      "incomplete_value": false,
      "site": "005888e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "005888f4",
      "DATA",
      [
        "storage",
        "00c6dcb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005888f4",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005888dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005888cc.md#insn-005888dc) · [`005888e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005888cc.md#insn-005888e8)
- 新版 [`005888ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md#insn-005888ec) · [`005888f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md#insn-005888f8)

~~~diff
- 005888dc ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 005888dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005888dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005888dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005888ec ["COPY", "tmp:0:8", ["const:f40:8"]]
+ 005888ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005888ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005888ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005888dc bytes 08c13291
+ 005888ec bytes 08013d91
- 005888e8 ["INT_ADD", "register:40f0:8", ["const:5888e8:8", "const:4:8"]]
- 005888e8 ["CALL", null, ["callee:00c591d0:8"]]
+ 005888f8 ["INT_ADD", "register:40f0:8", ["const:5888f8:8", "const:4:8"]]
+ 005888f8 ["CALL", null, ["callee:00c591d0:8"]]
- 005888e8 bytes 96411b94
+ 005888f8 bytes 36421b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0337509a9bf7aeddf409475086c06607"></a>

### [`00588958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md) → [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) FUN_00588968

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00588f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md) · 呼出先 7件 [`0058904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058904c.md) [`0058af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) · 呼出先 7件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md) [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.03% / 新版 97.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588998",
      "incomplete_value": false,
      "site": "005889ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588988",
      "incomplete_value": false,
      "site": "0058899c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005889ac",
      "DATA",
      [
        "storage",
        "00c6dd00",
        null,
        "undefined *"
      ]
    ],
    [
      "00588a7c",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005889ac",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ],
    [
      "00588a7c",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md#insn-00588988) · [`005889b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md#insn-005889b8) · [`005889d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md#insn-005889d0)
- 新版 [`00588998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-00588998) · [`005889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-005889c8) · [`005889e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-005889e0)

~~~diff
- 00588988 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 00588988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588998 ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 00588998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588988 bytes 08013491
+ 00588998 bytes 08413e91
- 005889b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005889b8 ["INT_ADD", "register:40f0:8", ["const:5889b8:8", "const:4:8"]]
- 005889b8 ["CALLIND", null, ["register:0:8"]]
+ 005889c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005889c8 ["INT_ADD", "register:40f0:8", ["const:5889c8:8", "const:4:8"]]
+ 005889c8 ["CALLIND", null, ["register:0:8"]]
- 005889b8 bytes 00013fd6
+ 005889c8 bytes 00013fd6
- 005889d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005889d0 ["INT_ADD", "register:40f0:8", ["const:5889d0:8", "const:4:8"]]
- 005889d0 ["CALLIND", null, ["register:0:8"]]
+ 005889e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005889e0 ["INT_ADD", "register:40f0:8", ["const:5889e0:8", "const:4:8"]]
+ 005889e0 ["CALLIND", null, ["register:0:8"]]
- 005889d0 bytes 20013fd6
+ 005889e0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b40318d312f18f33ad0be5d57f5bb6c6"></a>

### [`00588b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b40.md) → [`00588b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md) FUN_00588b50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588b64",
      "incomplete_value": false,
      "site": "00588b68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588b54",
      "incomplete_value": false,
      "site": "00588b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d00:8"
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
      "00588b68",
      "DATA",
      [
        "storage",
        "00c6dd00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00588b68",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b40.md#insn-00588b68) · [`00588b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b40.md#insn-00588b54) · [`00588b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b40.md#insn-00588b88)
- 新版 [`00588b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b78) · [`00588b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b64) · [`00588b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b98)

~~~diff
- 00588b68 ["INT_ADD", "register:40f0:8", ["const:588b68:8", "const:4:8"]]
- 00588b68 ["CALL", null, ["callee:00c55020:8"]]
+ 00588b78 ["INT_ADD", "register:40f0:8", ["const:588b78:8", "const:4:8"]]
+ 00588b78 ["CALL", null, ["callee:00c55020:8"]]
- 00588b68 bytes 8a301b94
+ 00588b78 bytes 2a311b94
- 00588b54 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 00588b54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588b54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588b54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588b64 ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 00588b64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588b64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588b64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588b54 bytes 08013491
+ 00588b64 bytes 08413e91
- 00588b88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588b88 ["INT_ADD", "register:40f0:8", ["const:588b88:8", "const:4:8"]]
- 00588b88 ["CALLIND", null, ["register:0:8"]]
+ 00588b98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588b98 ["INT_ADD", "register:40f0:8", ["const:588b98:8", "const:4:8"]]
+ 00588b98 ["CALLIND", null, ["register:0:8"]]
- 00588b88 bytes 00013fd6
+ 00588b98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb16de44896133bebecc0e2e74758fa7"></a>

### [`00588b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b9c.md) → [`00588bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md) FUN_00588bac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588bc4",
      "incomplete_value": false,
      "site": "00588bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588bb4",
      "incomplete_value": false,
      "site": "00588bb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00588bc8",
      "DATA",
      [
        "storage",
        "00c6dd00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00588bc8",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b9c.md#insn-00588bc8) · [`00588bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b9c.md#insn-00588bb4) · [`00588bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588b9c.md#insn-00588bdc)
- 新版 [`00588bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bd8) · [`00588bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bc4) · [`00588bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bec)

~~~diff
- 00588bc8 ["INT_ADD", "register:40f0:8", ["const:588bc8:8", "const:4:8"]]
- 00588bc8 ["CALL", null, ["callee:00c55020:8"]]
+ 00588bd8 ["INT_ADD", "register:40f0:8", ["const:588bd8:8", "const:4:8"]]
+ 00588bd8 ["CALL", null, ["callee:00c55020:8"]]
- 00588bc8 bytes 72301b94
+ 00588bd8 bytes 12311b94
- 00588bb4 ["COPY", "tmp:0:8", ["const:d00:8"]]
- 00588bb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588bb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588bb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588bc4 ["COPY", "tmp:0:8", ["const:f90:8"]]
+ 00588bc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588bc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588bc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588bb4 bytes 08013491
+ 00588bc4 bytes 08413e91
- 00588bdc ["COPY", "register:0:8", ["register:4040:8"]]
- 00588bdc ["INT_ADD", "register:40f0:8", ["const:588bdc:8", "const:4:8"]]
- 00588bdc ["CALLIND", null, ["register:0:8"]]
+ 00588bec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588bec ["INT_ADD", "register:40f0:8", ["const:588bec:8", "const:4:8"]]
+ 00588bec ["CALLIND", null, ["register:0:8"]]
- 00588bdc bytes 00013fd6
+ 00588bec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb6b51cf7d6da39788cce66a0c432541"></a>

### [`00588f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md) → [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) FUN_00588f30

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00588e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588e58.md) [`00597964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597964.md) · 呼出先 6件 [`00588958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md) [`0059795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059795c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00588e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md) [`00597974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597974.md) · 呼出先 6件 [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) [`0059796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059796c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588f80",
      "incomplete_value": false,
      "site": "00588f8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588f70",
      "incomplete_value": false,
      "site": "00588f7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00588f8c",
      "DATA",
      [
        "storage",
        "00c6c9e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00588f8c",
      "DATA",
      [
        "storage",
        "00c6cc70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md#insn-00588f54) · [`00588f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md#insn-00588f64) · [`00588f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588f20.md#insn-00588f70)
- 新版 [`00588f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f64) · [`00588f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f74) · [`00588f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f80)

~~~diff
- 00588f54 ["INT_ADD", "register:40f0:8", ["const:588f54:8", "const:4:8"]]
- 00588f54 ["CALL", null, ["callee:0059796c:8"]]
+ 00588f64 ["INT_ADD", "register:40f0:8", ["const:588f64:8", "const:4:8"]]
+ 00588f64 ["CALL", null, ["callee:0059796c:8"]]
- 00588f54 bytes 823a0094
+ 00588f64 bytes 823a0094
- 00588f64 ["INT_ADD", "register:40f0:8", ["const:588f64:8", "const:4:8"]]
- 00588f64 ["CALL", null, ["callee:00c591c0:8"]]
+ 00588f74 ["INT_ADD", "register:40f0:8", ["const:588f74:8", "const:4:8"]]
+ 00588f74 ["CALL", null, ["callee:00c591c0:8"]]
- 00588f64 bytes f33f1b94
+ 00588f74 bytes 93401b94
- 00588f70 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 00588f70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588f70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588f70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588f80 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 00588f80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588f80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588f80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588f70 bytes 08812791
+ 00588f80 bytes 08c13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-128420f48fff43283840f945f8c154a2"></a>

### [`00589158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589158.md) → [`00589168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md) FUN_00589168

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0043b284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b284.md) · 呼出先 3件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 1件 [`0043b294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b294.md) · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 72.41% / 新版 72.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058917c",
      "incomplete_value": false,
      "site": "00589180",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058916c",
      "incomplete_value": false,
      "site": "00589170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005891a8",
      "incomplete_value": true,
      "site": "005891a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589198",
      "incomplete_value": true,
      "site": "00589198",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00589198",
      "incomplete_value": true,
      "site": "005891a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "00589188",
      "incomplete_value": true,
      "site": "00589198",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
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
      "0058917c",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "00589198",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "005891b4",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058917c",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "00589198",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "005891b4",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589158.md#insn-00589170) · [`00589188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589158.md#insn-00589188) · [`00589198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589158.md#insn-00589198)
- 新版 [`00589180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-00589180) · [`00589198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-00589198) · [`005891a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-005891a8)

~~~diff
- 00589170 ["INT_ADD", "register:40f0:8", ["const:589170:8", "const:4:8"]]
- 00589170 ["CALL", null, ["callee:00c5b620:8"]]
+ 00589180 ["INT_ADD", "register:40f0:8", ["const:589180:8", "const:4:8"]]
+ 00589180 ["CALL", null, ["callee:00c5b620:8"]]
- 00589170 bytes 88481b94
+ 00589180 bytes 28491b94
- 00589188 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 00589188 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00589198 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:690:8"]]
+ 00589198 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00589188 bytes 000942f9
+ 00589198 bytes 004943f9
- 00589198 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589198 ["INT_ADD", "register:40f0:8", ["const:589198:8", "const:4:8"]]
- 00589198 ["CALLIND", null, ["register:0:8"]]
+ 005891a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005891a8 ["INT_ADD", "register:40f0:8", ["const:5891a8:8", "const:4:8"]]
+ 005891a8 ["CALLIND", null, ["register:0:8"]]
- 00589198 bytes 00013fd6
+ 005891a8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b386ebc22f2575bc72fe1e464e1e1d"></a>

### [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) → [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) FUN_005891dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 138件 [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) [`00497c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md) [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md) [`00571ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571ccc.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 138件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 70.83% / 新版 70.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005891ec",
      "incomplete_value": false,
      "site": "005891f0",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005891dc",
      "incomplete_value": false,
      "site": "005891e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00589218",
      "incomplete_value": true,
      "site": "00589218",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589208",
      "incomplete_value": true,
      "site": "00589208",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058920c",
      "incomplete_value": true,
      "site": "00589218",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "005891fc",
      "incomplete_value": true,
      "site": "00589208",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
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
      "005891ec",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "0058920c",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "00589224",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005891ec",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058920c",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "00589224",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005891e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md#insn-005891e0) · [`00589208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md#insn-00589208) · [`00589218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md#insn-00589218)
- 新版 [`005891f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-005891f0) · [`00589218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-00589218) · [`00589228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-00589228)

~~~diff
- 005891e0 ["INT_ADD", "register:40f0:8", ["const:5891e0:8", "const:4:8"]]
- 005891e0 ["CALL", null, ["callee:00c5b620:8"]]
+ 005891f0 ["INT_ADD", "register:40f0:8", ["const:5891f0:8", "const:4:8"]]
+ 005891f0 ["CALL", null, ["callee:00c5b620:8"]]
- 005891e0 bytes 6c481b94
+ 005891f0 bytes 0c491b94
- 00589208 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589208 ["INT_ADD", "register:40f0:8", ["const:589208:8", "const:4:8"]]
- 00589208 ["CALLIND", null, ["register:0:8"]]
+ 00589218 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589218 ["INT_ADD", "register:40f0:8", ["const:589218:8", "const:4:8"]]
+ 00589218 ["CALLIND", null, ["register:0:8"]]
- 00589208 bytes 00013fd6
+ 00589218 bytes 00013fd6
- 00589218 ["INT_ADD", "register:40f0:8", ["const:589218:8", "const:4:8"]]
- 00589218 ["CALL", null, ["callee:00c59470:8"]]
+ 00589228 ["INT_ADD", "register:40f0:8", ["const:589228:8", "const:4:8"]]
+ 00589228 ["CALL", null, ["callee:00c59470:8"]]
- 00589218 bytes f23f1b94
+ 00589228 bytes 92401b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e28e7b251dc36322eec1b8b863cd4f8"></a>

### [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) → [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) FUN_0058923c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 11件 [`00589158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589158.md) [`00589af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md) [`00589b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md) [`00589bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bc0.md) [`0058a614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md) · 呼出先 3件 [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 11件 [`00589168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md) [`00589b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md) [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) [`00589bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md) [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) · 呼出先 3件 [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00589268",
      "incomplete_value": false,
      "site": "0058926c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589258",
      "incomplete_value": false,
      "site": "0058925c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00589294",
      "incomplete_value": true,
      "site": "00589294",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589284",
      "incomplete_value": true,
      "site": "00589284",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00589284",
      "incomplete_value": true,
      "site": "00589294",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "00589274",
      "incomplete_value": true,
      "site": "00589284",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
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
      "00589268",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "00589284",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "005892a0",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00589268",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "00589284",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "005892a0",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md#insn-0058925c) · [`00589274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md#insn-00589274) · [`00589284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md#insn-00589284)
- 新版 [`0058926c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-0058926c) · [`00589284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-00589284) · [`00589294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-00589294)

~~~diff
- 0058925c ["INT_ADD", "register:40f0:8", ["const:58925c:8", "const:4:8"]]
- 0058925c ["CALL", null, ["callee:00c5b620:8"]]
+ 0058926c ["INT_ADD", "register:40f0:8", ["const:58926c:8", "const:4:8"]]
+ 0058926c ["CALL", null, ["callee:00c5b620:8"]]
- 0058925c bytes 4d481b94
+ 0058926c bytes ed481b94
- 00589274 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 00589274 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00589284 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:690:8"]]
+ 00589284 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00589274 bytes 000942f9
+ 00589284 bytes 004943f9
- 00589284 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589284 ["INT_ADD", "register:40f0:8", ["const:589284:8", "const:4:8"]]
- 00589284 ["CALLIND", null, ["register:0:8"]]
+ 00589294 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589294 ["INT_ADD", "register:40f0:8", ["const:589294:8", "const:4:8"]]
+ 00589294 ["CALLIND", null, ["register:0:8"]]
- 00589284 bytes 00013fd6
+ 00589294 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-725e00fbbde78481c0fb67157fecb12f"></a>

### [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) → [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) FUN_005894cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 122件 [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) [`00497c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md) [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md) [`00571ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571ccc.md) · 呼出先 0件 
- 新版 呼出元 122件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "005894d0",
      "incomplete_value": false,
      "site": "005894d4",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005894c0",
      "incomplete_value": false,
      "site": "005894c4",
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
            "const:418:8"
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
      "005894d0",
      "DATA",
      [
        "storage",
        "00ca7418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005894d0",
      "DATA",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005894c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md#insn-005894c0)
- 新版 [`005894d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md#insn-005894d0)

~~~diff
- 005894c0 ["COPY", "tmp:0:8", ["const:418:8"]]
- 005894c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005894c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005894c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005894d0 ["COPY", "tmp:0:8", ["const:698:8"]]
+ 005894d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005894d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005894d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005894c0 bytes 00601091
+ 005894d0 bytes 00601a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f58be668ae1975b946a8bc5b3474dd5"></a>

### [`005894c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894c8.md) → [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md) FUN_005894d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005894e4",
      "incomplete_value": false,
      "site": "005894e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005894d4",
      "incomplete_value": false,
      "site": "005894d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005894e4",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005894e4",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005894c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894c8.md#insn-005894c8) · [`005894cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894c8.md#insn-005894cc)
- 新版 [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md#insn-005894d8) · [`005894dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md#insn-005894dc)

~~~diff
- 005894c8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 005894d8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 005894c8 bytes 28370090
+ 005894d8 bytes 283700b0
- 005894cc ["COPY", "tmp:0:8", ["const:d88:8"]]
- 005894cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005894cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005894cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005894dc ["COPY", "tmp:0:8", ["const:18:8"]]
+ 005894dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005894dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005894dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005894cc bytes 08213691
+ 005894dc bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-757ab96319ae8734184abd7f2456bb1e"></a>

### [`005894f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md) → [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md) FUN_00589500

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058a5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a5c0.md) · 呼出先 4件 [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589a54.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0058a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md) · 呼出先 4件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.50% / 新版 97.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00589530",
      "incomplete_value": false,
      "site": "00589530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589520",
      "incomplete_value": false,
      "site": "00589520",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00589530",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00589530",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md#insn-00589518) · [`0058951c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md#insn-0058951c) · [`00589544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md#insn-00589544)
- 新版 [`00589528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-00589528) · [`0058952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-0058952c) · [`00589554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-00589554)

~~~diff
- 00589518 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589528 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 00589518 bytes 28370090
+ 00589528 bytes 283700b0
- 0058951c ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058951c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058951c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058951c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058952c ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058952c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058952c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058952c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058951c bytes 08213691
+ 0058952c bytes 08610091
- 00589544 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589544 ["INT_ADD", "register:40f0:8", ["const:589544:8", "const:4:8"]]
- 00589544 ["CALLIND", null, ["register:0:8"]]
+ 00589554 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589554 ["INT_ADD", "register:40f0:8", ["const:589554:8", "const:4:8"]]
+ 00589554 ["CALLIND", null, ["register:0:8"]]
- 00589544 bytes 00013fd6
+ 00589554 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b668f269490c9b178ed7ae05efe634af"></a>

### [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) → [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) FUN_00589690

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 130件 [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) [`00497c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md) [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md) [`00571ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571ccc.md) · 呼出先 7件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0058ad0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ad0c.md) [`0058ae34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ae34.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 130件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 93.58% / 新版 93.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00589780",
      "incomplete_value": false,
      "site": "00589784",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589770",
      "incomplete_value": false,
      "site": "00589774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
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
      "definition_site": "005897a4",
      "incomplete_value": false,
      "site": "005897a8",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589794",
      "incomplete_value": false,
      "site": "00589798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005897d0",
      "incomplete_value": true,
      "site": "005897d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005897c0",
      "incomplete_value": true,
      "site": "005897c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00589780",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "005897a4",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "005897bc",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00589780",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "005897a4",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "005897bc",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md#insn-00589774) · [`00589798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md#insn-00589798) · [`005897c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md#insn-005897c0)
- 新版 [`00589784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-00589784) · [`005897a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-005897a8) · [`005897d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-005897d0)

~~~diff
- 00589774 ["INT_ADD", "register:40f0:8", ["const:589774:8", "const:4:8"]]
- 00589774 ["CALL", null, ["callee:00c5b620:8"]]
+ 00589784 ["INT_ADD", "register:40f0:8", ["const:589784:8", "const:4:8"]]
+ 00589784 ["CALL", null, ["callee:00c5b620:8"]]
- 00589774 bytes 07471b94
+ 00589784 bytes a7471b94
- 00589798 ["INT_ADD", "register:40f0:8", ["const:589798:8", "const:4:8"]]
- 00589798 ["CALL", null, ["callee:00c5b620:8"]]
+ 005897a8 ["INT_ADD", "register:40f0:8", ["const:5897a8:8", "const:4:8"]]
+ 005897a8 ["CALL", null, ["callee:00c5b620:8"]]
- 00589798 bytes fe461b94
+ 005897a8 bytes 9e471b94
- 005897c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005897c0 ["INT_ADD", "register:40f0:8", ["const:5897c0:8", "const:4:8"]]
- 005897c0 ["CALLIND", null, ["register:0:8"]]
+ 005897d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005897d0 ["INT_ADD", "register:40f0:8", ["const:5897d0:8", "const:4:8"]]
+ 005897d0 ["CALLIND", null, ["register:0:8"]]
- 005897c0 bytes 00013fd6
+ 005897d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a07372a006cb80eff38adeba5774d810"></a>

### [`00589af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md) → [`00589b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md) FUN_00589b00

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0057e83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md) [`0057eb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md) [`0058231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/0058231c.md) · 呼出先 1件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md)
- 新版 呼出元 3件 [`0057e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md) [`0057eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md) [`0058232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00589b18",
      "incomplete_value": false,
      "site": "00589b18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589b08",
      "incomplete_value": false,
      "site": "00589b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00589b18",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00589b18",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md#insn-00589afc) · [`00589b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md#insn-00589b00) · [`00589b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589af0.md#insn-00589b04)
- 新版 [`00589b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md#insn-00589b0c) · [`00589b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md#insn-00589b10)

~~~diff
- 00589afc ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589b0c ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 00589afc bytes 28370090
+ 00589b0c bytes 283700b0
- 00589b00 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 00589b00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589b00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589b00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00589b10 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 00589b10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00589b10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00589b10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589b00 bytes 08213691
+ 00589b10 bytes 08610091
- 00589b04 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00589b04 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-265c91de2371935ba94f2bc7d5525ddc"></a>

### [`00589b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md) → [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) FUN_00589b64

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00589b78",
      "incomplete_value": false,
      "site": "00589b7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589b68",
      "incomplete_value": false,
      "site": "00589b6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "00589b7c",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00589b7c",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md#insn-00589b7c) · [`00589b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md#insn-00589b64) · [`00589b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589b54.md#insn-00589b68)
- 新版 [`00589b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b8c) · [`00589b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b74) · [`00589b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b78)

~~~diff
- 00589b7c ["INT_ADD", "register:40f0:8", ["const:589b7c:8", "const:4:8"]]
- 00589b7c ["CALL", null, ["callee:0058923c:8"]]
+ 00589b8c ["INT_ADD", "register:40f0:8", ["const:589b8c:8", "const:4:8"]]
+ 00589b8c ["CALL", null, ["callee:0058923c:8"]]
- 00589b7c bytes acfdff97
+ 00589b8c bytes acfdff97
- 00589b64 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589b74 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 00589b64 bytes 28370090
+ 00589b74 bytes 283700b0
- 00589b68 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 00589b68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589b68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589b68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00589b78 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 00589b78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00589b78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00589b78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589b68 bytes 08213691
+ 00589b78 bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ff43ce327189a274267b2393ccd4e68"></a>

### [`00589c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589c30.md) → [`00589c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md) FUN_00589c40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 55件 [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571e54.md) [`00572178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md) [`00572458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md) [`0057260c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md) · 呼出先 0件 
- 新版 呼出元 55件 [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00589c74",
      "incomplete_value": false,
      "site": "00589c74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589c64",
      "incomplete_value": false,
      "site": "00589c64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:da8:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00589c74",
      "DATA",
      [
        "storage",
        "00c6dda8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00589c74",
      "DATA",
      [
        "storage",
        "00c6e038",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589c30.md#insn-00589c5c) · [`00589c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589c30.md#insn-00589c60) · [`00589c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589c30.md#insn-00589c84)
- 新版 [`00589c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c6c) · [`00589c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c70) · [`00589c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c94)

~~~diff
- 00589c5c ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00589c6c ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 00589c5c bytes 29370090
+ 00589c6c bytes 293700b0
- 00589c60 ["COPY", "tmp:0:8", ["const:da8:8"]]
- 00589c60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00589c60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00589c60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00589c70 ["COPY", "tmp:0:8", ["const:38:8"]]
+ 00589c70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00589c70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00589c70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00589c60 bytes 29a13691
+ 00589c70 bytes 29e10091
- 00589c84 ["COPY", "register:0:8", ["register:4048:8"]]
- 00589c84 ["INT_ADD", "register:40f0:8", ["const:589c84:8", "const:4:8"]]
- 00589c84 ["CALLIND", null, ["register:0:8"]]
+ 00589c94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00589c94 ["INT_ADD", "register:40f0:8", ["const:589c94:8", "const:4:8"]]
+ 00589c94 ["CALLIND", null, ["register:0:8"]]
- 00589c84 bytes 20013fd6
+ 00589c94 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5650212aeb0cbafd11f66202a1cb2097"></a>

### [`00589f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md) → [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) FUN_00589f58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`00580be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580be8.md) [`00582538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md) [`005826c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005826c0.md) [`00582854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582854.md) [`005829d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/005829d0.md) · 呼出先 0件 
- 新版 呼出元 7件 [`00580bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md) [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) [`005826d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md) [`00582864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md) [`005829e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00589f78",
      "incomplete_value": false,
      "site": "00589f78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589f68",
      "incomplete_value": false,
      "site": "00589f68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "00589f78",
      "DATA",
      [
        "storage",
        "00c6ddc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589f78",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md#insn-00589f60) · [`00589f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md#insn-00589f64) · [`00589f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589f48.md#insn-00589f88)
- 新版 [`00589f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f70) · [`00589f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f74) · [`00589f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f98)

~~~diff
- 00589f60 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589f70 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 00589f60 bytes 28370090
+ 00589f70 bytes 283700b0
- 00589f64 ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 00589f64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589f64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589f64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00589f74 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 00589f74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00589f74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00589f74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589f64 bytes 08213791
+ 00589f74 bytes 08610191
- 00589f88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589f88 ["INT_ADD", "register:40f0:8", ["const:589f88:8", "const:4:8"]]
- 00589f88 ["CALLIND", null, ["register:0:8"]]
+ 00589f98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00589f98 ["INT_ADD", "register:40f0:8", ["const:589f98:8", "const:4:8"]]
+ 00589f98 ["CALLIND", null, ["register:0:8"]]
- 00589f88 bytes 00013fd6
+ 00589f98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bfbe784521cdfb8233938b59214002b"></a>

### [`00589fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589fe4.md) → [`00589ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md) FUN_00589ff4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005803f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00580408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a008",
      "incomplete_value": false,
      "site": "0058a010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589ff8",
      "incomplete_value": false,
      "site": "0058a000",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "0058a010",
      "DATA",
      [
        "storage",
        "00c6ddc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a010",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589fe4.md#insn-00589ff4) · [`00589ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589fe4.md#insn-00589ff8) · [`0058a014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589fe4.md#insn-0058a014)
- 新版 [`0058a004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a004) · [`0058a008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a008) · [`0058a024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a024)

~~~diff
- 00589ff4 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058a004 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 00589ff4 bytes 29370090
+ 0058a004 bytes 29370090
- 00589ff8 ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 00589ff8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00589ff8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00589ff8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058a008 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 0058a008 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a008 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a008 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00589ff8 bytes 29213791
+ 0058a008 bytes 29610191
- 0058a014 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a014 ["INT_ADD", "register:40f0:8", ["const:58a014:8", "const:4:8"]]
- 0058a014 ["CALLIND", null, ["register:0:8"]]
+ 0058a024 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a024 ["INT_ADD", "register:40f0:8", ["const:58a024:8", "const:4:8"]]
+ 0058a024 ["CALLIND", null, ["register:0:8"]]
- 0058a014 bytes 00013fd6
+ 0058a024 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6422c6ee47199180aa9b360f995a8123"></a>

### [`0058a028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a028.md) → [`0058a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md) FUN_0058a038

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00582538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a054",
      "incomplete_value": false,
      "site": "0058a054",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a044",
      "incomplete_value": false,
      "site": "0058a044",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "0058a054",
      "DATA",
      [
        "storage",
        "00c6ddc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a054",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a028.md#insn-0058a038) · [`0058a03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a028.md#insn-0058a03c) · [`0058a074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a028.md#insn-0058a074)
- 新版 [`0058a048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a048) · [`0058a04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a04c) · [`0058a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a084)

~~~diff
- 0058a038 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a048 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058a038 bytes 083700f0
+ 0058a048 bytes 28370090
- 0058a03c ["COPY", "tmp:0:8", ["const:dc8:8"]]
- 0058a03c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058a03c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058a03c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a04c ["COPY", "tmp:0:8", ["const:58:8"]]
+ 0058a04c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a04c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a04c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058a03c bytes 08213791
+ 0058a04c bytes 08610191
- 0058a074 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a074 ["INT_ADD", "register:40f0:8", ["const:58a074:8", "const:4:8"]]
- 0058a074 ["CALLIND", null, ["register:0:8"]]
+ 0058a084 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a084 ["INT_ADD", "register:40f0:8", ["const:58a084:8", "const:4:8"]]
+ 0058a084 ["CALLIND", null, ["register:0:8"]]
- 0058a074 bytes 00013fd6
+ 0058a084 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-041c3fb5035ed0b20a7301a596587bc3"></a>

### [`0058a268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a268.md) → [`0058a278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md) FUN_0058a278

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 10件 [`005803f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/005803f8.md) [`00580804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md) [`005817f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/005817f4.md) [`00581ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581ac4.md) [`00582538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582538.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 10件 [`00580408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md) [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) [`00581804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md) [`00581ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md) [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.08% / 新版 86.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a288",
      "incomplete_value": false,
      "site": "0058a290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a278",
      "incomplete_value": false,
      "site": "0058a280",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dc8:8"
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
      "definition_site": "0058a298",
      "incomplete_value": false,
      "site": "0058a29c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a288",
      "incomplete_value": false,
      "site": "0058a28c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058a2d0",
      "incomplete_value": true,
      "site": "0058a2d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a2c0",
      "incomplete_value": true,
      "site": "0058a2c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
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
      "0058a290",
      "DATA",
      [
        "storage",
        "00c6ddc8",
        null,
        "undefined *"
      ]
    ],
    [
      "0058a298",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "0058a2bc",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058a290",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ],
    [
      "0058a298",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058a2bc",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a268.md#insn-0058a28c) · [`0058a2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a268.md#insn-0058a2c0)
- 新版 [`0058a29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a29c) · [`0058a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a28c) · [`0058a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a2d0)

~~~diff
- 0058a28c ["INT_ADD", "register:40f0:8", ["const:58a28c:8", "const:4:8"]]
- 0058a28c ["CALL", null, ["callee:00c5b620:8"]]
+ 0058a29c ["INT_ADD", "register:40f0:8", ["const:58a29c:8", "const:4:8"]]
+ 0058a29c ["CALL", null, ["callee:00c5b620:8"]]
- 0058a28c bytes 41441b94
+ 0058a29c bytes e1441b94
+ 0058a28c ["COPY", "register:4098:8", ["register:4000:8"]]
+ 0058a28c bytes f30300aa
- 0058a2c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a2c0 ["INT_ADD", "register:40f0:8", ["const:58a2c0:8", "const:4:8"]]
- 0058a2c0 ["CALLIND", null, ["register:0:8"]]
+ 0058a2d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a2d0 ["INT_ADD", "register:40f0:8", ["const:58a2d0:8", "const:4:8"]]
+ 0058a2d0 ["CALLIND", null, ["register:0:8"]]
- 0058a2c0 bytes 00013fd6
+ 0058a2d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4ff884be612cae401abbfc812792e83"></a>

### [`0058a3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3cc.md) → [`0058a3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3dc.md) FUN_0058a3dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a3f0",
      "incomplete_value": false,
      "site": "0058a3f4",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a3e0",
      "incomplete_value": false,
      "site": "0058a3e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058a41c",
      "incomplete_value": true,
      "site": "0058a41c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a40c",
      "incomplete_value": true,
      "site": "0058a40c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a410",
      "incomplete_value": true,
      "site": "0058a41c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "0058a400",
      "incomplete_value": true,
      "site": "0058a40c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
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
      "0058a3f0",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "0058a410",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a428",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058a3f0",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058a410",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a428",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3cc.md#insn-0058a3e4) · [`0058a40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3cc.md#insn-0058a40c) · [`0058a41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a3cc.md#insn-0058a41c)
- 新版 [`0058a3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3dc.md#insn-0058a3f4) · [`0058a41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3dc.md#insn-0058a41c) · [`0058a42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a3dc.md#insn-0058a42c)

~~~diff
- 0058a3e4 ["INT_ADD", "register:40f0:8", ["const:58a3e4:8", "const:4:8"]]
- 0058a3e4 ["CALL", null, ["callee:00c5b620:8"]]
+ 0058a3f4 ["INT_ADD", "register:40f0:8", ["const:58a3f4:8", "const:4:8"]]
+ 0058a3f4 ["CALL", null, ["callee:00c5b620:8"]]
- 0058a3e4 bytes eb431b94
+ 0058a3f4 bytes 8b441b94
- 0058a40c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a40c ["INT_ADD", "register:40f0:8", ["const:58a40c:8", "const:4:8"]]
- 0058a40c ["CALLIND", null, ["register:0:8"]]
+ 0058a41c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a41c ["INT_ADD", "register:40f0:8", ["const:58a41c:8", "const:4:8"]]
+ 0058a41c ["CALLIND", null, ["register:0:8"]]
- 0058a40c bytes 00013fd6
+ 0058a41c bytes 00013fd6
- 0058a41c ["INT_ADD", "register:40f0:8", ["const:58a41c:8", "const:4:8"]]
- 0058a41c ["CALL", null, ["callee:00c59470:8"]]
+ 0058a42c ["INT_ADD", "register:40f0:8", ["const:58a42c:8", "const:4:8"]]
+ 0058a42c ["CALL", null, ["callee:00c59470:8"]]
- 0058a41c bytes 713b1b94
+ 0058a42c bytes 113c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c814bd2f337d426df22c8131950cfbac"></a>

### [`0058a43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a43c.md) → [`0058a44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a44c.md) FUN_0058a44c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a460",
      "incomplete_value": false,
      "site": "0058a464",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a450",
      "incomplete_value": false,
      "site": "0058a454",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca4000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058a48c",
      "incomplete_value": true,
      "site": "0058a48c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a47c",
      "incomplete_value": true,
      "site": "0058a47c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a480",
      "incomplete_value": true,
      "site": "0058a48c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "0058a470",
      "incomplete_value": true,
      "site": "0058a47c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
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
      "0058a460",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "0058a480",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a498",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058a460",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058a480",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a498",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a43c.md#insn-0058a454) · [`0058a47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a43c.md#insn-0058a47c) · [`0058a48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a43c.md#insn-0058a48c)
- 新版 [`0058a464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a44c.md#insn-0058a464) · [`0058a48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a44c.md#insn-0058a48c) · [`0058a49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a44c.md#insn-0058a49c)

~~~diff
- 0058a454 ["INT_ADD", "register:40f0:8", ["const:58a454:8", "const:4:8"]]
- 0058a454 ["CALL", null, ["callee:00c5b620:8"]]
+ 0058a464 ["INT_ADD", "register:40f0:8", ["const:58a464:8", "const:4:8"]]
+ 0058a464 ["CALL", null, ["callee:00c5b620:8"]]
- 0058a454 bytes cf431b94
+ 0058a464 bytes 6f441b94
- 0058a47c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a47c ["INT_ADD", "register:40f0:8", ["const:58a47c:8", "const:4:8"]]
- 0058a47c ["CALLIND", null, ["register:0:8"]]
+ 0058a48c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a48c ["INT_ADD", "register:40f0:8", ["const:58a48c:8", "const:4:8"]]
+ 0058a48c ["CALLIND", null, ["register:0:8"]]
- 0058a47c bytes 00013fd6
+ 0058a48c bytes 00013fd6
- 0058a48c ["INT_ADD", "register:40f0:8", ["const:58a48c:8", "const:4:8"]]
- 0058a48c ["CALL", null, ["callee:00c59470:8"]]
+ 0058a49c ["INT_ADD", "register:40f0:8", ["const:58a49c:8", "const:4:8"]]
+ 0058a49c ["CALL", null, ["callee:00c59470:8"]]
- 0058a48c bytes 553b1b94
+ 0058a49c bytes f53b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f16d3c13e23fa7c36d84d6b071d5a49c"></a>

### [`0058a4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a4ac.md) → [`0058a4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md) FUN_0058a4bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b390.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.55% / 新版 89.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058a504",
      "incomplete_value": true,
      "site": "0058a504",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a4f4",
      "incomplete_value": true,
      "site": "0058a4f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a4f4",
      "incomplete_value": true,
      "site": "0058a504",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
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
    "old": {
      "definition_site": "0058a4e4",
      "incomplete_value": true,
      "site": "0058a4f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:410:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a510",
      "incomplete_value": true,
      "site": "0058a514",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "definition_site": "0058a500",
      "incomplete_value": true,
      "site": "0058a504",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "0058a4d4",
      "PARAM",
      [
        "storage",
        "00ca4ea0",
        null,
        null
      ]
    ],
    [
      "0058a4f4",
      "READ",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a510",
      "READ",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058a4d4",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058a4f4",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a510",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a4ac.md#insn-0058a4e4) · [`0058a4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a4ac.md#insn-0058a4f4) · [`0058a504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a4ac.md#insn-0058a504)
- 新版 [`0058a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a4f4) · [`0058a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a504) · [`0058a514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a514)

~~~diff
- 0058a4e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 0058a4e4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 0058a4f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:690:8"]]
+ 0058a4f4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 0058a4e4 bytes 000942f9
+ 0058a4f4 bytes 004943f9
- 0058a4f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a4f4 ["INT_ADD", "register:40f0:8", ["const:58a4f4:8", "const:4:8"]]
- 0058a4f4 ["CALLIND", null, ["register:0:8"]]
+ 0058a504 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a504 ["INT_ADD", "register:40f0:8", ["const:58a504:8", "const:4:8"]]
+ 0058a504 ["CALLIND", null, ["register:0:8"]]
- 0058a4f4 bytes 00013fd6
+ 0058a504 bytes 00013fd6
- 0058a504 ["INT_ADD", "register:40f0:8", ["const:58a504:8", "const:4:8"]]
- 0058a504 ["CALL", null, ["callee:00c59470:8"]]
+ 0058a514 ["INT_ADD", "register:40f0:8", ["const:58a514:8", "const:4:8"]]
+ 0058a514 ["CALL", null, ["callee:00c59470:8"]]
- 0058a504 bytes 373b1b94
+ 0058a514 bytes d73b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1bed8464ba79f3d6f1541e3df03e2fb"></a>

### [`0058a5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a5c0.md) → [`0058a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md) FUN_0058a5d0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 1件 [`005894f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894f0.md)
- 新版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 1件 [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a610",
      "incomplete_value": false,
      "site": "0058a614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a600",
      "incomplete_value": false,
      "site": "0058a604",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e00:8"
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
      "definition_site": "0058a5ec",
      "incomplete_value": false,
      "site": "0058a5f8",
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
      "definition_site": "0058a5dc",
      "incomplete_value": false,
      "site": "0058a5e8",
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058a5ec",
      "PARAM",
      [
        "storage",
        "002a68e2",
        null,
        "string"
      ]
    ],
    [
      "0058a614",
      "DATA",
      [
        "storage",
        "00c6de00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a5ec",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "0058a614",
      "DATA",
      [
        "storage",
        "00c6e090",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a5c0.md#insn-0058a5e8) · [`0058a5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a5c0.md#insn-0058a5f8) · [`0058a5dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a5c0.md#insn-0058a5dc)
- 新版 [`0058a5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a5f8) · [`0058a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a608) · [`0058a5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a5ec)

~~~diff
- 0058a5e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a5e8 ["INT_ADD", "register:40f0:8", ["const:58a5e8:8", "const:4:8"]]
- 0058a5e8 ["CALLIND", null, ["register:0:8"]]
+ 0058a5f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a5f8 ["INT_ADD", "register:40f0:8", ["const:58a5f8:8", "const:4:8"]]
+ 0058a5f8 ["CALLIND", null, ["register:0:8"]]
- 0058a5e8 bytes 00013fd6
+ 0058a5f8 bytes 00013fd6
- 0058a5f8 ["INT_ADD", "register:40f0:8", ["const:58a5f8:8", "const:4:8"]]
- 0058a5f8 ["CALL", null, ["callee:00589500:8"]]
+ 0058a608 ["INT_ADD", "register:40f0:8", ["const:58a608:8", "const:4:8"]]
+ 0058a608 ["CALL", null, ["callee:00589500:8"]]
- 0058a5f8 bytes befbff97
+ 0058a608 bytes befbff97
- 0058a5dc ["COPY", "tmp:0:8", ["const:8e2:8"]]
- 0058a5dc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058a5dc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058a5dc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058a5ec ["COPY", "tmp:0:8", ["const:7ca:8"]]
+ 0058a5ec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a5ec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a5ec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058a5dc bytes 21882391
+ 0058a5ec bytes 21281f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72ff968a2c74bfee32afd29e2d5ed301"></a>

### [`0058a614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md) → [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) FUN_0058a624

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 7件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a7c4",
      "incomplete_value": false,
      "site": "0058a7c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a7b4",
      "incomplete_value": false,
      "site": "0058a7b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058a720",
      "DATA",
      [
        "storage",
        "00c6dda8",
        null,
        "pointer"
      ]
    ],
    [
      "0058a75c",
      "DATA",
      [
        "storage",
        "00c6dda8",
        null,
        "pointer"
      ]
    ],
    [
      "0058a7c8",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a720",
      "DATA",
      [
        "storage",
        "00c6e038",
        null,
        "pointer"
      ]
    ],
    [
      "0058a75c",
      "DATA",
      [
        "storage",
        "00c6e038",
        null,
        "pointer"
      ]
    ],
    [
      "0058a7c8",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md#insn-0058a668) · [`0058a6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md#insn-0058a6b0) · [`0058a6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a614.md#insn-0058a6c4)
- 新版 [`0058a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a678) · [`0058a6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a6c0) · [`0058a6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a6d4)

~~~diff
- 0058a668 ["INT_ADD", "register:40f0:8", ["const:58a668:8", "const:4:8"]]
- 0058a668 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058a678 ["INT_ADD", "register:40f0:8", ["const:58a678:8", "const:4:8"]]
+ 0058a678 ["CALL", null, ["callee:00c591c0:8"]]
- 0058a668 bytes 323a1b94
+ 0058a678 bytes d23a1b94
- 0058a6b0 ["INT_ADD", "register:40f0:8", ["const:58a6b0:8", "const:4:8"]]
- 0058a6b0 ["CALL", null, ["callee:00589690:8"]]
+ 0058a6c0 ["INT_ADD", "register:40f0:8", ["const:58a6c0:8", "const:4:8"]]
+ 0058a6c0 ["CALL", null, ["callee:00589690:8"]]
- 0058a6b0 bytes f4fbff97
+ 0058a6c0 bytes f4fbff97
- 0058a6c4 ["INT_ADD", "register:40f0:8", ["const:58a6c4:8", "const:4:8"]]
- 0058a6c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0058a6d4 ["INT_ADD", "register:40f0:8", ["const:58a6d4:8", "const:4:8"]]
+ 0058a6d4 ["CALL", null, ["callee:00c591e0:8"]]
- 0058a6c4 bytes 233a1b94
+ 0058a6d4 bytes c33a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-813581cb174a8ca77e49921900be34c1"></a>

### [`0058a8a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a8a4.md) → [`0058a8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md) FUN_0058a8b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`005727c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md) [`0057921c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md) [`0057b4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md) [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 1件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md)
- 新版 呼出元 5件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a92c",
      "incomplete_value": false,
      "site": "0058a92c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a91c",
      "incomplete_value": false,
      "site": "0058a91c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a964",
      "incomplete_value": false,
      "site": "0058a968",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a954",
      "incomplete_value": false,
      "site": "0058a958",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058a8d4",
      "incomplete_value": true,
      "site": "0058a8e4",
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
            "const:a86:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a8c4",
      "incomplete_value": true,
      "site": "0058a8d4",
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
            "const:b11:8"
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
      "0058a8d4",
      "PARAM",
      [
        "storage",
        "002aeb11",
        null,
        "string"
      ]
    ],
    [
      "0058a8f4",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "0058a92c",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a8d4",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "0058a8f4",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "0058a92c",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a8a4.md#insn-0058a8c4) · [`0058a8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a8a4.md#insn-0058a8d4) · [`0058a8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a8a4.md#insn-0058a8e4)
- 新版 [`0058a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a8d4) · [`0058a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a8e4) · [`0058a8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a8f4)

~~~diff
- 0058a8c4 ["COPY", "tmp:0:8", ["const:b11:8"]]
- 0058a8c4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058a8c4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058a8c4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058a8d4 ["COPY", "tmp:0:8", ["const:a86:8"]]
+ 0058a8d4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a8d4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a8d4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058a8c4 bytes 21442c91
+ 0058a8d4 bytes 21182a91
- 0058a8d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a8d4 ["INT_ADD", "register:40f0:8", ["const:58a8d4:8", "const:4:8"]]
- 0058a8d4 ["CALLIND", null, ["register:0:8"]]
+ 0058a8e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058a8e4 ["INT_ADD", "register:40f0:8", ["const:58a8e4:8", "const:4:8"]]
+ 0058a8e4 ["CALLIND", null, ["register:0:8"]]
- 0058a8d4 bytes 00013fd6
+ 0058a8e4 bytes 00013fd6
- 0058a8e4 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 0058a8e4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058a8e4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058a8e4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058a8f4 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 0058a8f4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a8f4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058a8f4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058a8e4 bytes 21981391
+ 0058a8f4 bytes 21380f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34f4dd1380d5f3002a4fd1b397eae5ce"></a>

### [`0058a984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md) → [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) FUN_0058a994

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) [`005741e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md) [`00574440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md) · 呼出先 1件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md)
- 新版 呼出元 3件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a9bc",
      "incomplete_value": true,
      "site": "0058a9bc",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a9ac",
      "incomplete_value": true,
      "site": "0058a9ac",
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
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a9e4",
      "incomplete_value": false,
      "site": "0058a9e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a9d4",
      "incomplete_value": false,
      "site": "0058a9d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058a9bc",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ],
    [
      "0058a9e8",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a9bc",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ],
    [
      "0058a9e8",
      "DATA",
      [
        "storage",
        "00c6e0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md#insn-0058a99c) · [`0058a9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md#insn-0058a9a0) · [`0058a9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md#insn-0058a9a4)
- 新版 [`0058a9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md#insn-0058a9ac) · [`0058a9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md#insn-0058a9b0)

~~~diff
- 0058a99c ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058a9ac ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058a99c bytes 093700f0
+ 0058a9ac bytes 29370090
- 0058a9a0 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058a9a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058a9a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058a9a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058a9b0 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058a9b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a9b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a9b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058a9a0 bytes 29213691
+ 0058a9b0 bytes 29610091
- 0058a9a4 ["COPY", "register:40a8:8", ["register:4000:8"]]
- 0058a9a4 bytes f50300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7d47fc4b7ce75551a4ec55afff5c20a"></a>

### [`0058ab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab50.md) → [`0058ab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md) JNI_OnLoad

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058946c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058946c.md) [`00c5b3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b3a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058947c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058947c.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ab74",
      "incomplete_value": false,
      "site": "0058ab74",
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
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ab64",
      "incomplete_value": false,
      "site": "0058ab64",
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
            "const:410:8"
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
      "definition_site": "0058ab7c",
      "incomplete_value": false,
      "site": "0058ab80",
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
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ab6c",
      "incomplete_value": false,
      "site": "0058ab70",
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
            "const:450:8"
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
      "definition_site": "0058ab70",
      "incomplete_value": false,
      "site": "0058ab80",
      "value": [
        "leaf",
        "const:58947c:8"
      ]
    },
    "old": {
      "definition_site": "0058ab60",
      "incomplete_value": false,
      "site": "0058ab70",
      "value": [
        "leaf",
        "const:58946c:8"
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
      "0058ab70",
      "PARAM",
      [
        "storage",
        "0058946c",
        null,
        null
      ]
    ],
    [
      "0058ab74",
      "WRITE",
      [
        "storage",
        "00ca7410",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ab7c",
      "PARAM",
      [
        "storage",
        "00ca7450",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058ab70",
      "PARAM",
      [
        "storage",
        "0058947c",
        null,
        null
      ]
    ],
    [
      "0058ab74",
      "WRITE",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ab7c",
      "PARAM",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ab60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab50.md#insn-0058ab60) · [`0058ab64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab50.md#insn-0058ab64) · [`0058ab70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab50.md#insn-0058ab70)
- 新版 [`0058ab70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab70) · [`0058ab74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab74) · [`0058ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab80)

~~~diff
- 0058ab60 ["COPY", "register:4008:8", ["const:58946c:8"]]
+ 0058ab70 ["COPY", "register:4008:8", ["const:58947c:8"]]
- 0058ab60 bytes 6148ff10
+ 0058ab70 bytes 6148ff10
- 0058ab64 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 0058ab64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 0058ab74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:690:8"]]
+ 0058ab74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 0058ab64 bytes 000902f9
+ 0058ab74 bytes 004903f9
- 0058ab70 ["INT_ADD", "register:40f0:8", ["const:58ab70:8", "const:4:8"]]
- 0058ab70 ["CALL", null, ["callee:00c5b630:8"]]
+ 0058ab80 ["INT_ADD", "register:40f0:8", ["const:58ab80:8", "const:4:8"]]
+ 0058ab80 ["CALL", null, ["callee:00c5b630:8"]]
- 0058ab70 bytes 0c421b94
+ 0058ab80 bytes ac421b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f1c4a4fe69270ec17be584ae7b3bd4e"></a>

### [`0058ab84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab84.md) → [`0058ab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md) FUN_0058ab94

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058aba8",
      "incomplete_value": false,
      "site": "0058abac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ab98",
      "incomplete_value": false,
      "site": "0058ab9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "0058abac",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058abac",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058abac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab84.md#insn-0058abac) · [`0058ab94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab84.md#insn-0058ab94) · [`0058ab98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab84.md#insn-0058ab98)
- 新版 [`0058abbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058abbc) · [`0058aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058aba4) · [`0058aba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058aba8)

~~~diff
- 0058abac ["INT_ADD", "register:40f0:8", ["const:58abac:8", "const:4:8"]]
- 0058abac ["CALL", null, ["callee:0058923c:8"]]
+ 0058abbc ["INT_ADD", "register:40f0:8", ["const:58abbc:8", "const:4:8"]]
+ 0058abbc ["CALL", null, ["callee:0058923c:8"]]
- 0058abac bytes a0f9ff97
+ 0058abbc bytes a0f9ff97
- 0058ab94 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058aba4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058ab94 bytes 083700f0
+ 0058aba4 bytes 28370090
- 0058ab98 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058ab98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058ab98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058ab98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058aba8 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058aba8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058aba8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058aba8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058ab98 bytes 08213691
+ 0058aba8 bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c18644837726085f6edc38a60f4f5b7"></a>

### [`0058abd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058abd0.md) → [`0058abe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md) FUN_0058abe0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058abf4",
      "incomplete_value": false,
      "site": "0058abf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058abe4",
      "incomplete_value": false,
      "site": "0058abe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "0058abf8",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058abf8",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058abf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058abd0.md#insn-0058abf8) · [`0058abe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058abd0.md#insn-0058abe0) · [`0058abe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058abd0.md#insn-0058abe4)
- 新版 [`0058ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058ac08) · [`0058abf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058abf0) · [`0058abf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058abf4)

~~~diff
- 0058abf8 ["INT_ADD", "register:40f0:8", ["const:58abf8:8", "const:4:8"]]
- 0058abf8 ["CALL", null, ["callee:0058923c:8"]]
+ 0058ac08 ["INT_ADD", "register:40f0:8", ["const:58ac08:8", "const:4:8"]]
+ 0058ac08 ["CALL", null, ["callee:0058923c:8"]]
- 0058abf8 bytes 8df9ff97
+ 0058ac08 bytes 8df9ff97
- 0058abe0 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058abf0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058abe0 bytes 083700f0
+ 0058abf0 bytes 28370090
- 0058abe4 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058abe4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058abe4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058abe4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058abf4 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058abf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058abf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058abf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058abe4 bytes 08213691
+ 0058abf4 bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ee5604ac52039221e40ee04d3cc1c4f"></a>

### [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md) → [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md) FUN_0058ac2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 65件 [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571e54.md) [`00572178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md) [`00572458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md) [`0057260c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md) · 呼出先 2件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md)
- 新版 呼出元 65件 [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) · 呼出先 2件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md)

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
      "definition_site": "0058ac40",
      "incomplete_value": false,
      "site": "0058ac44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ac30",
      "incomplete_value": false,
      "site": "0058ac34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "0058ac44",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058ac44",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ac44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md#insn-0058ac44) · [`0058ac2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md#insn-0058ac2c) · [`0058ac30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md#insn-0058ac30)
- 新版 [`0058ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac54) · [`0058ac3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac3c) · [`0058ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac40)

~~~diff
- 0058ac44 ["INT_ADD", "register:40f0:8", ["const:58ac44:8", "const:4:8"]]
- 0058ac44 ["CALL", null, ["callee:0058923c:8"]]
+ 0058ac54 ["INT_ADD", "register:40f0:8", ["const:58ac54:8", "const:4:8"]]
+ 0058ac54 ["CALL", null, ["callee:0058923c:8"]]
- 0058ac44 bytes 7af9ff97
+ 0058ac54 bytes 7af9ff97
- 0058ac2c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058ac3c ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058ac2c bytes 083700f0
+ 0058ac3c bytes 28370090
- 0058ac30 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058ac30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ac40 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058ac40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ac40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ac40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058ac30 bytes 08213691
+ 0058ac40 bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1169c95651bae8b976d2187c9954b18d"></a>

### [`0058ac60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac60.md) → [`0058ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md) FUN_0058ac70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058922c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/0058922c.md) [`0058acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058acac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ac84",
      "incomplete_value": false,
      "site": "0058ac88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ac74",
      "incomplete_value": false,
      "site": "0058ac78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "0058ac88",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058ac88",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ac88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac60.md#insn-0058ac88) · [`0058ac70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac60.md#insn-0058ac70) · [`0058ac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac60.md#insn-0058ac74)
- 新版 [`0058ac98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac98) · [`0058ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac80) · [`0058ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac84)

~~~diff
- 0058ac88 ["INT_ADD", "register:40f0:8", ["const:58ac88:8", "const:4:8"]]
- 0058ac88 ["CALL", null, ["callee:0058923c:8"]]
+ 0058ac98 ["INT_ADD", "register:40f0:8", ["const:58ac98:8", "const:4:8"]]
+ 0058ac98 ["CALL", null, ["callee:0058923c:8"]]
- 0058ac88 bytes 69f9ff97
+ 0058ac98 bytes 69f9ff97
- 0058ac70 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058ac80 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058ac70 bytes 083700f0
+ 0058ac80 bytes 28370090
- 0058ac74 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058ac74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ac84 ["COPY", "tmp:0:8", ["const:18:8"]]
+ 0058ac84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ac84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ac84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058ac74 bytes 08213691
+ 0058ac84 bytes 08610091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d413314dfe8e4dbc24e78f0cce3f9bf"></a>

### [`0058af44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af44.md) → [`0058af54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md) _INIT_33

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 43.75% / 新版 43.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 7件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058af5c",
      "incomplete_value": false,
      "site": "0058af5c",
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
            "const:418:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058af5c",
      "incomplete_value": false,
      "site": "0058af5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:698:8"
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
      "definition_site": "0058af5c",
      "incomplete_value": false,
      "site": "0058af5c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:418:8"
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
      "0058af58",
      "PARAM",
      [
        "storage",
        "00ca7418",
        null,
        "undefined8"
      ]
    ],
    [
      "0058af68",
      "PARAM",
      [
        "storage",
        "0058ac1c",
        null,
        null
      ]
    ],
    [
      "0058af6c",
      "WRITE",
      [
        "storage",
        "00ca7418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058af58",
      "PARAM",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ],
    [
      "0058af68",
      "PARAM",
      [
        "storage",
        "0058ac2c",
        null,
        null
      ]
    ],
    [
      "0058af6c",
      "WRITE",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058af4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af44.md#insn-0058af4c) · [`0058af68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af44.md#insn-0058af68) · [`0058af48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af44.md#insn-0058af48)
- 新版 [`0058af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af5c) · [`0058af78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af78) · [`0058af58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af58)

~~~diff
- 0058af4c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058af5c ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058af4c bytes 083700f0
+ 0058af5c bytes 28370090
- 0058af68 ["COPY", "tmp:0:8", ["const:30:8"]]
- 0058af68 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 0058af68 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 0058af68 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 0058af78 ["COPY", "tmp:0:8", ["const:2c0:8"]]
+ 0058af78 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 0058af78 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 0058af78 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 0058af68 bytes 42c00091
+ 0058af78 bytes 42000b91
- 0058af48 ["COPY", "tmp:0:8", ["const:418:8"]]
- 0058af48 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058af48 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058af48 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058af58 ["COPY", "tmp:0:8", ["const:698:8"]]
+ 0058af58 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058af58 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058af58 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058af48 bytes 21601091
+ 0058af58 bytes 21601a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1178e941517717c997110d24ddf7a0d5"></a>

### [`0058af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md) → [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) FUN_0058af94

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 5件 [`0057d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d218.md) [`0057d7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d7f4.md) [`0057e170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e170.md) [`00580e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580e90.md) [`00588958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588958.md) · 呼出先 3件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`0057d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md) [`0057d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md) [`0057e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e180.md) [`00580ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md) [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058afbc",
      "incomplete_value": false,
      "site": "0058afc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058afac",
      "incomplete_value": false,
      "site": "0058afb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058afc0",
      "DATA",
      [
        "storage",
        "00c6deb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058afc0",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058afa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md#insn-0058afa8) · [`0058afac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md#insn-0058afac) · [`0058afc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058af84.md#insn-0058afc4)
- 新版 [`0058afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afb8) · [`0058afbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afbc) · [`0058afd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afd4)

~~~diff
- 0058afa8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058afb8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058afa8 bytes 083700f0
+ 0058afb8 bytes 28370090
- 0058afac ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 0058afac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058afac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058afac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058afbc ["COPY", "tmp:0:8", ["const:140:8"]]
+ 0058afbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058afbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058afbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058afac bytes 08c13a91
+ 0058afbc bytes 08010591
- 0058afc4 ["INT_ADD", "register:40f0:8", ["const:58afc4:8", "const:4:8"]]
- 0058afc4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058afd4 ["INT_ADD", "register:40f0:8", ["const:58afd4:8", "const:4:8"]]
+ 0058afd4 ["CALL", null, ["callee:00c591c0:8"]]
- 0058afc4 bytes db371b94
+ 0058afd4 bytes 7b381b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-989c891485b352ea32ce66da7f64be22"></a>

### [`0058b8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8ac.md) → [`0058b8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md) FUN_0058b8bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0058b8c8",
      "incomplete_value": false,
      "site": "0058b8cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b8b8",
      "incomplete_value": false,
      "site": "0058b8bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "0058b8cc",
      "DATA",
      [
        "storage",
        "00c6deb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b8cc",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8ac.md#insn-0058b8b4) · [`0058b8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8ac.md#insn-0058b8b8)
- 新版 [`0058b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md#insn-0058b8c4) · [`0058b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md#insn-0058b8c8)

~~~diff
- 0058b8b4 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058b8c4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058b8b4 bytes 093700d0
+ 0058b8c4 bytes 093700f0
- 0058b8b8 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 0058b8b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058b8c8 ["COPY", "tmp:0:8", ["const:140:8"]]
+ 0058b8c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b8c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b8c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b8b8 bytes 29c13a91
+ 0058b8c8 bytes 29010591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fb66b9152fac1c53dfb3e785133f090"></a>

### [`0058b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8d0.md) → [`0058b8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md) FUN_0058b8e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0058b8e8",
      "incomplete_value": false,
      "site": "0058b8ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b8d8",
      "incomplete_value": false,
      "site": "0058b8dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "0058b8ec",
      "DATA",
      [
        "storage",
        "00c6deb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b8ec",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8d0.md#insn-0058b8d4) · [`0058b8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8d0.md#insn-0058b8d8) · [`0058b8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b8d0.md#insn-0058b8fc)
- 新版 [`0058b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b8e4) · [`0058b8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b8e8) · [`0058b90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b90c)

~~~diff
- 0058b8d4 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058b8e4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058b8d4 bytes 093700d0
+ 0058b8e4 bytes 093700f0
- 0058b8d8 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 0058b8d8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8d8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8d8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058b8e8 ["COPY", "tmp:0:8", ["const:140:8"]]
+ 0058b8e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b8e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b8e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b8d8 bytes 29c13a91
+ 0058b8e8 bytes 29010591
- 0058b8fc ["INT_ADD", "register:40f0:8", ["const:58b8fc:8", "const:4:8"]]
- 0058b8fc ["CALL", null, ["callee:00c591e0:8"]]
+ 0058b90c ["INT_ADD", "register:40f0:8", ["const:58b90c:8", "const:4:8"]]
+ 0058b90c ["CALL", null, ["callee:00c591e0:8"]]
- 0058b8fc bytes 95351b94
+ 0058b90c bytes 35361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58d6707fbae4cd5ecfb30e3ed22d5804"></a>

### [`0058b910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b910.md) → [`0058b920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md) FUN_0058b920

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0058b92c",
      "incomplete_value": false,
      "site": "0058b930",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:178:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b91c",
      "incomplete_value": false,
      "site": "0058b920",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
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
      "0058b930",
      "DATA",
      [
        "storage",
        "00c6dee8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b930",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b910.md#insn-0058b918) · [`0058b91c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b910.md#insn-0058b91c)
- 新版 [`0058b928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md#insn-0058b928) · [`0058b92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md#insn-0058b92c)

~~~diff
- 0058b918 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058b928 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058b918 bytes 093700d0
+ 0058b928 bytes 093700f0
- 0058b91c ["COPY", "tmp:0:8", ["const:ee8:8"]]
- 0058b91c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b91c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b91c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058b92c ["COPY", "tmp:0:8", ["const:178:8"]]
+ 0058b92c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b92c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b92c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b91c bytes 29a13b91
+ 0058b92c bytes 29e10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8380fe2ae811a53430343a86a6fe4ba"></a>

### [`0058b934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b934.md) → [`0058b944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md) FUN_0058b944

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0058b94c",
      "incomplete_value": false,
      "site": "0058b950",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:178:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b93c",
      "incomplete_value": false,
      "site": "0058b940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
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
      "0058b950",
      "DATA",
      [
        "storage",
        "00c6dee8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b950",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b934.md#insn-0058b938) · [`0058b93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b934.md#insn-0058b93c) · [`0058b960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b934.md#insn-0058b960)
- 新版 [`0058b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b948) · [`0058b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b94c) · [`0058b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b970)

~~~diff
- 0058b938 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058b948 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058b938 bytes 093700d0
+ 0058b948 bytes 093700f0
- 0058b93c ["COPY", "tmp:0:8", ["const:ee8:8"]]
- 0058b93c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b93c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b93c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058b94c ["COPY", "tmp:0:8", ["const:178:8"]]
+ 0058b94c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b94c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058b94c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b93c bytes 29a13b91
+ 0058b94c bytes 29e10591
- 0058b960 ["INT_ADD", "register:40f0:8", ["const:58b960:8", "const:4:8"]]
- 0058b960 ["CALL", null, ["callee:00c591e0:8"]]
+ 0058b970 ["INT_ADD", "register:40f0:8", ["const:58b970:8", "const:4:8"]]
+ 0058b970 ["CALL", null, ["callee:00c591e0:8"]]
- 0058b960 bytes 7c351b94
+ 0058b970 bytes 1c361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfa2a0c43adb711779f946baad6a12e7"></a>

### [`0058b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md) → [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) FUN_0058b984

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0058b0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b0cc.md) [`0058b128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b128.md) [`0058b29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b29c.md) · 呼出先 3件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 3件 [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) [`0058b138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md) [`0058b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058b9ac",
      "incomplete_value": false,
      "site": "0058b9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b99c",
      "incomplete_value": false,
      "site": "0058b9a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058b9c0",
      "incomplete_value": false,
      "site": "0058b9c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b9b0",
      "incomplete_value": false,
      "site": "0058b9b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058b9b4",
      "DATA",
      [
        "storage",
        "00c6d300",
        null,
        "pointer"
      ]
    ],
    [
      "0058b9c0",
      "DATA",
      [
        "storage",
        "00c6deb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b9b4",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ],
    [
      "0058b9c0",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md#insn-0058b994) · [`0058b99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b974.md#insn-0058b99c)
- 新版 [`0058b9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9a4) · [`0058b9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9b0) · [`0058b9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9ac)

~~~diff
- 0058b994 ["INT_ADD", "register:40f0:8", ["const:58b994:8", "const:4:8"]]
- 0058b994 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058b9a4 ["INT_ADD", "register:40f0:8", ["const:58b9a4:8", "const:4:8"]]
+ 0058b9a4 ["CALL", null, ["callee:00c591c0:8"]]
- 0058b994 bytes 67351b94
+ 0058b9a4 bytes 07361b94
+ 0058b9b0 ["COPY", "register:40c0:8", ["register:4000:8"]]
+ 0058b9b0 bytes f80300aa
- 0058b99c ["COPY", "tmp:0:8", ["const:300:8"]]
- 0058b99c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058b99c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058b99c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058b9ac ["COPY", "tmp:0:8", ["const:590:8"]]
+ 0058b9ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b9ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b9ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058b99c bytes 08010c91
+ 0058b9ac bytes 08411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7ca968e24f129eb4db4c37fc3f25805"></a>

### [`0058bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md) → [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) FUN_0058bb64

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0058b530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b530.md) [`0058b5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b5d4.md) [`0058b748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b748.md) · 呼出先 3件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 3件 [`0058b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md) [`0058b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md) [`0058b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058bb8c",
      "incomplete_value": false,
      "site": "0058bb94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bb7c",
      "incomplete_value": false,
      "site": "0058bb84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f88:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058bba0",
      "incomplete_value": false,
      "site": "0058bba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:178:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bb90",
      "incomplete_value": false,
      "site": "0058bb90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058bb94",
      "DATA",
      [
        "storage",
        "00c6df88",
        null,
        "undefined *"
      ]
    ],
    [
      "0058bba0",
      "DATA",
      [
        "storage",
        "00c6dee8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058bb94",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ],
    [
      "0058bba0",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md#insn-0058bb74) · [`0058bb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bb54.md#insn-0058bb78)
- 新版 [`0058bb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb84) · [`0058bb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb90) · [`0058bb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb88)

~~~diff
- 0058bb74 ["INT_ADD", "register:40f0:8", ["const:58bb74:8", "const:4:8"]]
- 0058bb74 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058bb84 ["INT_ADD", "register:40f0:8", ["const:58bb84:8", "const:4:8"]]
+ 0058bb84 ["CALL", null, ["callee:00c591c0:8"]]
- 0058bb74 bytes ef341b94
+ 0058bb84 bytes 8f351b94
+ 0058bb90 ["COPY", "register:40c0:8", ["register:4000:8"]]
+ 0058bb90 bytes f80300aa
- 0058bb78 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058bb88 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058bb78 bytes 083700d0
+ 0058bb88 bytes 083700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-009ecc9681d1cefd941b5d8211147270"></a>

### [`0058bc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc2c.md) → [`0058bc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md) FUN_0058bc3c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)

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
      "definition_site": "0058bc40",
      "incomplete_value": false,
      "site": "0058bc44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bc30",
      "incomplete_value": false,
      "site": "0058bc34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "0058bc44",
      "DATA",
      [
        "storage",
        "00c6df88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058bc44",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc2c.md#insn-0058bc2c) · [`0058bc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc2c.md#insn-0058bc30)
- 新版 [`0058bc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md#insn-0058bc3c) · [`0058bc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md#insn-0058bc40)

~~~diff
- 0058bc2c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058bc3c ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058bc2c bytes 083700d0
+ 0058bc3c bytes 083700f0
- 0058bc30 ["COPY", "tmp:0:8", ["const:f88:8"]]
- 0058bc30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058bc40 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 0058bc40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bc40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bc40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058bc30 bytes 08213e91
+ 0058bc40 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8292ab75fd9f82e427d80218df76d6e1"></a>

### [`0058bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc3c.md) → [`0058bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md) FUN_0058bc4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058bc5c",
      "incomplete_value": false,
      "site": "0058bc64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bc4c",
      "incomplete_value": false,
      "site": "0058bc54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "0058bc64",
      "DATA",
      [
        "storage",
        "00c6df88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058bc64",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc3c.md#insn-0058bc48) · [`0058bc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc3c.md#insn-0058bc4c) · [`0058bc58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bc3c.md#insn-0058bc58)
- 新版 [`0058bc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc58) · [`0058bc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc5c) · [`0058bc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc68)

~~~diff
- 0058bc48 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058bc58 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058bc48 bytes 083700d0
+ 0058bc58 bytes 083700f0
- 0058bc4c ["COPY", "tmp:0:8", ["const:f88:8"]]
- 0058bc4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058bc5c ["COPY", "tmp:0:8", ["const:218:8"]]
+ 0058bc5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bc5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bc5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058bc4c bytes 08213e91
+ 0058bc5c bytes 08610891
- 0058bc58 ["INT_ADD", "register:40f0:8", ["const:58bc58:8", "const:4:8"]]
- 0058bc58 ["CALL", null, ["callee:00c591d0:8"]]
+ 0058bc68 ["INT_ADD", "register:40f0:8", ["const:58bc68:8", "const:4:8"]]
+ 0058bc68 ["CALL", null, ["callee:00c591d0:8"]]
- 0058bc58 bytes ba341b94
+ 0058bc68 bytes 5a351b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-164ff91eddb9f964cf2eda4c63d4ce40"></a>

### [`0058bca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bca4.md) → [`0058bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md) FUN_0058bcb4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597980.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00597990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597990.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.25% / 新版 94.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058bd08",
      "incomplete_value": true,
      "site": "0058bd08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bcf8",
      "incomplete_value": true,
      "site": "0058bcf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:11d:8"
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
      "definition_site": "0058bd10",
      "incomplete_value": true,
      "site": "0058bd10",
      "value": [
        "LOAD",
        "8",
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
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bd00",
      "incomplete_value": true,
      "site": "0058bd00",
      "value": [
        "LOAD",
        "8",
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
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058bcf0",
      "READ",
      [
        "storage",
        "002b911d",
        null,
        "string"
      ]
    ],
    [
      "0058bcf8",
      "READ",
      [
        "storage",
        "002b9123",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058bcf0",
      "READ",
      [
        "storage",
        "002b9089",
        null,
        "string"
      ]
    ],
    [
      "0058bcf8",
      "READ",
      [
        "storage",
        "002b908f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bca4.md#insn-0058bcc8) · [`0058bcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bca4.md#insn-0058bcd0) · [`0058bcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bca4.md#insn-0058bcdc)
- 新版 [`0058bcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bcd8) · [`0058bce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bce0) · [`0058bcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bcec)

~~~diff
- 0058bcc8 ["INT_ADD", "register:40f0:8", ["const:58bcc8:8", "const:4:8"]]
- 0058bcc8 ["CALL", null, ["callee:005891dc:8"]]
+ 0058bcd8 ["INT_ADD", "register:40f0:8", ["const:58bcd8:8", "const:4:8"]]
+ 0058bcd8 ["CALL", null, ["callee:005891dc:8"]]
- 0058bcc8 bytes 41f5ff97
+ 0058bcd8 bytes 41f5ff97
- 0058bcd0 ["INT_ADD", "register:40f0:8", ["const:58bcd0:8", "const:4:8"]]
- 0058bcd0 ["CALL", null, ["callee:005894cc:8"]]
+ 0058bce0 ["INT_ADD", "register:40f0:8", ["const:58bce0:8", "const:4:8"]]
+ 0058bce0 ["CALL", null, ["callee:005894cc:8"]]
- 0058bcd0 bytes fbf5ff97
+ 0058bce0 bytes fbf5ff97
- 0058bcdc ["COPY", "tmp:0:8", ["const:11d:8"]]
- 0058bcdc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058bcdc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058bcdc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058bcec ["COPY", "tmp:0:8", ["const:89:8"]]
+ 0058bcec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058bcec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058bcec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058bcdc bytes 29750491
+ 0058bcec bytes 29250291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7677215d20c92bb02b6adfa96ab8f553"></a>

### [`0058bfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bfd8.md) → [`0058bfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md) FUN_0058bfe8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597988.md) · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00597998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597998.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c03c",
      "incomplete_value": true,
      "site": "0058c03c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c02c",
      "incomplete_value": true,
      "site": "0058c02c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:480:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c050",
      "incomplete_value": true,
      "site": "0058c058",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:c84:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c040",
      "incomplete_value": true,
      "site": "0058c048",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:da3:8"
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
      "definition_site": "0058c05c",
      "incomplete_value": true,
      "site": "0058c05c",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c04c",
      "incomplete_value": true,
      "site": "0058c04c",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058c030",
      "READ",
      [
        "storage",
        "002a4480",
        null,
        "string"
      ]
    ],
    [
      "0058c050",
      "READ",
      [
        "storage",
        "002b3da3",
        null,
        "string"
      ]
    ],
    [
      "0058c054",
      "READ",
      [
        "storage",
        "002b3db0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c030",
      "READ",
      [
        "storage",
        "002a43f5",
        null,
        "string"
      ]
    ],
    [
      "0058c050",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "0058c054",
      "READ",
      [
        "storage",
        "002b3c91",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bfd8.md#insn-0058c01c) · [`0058c03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bfd8.md#insn-0058c03c) · [`0058c05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058bfd8.md#insn-0058c05c)
- 新版 [`0058c02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c02c) · [`0058c04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c04c) · [`0058c06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c06c)

~~~diff
- 0058c01c ["COPY", "tmp:0:8", ["const:480:8"]]
- 0058c01c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058c01c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058c01c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c02c ["COPY", "tmp:0:8", ["const:3f5:8"]]
+ 0058c02c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c02c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c02c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058c01c bytes 08011291
+ 0058c02c bytes 08d50f91
- 0058c03c ["COPY", "tmp:0:8", ["const:da3:8"]]
- 0058c03c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058c03c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058c03c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c04c ["COPY", "tmp:0:8", ["const:c84:8"]]
+ 0058c04c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c04c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c04c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058c03c bytes 088d3691
+ 0058c04c bytes 08113291
- 0058c05c ["INT_ADD", "register:40f0:8", ["const:58c05c:8", "const:4:8"]]
- 0058c05c ["CALL", null, ["callee:00589690:8"]]
+ 0058c06c ["INT_ADD", "register:40f0:8", ["const:58c06c:8", "const:4:8"]]
+ 0058c06c ["CALL", null, ["callee:00589690:8"]]
- 0058c05c bytes 89f5ff97
+ 0058c06c bytes 89f5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65bc5da6d0223e8820bcb3f18f3c770e"></a>

### [`0058c19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c19c.md) → [`0058c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md) FUN_0058c1ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00597990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597990.md) · 呼出先 9件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a0.md) · 呼出先 9件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.77% / 新版 92.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c1f4",
      "incomplete_value": true,
      "site": "0058c200",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058c1e4",
      "incomplete_value": true,
      "site": "0058c1f0",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c1f0",
      "incomplete_value": true,
      "site": "0058c208",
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
                "const:138:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c1e0",
      "incomplete_value": true,
      "site": "0058c1f8",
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
                "const:1c3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058c1f0",
      "READ",
      [
        "storage",
        "002a21c3",
        null,
        "string"
      ]
    ],
    [
      "0058c1f4",
      "READ",
      [
        "storage",
        "002a21d3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c1f0",
      "READ",
      [
        "storage",
        "002a2138",
        null,
        "string"
      ]
    ],
    [
      "0058c1f4",
      "READ",
      [
        "storage",
        "002a2148",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c19c.md#insn-0058c1bc) · [`0058c1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c19c.md#insn-0058c1c4) · [`0058c1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c19c.md#insn-0058c1d0)
- 新版 [`0058c1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1cc) · [`0058c1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1d4) · [`0058c1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1e0)

~~~diff
- 0058c1bc ["INT_ADD", "register:40f0:8", ["const:58c1bc:8", "const:4:8"]]
- 0058c1bc ["CALL", null, ["callee:005891dc:8"]]
+ 0058c1cc ["INT_ADD", "register:40f0:8", ["const:58c1cc:8", "const:4:8"]]
+ 0058c1cc ["CALL", null, ["callee:005891dc:8"]]
- 0058c1bc bytes 04f4ff97
+ 0058c1cc bytes 04f4ff97
- 0058c1c4 ["INT_ADD", "register:40f0:8", ["const:58c1c4:8", "const:4:8"]]
- 0058c1c4 ["CALL", null, ["callee:005894cc:8"]]
+ 0058c1d4 ["INT_ADD", "register:40f0:8", ["const:58c1d4:8", "const:4:8"]]
+ 0058c1d4 ["CALL", null, ["callee:005894cc:8"]]
- 0058c1c4 bytes bef4ff97
+ 0058c1d4 bytes bef4ff97
- 0058c1d0 ["INT_ADD", "register:40f0:8", ["const:58c1d0:8", "const:4:8"]]
- 0058c1d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058c1e0 ["INT_ADD", "register:40f0:8", ["const:58c1e0:8", "const:4:8"]]
+ 0058c1e0 ["CALL", null, ["callee:00c591c0:8"]]
- 0058c1d0 bytes 58331b94
+ 0058c1e0 bytes f8331b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fab151a039172078f75529b4971579a"></a>

### [`0058c324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c324.md) → [`0058c334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md) FUN_0058c334

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059798c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059798c.md) · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`0059799c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059799c.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.68% / 新版 94.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c39c",
      "incomplete_value": true,
      "site": "0058c3a4",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:c84:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c38c",
      "incomplete_value": true,
      "site": "0058c394",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:da3:8"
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
      "definition_site": "0058c3a8",
      "incomplete_value": true,
      "site": "0058c3a8",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c398",
      "incomplete_value": true,
      "site": "0058c398",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058c39c",
      "READ",
      [
        "storage",
        "002b3da3",
        null,
        "string"
      ]
    ],
    [
      "0058c3a0",
      "READ",
      [
        "storage",
        "002b3db0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c39c",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "0058c3a0",
      "READ",
      [
        "storage",
        "002b3c91",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c324.md#insn-0058c388) · [`0058c3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c324.md#insn-0058c3a8) · [`0058c348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c324.md#insn-0058c348)
- 新版 [`0058c398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c398) · [`0058c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c3b8) · [`0058c358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c358)

~~~diff
- 0058c388 ["COPY", "tmp:0:8", ["const:da3:8"]]
- 0058c388 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058c388 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058c388 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c398 ["COPY", "tmp:0:8", ["const:c84:8"]]
+ 0058c398 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c398 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c398 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058c388 bytes 088d3691
+ 0058c398 bytes 08113291
- 0058c3a8 ["INT_ADD", "register:40f0:8", ["const:58c3a8:8", "const:4:8"]]
- 0058c3a8 ["CALL", null, ["callee:00589690:8"]]
+ 0058c3b8 ["INT_ADD", "register:40f0:8", ["const:58c3b8:8", "const:4:8"]]
+ 0058c3b8 ["CALL", null, ["callee:00589690:8"]]
- 0058c3a8 bytes b6f4ff97
+ 0058c3b8 bytes b6f4ff97
- 0058c348 ["INT_ADD", "register:40f0:8", ["const:58c348:8", "const:4:8"]]
- 0058c348 ["CALL", null, ["callee:005891dc:8"]]
+ 0058c358 ["INT_ADD", "register:40f0:8", ["const:58c358:8", "const:4:8"]]
+ 0058c358 ["CALL", null, ["callee:005891dc:8"]]
- 0058c348 bytes a1f3ff97
+ 0058c358 bytes a1f3ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6023783bd366580635dbfc658231685a"></a>

### [`0058c4e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c4e8.md) → [`0058c4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md) FUN_0058c4f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00597994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597994.md) · 呼出先 11件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a4.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.73% / 新版 88.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c534",
      "incomplete_value": true,
      "site": "0058c54c",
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
                "const:d65:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c524",
      "incomplete_value": true,
      "site": "0058c53c",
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
                "const:df0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c550",
      "incomplete_value": true,
      "site": "0058c55c",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:4c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c540",
      "incomplete_value": true,
      "site": "0058c54c",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:56b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c560",
      "incomplete_value": true,
      "site": "0058c560",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c550",
      "incomplete_value": true,
      "site": "0058c550",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058c534",
      "READ",
      [
        "storage",
        "002b0df0",
        null,
        "string"
      ]
    ],
    [
      "0058c550",
      "READ",
      [
        "storage",
        "002bb56b",
        null,
        "string"
      ]
    ],
    [
      "0058c554",
      "READ",
      [
        "storage",
        "002bb578",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c534",
      "READ",
      [
        "storage",
        "002b0d65",
        null,
        "string"
      ]
    ],
    [
      "0058c550",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "0058c554",
      "READ",
      [
        "storage",
        "002bb4d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c4e8.md#insn-0058c50c) · [`0058c514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c4e8.md#insn-0058c514) · [`0058c520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c4e8.md#insn-0058c520)
- 新版 [`0058c51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c51c) · [`0058c524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c524) · [`0058c530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c530)

~~~diff
- 0058c50c ["INT_ADD", "register:40f0:8", ["const:58c50c:8", "const:4:8"]]
- 0058c50c ["CALL", null, ["callee:005891dc:8"]]
+ 0058c51c ["INT_ADD", "register:40f0:8", ["const:58c51c:8", "const:4:8"]]
+ 0058c51c ["CALL", null, ["callee:005891dc:8"]]
- 0058c50c bytes 30f3ff97
+ 0058c51c bytes 30f3ff97
- 0058c514 ["INT_ADD", "register:40f0:8", ["const:58c514:8", "const:4:8"]]
- 0058c514 ["CALL", null, ["callee:005894cc:8"]]
+ 0058c524 ["INT_ADD", "register:40f0:8", ["const:58c524:8", "const:4:8"]]
+ 0058c524 ["CALL", null, ["callee:005894cc:8"]]
- 0058c514 bytes eaf3ff97
+ 0058c524 bytes eaf3ff97
- 0058c520 ["COPY", "tmp:0:8", ["const:df0:8"]]
- 0058c520 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058c520 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058c520 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058c530 ["COPY", "tmp:0:8", ["const:d65:8"]]
+ 0058c530 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c530 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c530 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058c520 bytes 29c13791
+ 0058c530 bytes 29953591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1f715c77fd847f40b1d20926d04768f"></a>

### [`0058c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c650.md) → [`0058c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md) FUN_0058c660

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00597998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597998.md) · 呼出先 8件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a8.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c6b0",
      "incomplete_value": true,
      "site": "0058c6b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a2e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c6a0",
      "incomplete_value": true,
      "site": "0058c6a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ab9:8"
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
      "0058c6a0",
      "READ",
      [
        "storage",
        "002a7ab9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c6a0",
      "READ",
      [
        "storage",
        "002a7a2e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c650.md#insn-0058c674) · [`0058c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c650.md#insn-0058c67c) · [`0058c688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c650.md#insn-0058c688)
- 新版 [`0058c684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c684) · [`0058c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c68c) · [`0058c698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c698)

~~~diff
- 0058c674 ["INT_ADD", "register:40f0:8", ["const:58c674:8", "const:4:8"]]
- 0058c674 ["CALL", null, ["callee:005891dc:8"]]
+ 0058c684 ["INT_ADD", "register:40f0:8", ["const:58c684:8", "const:4:8"]]
+ 0058c684 ["CALL", null, ["callee:005891dc:8"]]
- 0058c674 bytes d6f2ff97
+ 0058c684 bytes d6f2ff97
- 0058c67c ["INT_ADD", "register:40f0:8", ["const:58c67c:8", "const:4:8"]]
- 0058c67c ["CALL", null, ["callee:005894cc:8"]]
+ 0058c68c ["INT_ADD", "register:40f0:8", ["const:58c68c:8", "const:4:8"]]
+ 0058c68c ["CALL", null, ["callee:005894cc:8"]]
- 0058c67c bytes 90f3ff97
+ 0058c68c bytes 90f3ff97
- 0058c688 ["COPY", "tmp:0:8", ["const:ab9:8"]]
- 0058c688 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058c688 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058c688 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058c698 ["COPY", "tmp:0:8", ["const:a2e:8"]]
+ 0058c698 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c698 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c698 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058c688 bytes 29e52a91
+ 0058c698 bytes 29b92891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-991a7fd6c238a4f21ea5353ead6b2c3a"></a>

### [`0058c788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c788.md) → [`0058c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md) FUN_0058c798

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005979a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979a0.md) · 呼出先 9件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`0057c8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`005979b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b0.md) · 呼出先 9件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058c7c0",
      "incomplete_value": false,
      "site": "0058c7cc",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c7b0",
      "incomplete_value": false,
      "site": "0058c7bc",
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
            "const:458:8"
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
      "definition_site": "0058c7c8",
      "incomplete_value": true,
      "site": "0058c7cc",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c7b8",
      "incomplete_value": true,
      "site": "0058c7bc",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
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
      "0058c7c0",
      "PARAM",
      [
        "storage",
        "00ca7458",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c7c8",
      "READ",
      [
        "storage",
        "00ca7460",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c7d0",
      "WRITE",
      [
        "storage",
        "00ca7458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058c7c0",
      "PARAM",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c7c8",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c7d0",
      "WRITE",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c788.md#insn-0058c7bc) · [`0058c7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c788.md#insn-0058c7cc) · [`0058c7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c788.md#insn-0058c7a4)
- 新版 [`0058c7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7cc) · [`0058c7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7dc) · [`0058c7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7b4)

~~~diff
- 0058c7bc ["INT_ADD", "register:40f0:8", ["const:58c7bc:8", "const:4:8"]]
- 0058c7bc ["CALL", null, ["callee:0057c90c:8"]]
+ 0058c7cc ["INT_ADD", "register:40f0:8", ["const:58c7cc:8", "const:4:8"]]
+ 0058c7cc ["CALL", null, ["callee:0057c90c:8"]]
- 0058c7bc bytes 50c0ff97
+ 0058c7cc bytes 50c0ff97
- 0058c7cc ["INT_ADD", "register:40f0:8", ["const:58c7cc:8", "const:4:8"]]
- 0058c7cc ["CALL", null, ["callee:005891dc:8"]]
+ 0058c7dc ["INT_ADD", "register:40f0:8", ["const:58c7dc:8", "const:4:8"]]
+ 0058c7dc ["CALL", null, ["callee:005891dc:8"]]
- 0058c7cc bytes 80f2ff97
+ 0058c7dc bytes 80f2ff97
- 0058c7a4 ["COPY", "tmp:0:8", ["const:458:8"]]
- 0058c7a4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0058c7a4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0058c7a4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 0058c7b4 ["COPY", "tmp:0:8", ["const:6d8:8"]]
+ 0058c7b4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 0058c7b4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 0058c7b4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0058c7a4 bytes 73621191
+ 0058c7b4 bytes 73621b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e585fd9b176c24598c69aaaff422d38"></a>

### [`0058c8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c8c4.md) → [`0058c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md) FUN_0058c8d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979a4.md) · 呼出先 12件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b4.md) · 呼出先 12件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.50% / 新版 93.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c924",
      "incomplete_value": true,
      "site": "0058c924",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:446:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c914",
      "incomplete_value": true,
      "site": "0058c914",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4e9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0058c9a0",
      "incomplete_value": true,
      "site": "0058c9a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c990",
      "incomplete_value": true,
      "site": "0058c990",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058ca6c",
      "incomplete_value": false,
      "site": "0058ca70",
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
            "const:6f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ca5c",
      "incomplete_value": false,
      "site": "0058ca60",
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
            "const:470:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058c918",
      "READ",
      [
        "storage",
        "002ba4e9",
        null,
        "string"
      ]
    ],
    [
      "0058c988",
      "PARAM",
      [
        "storage",
        "00ca7470",
        null,
        null
      ]
    ],
    [
      "0058c998",
      "READ",
      [
        "storage",
        "00ca7460",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058c918",
      "READ",
      [
        "storage",
        "002ba446",
        null,
        "string"
      ]
    ],
    [
      "0058c988",
      "PARAM",
      [
        "storage",
        "00ca76f0",
        null,
        null
      ]
    ],
    [
      "0058c998",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c8c4.md#insn-0058c980) · [`0058ca60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c8c4.md#insn-0058ca60) · [`0058c8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c8c4.md#insn-0058c8ec)
- 新版 [`0058c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058c990) · [`0058ca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058ca70) · [`0058c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058c8fc)

~~~diff
- 0058c980 ["INT_ADD", "register:40f0:8", ["const:58c980:8", "const:4:8"]]
- 0058c980 ["CALL", null, ["callee:00c5b640:8"]]
+ 0058c990 ["INT_ADD", "register:40f0:8", ["const:58c990:8", "const:4:8"]]
+ 0058c990 ["CALL", null, ["callee:00c5b640:8"]]
- 0058c980 bytes 8c3a1b94
+ 0058c990 bytes 2c3b1b94
- 0058ca60 ["INT_ADD", "register:40f0:8", ["const:58ca60:8", "const:4:8"]]
- 0058ca60 ["CALL", null, ["callee:00c59420:8"]]
+ 0058ca70 ["INT_ADD", "register:40f0:8", ["const:58ca70:8", "const:4:8"]]
+ 0058ca70 ["CALL", null, ["callee:00c59420:8"]]
- 0058ca60 bytes cc311b94
+ 0058ca70 bytes 6c321b94
- 0058c8ec ["INT_ADD", "register:40f0:8", ["const:58c8ec:8", "const:4:8"]]
- 0058c8ec ["CALL", null, ["callee:005891dc:8"]]
+ 0058c8fc ["INT_ADD", "register:40f0:8", ["const:58c8fc:8", "const:4:8"]]
+ 0058c8fc ["CALL", null, ["callee:005891dc:8"]]
- 0058c8ec bytes 38f2ff97
+ 0058c8fc bytes 38f2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9a5daa027e2bc880465ea151d158cec"></a>

### [`0058cb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cb24.md) → [`0058cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md) FUN_0058cb34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979a8.md) · 呼出先 6件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`0057c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md)
- 新版 呼出元 1件 [`005979b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b8.md) · 呼出先 6件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.16% / 新版 94.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058cc8c",
      "incomplete_value": true,
      "site": "0058cc8c",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058cc7c",
      "incomplete_value": true,
      "site": "0058cc7c",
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
            "const:458:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0058cb78",
      "incomplete_value": true,
      "site": "0058cb78",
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
      "definition_site": "0058cb68",
      "incomplete_value": true,
      "site": "0058cb68",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "0058cc88",
      "incomplete_value": true,
      "site": "0058cc88",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058cc78",
      "incomplete_value": true,
      "site": "0058cc78",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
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
      "0058cb64",
      "PARAM",
      [
        "storage",
        "00ca7470",
        null,
        null
      ]
    ],
    [
      "0058cb74",
      "READ",
      [
        "storage",
        "00ca7460",
        null,
        "undefined8"
      ]
    ],
    [
      "0058cbcc",
      "READ",
      [
        "storage",
        "00ca74b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058cb64",
      "PARAM",
      [
        "storage",
        "00ca76f0",
        null,
        null
      ]
    ],
    [
      "0058cb74",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058cbcc",
      "READ",
      [
        "storage",
        "00ca7730",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058cb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cb24.md#insn-0058cb58) · [`0058cc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cb24.md#insn-0058cc7c) · [`0058ccd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cb24.md#insn-0058ccd4)
- 新版 [`0058cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cb68) · [`0058cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cc8c) · [`0058cce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cce4)

~~~diff
- 0058cb58 ["INT_ADD", "register:40f0:8", ["const:58cb58:8", "const:4:8"]]
- 0058cb58 ["CALL", null, ["callee:00c59410:8"]]
+ 0058cb68 ["INT_ADD", "register:40f0:8", ["const:58cb68:8", "const:4:8"]]
+ 0058cb68 ["CALL", null, ["callee:00c59410:8"]]
- 0058cb58 bytes 8a311b94
+ 0058cb68 bytes 2a321b94
- 0058cc7c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:458:8"]]
- 0058cc7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0058cc8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6d8:8"]]
+ 0058cc8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0058cc7c bytes 282d02f9
+ 0058cc8c bytes 286d03f9
- 0058ccd4 ["INT_ADD", "register:40f0:8", ["const:58ccd4:8", "const:4:8"]]
- 0058ccd4 ["CALL", null, ["callee:00c59420:8"]]
+ 0058cce4 ["INT_ADD", "register:40f0:8", ["const:58cce4:8", "const:4:8"]]
+ 0058cce4 ["CALL", null, ["callee:00c59420:8"]]
- 0058ccd4 bytes 2f311b94
+ 0058cce4 bytes cf311b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c4417b62860ab42ba7a21fdc51161a0"></a>

### [`0058cdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cdac.md) → [`0058cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md) FUN_0058cdbc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979ac.md) · 呼出先 13件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`005979bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979bc.md) · 呼出先 13件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.50% / 新版 97.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ce10",
      "incomplete_value": true,
      "site": "0058ce10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7dc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ce00",
      "incomplete_value": true,
      "site": "0058ce00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058ce04",
      "READ",
      [
        "storage",
        "002a68f4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058ce04",
      "READ",
      [
        "storage",
        "002a67dc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058cdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cdac.md#insn-0058cdf0) · [`0058cdd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cdac.md#insn-0058cdd0) · [`0058cdd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cdac.md#insn-0058cdd8)
- 新版 [`0058ce00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058ce00) · [`0058cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058cde0) · [`0058cde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058cde8)

~~~diff
- 0058cdf0 ["COPY", "tmp:0:8", ["const:8f4:8"]]
- 0058cdf0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058cdf0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058cdf0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ce00 ["COPY", "tmp:0:8", ["const:7dc:8"]]
+ 0058ce00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058cdf0 bytes 08d12391
+ 0058ce00 bytes 08711f91
- 0058cdd0 ["INT_ADD", "register:40f0:8", ["const:58cdd0:8", "const:4:8"]]
- 0058cdd0 ["CALL", null, ["callee:005891dc:8"]]
+ 0058cde0 ["INT_ADD", "register:40f0:8", ["const:58cde0:8", "const:4:8"]]
+ 0058cde0 ["CALL", null, ["callee:005891dc:8"]]
- 0058cdd0 bytes fff0ff97
+ 0058cde0 bytes fff0ff97
- 0058cdd8 ["INT_ADD", "register:40f0:8", ["const:58cdd8:8", "const:4:8"]]
- 0058cdd8 ["CALL", null, ["callee:005894cc:8"]]
+ 0058cde8 ["INT_ADD", "register:40f0:8", ["const:58cde8:8", "const:4:8"]]
+ 0058cde8 ["CALL", null, ["callee:005894cc:8"]]
- 0058cdd8 bytes b9f1ff97
+ 0058cde8 bytes b9f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d924a2ef1adb0a149efe7fec2a8b5656"></a>

### [`0058d010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d010.md) → [`0058d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md) FUN_0058d020

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005979b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979b4.md) · 呼出先 13件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c4.md) · 呼出先 13件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.17% / 新版 95.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058d0a8",
      "incomplete_value": true,
      "site": "0058d0b8",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:604:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d098",
      "incomplete_value": true,
      "site": "0058d0a8",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:68f:8"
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
      "definition_site": "0058d0a8",
      "incomplete_value": true,
      "site": "0058d0b8",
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
      "definition_site": "0058d098",
      "incomplete_value": true,
      "site": "0058d0a8",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058d0bc",
      "incomplete_value": true,
      "site": "0058d0c4",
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
                "const:1b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d0ac",
      "incomplete_value": true,
      "site": "0058d0b4",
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
                "const:1b:8"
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
      "0058d0a8",
      "READ",
      [
        "storage",
        "002ab68f",
        null,
        "string"
      ]
    ],
    [
      "0058d0a8",
      "READ",
      [
        "storage",
        "002ab69f",
        null,
        "string"
      ]
    ],
    [
      "0058d0bc",
      "READ",
      [
        "storage",
        "002ab6aa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058d0a8",
      "READ",
      [
        "storage",
        "002ab604",
        null,
        "string"
      ]
    ],
    [
      "0058d0a8",
      "READ",
      [
        "storage",
        "002ab614",
        null,
        "string"
      ]
    ],
    [
      "0058d0bc",
      "READ",
      [
        "storage",
        "002ab61f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d010.md#insn-0058d174) · [`0058d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d010.md#insn-0058d058) · [`0058d060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d010.md#insn-0058d060)
- 新版 [`0058d184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d184) · [`0058d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d068) · [`0058d070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d070)

~~~diff
- 0058d174 ["INT_ADD", "register:40f0:8", ["const:58d174:8", "const:4:8"]]
- 0058d174 ["CALL", null, ["callee:0058f7a4:8"]]
+ 0058d184 ["INT_ADD", "register:40f0:8", ["const:58d184:8", "const:4:8"]]
+ 0058d184 ["CALL", null, ["callee:0058f7a4:8"]]
- 0058d174 bytes 88090094
+ 0058d184 bytes 88090094
- 0058d058 ["INT_ADD", "register:40f0:8", ["const:58d058:8", "const:4:8"]]
- 0058d058 ["CALL", null, ["callee:005891dc:8"]]
+ 0058d068 ["INT_ADD", "register:40f0:8", ["const:58d068:8", "const:4:8"]]
+ 0058d068 ["CALL", null, ["callee:005891dc:8"]]
- 0058d058 bytes 5df0ff97
+ 0058d068 bytes 5df0ff97
- 0058d060 ["INT_ADD", "register:40f0:8", ["const:58d060:8", "const:4:8"]]
- 0058d060 ["CALL", null, ["callee:005894cc:8"]]
+ 0058d070 ["INT_ADD", "register:40f0:8", ["const:58d070:8", "const:4:8"]]
+ 0058d070 ["CALL", null, ["callee:005894cc:8"]]
- 0058d060 bytes 17f1ff97
+ 0058d070 bytes 17f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80e56f0b3414b562f3f7349cc80d1520"></a>

### [`0058d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d2b8.md) → [`0058d2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md) FUN_0058d2c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979b8.md) · 呼出先 12件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`005979c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c8.md) · 呼出先 12件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.78% / 新版 94.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058d328",
      "incomplete_value": true,
      "site": "0058d338",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:4c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d318",
      "incomplete_value": true,
      "site": "0058d328",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:56b:8"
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
      "definition_site": "0058d33c",
      "incomplete_value": true,
      "site": "0058d33c",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d32c",
      "incomplete_value": true,
      "site": "0058d32c",
      "value": [
        "LOAD",
        "8",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058d3ec",
      "incomplete_value": false,
      "site": "0058d3f8",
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
            "const:720:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d3dc",
      "incomplete_value": false,
      "site": "0058d3e8",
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
            "const:4a0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058d328",
      "READ",
      [
        "storage",
        "002bb56b",
        null,
        "string"
      ]
    ],
    [
      "0058d330",
      "READ",
      [
        "storage",
        "002bb578",
        null,
        "string"
      ]
    ],
    [
      "0058d3ec",
      "PARAM",
      [
        "storage",
        "00ca74a0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0058d328",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "0058d330",
      "READ",
      [
        "storage",
        "002bb4d5",
        null,
        "string"
      ]
    ],
    [
      "0058d3ec",
      "PARAM",
      [
        "storage",
        "00ca7720",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d2b8.md#insn-0058d33c) · [`0058d3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d2b8.md#insn-0058d3e8) · [`0058d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d2b8.md#insn-0058d2e0)
- 新版 [`0058d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d34c) · [`0058d3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d3f8) · [`0058d2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d2f0)

~~~diff
- 0058d33c ["INT_ADD", "register:40f0:8", ["const:58d33c:8", "const:4:8"]]
- 0058d33c ["CALL", null, ["callee:00589690:8"]]
+ 0058d34c ["INT_ADD", "register:40f0:8", ["const:58d34c:8", "const:4:8"]]
+ 0058d34c ["CALL", null, ["callee:00589690:8"]]
- 0058d33c bytes d1f0ff97
+ 0058d34c bytes d1f0ff97
- 0058d3e8 ["INT_ADD", "register:40f0:8", ["const:58d3e8:8", "const:4:8"]]
- 0058d3e8 ["CALL", null, ["callee:0058f7a4:8"]]
+ 0058d3f8 ["INT_ADD", "register:40f0:8", ["const:58d3f8:8", "const:4:8"]]
+ 0058d3f8 ["CALL", null, ["callee:0058f7a4:8"]]
- 0058d3e8 bytes eb080094
+ 0058d3f8 bytes eb080094
- 0058d2e0 ["INT_ADD", "register:40f0:8", ["const:58d2e0:8", "const:4:8"]]
- 0058d2e0 ["CALL", null, ["callee:005891dc:8"]]
+ 0058d2f0 ["INT_ADD", "register:40f0:8", ["const:58d2f0:8", "const:4:8"]]
+ 0058d2f0 ["CALL", null, ["callee:005891dc:8"]]
- 0058d2e0 bytes bbefff97
+ 0058d2f0 bytes bbefff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e9519b6fe04cf44058439fc06b6682a"></a>

### [`0058d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md) → [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) FUN_0058d4e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f020.md) · 呼出先 15件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`005894c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894c8.md)
- 新版 呼出元 1件 [`0058f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.66% / 新版 97.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058d55c",
      "incomplete_value": true,
      "site": "0058d574",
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
                "const:a3b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d54c",
      "incomplete_value": true,
      "site": "0058d564",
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
                "const:ac6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058d51c",
      "DATA",
      [
        "storage",
        "00c6dfd8",
        null,
        "undefined *"
      ]
    ],
    [
      "0058d55c",
      "READ",
      [
        "storage",
        "002a7ac6",
        null,
        "string"
      ]
    ],
    [
      "0058d6bc",
      "READ",
      [
        "storage",
        "002a9e39",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058d51c",
      "DATA",
      [
        "storage",
        "00c6e268",
        null,
        "undefined *"
      ]
    ],
    [
      "0058d55c",
      "READ",
      [
        "storage",
        "002a7a3b",
        null,
        "string"
      ]
    ],
    [
      "0058d6bc",
      "READ",
      [
        "storage",
        "002a9dae",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md#insn-0058d4f0) · [`0058d4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md#insn-0058d4f4) · [`0058d510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md#insn-0058d510)
- 新版 [`0058d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d500) · [`0058d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d504) · [`0058d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d520)

~~~diff
- 0058d4f0 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058d500 ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 0058d4f0 bytes 09370090
+ 0058d500 bytes 093700b0
- 0058d4f4 ["COPY", "tmp:0:8", ["const:fd8:8"]]
- 0058d4f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058d4f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058d4f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058d504 ["COPY", "tmp:0:8", ["const:268:8"]]
+ 0058d504 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058d504 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058d504 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058d4f4 bytes 29613f91
+ 0058d504 bytes 29a10991
- 0058d510 ["INT_ADD", "register:40f0:8", ["const:58d510:8", "const:4:8"]]
- 0058d510 ["CALL", null, ["callee:005894d8:8"]]
+ 0058d520 ["INT_ADD", "register:40f0:8", ["const:58d520:8", "const:4:8"]]
+ 0058d520 ["CALL", null, ["callee:005894d8:8"]]
- 0058d510 bytes eeefff97
+ 0058d520 bytes eeefff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0a6d3e041ab675fb361d0701370605d"></a>

### [`0058db38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058db38.md) → [`0058db48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md) FUN_0058db48

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058dba4",
      "incomplete_value": true,
      "site": "0058dba4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:904:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058db94",
      "incomplete_value": true,
      "site": "0058db94",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:98f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058db98",
      "READ",
      [
        "storage",
        "002ad98f",
        null,
        "string"
      ]
    ],
    [
      "0058dbb8",
      "READ",
      [
        "storage",
        "002afbc3",
        null,
        "string"
      ]
    ],
    [
      "0058dbbc",
      "READ",
      [
        "storage",
        "002afbd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058db98",
      "READ",
      [
        "storage",
        "002ad904",
        null,
        "string"
      ]
    ],
    [
      "0058dbb8",
      "READ",
      [
        "storage",
        "002afb38",
        null,
        "string"
      ]
    ],
    [
      "0058dbbc",
      "READ",
      [
        "storage",
        "002afb46",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058db84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058db38.md#insn-0058db84) · [`0058dba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058db38.md#insn-0058dba4) · [`0058db64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058db38.md#insn-0058db64)
- 新版 [`0058db94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058db94) · [`0058dbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058dbb4) · [`0058db74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058db74)

~~~diff
- 0058db84 ["COPY", "tmp:0:8", ["const:98f:8"]]
- 0058db84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058db84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058db84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058db94 ["COPY", "tmp:0:8", ["const:904:8"]]
+ 0058db94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058db94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058db94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058db84 bytes 083d2691
+ 0058db94 bytes 08112491
- 0058dba4 ["COPY", "tmp:0:8", ["const:bc3:8"]]
- 0058dba4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058dba4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058dba4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058dbb4 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 0058dbb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058dbb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058dbb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058dba4 bytes 080d2f91
+ 0058dbb4 bytes 08e12c91
- 0058db64 ["INT_ADD", "register:40f0:8", ["const:58db64:8", "const:4:8"]]
- 0058db64 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058db74 ["INT_ADD", "register:40f0:8", ["const:58db74:8", "const:4:8"]]
+ 0058db74 ["CALL", null, ["callee:00589bb0:8"]]
- 0058db64 bytes 0ff0ff97
+ 0058db74 bytes 0ff0ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1bb2e846e5d56f73da22e940805ca2f"></a>

### [`0058dd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058dd10.md) → [`0058dd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md) FUN_0058dd20

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058dd94",
      "incomplete_value": true,
      "site": "0058dda0",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:52e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058dd84",
      "incomplete_value": true,
      "site": "0058dd90",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:5d1:8"
              ]
            ]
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
      "definition_site": "0058dda4",
      "incomplete_value": true,
      "site": "0058dda4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058dd94",
      "incomplete_value": true,
      "site": "0058dd94",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058dd94",
      "READ",
      [
        "storage",
        "002bb5d1",
        null,
        "string"
      ]
    ],
    [
      "0058dd98",
      "READ",
      [
        "storage",
        "002bb5df",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058dd94",
      "READ",
      [
        "storage",
        "002bb52e",
        null,
        "string"
      ]
    ],
    [
      "0058dd98",
      "READ",
      [
        "storage",
        "002bb53c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058dd10.md#insn-0058dd80) · [`0058dd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058dd10.md#insn-0058dd40) · [`0058dd4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058dd10.md#insn-0058dd4c)
- 新版 [`0058dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd90) · [`0058dd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd50) · [`0058dd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058dd20.md#insn-0058dd5c)

~~~diff
- 0058dd80 ["COPY", "tmp:0:8", ["const:5d1:8"]]
- 0058dd80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058dd80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058dd80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058dd90 ["COPY", "tmp:0:8", ["const:52e:8"]]
+ 0058dd90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058dd90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058dd90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058dd80 bytes 29451791
+ 0058dd90 bytes 29b91491
- 0058dd40 ["INT_ADD", "register:40f0:8", ["const:58dd40:8", "const:4:8"]]
- 0058dd40 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058dd50 ["INT_ADD", "register:40f0:8", ["const:58dd50:8", "const:4:8"]]
+ 0058dd50 ["CALL", null, ["callee:00589bb0:8"]]
- 0058dd40 bytes 98efff97
+ 0058dd50 bytes 98efff97
- 0058dd4c ["INT_ADD", "register:40f0:8", ["const:58dd4c:8", "const:4:8"]]
- 0058dd4c ["CALL", null, ["callee:005891dc:8"]]
+ 0058dd5c ["INT_ADD", "register:40f0:8", ["const:58dd5c:8", "const:4:8"]]
+ 0058dd5c ["CALL", null, ["callee:005891dc:8"]]
- 0058dd4c bytes 20edff97
+ 0058dd5c bytes 20edff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fad61ead24082938cce90a7ffc06bbbf"></a>

### [`0058deec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058deec.md) → [`0058defc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md) FUN_0058defc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.90% / 新版 94.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058df70",
      "incomplete_value": true,
      "site": "0058df78",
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
                "live",
                "register:4040:8"
              ],
              [
                "leaf",
                "const:400:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058df60",
      "incomplete_value": true,
      "site": "0058df68",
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
                "live",
                "register:4040:8"
              ],
              [
                "leaf",
                "const:48b:8"
              ]
            ]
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
      "definition_site": "0058df7c",
      "incomplete_value": true,
      "site": "0058df7c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058df6c",
      "incomplete_value": true,
      "site": "0058df6c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058df70",
      "READ",
      [
        "storage",
        "002a448b",
        null,
        "string"
      ]
    ],
    [
      "0058df74",
      "READ",
      [
        "storage",
        "002a4499",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058df70",
      "READ",
      [
        "storage",
        "002a4400",
        null,
        "string"
      ]
    ],
    [
      "0058df74",
      "READ",
      [
        "storage",
        "002a440e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058df5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058deec.md#insn-0058df5c) · [`0058df18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058deec.md#insn-0058df18) · [`0058df20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058deec.md#insn-0058df20)
- 新版 [`0058df6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df6c) · [`0058df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df28) · [`0058df30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058defc.md#insn-0058df30)

~~~diff
- 0058df5c ["COPY", "tmp:0:8", ["const:48b:8"]]
- 0058df5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058df5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058df5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058df6c ["COPY", "tmp:0:8", ["const:400:8"]]
+ 0058df6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058df6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058df6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058df5c bytes 082d1291
+ 0058df6c bytes 08011091
- 0058df18 ["INT_ADD", "register:40f0:8", ["const:58df18:8", "const:4:8"]]
- 0058df18 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058df28 ["INT_ADD", "register:40f0:8", ["const:58df28:8", "const:4:8"]]
+ 0058df28 ["CALL", null, ["callee:00589bb0:8"]]
- 0058df18 bytes 22efff97
+ 0058df28 bytes 22efff97
- 0058df20 ["INT_ADD", "register:40f0:8", ["const:58df20:8", "const:4:8"]]
- 0058df20 ["CALL", null, ["callee:005891dc:8"]]
+ 0058df30 ["INT_ADD", "register:40f0:8", ["const:58df30:8", "const:4:8"]]
+ 0058df30 ["CALL", null, ["callee:005891dc:8"]]
- 0058df20 bytes abecff97
+ 0058df30 bytes abecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a05a656ee8951287b6bdc61f812ae9ee"></a>

### [`0058e0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e0c0.md) → [`0058e0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md) FUN_0058e0d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.85% / 新版 94.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e140",
      "incomplete_value": true,
      "site": "0058e148",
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
                "const:a50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e130",
      "incomplete_value": true,
      "site": "0058e138",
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
                "const:adb:8"
              ]
            ]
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
      "definition_site": "0058e14c",
      "incomplete_value": true,
      "site": "0058e14c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058e13c",
      "incomplete_value": true,
      "site": "0058e13c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058e140",
      "READ",
      [
        "storage",
        "002a7adb",
        null,
        "string"
      ]
    ],
    [
      "0058e144",
      "READ",
      [
        "storage",
        "002a7ae9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e140",
      "READ",
      [
        "storage",
        "002a7a50",
        null,
        "string"
      ]
    ],
    [
      "0058e144",
      "READ",
      [
        "storage",
        "002a7a5e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e0c0.md#insn-0058e12c) · [`0058e0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e0c0.md#insn-0058e0ec) · [`0058e0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e0c0.md#insn-0058e0f4)
- 新版 [`0058e13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e13c) · [`0058e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e0fc) · [`0058e104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e0d0.md#insn-0058e104)

~~~diff
- 0058e12c ["COPY", "tmp:0:8", ["const:adb:8"]]
- 0058e12c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058e12c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058e12c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058e13c ["COPY", "tmp:0:8", ["const:a50:8"]]
+ 0058e13c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058e13c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058e13c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058e12c bytes 086d2b91
+ 0058e13c bytes 08412991
- 0058e0ec ["INT_ADD", "register:40f0:8", ["const:58e0ec:8", "const:4:8"]]
- 0058e0ec ["CALL", null, ["callee:00589bb0:8"]]
+ 0058e0fc ["INT_ADD", "register:40f0:8", ["const:58e0fc:8", "const:4:8"]]
+ 0058e0fc ["CALL", null, ["callee:00589bb0:8"]]
- 0058e0ec bytes adeeff97
+ 0058e0fc bytes adeeff97
- 0058e0f4 ["INT_ADD", "register:40f0:8", ["const:58e0f4:8", "const:4:8"]]
- 0058e0f4 ["CALL", null, ["callee:005891dc:8"]]
+ 0058e104 ["INT_ADD", "register:40f0:8", ["const:58e104:8", "const:4:8"]]
+ 0058e104 ["CALL", null, ["callee:005891dc:8"]]
- 0058e0f4 bytes 36ecff97
+ 0058e104 bytes 36ecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9de54b1f48a500e8579553ff47565bc1"></a>

### [`0058e290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e290.md) → [`0058e2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md) FUN_0058e2a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 13件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.06% / 新版 91.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e2fc",
      "incomplete_value": true,
      "site": "0058e2fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a67:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e2ec",
      "incomplete_value": true,
      "site": "0058e2ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:af2:8"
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
      "definition_site": "0058e318",
      "incomplete_value": true,
      "site": "0058e328",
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
                "const:929:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e308",
      "incomplete_value": true,
      "site": "0058e318",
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
                "const:9b4:8"
              ]
            ]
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
      "definition_site": "0058e318",
      "incomplete_value": true,
      "site": "0058e328",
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
      "definition_site": "0058e308",
      "incomplete_value": true,
      "site": "0058e318",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058e2ec",
      "READ",
      [
        "storage",
        "002a7af2",
        null,
        "string"
      ]
    ],
    [
      "0058e318",
      "READ",
      [
        "storage",
        "002ac9b4",
        null,
        "string"
      ]
    ],
    [
      "0058e318",
      "READ",
      [
        "storage",
        "002ac9c4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e2ec",
      "READ",
      [
        "storage",
        "002a7a67",
        null,
        "string"
      ]
    ],
    [
      "0058e318",
      "READ",
      [
        "storage",
        "002ac929",
        null,
        "string"
      ]
    ],
    [
      "0058e318",
      "READ",
      [
        "storage",
        "002ac939",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e290.md#insn-0058e2c4) · [`0058e2cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e290.md#insn-0058e2cc) · [`0058e2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e290.md#insn-0058e2d4)
- 新版 [`0058e2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2d4) · [`0058e2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2dc) · [`0058e2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e2a0.md#insn-0058e2e4)

~~~diff
- 0058e2c4 ["INT_ADD", "register:40f0:8", ["const:58e2c4:8", "const:4:8"]]
- 0058e2c4 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058e2d4 ["INT_ADD", "register:40f0:8", ["const:58e2d4:8", "const:4:8"]]
+ 0058e2d4 ["CALL", null, ["callee:00589bb0:8"]]
- 0058e2c4 bytes 37eeff97
+ 0058e2d4 bytes 37eeff97
- 0058e2cc ["INT_ADD", "register:40f0:8", ["const:58e2cc:8", "const:4:8"]]
- 0058e2cc ["CALL", null, ["callee:005891dc:8"]]
+ 0058e2dc ["INT_ADD", "register:40f0:8", ["const:58e2dc:8", "const:4:8"]]
+ 0058e2dc ["CALL", null, ["callee:005891dc:8"]]
- 0058e2cc bytes c0ebff97
+ 0058e2dc bytes c0ebff97
- 0058e2d4 ["COPY", "tmp:0:8", ["const:af2:8"]]
- 0058e2d4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058e2d4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058e2d4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058e2e4 ["COPY", "tmp:0:8", ["const:a67:8"]]
+ 0058e2e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058e2e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058e2e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058e2d4 bytes 29c92b91
+ 0058e2e4 bytes 299d2991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f63f390bd5677c5fb579f469d7109732"></a>

### [`0058e4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e4f0.md) → [`0058e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md) FUN_0058e500

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.11% / 新版 89.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e564",
      "incomplete_value": true,
      "site": "0058e564",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:90f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e554",
      "incomplete_value": true,
      "site": "0058e554",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:99a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e57c",
      "incomplete_value": true,
      "site": "0058e58c",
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
                "const:2b4000:8"
              ],
              [
                "leaf",
                "const:f52:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e56c",
      "incomplete_value": true,
      "site": "0058e57c",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:71:8"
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
      "definition_site": "0058e57c",
      "incomplete_value": true,
      "site": "0058e58c",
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
      "definition_site": "0058e56c",
      "incomplete_value": true,
      "site": "0058e57c",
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
      "0058e550",
      "READ",
      [
        "storage",
        "002ad99a",
        null,
        "string"
      ]
    ],
    [
      "0058e57c",
      "READ",
      [
        "storage",
        "002b5071",
        null,
        "string"
      ]
    ],
    [
      "0058e57c",
      "READ",
      [
        "storage",
        "002b5081",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e550",
      "READ",
      [
        "storage",
        "002ad90f",
        null,
        "string"
      ]
    ],
    [
      "0058e57c",
      "READ",
      [
        "storage",
        "002b4f52",
        null,
        "string"
      ]
    ],
    [
      "0058e57c",
      "READ",
      [
        "storage",
        "002b4f62",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e4f0.md#insn-0058e564) · [`0058e524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e4f0.md#insn-0058e524) · [`0058e52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e4f0.md#insn-0058e52c)
- 新版 [`0058e574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e574) · [`0058e534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e534) · [`0058e53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e500.md#insn-0058e53c)

~~~diff
- 0058e564 ["COPY", "tmp:0:8", ["const:71:8"]]
- 0058e564 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058e564 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058e564 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058e574 ["COPY", "tmp:0:8", ["const:f52:8"]]
+ 0058e574 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058e574 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058e574 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058e564 bytes 08c50191
+ 0058e574 bytes 08493d91
- 0058e524 ["INT_ADD", "register:40f0:8", ["const:58e524:8", "const:4:8"]]
- 0058e524 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058e534 ["INT_ADD", "register:40f0:8", ["const:58e534:8", "const:4:8"]]
+ 0058e534 ["CALL", null, ["callee:00589bb0:8"]]
- 0058e524 bytes 9fedff97
+ 0058e534 bytes 9fedff97
- 0058e52c ["INT_ADD", "register:40f0:8", ["const:58e52c:8", "const:4:8"]]
- 0058e52c ["CALL", null, ["callee:005891dc:8"]]
+ 0058e53c ["INT_ADD", "register:40f0:8", ["const:58e53c:8", "const:4:8"]]
+ 0058e53c ["CALL", null, ["callee:005891dc:8"]]
- 0058e52c bytes 28ebff97
+ 0058e53c bytes 28ebff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f43eb709d1f9ca41360d9f6a774652b9"></a>

### [`0058e6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e6d8.md) → [`0058e6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md) FUN_0058e6e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.08% / 新版 92.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e760",
      "incomplete_value": true,
      "site": "0058e770",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:630:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e750",
      "incomplete_value": true,
      "site": "0058e760",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:6bb:8"
              ]
            ]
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
      "definition_site": "0058e760",
      "incomplete_value": true,
      "site": "0058e770",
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
      "definition_site": "0058e750",
      "incomplete_value": true,
      "site": "0058e760",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e774",
      "incomplete_value": true,
      "site": "0058e780",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058e764",
      "incomplete_value": true,
      "site": "0058e770",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058e760",
      "READ",
      [
        "storage",
        "002ab6bb",
        null,
        "string"
      ]
    ],
    [
      "0058e760",
      "READ",
      [
        "storage",
        "002ab6cb",
        null,
        "string"
      ]
    ],
    [
      "0058e774",
      "READ",
      [
        "storage",
        "002ab6db",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e760",
      "READ",
      [
        "storage",
        "002ab630",
        null,
        "string"
      ]
    ],
    [
      "0058e760",
      "READ",
      [
        "storage",
        "002ab640",
        null,
        "string"
      ]
    ],
    [
      "0058e774",
      "READ",
      [
        "storage",
        "002ab650",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058e70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e6d8.md#insn-0058e70c) · [`0058e714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e6d8.md#insn-0058e714) · [`0058e740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058e6d8.md#insn-0058e740)
- 新版 [`0058e71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e71c) · [`0058e724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e724) · [`0058e750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058e6e8.md#insn-0058e750)

~~~diff
- 0058e70c ["INT_ADD", "register:40f0:8", ["const:58e70c:8", "const:4:8"]]
- 0058e70c ["CALL", null, ["callee:00589bb0:8"]]
+ 0058e71c ["INT_ADD", "register:40f0:8", ["const:58e71c:8", "const:4:8"]]
+ 0058e71c ["CALL", null, ["callee:00589bb0:8"]]
- 0058e70c bytes 25edff97
+ 0058e71c bytes 25edff97
- 0058e714 ["INT_ADD", "register:40f0:8", ["const:58e714:8", "const:4:8"]]
- 0058e714 ["CALL", null, ["callee:005891dc:8"]]
+ 0058e724 ["INT_ADD", "register:40f0:8", ["const:58e724:8", "const:4:8"]]
+ 0058e724 ["CALL", null, ["callee:005891dc:8"]]
- 0058e714 bytes aeeaff97
+ 0058e724 bytes aeeaff97
- 0058e740 ["INT_ADD", "register:40f0:8", ["const:58e740:8", "const:4:8"]]
- 0058e740 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058e750 ["INT_ADD", "register:40f0:8", ["const:58e750:8", "const:4:8"]]
+ 0058e750 ["CALL", null, ["callee:00c591c0:8"]]
- 0058e740 bytes fc291b94
+ 0058e750 bytes 9c2a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23f0920eeddc82ef3d0b9da322c11e32"></a>

### [`0058eaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eaa8.md) → [`0058eab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md) FUN_0058eab8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.00% / 新版 94.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058eb30",
      "incomplete_value": true,
      "site": "0058eb40",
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
                "const:2b4000:8"
              ],
              [
                "leaf",
                "const:f92:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058eb20",
      "incomplete_value": true,
      "site": "0058eb30",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:b1:8"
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
      "definition_site": "0058eb30",
      "incomplete_value": true,
      "site": "0058eb40",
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
      "definition_site": "0058eb20",
      "incomplete_value": true,
      "site": "0058eb30",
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
      "0058eb30",
      "READ",
      [
        "storage",
        "002b50b1",
        null,
        "string"
      ]
    ],
    [
      "0058eb30",
      "READ",
      [
        "storage",
        "002b50c1",
        null,
        "string"
      ]
    ],
    [
      "0058eb44",
      "READ",
      [
        "storage",
        "002b50d1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058eb30",
      "READ",
      [
        "storage",
        "002b4f92",
        null,
        "string"
      ]
    ],
    [
      "0058eb30",
      "READ",
      [
        "storage",
        "002b4fa2",
        null,
        "string"
      ]
    ],
    [
      "0058eb44",
      "READ",
      [
        "storage",
        "002b4fb2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058eadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eaa8.md#insn-0058eadc) · [`0058eae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eaa8.md#insn-0058eae4) · [`0058eb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058eaa8.md#insn-0058eb10)
- 新版 [`0058eaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eaec) · [`0058eaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eaf4) · [`0058eb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058eab8.md#insn-0058eb20)

~~~diff
- 0058eadc ["INT_ADD", "register:40f0:8", ["const:58eadc:8", "const:4:8"]]
- 0058eadc ["CALL", null, ["callee:00589bb0:8"]]
+ 0058eaec ["INT_ADD", "register:40f0:8", ["const:58eaec:8", "const:4:8"]]
+ 0058eaec ["CALL", null, ["callee:00589bb0:8"]]
- 0058eadc bytes 31ecff97
+ 0058eaec bytes 31ecff97
- 0058eae4 ["INT_ADD", "register:40f0:8", ["const:58eae4:8", "const:4:8"]]
- 0058eae4 ["CALL", null, ["callee:005891dc:8"]]
+ 0058eaf4 ["INT_ADD", "register:40f0:8", ["const:58eaf4:8", "const:4:8"]]
+ 0058eaf4 ["CALL", null, ["callee:005891dc:8"]]
- 0058eae4 bytes bae9ff97
+ 0058eaf4 bytes bae9ff97
- 0058eb10 ["INT_ADD", "register:40f0:8", ["const:58eb10:8", "const:4:8"]]
- 0058eb10 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058eb20 ["INT_ADD", "register:40f0:8", ["const:58eb20:8", "const:4:8"]]
+ 0058eb20 ["CALL", null, ["callee:00c591c0:8"]]
- 0058eb10 bytes 08291b94
+ 0058eb20 bytes a8291b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-944a4d3fca8c9701fdfc7525235dbc1e"></a>

### [`0058ec8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058ec8c.md) → [`0058ec9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md) FUN_0058ec9c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589ba0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.66% / 新版 92.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ed14",
      "incomplete_value": true,
      "site": "0058ed24",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ed04",
      "incomplete_value": true,
      "site": "0058ed14",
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
                "const:20:8"
              ]
            ]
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
      "definition_site": "0058ed14",
      "incomplete_value": true,
      "site": "0058ed24",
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
      "definition_site": "0058ed04",
      "incomplete_value": true,
      "site": "0058ed14",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ed28",
      "incomplete_value": true,
      "site": "0058ed30",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ed18",
      "incomplete_value": true,
      "site": "0058ed20",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058ed14",
      "READ",
      [
        "storage",
        "002a44c2",
        null,
        "string"
      ]
    ],
    [
      "0058ed14",
      "READ",
      [
        "storage",
        "002a44d2",
        null,
        "string"
      ]
    ],
    [
      "0058ed28",
      "READ",
      [
        "storage",
        "002a44e2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058ed14",
      "READ",
      [
        "storage",
        "002a4437",
        null,
        "string"
      ]
    ],
    [
      "0058ed14",
      "READ",
      [
        "storage",
        "002a4447",
        null,
        "string"
      ]
    ],
    [
      "0058ed28",
      "READ",
      [
        "storage",
        "002a4457",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ecc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058ec8c.md#insn-0058ecc0) · [`0058ecc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058ec8c.md#insn-0058ecc8) · [`0058ecf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058e/0058ec8c.md#insn-0058ecf4)
- 新版 [`0058ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ecd0) · [`0058ecd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ecd8) · [`0058ed04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058e/0058ec9c.md#insn-0058ed04)

~~~diff
- 0058ecc0 ["INT_ADD", "register:40f0:8", ["const:58ecc0:8", "const:4:8"]]
- 0058ecc0 ["CALL", null, ["callee:00589bb0:8"]]
+ 0058ecd0 ["INT_ADD", "register:40f0:8", ["const:58ecd0:8", "const:4:8"]]
+ 0058ecd0 ["CALL", null, ["callee:00589bb0:8"]]
- 0058ecc0 bytes b8ebff97
+ 0058ecd0 bytes b8ebff97
- 0058ecc8 ["INT_ADD", "register:40f0:8", ["const:58ecc8:8", "const:4:8"]]
- 0058ecc8 ["CALL", null, ["callee:005891dc:8"]]
+ 0058ecd8 ["INT_ADD", "register:40f0:8", ["const:58ecd8:8", "const:4:8"]]
+ 0058ecd8 ["CALL", null, ["callee:005891dc:8"]]
- 0058ecc8 bytes 41e9ff97
+ 0058ecd8 bytes 41e9ff97
- 0058ecf4 ["INT_ADD", "register:40f0:8", ["const:58ecf4:8", "const:4:8"]]
- 0058ecf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0058ed04 ["INT_ADD", "register:40f0:8", ["const:58ed04:8", "const:4:8"]]
+ 0058ed04 ["CALL", null, ["callee:00c591c0:8"]]
- 0058ecf4 bytes 8f281b94
+ 0058ed04 bytes 2f291b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7579a032b2ffa8d337df9059e33aefaf"></a>

### [`0058f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f020.md) → [`0058f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md) FUN_0058f030

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059821c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059821c.md) · 呼出先 2件 [`0058d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058d/0058d4d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0059822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059822c.md) · 呼出先 2件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f058",
      "incomplete_value": false,
      "site": "0058f064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f048",
      "incomplete_value": false,
      "site": "0058f054",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "0058f064",
      "DATA",
      [
        "storage",
        "00c6e060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058f064",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f020.md#insn-0058f03c) · [`0058f048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f020.md#insn-0058f048) · [`0058f060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f020.md#insn-0058f060)
- 新版 [`0058f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f04c) · [`0058f058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f058) · [`0058f070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md#insn-0058f070)

~~~diff
- 0058f03c ["INT_ADD", "register:40f0:8", ["const:58f03c:8", "const:4:8"]]
- 0058f03c ["CALL", null, ["callee:00c591c0:8"]]
+ 0058f04c ["INT_ADD", "register:40f0:8", ["const:58f04c:8", "const:4:8"]]
+ 0058f04c ["CALL", null, ["callee:00c591c0:8"]]
- 0058f03c bytes bd271b94
+ 0058f04c bytes 5d281b94
- 0058f048 ["COPY", "tmp:0:8", ["const:60:8"]]
- 0058f048 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f048 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f048 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058f058 ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 0058f058 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f058 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f058 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f048 bytes 08810191
+ 0058f058 bytes 08c10b91
- 0058f060 ["INT_ADD", "register:40f0:8", ["const:58f060:8", "const:4:8"]]
- 0058f060 ["CALL", null, ["callee:0058d4e0:8"]]
+ 0058f070 ["INT_ADD", "register:40f0:8", ["const:58f070:8", "const:4:8"]]
+ 0058f070 ["CALL", null, ["callee:0058d4e0:8"]]
- 0058f060 bytes 1cf9ff97
+ 0058f070 bytes 1cf9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-087b327d238cd9e25cfa484383e1af32"></a>

### [`0058f998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f998.md) → [`0058f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9a8.md) FUN_0058f9a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)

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
      "definition_site": "0058f9ac",
      "incomplete_value": false,
      "site": "0058f9b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f99c",
      "incomplete_value": false,
      "site": "0058f9a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "0058f9b0",
      "DATA",
      [
        "storage",
        "00c6e060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058f9b0",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f998.md#insn-0058f99c)
- 新版 [`0058f9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9a8.md#insn-0058f9ac)

~~~diff
- 0058f99c ["COPY", "tmp:0:8", ["const:60:8"]]
- 0058f99c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f99c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f99c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058f9ac ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 0058f9ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f99c bytes 08810191
+ 0058f9ac bytes 08c10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab0e3e1fa4d906282eff869b61e5fe22"></a>

### [`0058f9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9a8.md) → [`0058f9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md) FUN_0058f9b8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f9c8",
      "incomplete_value": false,
      "site": "0058f9d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f9b8",
      "incomplete_value": false,
      "site": "0058f9c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "0058f9d0",
      "DATA",
      [
        "storage",
        "00c6e060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058f9d0",
      "DATA",
      [
        "storage",
        "00c6e2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9a8.md#insn-0058f9b8) · [`0058f9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9a8.md#insn-0058f9c4)
- 新版 [`0058f9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md#insn-0058f9c8) · [`0058f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9b8.md#insn-0058f9d4)

~~~diff
- 0058f9b8 ["COPY", "tmp:0:8", ["const:60:8"]]
- 0058f9b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058f9c8 ["COPY", "tmp:0:8", ["const:2f0:8"]]
+ 0058f9c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f9b8 bytes 08810191
+ 0058f9c8 bytes 08c10b91
- 0058f9c4 ["INT_ADD", "register:40f0:8", ["const:58f9c4:8", "const:4:8"]]
- 0058f9c4 ["CALL", null, ["callee:00c591d0:8"]]
+ 0058f9d4 ["INT_ADD", "register:40f0:8", ["const:58f9d4:8", "const:4:8"]]
+ 0058f9d4 ["CALL", null, ["callee:00c591d0:8"]]
- 0058f9c4 bytes 5f251b94
+ 0058f9d4 bytes ff251b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fbd831345299d88ca07b2ab0c8d957b"></a>

### [`0058f9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9d8.md) → [`0058f9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md) FUN_0058f9e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)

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
      "definition_site": "0058f9f8",
      "incomplete_value": false,
      "site": "0058fa00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058f9e8",
      "incomplete_value": false,
      "site": "0058f9f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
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
      "0058fa00",
      "DATA",
      [
        "storage",
        "00c6dfd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058fa00",
      "DATA",
      [
        "storage",
        "00c6e268",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058f9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9d8.md#insn-0058f9e4) · [`0058f9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9d8.md#insn-0058f9e8) · [`0058f9f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058f9d8.md#insn-0058f9f8)
- 新版 [`0058f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058f9f4) · [`0058f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058f9f8) · [`0058fa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f9e8.md#insn-0058fa08)

~~~diff
- 0058f9e4 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058f9f4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
- 0058f9e4 bytes e83600d0
+ 0058f9f4 bytes e83600f0
- 0058f9e8 ["COPY", "tmp:0:8", ["const:fd8:8"]]
- 0058f9e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058f9e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058f9f8 ["COPY", "tmp:0:8", ["const:268:8"]]
+ 0058f9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058f9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058f9e8 bytes 08613f91
+ 0058f9f8 bytes 08a10991
- 0058f9f8 ["INT_ADD", "register:40f0:8", ["const:58f9f8:8", "const:4:8"]]
- 0058f9f8 ["CALL", null, ["callee:0058ac2c:8"]]
+ 0058fa08 ["INT_ADD", "register:40f0:8", ["const:58fa08:8", "const:4:8"]]
+ 0058fa08 ["CALL", null, ["callee:0058ac2c:8"]]
- 0058f9f8 bytes 89ecff97
+ 0058fa08 bytes 89ecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8678cb663a21043e95f111c0d21f7b6e"></a>

### [`0058fa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa10.md) → [`0058fa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md) _INIT_34

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`0057acb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acb8.md) [`0058cfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cfe0.md) [`00bfb1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1a0.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0057acc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc8.md) [`0058cff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cff0.md) [`00bfb424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fa4c",
      "incomplete_value": false,
      "site": "0058fa4c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:6d8:8"
              ]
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
      "definition_site": "0058fa3c",
      "incomplete_value": false,
      "site": "0058fa3c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:458:8"
              ]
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
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fa50",
      "incomplete_value": false,
      "site": "0058fa50",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:6d8:8"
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
      "definition_site": "0058fa40",
      "incomplete_value": false,
      "site": "0058fa40",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:458:8"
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fa54",
      "incomplete_value": false,
      "site": "0058fa54",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fa44",
      "incomplete_value": false,
      "site": "0058fa44",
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
            "const:458:8"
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
      "0058fa30",
      "PARAM",
      [
        "storage",
        "00ca7458",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fa44",
      "PARAM",
      [
        "storage",
        "0057acb8",
        null,
        null
      ]
    ],
    [
      "0058fa48",
      "PARAM",
      [
        "storage",
        "00c64030",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058fa30",
      "PARAM",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fa44",
      "PARAM",
      [
        "storage",
        "0057acc8",
        null,
        null
      ]
    ],
    [
      "0058fa48",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa10.md#insn-0058fa34) · [`0058fa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa10.md#insn-0058fa48) · [`0058fa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa10.md#insn-0058fa54)
- 新版 [`0058fa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa44) · [`0058fa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa58) · [`0058fa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md#insn-0058fa64)

~~~diff
- 0058fa34 ["COPY", "register:4000:8", ["const:57acb8:8"]]
+ 0058fa44 ["COPY", "register:4000:8", ["const:57acc8:8"]]
- 0058fa34 bytes 2094f510
+ 0058fa44 bytes 2094f510
- 0058fa48 ["INT_ADD", "register:40f0:8", ["const:58fa48:8", "const:4:8"]]
- 0058fa48 ["CALL", null, ["callee:00c59160:8"]]
+ 0058fa58 ["INT_ADD", "register:40f0:8", ["const:58fa58:8", "const:4:8"]]
+ 0058fa58 ["CALL", null, ["callee:00c59160:8"]]
- 0058fa48 bytes 22251b94
+ 0058fa58 bytes c2251b94
- 0058fa54 ["COPY", "tmp:0:8", ["const:470:8"]]
- 0058fa54 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058fa54 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058fa54 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058fa64 ["COPY", "tmp:0:8", ["const:6f0:8"]]
+ 0058fa64 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058fa64 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058fa64 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058fa54 bytes 21c01191
+ 0058fa64 bytes 21c01b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aebaf34947f59c34815e4d9a785b8507"></a>

### [`0058fae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fae8.md) → [`0058faf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md) FUN_0058faf8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058fda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fb50",
      "incomplete_value": false,
      "site": "0058fb50",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:7b4:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fb40",
      "incomplete_value": false,
      "site": "0058fb40",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:534:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:c:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fb58",
      "incomplete_value": false,
      "site": "0058fb58",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:7b4:8"
              ]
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
      "definition_site": "0058fb48",
      "incomplete_value": false,
      "site": "0058fb48",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:534:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:4:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058fc08",
      "incomplete_value": true,
      "site": "0058fc08",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fbf8",
      "incomplete_value": true,
      "site": "0058fbf8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058fb44",
      "READ",
      [
        "storage",
        "00ca75d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fb50",
      "WRITE",
      [
        "storage",
        "00ca7540",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fb58",
      "WRITE",
      [
        "storage",
        "00ca7538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058fb44",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fb50",
      "WRITE",
      [
        "storage",
        "00ca77c0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fb58",
      "WRITE",
      [
        "storage",
        "00ca77b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fbf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fae8.md#insn-0058fbf8) · [`0058fc00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fae8.md#insn-0058fc00) · [`0058fc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fae8.md#insn-0058fc10)
- 新版 [`0058fc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fc08) · [`0058fc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fc10) · [`0058fc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md#insn-0058fc20)

~~~diff
- 0058fbf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fbf8 ["INT_ADD", "register:40f0:8", ["const:58fbf8:8", "const:4:8"]]
- 0058fbf8 ["CALLIND", null, ["register:0:8"]]
+ 0058fc08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058fc08 ["INT_ADD", "register:40f0:8", ["const:58fc08:8", "const:4:8"]]
+ 0058fc08 ["CALLIND", null, ["register:0:8"]]
- 0058fbf8 bytes 00013fd6
+ 0058fc08 bytes 00013fd6
- 0058fc00 ["COPY", "register:4008:8", ["const:ca4000:8"]]
+ 0058fc10 ["COPY", "register:4008:8", ["const:ca5000:8"]]
- 0058fc00 bytes a13800b0
+ 0058fc10 bytes a13800d0
- 0058fc10 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058fc10 ["INT_ADD", "register:40f0:8", ["const:58fc10:8", "const:4:8"]]
- 0058fc10 ["CALLIND", null, ["register:0:8"]]
+ 0058fc20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058fc20 ["INT_ADD", "register:40f0:8", ["const:58fc20:8", "const:4:8"]]
+ 0058fc20 ["CALLIND", null, ["register:0:8"]]
- 0058fc10 bytes 00013fd6
+ 0058fc20 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46a4b9e0d0ee4dd0ad6675c04cf9f6ce"></a>

### [`0058fc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fc60.md) → [`0058fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md) FUN_0058fc70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0058fda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md) · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 78.05% / 新版 78.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 4件, `store_value` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fd4c",
      "incomplete_value": false,
      "site": "0058fd4c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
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
      "definition_site": "0058fd3c",
      "incomplete_value": false,
      "site": "0058fd3c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fd54",
      "incomplete_value": false,
      "site": "0058fd54",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fd44",
      "incomplete_value": false,
      "site": "0058fd44",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fd54",
      "incomplete_value": false,
      "site": "0058fd54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "0058fd44",
      "incomplete_value": false,
      "site": "0058fd44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "0058fc90",
      "READ",
      [
        "storage",
        "00ca74f0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fcb8",
      "READ",
      [
        "storage",
        "00ca74f8",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fcbc",
      "WRITE",
      [
        "storage",
        "00ca74f0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058fc90",
      "READ",
      [
        "storage",
        "00ca7770",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fcb8",
      "READ",
      [
        "storage",
        "00ca7778",
        null,
        "undefined8"
      ]
    ],
    [
      "0058fcbc",
      "WRITE",
      [
        "storage",
        "00ca7770",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fd38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fc60.md#insn-0058fd38) · [`0058fc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fc60.md#insn-0058fc80) · [`0058fc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fc60.md#insn-0058fc9c)
- 新版 [`0058fd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fd48) · [`0058fc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fc90) · [`0058fcac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md#insn-0058fcac)

~~~diff
- 0058fd38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5d0:8"]]
- 0058fd38 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 0058fd48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:850:8"]]
+ 0058fd48 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 0058fd38 bytes 80ea42f9
+ 0058fd48 bytes 802a44f9
- 0058fc80 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4f0:8"]]
- 0058fc80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0058fc90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:770:8"]]
+ 0058fc90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0058fc80 bytes 087942f9
+ 0058fc90 bytes 08b943f9
- 0058fc9c ["INT_ADD", "register:40f0:8", ["const:58fc9c:8", "const:4:8"]]
- 0058fc9c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0058fcac ["INT_ADD", "register:40f0:8", ["const:58fcac:8", "const:4:8"]]
+ 0058fcac ["CALL", null, ["callee:00c54ff0:8"]]
- 0058fc9c bytes 31141b94
+ 0058fcac bytes d1141b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca5de5ba1edd3c32402424bbc9d205e3"></a>

### [`0058fda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md) → [`0058fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md) FUN_0058fdb8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0043b35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b35c.md) [`0043b60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b60c.md) [`004680a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004680a4.md) · 呼出先 5件 [`0058fae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fae8.md) [`0058fc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fc60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0043b36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b36c.md) [`0043b61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b61c.md) [`004680b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004680b4.md) · 呼出先 5件 [`0058faf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058faf8.md) [`0058fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fc70.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 81.16% / 新版 81.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 2件

アドレスに依存する影響 `store_destination` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fdf8",
      "incomplete_value": false,
      "site": "0058fdf8",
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
            "const:79c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fde8",
      "incomplete_value": false,
      "site": "0058fde8",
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
            "const:51c:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fe00",
      "incomplete_value": false,
      "site": "0058fe00",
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
            "const:7a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fdf0",
      "incomplete_value": false,
      "site": "0058fdf0",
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
            "const:520:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058fe08",
      "incomplete_value": false,
      "site": "0058fe08",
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
            "const:7a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fdf8",
      "incomplete_value": false,
      "site": "0058fdf8",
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
            "const:524:8"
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
      "0058fdf8",
      "WRITE",
      [
        "storage",
        "00ca751c",
        null,
        "undefined4"
      ]
    ],
    [
      "0058fe00",
      "WRITE",
      [
        "storage",
        "00ca7520",
        null,
        "undefined4"
      ]
    ],
    [
      "0058fe08",
      "WRITE",
      [
        "storage",
        "00ca7524",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0058fdf8",
      "WRITE",
      [
        "storage",
        "00ca779c",
        null,
        "undefined4"
      ]
    ],
    [
      "0058fe00",
      "WRITE",
      [
        "storage",
        "00ca77a0",
        null,
        "undefined4"
      ]
    ],
    [
      "0058fe08",
      "WRITE",
      [
        "storage",
        "00ca77a4",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fde8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md#insn-0058fde8) · [`0058fdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md#insn-0058fdf0) · [`0058fdf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fda8.md#insn-0058fdf8)
- 新版 [`0058fdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fdf8) · [`0058fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fe00) · [`0058fe08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fdb8.md#insn-0058fe08)

~~~diff
- 0058fde8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:51c:8"]]
- 0058fde8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4020:4"]]
+ 0058fdf8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:79c:8"]]
+ 0058fdf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4020:4"]]
- 0058fde8 bytes 041d05b9
+ 0058fdf8 bytes 049d07b9
- 0058fdf0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:520:8"]]
- 0058fdf0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:4"]]
+ 0058fe00 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a0:8"]]
+ 0058fe00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:4"]]
- 0058fdf0 bytes 052105b9
+ 0058fe00 bytes 05a107b9
- 0058fdf8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:524:8"]]
- 0058fdf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
+ 0058fe08 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a4:8"]]
+ 0058fe08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 0058fdf8 bytes 002505b9
+ 0058fe08 bytes 00a507b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-634636182aa9cad1853505d9100bc7bc"></a>

### [`0058fee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fee0.md) → [`0058fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md) FUN_0058fef0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`0061a4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061a/0061a4bc.md) [`008ac8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ac/008ac8ec.md) [`008ad960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ad/008ad960.md) [`008da464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008da/008da464.md) · 呼出先 0件 
- 新版 呼出元 4件 [`0061a4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061a/0061a4cc.md) [`008acc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ac/008acc54.md) [`008adcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008adcc8.md) [`008da7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da7cc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff0c",
      "incomplete_value": false,
      "site": "0058ff0c",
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
            "const:7a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058fefc",
      "incomplete_value": false,
      "site": "0058fefc",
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
            "const:524:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff14",
      "incomplete_value": false,
      "site": "0058ff14",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff04",
      "incomplete_value": false,
      "site": "0058ff04",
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
            "const:528:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff20",
      "incomplete_value": false,
      "site": "0058ff20",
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
            "const:7ac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff10",
      "incomplete_value": false,
      "site": "0058ff10",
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
            "const:52c:8"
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
      "0058ff00",
      "READ",
      [
        "storage",
        "00ca75d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ff0c",
      "WRITE",
      [
        "storage",
        "00ca7524",
        null,
        "undefined4"
      ]
    ],
    [
      "0058ff14",
      "WRITE",
      [
        "storage",
        "00ca7528",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0058ff00",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ff0c",
      "WRITE",
      [
        "storage",
        "00ca77a4",
        null,
        "undefined4"
      ]
    ],
    [
      "0058ff14",
      "WRITE",
      [
        "storage",
        "00ca77a8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058fefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fee0.md#insn-0058fefc) · [`0058ff04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fee0.md#insn-0058ff04) · [`0058ff10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fee0.md#insn-0058ff10)
- 新版 [`0058ff0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff0c) · [`0058ff14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff14) · [`0058ff20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fef0.md#insn-0058ff20)

~~~diff
- 0058fefc ["INT_ADD", "tmp:0:8", ["register:4060:8", "const:524:8"]]
- 0058fefc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
+ 0058ff0c ["INT_ADD", "tmp:0:8", ["register:4060:8", "const:7a4:8"]]
+ 0058ff0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 0058fefc bytes 882505b9
+ 0058ff0c bytes 88a507b9
- 0058ff04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:528:8"]]
- 0058ff04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 0058ff14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:7a8:8"]]
+ 0058ff14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0058ff04 bytes 092905b9
+ 0058ff14 bytes 09a907b9
- 0058ff10 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:52c:8"]]
- 0058ff10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:4"]]
+ 0058ff20 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:7ac:8"]]
+ 0058ff20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4058:4"]]
- 0058ff10 bytes 4b2d05b9
+ 0058ff20 bytes 4bad07b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-225b9236db5c89822371b571892ede4c"></a>

### [`0058ff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md) → [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) FUN_0058ff34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00591e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591e94.md) [`00591f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591f20.md) [`00591fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591fdc.md) [`00592124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592124.md) · 呼出先 0件 
- 新版 呼出元 4件 [`00591ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591ea4.md) [`00591f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591f30.md) [`00591fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md) [`00592134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 41.94% / 新版 41.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 9件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff6c",
      "incomplete_value": false,
      "site": "0058ff6c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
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
      "definition_site": "0058ff5c",
      "incomplete_value": false,
      "site": "0058ff5c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff70",
      "incomplete_value": false,
      "site": "0058ff70",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ff60",
      "incomplete_value": false,
      "site": "0058ff60",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058ff70",
      "incomplete_value": false,
      "site": "0058ff70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "0058ff60",
      "incomplete_value": false,
      "site": "0058ff60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "0058ff44",
      "READ",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "0058ff58",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ff58",
      "READ",
      [
        "storage",
        "00ca7588",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058ff44",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "0058ff58",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ff58",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ff50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md#insn-0058ff50) · [`0058ff54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md#insn-0058ff54)
- 新版 [`0058ff60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ff60) · [`0058ff64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ff64) · [`0058ff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md#insn-0058ff88)

~~~diff
- 0058ff50 ["COPY", "tmp:0:8", ["const:5d8:8"]]
- 0058ff50 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058ff50 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058ff50 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058ff60 ["COPY", "tmp:0:8", ["const:858:8"]]
+ 0058ff60 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058ff60 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058ff60 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058ff50 bytes 21601791
+ 0058ff60 bytes 21602191
- 0058ff54 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:5d0:8"]]
- 0058ff54 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 0058ff64 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:850:8"]]
+ 0058ff64 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 0058ff54 bytes 20e942f9
+ 0058ff64 bytes 202944f9
+ 0058ff88 ["COPY", "register:4040:8", ["const:2c3000:8"]]
+ 0058ff88 bytes a8e9ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1981470e47d4ab4dc360d88b110c226"></a>

### [`0059000c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/0059000c.md) → [`0059001c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059001c.md) FUN_0059001c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055aa04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055a/0055aa04.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0055aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa14.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 40.00% / 新版 40.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590034",
      "incomplete_value": false,
      "site": "00590034",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:800:8"
              ]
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
      "definition_site": "00590024",
      "incomplete_value": false,
      "site": "00590024",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:580:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590038",
      "incomplete_value": false,
      "site": "00590038",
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
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590028",
      "incomplete_value": false,
      "site": "00590028",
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
            "const:580:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0059003c",
      "incomplete_value": false,
      "site": "0059003c",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059002c",
      "incomplete_value": false,
      "site": "0059002c",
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
            "const:5c8:8"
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
      "00590034",
      "WRITE",
      [
        "storage",
        "00ca7590",
        null,
        "undefined8"
      ]
    ],
    [
      "00590038",
      "WRITE",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0059003c",
      "WRITE",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00590034",
      "WRITE",
      [
        "storage",
        "00ca7810",
        null,
        "undefined8"
      ]
    ],
    [
      "00590038",
      "WRITE",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "0059003c",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/0059000c.md#insn-00590014) · [`0059002c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/0059000c.md#insn-0059002c) · [`0059000c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/0059000c.md#insn-0059000c)
- 新版 [`00590024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059001c.md#insn-00590024) · [`0059003c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059001c.md#insn-0059003c)

~~~diff
- 00590014 ["COPY", "tmp:0:8", ["const:580:8"]]
- 00590014 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00590014 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00590014 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00590024 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 00590024 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00590024 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00590024 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00590014 bytes 08011691
+ 00590024 bytes 08012091
- 0059002c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0059002c ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:5c8:8"]]
- 0059002c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 0059003c ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 0059003c ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
+ 0059003c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0059002c bytes 2a211739
+ 0059003c bytes 2a212139
- 0059000c ["COPY", "register:4048:8", ["const:2c3000:8"]]
- 0059000c bytes 89e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-477758dba80c31cce828b56c3b14fad3"></a>

### [`00590034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590034.md) → [`00590044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md) FUN_00590044

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d948.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) [`0055dcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055dcfc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 branch_value, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 44.00% / 新版 44.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005900c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00590048",
      "READ",
      [
        "storage",
        "00ca75c0",
        null,
        "undefined8"
      ]
    ],
    [
      "0059005c",
      "READ",
      [
        "storage",
        "00ca75b8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:0059006c",
      "READ",
      [
        "storage",
        "00ca75a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00590048",
      "READ",
      [
        "storage",
        "00ca7840",
        null,
        "undefined8"
      ]
    ],
    [
      "0059005c",
      "READ",
      [
        "storage",
        "00ca7838",
        null,
        "undefined8"
      ]
    ],
    [
      "0059007c",
      "READ",
      [
        "storage",
        "00ca7820",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005900a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590034.md#insn-005900a0) · [`005900b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590034.md#insn-005900b0)
- 新版 [`005900b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590044.md#insn-005900b0)

~~~diff
- 005900a0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 005900a0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 005900a0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 005900a0 ["COPY", "tmp:1:8", ["register:4080:8"]]
- 005900a0 bytes eb03909a
- 005900b0 ["COPY", "tmp:0:8", ["register:4068:8"]]
- 005900b0 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 005900b0 ["COPY", "register:5010:8", ["const:0:8"]]
- 005900b0 ["COPY", "register:5018:8", ["const:0:8"]]
- 005900b0 bytes a001c03d
+ 005900b0 ["COPY", "tmp:0:8", ["const:0:8"]]
+ 005900b0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
+ 005900b0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 005900b0 ["COPY", "tmp:1:8", ["register:4080:8"]]
+ 005900b0 bytes eb03909a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6948ef2a4778dbf4cd50a3ee2207d801"></a>

### [`005900fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005900fc.md) → [`0059010c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md) FUN_0059010c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0055d948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d948.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) [`0055dcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055dcfc.md) · 呼出先 1件 [`00590718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590718.md)
- 新版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 1件 [`00590728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590728.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005901a4",
      "incomplete_value": true,
      "site": "005901ac",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00590194",
      "incomplete_value": true,
      "site": "0059019c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005901a8",
      "incomplete_value": true,
      "site": "005901b0",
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
                "const:ca7000:8"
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
    "old": {
      "definition_site": "00590198",
      "incomplete_value": true,
      "site": "005901a0",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:580:8"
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
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005901c0",
      "incomplete_value": false,
      "site": "005901c0",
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
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005901b0",
      "incomplete_value": false,
      "site": "005901b0",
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
            "const:5c0:8"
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
      "00590124",
      "READ",
      [
        "storage",
        "00ca75a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00590144",
      "READ",
      [
        "storage",
        "00ca75b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00590144",
      "READ",
      [
        "storage",
        "00ca75c0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00590124",
      "READ",
      [
        "storage",
        "00ca7820",
        null,
        "undefined8"
      ]
    ],
    [
      "00590144",
      "READ",
      [
        "storage",
        "00ca7838",
        null,
        "undefined8"
      ]
    ],
    [
      "00590144",
      "READ",
      [
        "storage",
        "00ca7840",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005900fc.md#insn-00590154) · [`00590190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005900fc.md#insn-00590190) · [`005901b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005900fc.md#insn-005901b0)
- 新版 [`00590164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-00590164) · [`005901a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-005901a0) · [`005901c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/0059010c.md#insn-005901c0)

~~~diff
- 00590154 ["INT_ADD", "register:40f0:8", ["const:590154:8", "const:4:8"]]
- 00590154 ["CALL", null, ["callee:00590728:8"]]
+ 00590164 ["INT_ADD", "register:40f0:8", ["const:590164:8", "const:4:8"]]
+ 00590164 ["CALL", null, ["callee:00590728:8"]]
- 00590154 bytes 71010094
+ 00590164 bytes 71010094
- 00590190 ["COPY", "tmp:0:8", ["const:580:8"]]
- 00590190 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00590190 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00590190 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005901a0 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 005901a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005901a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005901a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00590190 bytes 29011691
+ 005901a0 bytes 29012091
- 005901b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c0:8"]]
- 005901b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 005901c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:840:8"]]
+ 005901c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 005901b0 bytes 09e102f9
+ 005901c0 bytes 092104f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a72c4c44d1477f2bd76af661638e2ee8"></a>

### [`005901c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005901c0.md) → [`005901d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md) FUN_005901d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) · 呼出先 1件 [`00c59430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59430.md)
- 新版 呼出元 1件 [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 1件 [`00c596c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596c0.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590238",
      "incomplete_value": false,
      "site": "00590238",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590228",
      "incomplete_value": false,
      "site": "00590228",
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
            "const:5c8:8"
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
      "005901f0",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "00590204",
      "READ",
      [
        "storage",
        "00ca7588",
        null,
        "undefined8"
      ]
    ],
    [
      "00590204",
      "READ",
      [
        "storage",
        "00ca758c",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005901f0",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00590204",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ],
    [
      "00590204",
      "READ",
      [
        "storage",
        "00ca780c",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005901c0.md#insn-00590228) · [`005901d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005901c0.md#insn-005901d8) · [`005901e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005901c0.md#insn-005901e8)
- 新版 [`00590238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-00590238) · [`005901e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-005901e8) · [`005901f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005901d0.md#insn-005901f8)

~~~diff
- 00590228 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00590228 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:5c8:8"]]
- 00590228 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00590238 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00590238 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:848:8"]]
+ 00590238 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590228 bytes 09211739
+ 00590238 bytes 09212139
- 005901d8 ["COPY", "tmp:0:8", ["const:580:8"]]
- 005901d8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005901d8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005901d8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005901e8 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 005901e8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005901e8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005901e8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005901d8 bytes 73021691
+ 005901e8 bytes 73022091
- 005901e8 ["INT_ADD", "register:40f0:8", ["const:5901e8:8", "const:4:8"]]
- 005901e8 ["CALL", null, ["callee:00c596c0:8"]]
+ 005901f8 ["INT_ADD", "register:40f0:8", ["const:5901f8:8", "const:4:8"]]
+ 005901f8 ["CALL", null, ["callee:00c596c0:8"]]
- 005901e8 bytes 92241b94
+ 005901f8 bytes 32251b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a1f6ff65e8cd4b10f1d5c5374df6f31"></a>

### [`00590240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590240.md) → [`00590250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md) FUN_00590250

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055aa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055a/0055aa08.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0055aa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa18.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590260",
      "incomplete_value": false,
      "site": "00590260",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590250",
      "incomplete_value": false,
      "site": "00590250",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590268",
      "incomplete_value": true,
      "site": "00590268",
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
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590258",
      "incomplete_value": true,
      "site": "00590258",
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
            "const:580:8"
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
      "0059025c",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "00590260",
      "WRITE",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00590268",
      "WRITE",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0059025c",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00590260",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00590268",
      "WRITE",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590240.md#insn-00590250) · [`00590258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590240.md#insn-00590258) · [`0059024c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590240.md#insn-0059024c)
- 新版 [`00590260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-00590260) · [`00590268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-00590268) · [`0059025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590250.md#insn-0059025c)

~~~diff
- 00590250 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00590250 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:5c8:8"]]
- 00590250 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00590260 ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 00590260 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
+ 00590260 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590250 bytes 2a211739
+ 00590260 bytes 2a212139
- 00590258 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:580:8"]]
- 00590258 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00590268 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
+ 00590268 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00590258 bytes 0061813d
+ 00590268 bytes 0001823d
- 0059024c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:580:8"]]
- 0059024c ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 0059024c ["COPY", "register:5030:8", ["const:0:8"]]
- 0059024c ["COPY", "register:5038:8", ["const:0:8"]]
+ 0059025c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
+ 0059025c ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 0059025c ["COPY", "register:5030:8", ["const:0:8"]]
+ 0059025c ["COPY", "register:5038:8", ["const:0:8"]]
- 0059024c bytes 0161c13d
+ 0059025c bytes 0101c23d
~~~


<a id="compare-c8ff01caf4ce2e1c4a11f4cd99df90bc"></a>

### [`00590260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590260.md) → [`00590270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md) FUN_00590270

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0055aa0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055a/0055aa0c.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) · 呼出先 0件 
- 新版 呼出元 2件 [`0055aa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa1c.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590284",
      "incomplete_value": true,
      "site": "00590284",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590274",
      "incomplete_value": true,
      "site": "00590274",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590290",
      "incomplete_value": true,
      "site": "00590290",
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
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590280",
      "incomplete_value": true,
      "site": "00590280",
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
            "const:580:8"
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
      "00590280",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "00590284",
      "WRITE",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00590290",
      "WRITE",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00590280",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "00590284",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00590290",
      "WRITE",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590260.md#insn-00590270) · [`00590274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590260.md#insn-00590274) · [`00590280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590260.md#insn-00590280)
- 新版 [`00590280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590280) · [`00590284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590284) · [`00590290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590270.md#insn-00590290)

~~~diff
- 00590270 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:580:8"]]
- 00590270 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 00590270 ["COPY", "register:5030:8", ["const:0:8"]]
- 00590270 ["COPY", "register:5038:8", ["const:0:8"]]
+ 00590280 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
+ 00590280 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 00590280 ["COPY", "register:5030:8", ["const:0:8"]]
+ 00590280 ["COPY", "register:5038:8", ["const:0:8"]]
- 00590270 bytes 0161c13d
+ 00590280 bytes 0101c23d
- 00590274 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00590274 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:5c8:8"]]
- 00590274 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00590284 ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 00590284 ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
+ 00590284 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00590274 bytes 2a211739
+ 00590284 bytes 2a212139
- 00590280 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:580:8"]]
- 00590280 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 00590290 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:800:8"]]
+ 00590290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00590280 bytes 0061813d
+ 00590290 bytes 0001823d
~~~


<a id="compare-31d7eb18c3a4980bd22a8552587d4f9f"></a>

### [`00590288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590288.md) → [`00590298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md) FUN_00590298

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055aa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055a/0055aa10.md) [`0055d948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d948.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa20.md) [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 58.33% / 新版 58.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005902ac",
      "incomplete_value": false,
      "site": "005902ac",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059029c",
      "incomplete_value": false,
      "site": "0059029c",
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
            "const:5c8:8"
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
      "005902a4",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "005902a4",
      "READ",
      [
        "storage",
        "00ca7588",
        null,
        "undefined8"
      ]
    ],
    [
      "005902ac",
      "WRITE",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "005902a4",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ],
    [
      "005902a4",
      "READ",
      [
        "storage",
        "00ca7808",
        null,
        "undefined8"
      ]
    ],
    [
      "005902ac",
      "WRITE",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059028c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590288.md#insn-0059028c) · [`0059029c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590288.md#insn-0059029c) · [`00590288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590288.md#insn-00590288)
- 新版 [`0059029c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md#insn-0059029c) · [`005902ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590298.md#insn-005902ac)

~~~diff
- 0059028c ["COPY", "tmp:0:8", ["const:580:8"]]
- 0059028c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059028c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059028c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059029c ["COPY", "tmp:0:8", ["const:800:8"]]
+ 0059029c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059029c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059029c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059028c bytes 08011691
+ 0059029c bytes 08012091
- 0059029c ["COPY", "tmp:0:4", ["register:4050:4"]]
- 0059029c ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:5c8:8"]]
- 0059029c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 005902ac ["COPY", "tmp:0:4", ["register:4050:4"]]
+ 005902ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "const:848:8"]]
+ 005902ac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0059029c bytes 2a211739
+ 005902ac bytes 2a212139
- 00590288 ["COPY", "register:4040:8", ["const:ca7000:8"]]
- 00590288 bytes a83800f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e580d8cad2985b72b87cf32639a7e6ea"></a>

### [`00590308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590308.md) → [`00590318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md) FUN_00590318

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 5件 [`00468520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468520.md) [`005557d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005557d8.md) [`00555ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/00555ff4.md) [`00559cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00559/00559cc4.md) [`0055a798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055a/0055a798.md) · 呼出先 0件 
- 新版 呼出元 5件 [`00468530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468530.md) [`005557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) [`00559cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md) [`0055a7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 68.18% / 新版 68.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 5件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590360",
      "incomplete_value": false,
      "site": "00590360",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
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
      "definition_site": "00590350",
      "incomplete_value": false,
      "site": "00590350",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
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
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590368",
      "incomplete_value": false,
      "site": "00590368",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590358",
      "incomplete_value": false,
      "site": "00590358",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590368",
      "incomplete_value": false,
      "site": "00590368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "00590358",
      "incomplete_value": false,
      "site": "00590358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "00590338",
      "READ",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00590354",
      "PARAM",
      [
        "storage",
        "00ca75d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00590358",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00590338",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "00590354",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "00590358",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059034c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590308.md#insn-0059034c) · [`00590388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590308.md#insn-00590388) · [`00590328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590308.md#insn-00590328)
- 新版 [`0059035c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-0059035c) · [`00590398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-00590398) · [`00590338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md#insn-00590338)

~~~diff
- 0059034c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:5d0:8"]]
- 0059034c ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 0059035c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:850:8"]]
+ 0059035c ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 0059034c bytes e0ea42f9
+ 0059035c bytes e02a44f9
- 00590388 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00590388 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00590388 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:5c8:8"]]
- 00590388 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00590398 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00590398 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00590398 ["INT_ADD", "tmp:2:8", ["register:40b0:8", "const:848:8"]]
+ 00590398 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00590388 bytes df221739
+ 00590398 bytes df222139
- 00590328 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:5c8:8"]]
- 00590328 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00590328 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00590338 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:848:8"]]
+ 00590338 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00590338 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00590328 bytes c8225739
+ 00590338 bytes c8226139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb69a975f3bbd7436322fd4a2b242936"></a>

### [`005903b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005903b8.md) → [`005903c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md) FUN_005903c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 13件 [`005517e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/005517e8.md) [`0055187c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/0055187c.md) [`00551910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551910.md) [`00551b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551b5c.md) [`00551ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551ccc.md) · 呼出先 0件 
- 新版 呼出元 13件 [`005517f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005517f8.md) [`0055188c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055188c.md) [`00551920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551920.md) [`00551b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551b6c.md) [`00551cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/00551cdc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 82.50% / 新版 82.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00590440",
      "incomplete_value": true,
      "site": "00590440",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00590430",
      "incomplete_value": true,
      "site": "00590430",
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
            "const:5c8:8"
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
      "005903e4",
      "READ",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "005903fc",
      "PARAM",
      [
        "storage",
        "00ca75d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00590400",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005903e4",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005903fc",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "00590400",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00590430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005903b8.md#insn-00590430) · [`005903d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005903b8.md#insn-005903d4) · [`005903d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/005903b8.md#insn-005903d8)
- 新版 [`00590440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md#insn-00590440) · [`005903e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/005903c8.md#insn-005903e4)

~~~diff
- 00590430 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00590430 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00590430 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:5c8:8"]]
- 00590430 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00590440 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00590440 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00590440 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:848:8"]]
+ 00590440 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00590430 bytes bf221739
+ 00590440 bytes bf222139
- 005903d4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:5c8:8"]]
- 005903d4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 005903d4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 005903e4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:848:8"]]
+ 005903e4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 005903e4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 005903d4 bytes a8225739
+ 005903e4 bytes a8226139
- 005903d8 ["COPY", "register:40b0:8", ["const:ca7000:8"]]
- 005903d8 bytes b63800f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3376c2cd960bf34fdd6dad221f16534"></a>

### [`00590458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590458.md) → [`00590468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md) FUN_00590468

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d948.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) [`0055dcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055dcfc.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 64.52% / 新版 64.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 2件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "005904f4",
      "incomplete_value": true,
      "site": "005904f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c8:8"
          ],
          [
            "leaf",
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005904e4",
      "incomplete_value": true,
      "site": "005904e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c8:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0059050c",
      "incomplete_value": true,
      "site": "0059050c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005904fc",
      "incomplete_value": true,
      "site": "005904fc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005904f8",
      "incomplete_value": true,
      "site": "0059050c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:850:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005904e8",
      "incomplete_value": true,
      "site": "005904fc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:5d0:8"
              ]
            ]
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
      "0059048c",
      "READ",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "005904b0",
      "PARAM",
      [
        "storage",
        "00ca75d8",
        null,
        "undefined8"
      ]
    ],
    [
      "005904b4",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0059048c",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005904b0",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "005904b4",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005904e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590458.md#insn-005904e4) · [`005904fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590458.md#insn-005904fc)
- 新版 [`005904f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-005904f4) · [`0059050c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-0059050c) · [`005904fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590468.md#insn-005904fc)

~~~diff
- 005904e4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 005904e4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 005904e4 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:5c8:8"]]
- 005904e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 005904f4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 005904f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 005904f4 ["INT_ADD", "tmp:2:8", ["register:40c8:8", "const:848:8"]]
+ 005904f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 005904e4 bytes 3f231739
+ 005904f4 bytes 3f232139
- 005904fc ["COPY", "register:0:8", ["register:4040:8"]]
- 005904fc ["INT_ADD", "register:40f0:8", ["const:5904fc:8", "const:4:8"]]
- 005904fc ["CALLIND", null, ["register:0:8"]]
+ 0059050c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059050c ["INT_ADD", "register:40f0:8", ["const:59050c:8", "const:4:8"]]
+ 0059050c ["CALLIND", null, ["register:0:8"]]
- 005904fc bytes 00013fd6
+ 0059050c bytes 00013fd6
+ 005904fc ["COPY", "register:4008:8", ["const:ca5000:8"]]
+ 005904fc bytes a13800b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5abc95ab68af80653d86e59bda287859"></a>

### [`00590550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590550.md) → [`00590560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md) FUN_00590560

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0055d948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055d948.md) [`0055db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055db20.md) [`0055dcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055d/0055dcfc.md) · 呼出先 0件 
- 新版 呼出元 3件 [`0055d958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d958.md) [`0055db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055db30.md) [`0055dd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055dd0c.md) · 呼出先 0件 

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 57.69% / 新版 57.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 9件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005905b8",
      "incomplete_value": false,
      "site": "005905b8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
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
      "definition_site": "005905a8",
      "incomplete_value": false,
      "site": "005905a8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005905c0",
      "incomplete_value": false,
      "site": "005905c0",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:858:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005905b0",
      "incomplete_value": false,
      "site": "005905b0",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:5d8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005905c0",
      "incomplete_value": false,
      "site": "005905c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "definition_site": "005905b0",
      "incomplete_value": false,
      "site": "005905b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_ADD",
              [
                "leaf",
                "const:18:8"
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
      "00590584",
      "READ",
      [
        "storage",
        "00ca75c8",
        null,
        "undefined1"
      ]
    ],
    [
      "005905ac",
      "PARAM",
      [
        "storage",
        "00ca75d8",
        null,
        "undefined8"
      ]
    ],
    [
      "005905b0",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00590584",
      "READ",
      [
        "storage",
        "00ca7848",
        null,
        "undefined1"
      ]
    ],
    [
      "005905ac",
      "PARAM",
      [
        "storage",
        "00ca7858",
        null,
        "undefined8"
      ]
    ],
    [
      "005905b0",
      "READ",
      [
        "storage",
        "00ca7800",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005905a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590550.md#insn-005905a4) · [`005905dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00590/00590550.md#insn-005905dc)
- 新版 [`005905b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-005905b4) · [`005905d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-005905d8) · [`005905ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590560.md#insn-005905ec)

~~~diff
- 005905a4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:5d0:8"]]
- 005905a4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 005905b4 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:850:8"]]
+ 005905b4 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 005905a4 bytes 40eb42f9
+ 005905b4 bytes 402b44f9
+ 005905d8 ["COPY", "register:4040:8", ["const:2c3000:8"]]
+ 005905d8 bytes 88e9fff0
- 005905dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005905dc ["INT_ADD", "register:40f0:8", ["const:5905dc:8", "const:4:8"]]
- 005905dc ["CALLIND", null, ["register:0:8"]]
+ 005905ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 005905ec ["INT_ADD", "register:40f0:8", ["const:5905ec:8", "const:4:8"]]
+ 005905ec ["CALLIND", null, ["register:0:8"]]
- 005905dc bytes 00013fd6
+ 005905ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9863669749c263b11274bf7d5f9991c8"></a>

### [`00591118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md) → [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) FUN_00591128

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00592710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592710.md) · 呼出先 17件 [`00550f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f64.md) [`005555d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555d4.md) [`005915bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/005915bc.md) [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`00592720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md) · 呼出先 17件 [`00550f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f74.md) [`005555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md) [`005915cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/005915cc.md) [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.73% / 新版 95.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00591154",
      "incomplete_value": false,
      "site": "00591160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591144",
      "incomplete_value": false,
      "site": "00591150",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "definition_site": "005911d4",
      "incomplete_value": true,
      "site": "005911d4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:cea:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005911c4",
      "incomplete_value": true,
      "site": "005911c4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b3000:8"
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059124c",
      "incomplete_value": false,
      "site": "00591258",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059123c",
      "incomplete_value": false,
      "site": "00591248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:260:8"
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
      "00591160",
      "DATA",
      [
        "storage",
        "00c6e0b0",
        null,
        "undefined *"
      ]
    ],
    [
      "005911c4",
      "READ",
      [
        "storage",
        "002b3e09",
        null,
        "string"
      ]
    ],
    [
      "00591224",
      "READ",
      [
        "storage",
        "00c6e0e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00591160",
      "DATA",
      [
        "storage",
        "00c6e340",
        null,
        "undefined *"
      ]
    ],
    [
      "005911c4",
      "READ",
      [
        "storage",
        "002b3cea",
        null,
        "string"
      ]
    ],
    [
      "00591224",
      "READ",
      [
        "storage",
        "00c6e378",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005911d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md#insn-005911d4) · [`00591248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md#insn-00591248) · [`005912dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md#insn-005912dc)
- 新版 [`005911e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-005911e4) · [`00591258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-00591258) · [`005912ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md#insn-005912ec)

~~~diff
- 005911d4 ["INT_ADD", "register:40f0:8", ["const:5911d4:8", "const:4:8"]]
- 005911d4 ["CALL", null, ["callee:00550f74:8"]]
+ 005911e4 ["INT_ADD", "register:40f0:8", ["const:5911e4:8", "const:4:8"]]
+ 005911e4 ["CALL", null, ["callee:00550f74:8"]]
- 005911d4 bytes 64fffe97
+ 005911e4 bytes 64fffe97
- 00591248 ["INT_ADD", "register:40f0:8", ["const:591248:8", "const:4:8"]]
- 00591248 ["CALL", null, ["callee:00c59940:8"]]
+ 00591258 ["INT_ADD", "register:40f0:8", ["const:591258:8", "const:4:8"]]
+ 00591258 ["CALL", null, ["callee:00c59940:8"]]
- 00591248 bytes 1a211b94
+ 00591258 bytes ba211b94
- 005912dc ["INT_ADD", "register:40f0:8", ["const:5912dc:8", "const:4:8"]]
- 005912dc ["CALL", null, ["callee:005928e8:8"]]
+ 005912ec ["INT_ADD", "register:40f0:8", ["const:5912ec:8", "const:4:8"]]
+ 005912ec ["CALL", null, ["callee:005928e8:8"]]
- 005912dc bytes 7f050094
+ 005912ec bytes 7f050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c665eeaf990cf284e33a7c4a4edffeaf"></a>

### [`00591618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591618.md) → [`00591628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md) FUN_00591628

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b400.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md)
- 新版 呼出元 0件  · 呼出先 6件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b690.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.55% / 新版 91.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005916f4",
      "incomplete_value": false,
      "site": "005916f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:560:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005916e4",
      "incomplete_value": false,
      "site": "005916e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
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
      "definition_site": "00591684",
      "incomplete_value": true,
      "site": "00591688",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591674",
      "incomplete_value": true,
      "site": "00591678",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "LOAD"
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
      "00591680",
      "READ",
      [
        "storage",
        "00c9c320",
        null,
        "pointer"
      ]
    ],
    [
      "00591684",
      "READ",
      [
        "storage",
        "00ca4ee4",
        null,
        "undefined4"
      ]
    ],
    [
      "0059168c",
      "READ",
      [
        "storage",
        "00ca4ee8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00591680",
      "READ",
      [
        "storage",
        "00c9c5b0",
        null,
        "pointer"
      ]
    ],
    [
      "00591684",
      "READ",
      [
        "storage",
        "00ca5174",
        null,
        "undefined4"
      ]
    ],
    [
      "0059168c",
      "READ",
      [
        "storage",
        "00ca5178",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591618.md#insn-00591678) · [`00591688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591618.md#insn-00591688) · [`00591654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591618.md#insn-00591654)
- 新版 [`00591688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591688) · [`00591698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591698) · [`00591664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591628.md#insn-00591664)

~~~diff
- 00591678 ["INT_ADD", "register:40f0:8", ["const:591678:8", "const:4:8"]]
- 00591678 ["CALL", null, ["callee:00c5b6b0:8"]]
+ 00591688 ["INT_ADD", "register:40f0:8", ["const:591688:8", "const:4:8"]]
+ 00591688 ["CALL", null, ["callee:00c5b6b0:8"]]
- 00591678 bytes 6a271b94
+ 00591688 bytes 0a281b94
- 00591688 ["INT_ADD", "register:40f0:8", ["const:591688:8", "const:4:8"]]
- 00591688 ["CALL", null, ["callee:00c5b6b0:8"]]
+ 00591698 ["INT_ADD", "register:40f0:8", ["const:591698:8", "const:4:8"]]
+ 00591698 ["CALL", null, ["callee:00c5b6b0:8"]]
- 00591688 bytes 66271b94
+ 00591698 bytes 06281b94
- 00591654 ["INT_ADD", "register:40f0:8", ["const:591654:8", "const:4:8"]]
- 00591654 ["CALL", null, ["callee:00c5b690:8"]]
+ 00591664 ["INT_ADD", "register:40f0:8", ["const:591664:8", "const:4:8"]]
+ 00591664 ["CALL", null, ["callee:00c5b690:8"]]
- 00591654 bytes 6b271b94
+ 00591664 bytes 0b281b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-341ff87c78d28de0776be4bd94546d89"></a>

### [`00591760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591760.md) → [`00591770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md) FUN_00591770

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b400.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md)
- 新版 呼出元 0件  · 呼出先 10件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b690.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.09% / 新版 86.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059184c",
      "incomplete_value": false,
      "site": "00591854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059183c",
      "incomplete_value": false,
      "site": "00591844",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:280:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059186c",
      "incomplete_value": false,
      "site": "0059186c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:560:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059185c",
      "incomplete_value": false,
      "site": "0059185c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005918d8",
      "incomplete_value": false,
      "site": "005918e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005918c8",
      "incomplete_value": false,
      "site": "005918d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:338:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005917d0",
      "READ",
      [
        "storage",
        "00c9c320",
        null,
        "pointer"
      ]
    ],
    [
      "005917d4",
      "READ",
      [
        "storage",
        "00ca4ee4",
        null,
        "undefined4"
      ]
    ],
    [
      "005917dc",
      "READ",
      [
        "storage",
        "00ca4ee8",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "005917d0",
      "READ",
      [
        "storage",
        "00c9c5b0",
        null,
        "pointer"
      ]
    ],
    [
      "005917d4",
      "READ",
      [
        "storage",
        "00ca5174",
        null,
        "undefined4"
      ]
    ],
    [
      "005917dc",
      "READ",
      [
        "storage",
        "00ca5178",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005917c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591760.md#insn-005917c8) · [`005917d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591760.md#insn-005917d8) · [`00591834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591760.md#insn-00591834)
- 新版 [`005917d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-005917d8) · [`005917e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-005917e8) · [`00591844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591770.md#insn-00591844)

~~~diff
- 005917c8 ["INT_ADD", "register:40f0:8", ["const:5917c8:8", "const:4:8"]]
- 005917c8 ["CALL", null, ["callee:00c5b6b0:8"]]
+ 005917d8 ["INT_ADD", "register:40f0:8", ["const:5917d8:8", "const:4:8"]]
+ 005917d8 ["CALL", null, ["callee:00c5b6b0:8"]]
- 005917c8 bytes 16271b94
+ 005917d8 bytes b6271b94
- 005917d8 ["INT_ADD", "register:40f0:8", ["const:5917d8:8", "const:4:8"]]
- 005917d8 ["CALL", null, ["callee:00c5b6b0:8"]]
+ 005917e8 ["INT_ADD", "register:40f0:8", ["const:5917e8:8", "const:4:8"]]
+ 005917e8 ["CALL", null, ["callee:00c5b6b0:8"]]
- 005917d8 bytes 12271b94
+ 005917e8 bytes b2271b94
- 00591834 ["INT_ADD", "register:40f0:8", ["const:591834:8", "const:4:8"]]
- 00591834 ["CALL", null, ["callee:00c591c0:8"]]
+ 00591844 ["INT_ADD", "register:40f0:8", ["const:591844:8", "const:4:8"]]
+ 00591844 ["CALL", null, ["callee:00c591c0:8"]]
- 00591834 bytes bf1d1b94
+ 00591844 bytes 5f1e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c637c0434b514ac33381b55efb67e82d"></a>

### [`0059195c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059195c.md) → [`0059196c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md) FUN_0059196c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`005555e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555e8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b4a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005555f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555f8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b730.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.93% / 新版 82.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005919b0",
      "incomplete_value": false,
      "site": "005919b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005919a0",
      "incomplete_value": false,
      "site": "005919a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005919d0",
      "incomplete_value": false,
      "site": "005919d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005919c0",
      "incomplete_value": false,
      "site": "005919c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:440:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005919b8",
      "DATA",
      [
        "storage",
        "00c6e3f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005919d0",
      "DATA",
      [
        "storage",
        "00c6e440",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005919b8",
      "DATA",
      [
        "storage",
        "00c6e680",
        null,
        "undefined *"
      ]
    ],
    [
      "005919d0",
      "DATA",
      [
        "storage",
        "00c6e6d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059195c.md#insn-00591998) · [`005919b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/0059195c.md#insn-005919b8)
- 新版 [`005919a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md#insn-005919a8) · [`005919c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/0059196c.md#insn-005919c0)

~~~diff
- 00591998 ["INT_ADD", "register:40f0:8", ["const:591998:8", "const:4:8"]]
- 00591998 ["CALL", null, ["callee:00c591c0:8"]]
+ 005919a8 ["INT_ADD", "register:40f0:8", ["const:5919a8:8", "const:4:8"]]
+ 005919a8 ["CALL", null, ["callee:00c591c0:8"]]
- 00591998 bytes 661d1b94
+ 005919a8 bytes 061e1b94
- 005919b8 ["COPY", "register:40b8:8", ["register:4000:8"]]
- 005919b8 bytes f70300aa
+ 005919c0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005919c0 bytes e93600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b602ff9581f196d56ff4604a0c749988"></a>

### [`00591ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ba0.md) → [`00591bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md) FUN_00591bb0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00591bc8",
      "incomplete_value": false,
      "site": "00591bd4",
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
            "const:2ca:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591bb8",
      "incomplete_value": false,
      "site": "00591bc4",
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
            "const:355:8"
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
      "00591bc8",
      "PARAM",
      [
        "storage",
        "002a3355",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00591bc8",
      "PARAM",
      [
        "storage",
        "002a32ca",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ba0.md#insn-00591bc4) · [`00591bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591ba0.md#insn-00591bb8)
- 新版 [`00591bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md#insn-00591bd4) · [`00591bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bb0.md#insn-00591bc8)

~~~diff
- 00591bc4 ["INT_ADD", "register:40f0:8", ["const:591bc4:8", "const:4:8"]]
- 00591bc4 ["CALL", null, ["callee:005928e8:8"]]
+ 00591bd4 ["INT_ADD", "register:40f0:8", ["const:591bd4:8", "const:4:8"]]
+ 00591bd4 ["CALL", null, ["callee:005928e8:8"]]
- 00591bc4 bytes 45030094
+ 00591bd4 bytes 45030094
- 00591bb8 ["COPY", "tmp:0:8", ["const:355:8"]]
- 00591bb8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591bb8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591bb8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00591bc8 ["COPY", "tmp:0:8", ["const:2ca:8"]]
+ 00591bc8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00591bc8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00591bc8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591bb8 bytes 21540d91
+ 00591bc8 bytes 21280b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ce432d8263a39e1a36662b38f48cc84"></a>

### [`00591be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591be8.md) → [`00591bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md) FUN_00591bf8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`005928d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005928d8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005928e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005928e8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00591c10",
      "incomplete_value": false,
      "site": "00591c20",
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
            "const:91a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591c00",
      "incomplete_value": false,
      "site": "00591c10",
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
            "const:9a5:8"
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
      "00591c10",
      "PARAM",
      [
        "storage",
        "002ad9a5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00591c10",
      "PARAM",
      [
        "storage",
        "002ad91a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591be8.md#insn-00591c00) · [`00591c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591be8.md#insn-00591c10)
- 新版 [`00591c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md#insn-00591c10) · [`00591c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591bf8.md#insn-00591c20)

~~~diff
- 00591c00 ["COPY", "tmp:0:8", ["const:9a5:8"]]
- 00591c00 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591c00 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591c00 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00591c10 ["COPY", "tmp:0:8", ["const:91a:8"]]
+ 00591c10 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00591c10 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00591c10 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591c00 bytes 21942691
+ 00591c10 bytes 21682491
- 00591c10 ["INT_ADD", "register:40f0:8", ["const:591c10:8", "const:4:8"]]
- 00591c10 ["CALL", null, ["callee:005928e8:8"]]
+ 00591c20 ["INT_ADD", "register:40f0:8", ["const:591c20:8", "const:4:8"]]
+ 00591c20 ["CALL", null, ["callee:005928e8:8"]]
- 00591c10 bytes 32030094
+ 00591c20 bytes 32030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea36ae7e6439c169f961dfb9947dfc3a"></a>

### [`00591d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591d18.md) → [`00591d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md) FUN_00591d28

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5b510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b510.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00591d50",
      "incomplete_value": false,
      "site": "00591d60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591d40",
      "incomplete_value": false,
      "site": "00591d50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:260:8"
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
      "definition_site": "00591d54",
      "incomplete_value": true,
      "site": "00591d60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:610:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00591d44",
      "incomplete_value": true,
      "site": "00591d50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:380:8"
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
      "00591d50",
      "PARAM",
      [
        "storage",
        "00c6e260",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00591d54",
      "READ",
      [
        "storage",
        "00c9c380",
        null,
        "pointer"
      ]
    ],
    [
      "00591d54",
      "PARAM",
      [
        "storage",
        "00c6e580",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00591d50",
      "PARAM",
      [
        "storage",
        "00c6e4f0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00591d54",
      "READ",
      [
        "storage",
        "00c9c610",
        null,
        "pointer"
      ]
    ],
    [
      "00591d54",
      "PARAM",
      [
        "storage",
        "00c6e810",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00591d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591d18.md#insn-00591d40) · [`00591d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591d18.md#insn-00591d50) · [`00591d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591d18.md#insn-00591d44)
- 新版 [`00591d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d50) · [`00591d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d60) · [`00591d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591d28.md#insn-00591d54)

~~~diff
- 00591d40 ["COPY", "tmp:0:8", ["const:260:8"]]
- 00591d40 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00591d40 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00591d40 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00591d50 ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 00591d50 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00591d50 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00591d50 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00591d40 bytes 21800991
+ 00591d50 bytes 21c01391
- 00591d50 ["INT_ADD", "register:40f0:8", ["const:591d50:8", "const:4:8"]]
- 00591d50 ["CALL", null, ["callee:00c59940:8"]]
+ 00591d60 ["INT_ADD", "register:40f0:8", ["const:591d60:8", "const:4:8"]]
+ 00591d60 ["CALL", null, ["callee:00c59940:8"]]
- 00591d50 bytes 581e1b94
+ 00591d60 bytes f81e1b94
- 00591d44 ["INT_ADD", "tmp:0:8", ["register:4010:8", "const:380:8"]]
- 00591d44 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
+ 00591d54 ["INT_ADD", "tmp:0:8", ["register:4010:8", "const:610:8"]]
+ 00591d54 ["LOAD", "register:4010:8", ["const:1b1:8", "tmp:0:8"]]
- 00591d44 bytes 42c041f9
+ 00591d54 bytes 420843f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbb47d33bc4c06b0b74780834d7cfb02"></a>

### [`00591fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591fdc.md) → [`00591fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md) FUN_00591fec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0058ff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md) [`00c5b440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b440.md) [`00c5b570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b570.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6d0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059202c",
      "incomplete_value": true,
      "site": "00592038",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:460:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059201c",
      "incomplete_value": true,
      "site": "00592028",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4010:8"
          ],
          [
            "leaf",
            "const:1d0:8"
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
      "definition_site": "00592050",
      "incomplete_value": false,
      "site": "00592060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:478:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592040",
      "incomplete_value": false,
      "site": "00592050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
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
      "definition_site": "00592058",
      "incomplete_value": false,
      "site": "00592060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592048",
      "incomplete_value": false,
      "site": "00592050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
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
      "00592024",
      "PARAM",
      [
        "storage",
        "00c6e1c0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059202c",
      "PARAM",
      [
        "storage",
        "00c6e1d0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00592050",
      "PARAM",
      [
        "storage",
        "00c6e1e8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00592024",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059202c",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00592050",
      "PARAM",
      [
        "storage",
        "00c6e478",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591fdc.md#insn-00592028) · [`00592040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591fdc.md#insn-00592040) · [`00592050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591fdc.md#insn-00592050)
- 新版 [`00592038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592038) · [`00592050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592050) · [`00592060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591fec.md#insn-00592060)

~~~diff
- 00592028 ["INT_ADD", "register:40f0:8", ["const:592028:8", "const:4:8"]]
- 00592028 ["CALL", null, ["callee:00c59940:8"]]
+ 00592038 ["INT_ADD", "register:40f0:8", ["const:592038:8", "const:4:8"]]
+ 00592038 ["CALL", null, ["callee:00c59940:8"]]
- 00592028 bytes a21d1b94
+ 00592038 bytes 421e1b94
- 00592040 ["COPY", "tmp:0:8", ["const:1e8:8"]]
- 00592040 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00592040 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00592040 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00592050 ["COPY", "tmp:0:8", ["const:478:8"]]
+ 00592050 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00592050 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00592050 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00592040 bytes 21a00791
+ 00592050 bytes 21e01191
- 00592050 ["INT_ADD", "register:40f0:8", ["const:592050:8", "const:4:8"]]
- 00592050 ["CALL", null, ["callee:00c59940:8"]]
+ 00592060 ["INT_ADD", "register:40f0:8", ["const:592060:8", "const:4:8"]]
+ 00592060 ["CALL", null, ["callee:00c59940:8"]]
- 00592050 bytes 981d1b94
+ 00592060 bytes 381e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e99aa7b1e8679c01062e3e5531f94751"></a>

### [`00592124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592124.md) → [`00592134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md) FUN_00592134

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0058ff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058ff24.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5b410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b410.md) [`00c5b440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b440.md) [`00c5b570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b570.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0058ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058ff34.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5b6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6a0.md) [`00c5b6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b6d0.md) [`00c5b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b800.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.50% / 新版 94.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005921a4",
      "incomplete_value": false,
      "site": "005921ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592194",
      "incomplete_value": false,
      "site": "0059219c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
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
      "definition_site": "005921c0",
      "incomplete_value": false,
      "site": "005921d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:478:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005921b0",
      "incomplete_value": false,
      "site": "005921c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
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
      "definition_site": "005921c8",
      "incomplete_value": false,
      "site": "005921d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:488:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005921b8",
      "incomplete_value": false,
      "site": "005921c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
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
      "00592174",
      "PARAM",
      [
        "storage",
        "00c6e1c0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059217c",
      "PARAM",
      [
        "storage",
        "00c6e1d0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059219c",
      "PARAM",
      [
        "storage",
        "00c6e1e8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00592174",
      "PARAM",
      [
        "storage",
        "00c6e450",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059217c",
      "PARAM",
      [
        "storage",
        "00c6e460",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0059219c",
      "PARAM",
      [
        "storage",
        "00c6e478",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059218c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592124.md#insn-0059218c) · [`0059219c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592124.md#insn-0059219c) · [`005921b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592124.md#insn-005921b0)
- 新版 [`0059219c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-0059219c) · [`005921ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-005921ac) · [`005921c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592134.md#insn-005921c0)

~~~diff
- 0059218c ["COPY", "tmp:0:8", ["const:1e8:8"]]
- 0059218c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0059218c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0059218c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0059219c ["COPY", "tmp:0:8", ["const:478:8"]]
+ 0059219c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0059219c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0059219c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0059218c bytes 21a00791
+ 0059219c bytes 21e01191
- 0059219c ["INT_ADD", "register:40f0:8", ["const:59219c:8", "const:4:8"]]
- 0059219c ["CALL", null, ["callee:00c59940:8"]]
+ 005921ac ["INT_ADD", "register:40f0:8", ["const:5921ac:8", "const:4:8"]]
+ 005921ac ["CALL", null, ["callee:00c59940:8"]]
- 0059219c bytes 451d1b94
+ 005921ac bytes e51d1b94
- 005921b0 ["COPY", "tmp:0:8", ["const:1e8:8"]]
- 005921b0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005921b0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005921b0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005921c0 ["COPY", "tmp:0:8", ["const:478:8"]]
+ 005921c0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005921c0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005921c0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005921b0 bytes 21a00791
+ 005921c0 bytes 21e01191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f6b4c541fdcbe86049bda5c4e934d32"></a>

### [`00592420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592420.md) → [`00592430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md) FUN_00592430

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005924a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/005924a8.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005924b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/005924b8.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00592458",
      "incomplete_value": false,
      "site": "00592474",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:4a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592448",
      "incomplete_value": false,
      "site": "00592464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:210:8"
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
      "definition_site": "00592460",
      "incomplete_value": false,
      "site": "00592474",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:4b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592450",
      "incomplete_value": false,
      "site": "00592464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:220:8"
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
      "00592458",
      "PARAM",
      [
        "storage",
        "00c6e210",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00592460",
      "PARAM",
      [
        "storage",
        "00c6e220",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00592458",
      "PARAM",
      [
        "storage",
        "00c6e4a0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00592460",
      "PARAM",
      [
        "storage",
        "00c6e4b0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592420.md#insn-00592464) · [`00592448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592420.md#insn-00592448) · [`00592450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592420.md#insn-00592450)
- 新版 [`00592474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592474) · [`00592458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592458) · [`00592460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592430.md#insn-00592460)

~~~diff
- 00592464 ["INT_ADD", "register:40f0:8", ["const:592464:8", "const:4:8"]]
- 00592464 ["CALL", null, ["callee:00c59940:8"]]
+ 00592474 ["INT_ADD", "register:40f0:8", ["const:592474:8", "const:4:8"]]
+ 00592474 ["CALL", null, ["callee:00c59940:8"]]
- 00592464 bytes 931c1b94
+ 00592474 bytes 331d1b94
- 00592448 ["COPY", "tmp:0:8", ["const:210:8"]]
- 00592448 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00592448 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00592448 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00592458 ["COPY", "tmp:0:8", ["const:4a0:8"]]
+ 00592458 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00592458 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00592458 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00592448 bytes 21400891
+ 00592458 bytes 21801291
- 00592450 ["COPY", "tmp:0:8", ["const:220:8"]]
- 00592450 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00592450 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00592450 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00592460 ["COPY", "tmp:0:8", ["const:4b0:8"]]
+ 00592460 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00592460 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00592460 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00592450 bytes 42800891
+ 00592460 bytes 42c01291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1aab6a1dc0dacd96d93b11f8f8b8eff"></a>

### [`00592710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592710.md) → [`00592720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md) FUN_00592720

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0043b448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b448.md) · 呼出先 2件 [`00591118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00591/00591118.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0043b458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b458.md) · 呼出先 2件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00592744",
      "incomplete_value": false,
      "site": "00592750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592734",
      "incomplete_value": false,
      "site": "00592740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:500:8"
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
      "00592750",
      "DATA",
      [
        "storage",
        "00c6e500",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00592750",
      "DATA",
      [
        "storage",
        "00c6e790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00592728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592710.md#insn-00592728) · [`00592734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592710.md#insn-00592734) · [`00592748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/00592710.md#insn-00592748)
- 新版 [`00592738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592738) · [`00592744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592744) · [`00592758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/00592720.md#insn-00592758)

~~~diff
- 00592728 ["INT_ADD", "register:40f0:8", ["const:592728:8", "const:4:8"]]
- 00592728 ["CALL", null, ["callee:00c591c0:8"]]
+ 00592738 ["INT_ADD", "register:40f0:8", ["const:592738:8", "const:4:8"]]
+ 00592738 ["CALL", null, ["callee:00c591c0:8"]]
- 00592728 bytes 021a1b94
+ 00592738 bytes a21a1b94
- 00592734 ["COPY", "tmp:0:8", ["const:500:8"]]
- 00592734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00592744 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 00592744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00592744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00592744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592734 bytes 08011491
+ 00592744 bytes 08411e91
- 00592748 ["INT_ADD", "register:40f0:8", ["const:592748:8", "const:4:8"]]
- 00592748 ["CALL", null, ["callee:00591128:8"]]
+ 00592758 ["INT_ADD", "register:40f0:8", ["const:592758:8", "const:4:8"]]
+ 00592758 ["CALL", null, ["callee:00591128:8"]]
- 00592748 bytes 74faff97
+ 00592758 bytes 74faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b4bbab83357a29e724b8357e9c1f34b"></a>

### [`0059277c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/0059277c.md) → [`0059278c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md) FUN_0059278c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005927a4",
      "incomplete_value": false,
      "site": "005927a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00592794",
      "incomplete_value": false,
      "site": "00592798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005927a8",
      "DATA",
      [
        "storage",
        "00c6e0b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005927a8",
      "DATA",
      [
        "storage",
        "00c6e340",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005927a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/0059277c.md#insn-005927a8) · [`00592794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/0059277c.md#insn-00592794) · [`005927c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00592/0059277c.md#insn-005927c0)
- 新版 [`005927b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927b8) · [`005927a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927a4) · [`005927d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00592/0059278c.md#insn-005927d0)

~~~diff
- 005927a8 ["INT_ADD", "register:40f0:8", ["const:5927a8:8", "const:4:8"]]
- 005927a8 ["CALL", null, ["callee:00c55020:8"]]
+ 005927b8 ["INT_ADD", "register:40f0:8", ["const:5927b8:8", "const:4:8"]]
+ 005927b8 ["CALL", null, ["callee:00c55020:8"]]
- 005927a8 bytes 7a091b94
+ 005927b8 bytes 1a0a1b94
- 00592794 ["COPY", "tmp:0:8", ["const:b0:8"]]
- 00592794 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00592794 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00592794 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005927a4 ["COPY", "tmp:0:8", ["const:340:8"]]
+ 005927a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005927a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005927a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00592794 bytes 08c10291
+ 005927a4 bytes 08010d91
- 005927c0 ["INT_ADD", "register:40f0:8", ["const:5927c0:8", "const:4:8"]]
- 005927c0 ["CALL", null, ["callee:00c55020:8"]]
+ 005927d0 ["INT_ADD", "register:40f0:8", ["const:5927d0:8", "const:4:8"]]
+ 005927d0 ["CALL", null, ["callee:00c55020:8"]]
- 005927c0 bytes 74091b94
+ 005927d0 bytes 140a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

