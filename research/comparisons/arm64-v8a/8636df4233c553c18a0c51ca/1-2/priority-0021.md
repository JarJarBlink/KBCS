# v16.0.3 → v16.0.4 · 最優先の変更候補 (21)

[一覧の目次](README.md)

<a id="compare-2710103c7058557c8a35a75a849e9edc"></a>

### [`005a4274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4274.md) → [`005a4284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4284.md) FUN_005a4284

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a42b4",
      "incomplete_value": true,
      "site": "005a42c4",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:a9a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a42a4",
      "incomplete_value": true,
      "site": "005a42b4",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:b25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a42b4",
      "incomplete_value": true,
      "site": "005a42c4",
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
      "definition_site": "005a42a4",
      "incomplete_value": true,
      "site": "005a42b4",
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
      "005a42b4",
      "READ",
      [
        "storage",
        "002aeb25",
        null,
        "string"
      ]
    ],
    [
      "005a42b4",
      "READ",
      [
        "storage",
        "002aeb35",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a42b4",
      "READ",
      [
        "storage",
        "002aea9a",
        null,
        "string"
      ]
    ],
    [
      "005a42b4",
      "READ",
      [
        "storage",
        "002aeaaa",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4274.md#insn-005a4288) · [`005a42a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4274.md#insn-005a42a0)
- 新版 [`005a4298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4284.md#insn-005a4298) · [`005a42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4284.md#insn-005a42b0)

~~~diff
- 005a4288 ["INT_ADD", "register:40f0:8", ["const:5a4288:8", "const:4:8"]]
- 005a4288 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a4298 ["INT_ADD", "register:40f0:8", ["const:5a4298:8", "const:4:8"]]
+ 005a4298 ["CALL", null, ["callee:00c591c0:8"]]
- 005a4288 bytes 2ad31a94
+ 005a4298 bytes cad31a94
- 005a42a0 ["COPY", "tmp:0:8", ["const:b25:8"]]
- 005a42a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a42a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a42a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a42b0 ["COPY", "tmp:0:8", ["const:a9a:8"]]
+ 005a42b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a42b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a42b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a42a0 bytes 08952c91
+ 005a42b0 bytes 08692a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f2f630bad6596944012f21575329d6d"></a>

### [`005a42f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a42f8.md) → [`005a4308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md) FUN_005a4308

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4324",
      "incomplete_value": false,
      "site": "005a432c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4314",
      "incomplete_value": false,
      "site": "005a431c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:9a8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a433c",
      "incomplete_value": true,
      "site": "005a433c",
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
            "const:b30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a432c",
      "incomplete_value": true,
      "site": "005a432c",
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
            "const:8a0:8"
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
      "005a432c",
      "DATA",
      [
        "storage",
        "00c6f9a8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a433c",
      "DATA",
      [
        "storage",
        "00c6f8a0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a432c",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ],
    [
      "005a433c",
      "DATA",
      [
        "storage",
        "00c6fb30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a430c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a42f8.md#insn-005a430c) · [`005a4314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a42f8.md#insn-005a4314) · [`005a4320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a42f8.md#insn-005a4320)
- 新版 [`005a431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md#insn-005a431c) · [`005a4324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4308.md#insn-005a4324)

~~~diff
- 005a430c ["INT_ADD", "register:40f0:8", ["const:5a430c:8", "const:4:8"]]
- 005a430c ["CALL", null, ["callee:00c591c0:8"]]
+ 005a431c ["INT_ADD", "register:40f0:8", ["const:5a431c:8", "const:4:8"]]
+ 005a431c ["CALL", null, ["callee:00c591c0:8"]]
- 005a430c bytes 09d31a94
+ 005a431c bytes a9d31a94
- 005a4314 ["COPY", "tmp:0:8", ["const:9a8:8"]]
- 005a4314 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4314 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4314 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4324 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 005a4324 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4324 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4324 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4314 bytes 08a12691
+ 005a4324 bytes 08e13091
- 005a4320 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005a4320 bytes 483600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e6e22d7f3d6745dd66a17b2c07c8199"></a>

### [`005a4390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4390.md) → [`005a43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md) FUN_005a43a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a43d4",
      "incomplete_value": false,
      "site": "005a43d8",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a43c4",
      "incomplete_value": false,
      "site": "005a43c8",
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
            "const:aa0:8"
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
      "005a43d8",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a43d8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a43b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4390.md#insn-005a43b8) · [`005a43b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4390.md#insn-005a43b0) · [`005a43c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4390.md#insn-005a43c4)
- 新版 [`005a43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43c8) · [`005a43c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43c0) · [`005a43d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md#insn-005a43d4)

~~~diff
- 005a43b8 ["INT_ADD", "register:40f0:8", ["const:5a43b8:8", "const:4:8"]]
- 005a43b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a43c8 ["INT_ADD", "register:40f0:8", ["const:5a43c8:8", "const:4:8"]]
+ 005a43c8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a43b8 bytes e6d21a94
+ 005a43c8 bytes 86d31a94
- 005a43b0 ["INT_ADD", "register:40f0:8", ["const:5a43b0:8", "const:4:8"]]
- 005a43b0 ["CALL", null, ["callee:005a4878:8"]]
+ 005a43c0 ["INT_ADD", "register:40f0:8", ["const:5a43c0:8", "const:4:8"]]
+ 005a43c0 ["CALL", null, ["callee:005a4878:8"]]
- 005a43b0 bytes 2e010094
+ 005a43c0 bytes 2e010094
- 005a43c4 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a43c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a43c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a43c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a43d4 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a43d4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a43d4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a43d4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a43c4 bytes 29812a91
+ 005a43d4 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-037fa612df467113c6aa3616f5aafcfd"></a>

### [`005a43ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a43ec.md) → [`005a43fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md) FUN_005a43fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a4430",
      "incomplete_value": false,
      "site": "005a4434",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4420",
      "incomplete_value": false,
      "site": "005a4424",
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
            "const:aa0:8"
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
      "005a4434",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a4434",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a43ec.md#insn-005a4414) · [`005a440c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a43ec.md#insn-005a440c) · [`005a4420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a43ec.md#insn-005a4420)
- 新版 [`005a4424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a4424) · [`005a441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a441c) · [`005a4430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md#insn-005a4430)

~~~diff
- 005a4414 ["INT_ADD", "register:40f0:8", ["const:5a4414:8", "const:4:8"]]
- 005a4414 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4424 ["INT_ADD", "register:40f0:8", ["const:5a4424:8", "const:4:8"]]
+ 005a4424 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4414 bytes cfd21a94
+ 005a4424 bytes 6fd31a94
- 005a440c ["INT_ADD", "register:40f0:8", ["const:5a440c:8", "const:4:8"]]
- 005a440c ["CALL", null, ["callee:005a4878:8"]]
+ 005a441c ["INT_ADD", "register:40f0:8", ["const:5a441c:8", "const:4:8"]]
+ 005a441c ["CALL", null, ["callee:005a4878:8"]]
- 005a440c bytes 17010094
+ 005a441c bytes 17010094
- 005a4420 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a4420 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a4420 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a4420 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a4430 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a4430 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4430 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4430 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a4420 bytes 29812a91
+ 005a4430 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e670dca9abccfa38b96778555ce96fb9"></a>

### [`005a45cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md) → [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) FUN_005a45dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`005a4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md) [`005a48f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a48f4.md) [`0079d044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d044.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 3件 [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005a45e8",
      "incomplete_value": false,
      "site": "005a45ec",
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
      "definition_site": "005a45d8",
      "incomplete_value": false,
      "site": "005a45dc",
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
      "005a45e8",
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
      "005a45e8",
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

- 旧版 [`005a45dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md#insn-005a45dc) · [`005a45d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md#insn-005a45d4) · [`005a45d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a45cc.md#insn-005a45d8)
- 新版 [`005a45ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45ec) · [`005a45e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45e4) · [`005a45e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md#insn-005a45e8)

~~~diff
- 005a45dc ["INT_ADD", "register:40f0:8", ["const:5a45dc:8", "const:4:8"]]
- 005a45dc ["CALL", null, ["callee:0043bae8:8"]]
+ 005a45ec ["INT_ADD", "register:40f0:8", ["const:5a45ec:8", "const:4:8"]]
+ 005a45ec ["CALL", null, ["callee:0043bae8:8"]]
- 005a45dc bytes 3f5dfa97
+ 005a45ec bytes 3f5dfa97
- 005a45d4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005a45e4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005a45d4 bytes a0e8ff90
+ 005a45e4 bytes 80e8fff0
- 005a45d8 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005a45d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a45d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a45d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a45e8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005a45e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a45e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a45e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a45d8 bytes 006c0191
+ 005a45e8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-366666e203a14a817774215558310370"></a>

### [`005a47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md) → [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) FUN_005a47c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 19件 [`005a3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a3/005a3680.md) [`005a4600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4600.md) [`0079d3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079d3a8.md) [`0079da00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0079d/0079da00.md) [`007a0468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007a0/007a0468.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 19件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`0079d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d4c4.md) [`0079db1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079db1c.md) [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005a47d4",
      "incomplete_value": false,
      "site": "005a47d8",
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
      "definition_site": "005a47c4",
      "incomplete_value": false,
      "site": "005a47c8",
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
      "005a47d4",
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
      "005a47d4",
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

- 旧版 [`005a47c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md#insn-005a47c8) · [`005a47c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md#insn-005a47c0) · [`005a47c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a47b8.md#insn-005a47c4)
- 新版 [`005a47d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d8) · [`005a47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d0) · [`005a47d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md#insn-005a47d4)

~~~diff
- 005a47c8 ["INT_ADD", "register:40f0:8", ["const:5a47c8:8", "const:4:8"]]
- 005a47c8 ["CALL", null, ["callee:0043bae8:8"]]
+ 005a47d8 ["INT_ADD", "register:40f0:8", ["const:5a47d8:8", "const:4:8"]]
+ 005a47d8 ["CALL", null, ["callee:0043bae8:8"]]
- 005a47c8 bytes c45cfa97
+ 005a47d8 bytes c45cfa97
- 005a47c0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005a47d0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005a47c0 bytes a0e8ff90
+ 005a47d0 bytes 80e8fff0
- 005a47c4 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005a47c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a47c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a47c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a47d4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005a47d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a47d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a47d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a47c4 bytes 006c0191
+ 005a47d4 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8260538505162d4599d7af41c643572"></a>

### [`005a4c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4c7c.md) → [`005a4c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md) FUN_005a4c8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a3/005a3680.md) · 呼出先 3件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`005a4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4444.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) · 呼出先 3件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4d0c",
      "incomplete_value": false,
      "site": "005a4d0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4cfc",
      "incomplete_value": false,
      "site": "005a4cfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:880:8"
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
      "005a4cd0",
      "DATA",
      [
        "storage",
        "00c6f958",
        null,
        "undefined *"
      ]
    ],
    [
      "005a4d0c",
      "DATA",
      [
        "storage",
        "00c6f880",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a4cd0",
      "DATA",
      [
        "storage",
        "00c6fbe8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a4d0c",
      "DATA",
      [
        "storage",
        "00c6fb10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4c7c.md#insn-005a4ca4) · [`005a4cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4c7c.md#insn-005a4cb4) · [`005a4ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4c7c.md#insn-005a4ccc)
- 新版 [`005a4cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cb4) · [`005a4cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cc4) · [`005a4cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md#insn-005a4cdc)

~~~diff
- 005a4ca4 ["INT_ADD", "register:40f0:8", ["const:5a4ca4:8", "const:4:8"]]
- 005a4ca4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a4cb4 ["INT_ADD", "register:40f0:8", ["const:5a4cb4:8", "const:4:8"]]
+ 005a4cb4 ["CALL", null, ["callee:00c591c0:8"]]
- 005a4ca4 bytes a3d01a94
+ 005a4cb4 bytes 43d11a94
- 005a4cb4 ["COPY", "tmp:0:8", ["const:958:8"]]
- 005a4cb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4cb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4cb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4cc4 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 005a4cc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4cc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4cc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4cb4 bytes 08612591
+ 005a4cc4 bytes 08a12f91
- 005a4ccc ["INT_ADD", "register:40f0:8", ["const:5a4ccc:8", "const:4:8"]]
- 005a4ccc ["CALL", null, ["callee:0059bc4c:8"]]
+ 005a4cdc ["INT_ADD", "register:40f0:8", ["const:5a4cdc:8", "const:4:8"]]
+ 005a4cdc ["CALL", null, ["callee:0059bc4c:8"]]
- 005a4ccc bytes dcdbff97
+ 005a4cdc bytes dcdbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-760588473b4aa076f62505125e4ddebc"></a>

### [`005a4d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d5c.md) → [`005a4d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4d6c.md) FUN_005a4d6c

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
      "definition_site": "005a4d70",
      "incomplete_value": false,
      "site": "005a4d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4d60",
      "incomplete_value": false,
      "site": "005a4d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:958:8"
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
      "005a4d74",
      "DATA",
      [
        "storage",
        "00c6f958",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4d74",
      "DATA",
      [
        "storage",
        "00c6fbe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d5c.md#insn-005a4d60)
- 新版 [`005a4d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4d6c.md#insn-005a4d70)

~~~diff
- 005a4d60 ["COPY", "tmp:0:8", ["const:958:8"]]
- 005a4d60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4d60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4d60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4d70 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 005a4d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4d60 bytes 08612591
+ 005a4d70 bytes 08a12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32153d52990d601d50323c43a9c5e506"></a>

### [`005a4d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d9c.md) → [`005a4dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md) FUN_005a4dac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a4de0",
      "incomplete_value": false,
      "site": "005a4de4",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4dd0",
      "incomplete_value": false,
      "site": "005a4dd4",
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
            "const:aa0:8"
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
      "005a4de4",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a4de4",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d9c.md#insn-005a4dc4) · [`005a4dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d9c.md#insn-005a4dbc) · [`005a4dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4d9c.md#insn-005a4dd0)
- 新版 [`005a4dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4dd4) · [`005a4dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4dcc) · [`005a4de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md#insn-005a4de0)

~~~diff
- 005a4dc4 ["INT_ADD", "register:40f0:8", ["const:5a4dc4:8", "const:4:8"]]
- 005a4dc4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a4dd4 ["INT_ADD", "register:40f0:8", ["const:5a4dd4:8", "const:4:8"]]
+ 005a4dd4 ["CALL", null, ["callee:00c591e0:8"]]
- 005a4dc4 bytes 63d01a94
+ 005a4dd4 bytes 03d11a94
- 005a4dbc ["INT_ADD", "register:40f0:8", ["const:5a4dbc:8", "const:4:8"]]
- 005a4dbc ["CALL", null, ["callee:005a4878:8"]]
+ 005a4dcc ["INT_ADD", "register:40f0:8", ["const:5a4dcc:8", "const:4:8"]]
+ 005a4dcc ["CALL", null, ["callee:005a4878:8"]]
- 005a4dbc bytes abfeff97
+ 005a4dcc bytes abfeff97
- 005a4dd0 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a4dd0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a4dd0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a4dd0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a4de0 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a4de0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4de0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4de0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a4dd0 bytes 29812a91
+ 005a4de0 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0aaf7a0f2c3ad574e04e0d45c7856c5c"></a>

### [`005a4dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4dfc.md) → [`005a4e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e0c.md) FUN_005a4e0c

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
      "definition_site": "005a4e10",
      "incomplete_value": false,
      "site": "005a4e14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4e00",
      "incomplete_value": false,
      "site": "005a4e04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:9a8:8"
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
      "005a4e14",
      "DATA",
      [
        "storage",
        "00c6f9a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4e14",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4dfc.md#insn-005a4e00)
- 新版 [`005a4e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e0c.md#insn-005a4e10)

~~~diff
- 005a4e00 ["COPY", "tmp:0:8", ["const:9a8:8"]]
- 005a4e00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4e10 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 005a4e10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4e10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4e10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4e00 bytes 08a12691
+ 005a4e10 bytes 08e13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eae1e58236279b9feb6e96fafff0298f"></a>

### [`005a4e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e0c.md) → [`005a4e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md) FUN_005a4e1c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4e2c",
      "incomplete_value": true,
      "site": "005a4e34",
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
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a4e1c",
      "incomplete_value": true,
      "site": "005a4e24",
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
            "const:9a8:8"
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
      "005a4e34",
      "DATA",
      [
        "storage",
        "00c6f9a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a4e34",
      "DATA",
      [
        "storage",
        "00c6fc38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a4e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e0c.md#insn-005a4e1c) · [`005a4e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e0c.md#insn-005a4e28)
- 新版 [`005a4e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md#insn-005a4e2c) · [`005a4e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e1c.md#insn-005a4e38)

~~~diff
- 005a4e1c ["COPY", "tmp:0:8", ["const:9a8:8"]]
- 005a4e1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a4e1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a4e2c ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 005a4e2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4e2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a4e2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a4e1c bytes 08a12691
+ 005a4e2c bytes 08e13091
- 005a4e28 ["INT_ADD", "register:40f0:8", ["const:5a4e28:8", "const:4:8"]]
- 005a4e28 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a4e38 ["INT_ADD", "register:40f0:8", ["const:5a4e38:8", "const:4:8"]]
+ 005a4e38 ["CALL", null, ["callee:00c591d0:8"]]
- 005a4e28 bytes 46d01a94
+ 005a4e38 bytes e6d01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ed58e4753291bcf7a874117b698323c"></a>

### [`005a4e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e44.md) → [`005a4e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md) _INIT_49

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a4f10",
      "incomplete_value": true,
      "site": "005a4f2c",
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
                "register:4048:8"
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
      "definition_site": "005a4f00",
      "incomplete_value": true,
      "site": "005a4f1c",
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
                "register:4048:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a4e90",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a4eb4",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a4ed4",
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
      "005a4e90",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a4eb4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a4ed4",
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

- 旧版 [`005a4e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e44.md#insn-005a4e70) · [`005a4e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e44.md#insn-005a4e78) · [`005a4e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a4/005a4e44.md#insn-005a4e7c)
- 新版 [`005a4e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md#insn-005a4e80) · [`005a4e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4e54.md#insn-005a4e8c)

~~~diff
- 005a4e70 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 005a4e70 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a4e70 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a4e70 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a4e80 ["COPY", "tmp:0:8", ["const:a60:8"]]
+ 005a4e80 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a4e80 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a4e80 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a4e70 bytes 73821f91
+ 005a4e80 bytes 73822991
- 005a4e78 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a4e78 bytes a9e8ff90
- 005a4e7c ["COPY", "tmp:0:8", ["const:35:8"]]
- 005a4e7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a4e7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a4e7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a4e8c ["COPY", "tmp:0:8", ["const:fa1:8"]]
+ 005a4e8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4e8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a4e8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a4e7c bytes 29d50091
+ 005a4e8c bytes 29853e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb9986efa9f1af7f1e30e971e0d36124"></a>

### [`005a5378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5378.md) → [`005a5388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md) FUN_005a5388

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`007ae39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ae/007ae39c.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`007ae4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae4dc.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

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
      "definition_site": "005a53a4",
      "incomplete_value": false,
      "site": "005a53a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5394",
      "incomplete_value": false,
      "site": "005a5398",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:a18:8"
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
      "005a53a8",
      "DATA",
      [
        "storage",
        "00c6fa18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a53a8",
      "DATA",
      [
        "storage",
        "00c6fca8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a538c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5378.md#insn-005a538c) · [`005a5394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5378.md#insn-005a5394)
- 新版 [`005a539c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md#insn-005a539c) · [`005a53a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5388.md#insn-005a53a4)

~~~diff
- 005a538c ["INT_ADD", "register:40f0:8", ["const:5a538c:8", "const:4:8"]]
- 005a538c ["CALL", null, ["callee:0059bc78:8"]]
+ 005a539c ["INT_ADD", "register:40f0:8", ["const:5a539c:8", "const:4:8"]]
+ 005a539c ["CALL", null, ["callee:0059bc78:8"]]
- 005a538c bytes 37daff97
+ 005a539c bytes 37daff97
- 005a5394 ["COPY", "tmp:0:8", ["const:a18:8"]]
- 005a5394 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5394 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5394 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a53a4 ["COPY", "tmp:0:8", ["const:ca8:8"]]
+ 005a53a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a53a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a53a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5394 bytes 08612891
+ 005a53a4 bytes 08a13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab61179e48416d883fdfdbe0cc0bacf4"></a>

### [`005a53c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a53c4.md) → [`005a53d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md) FUN_005a53d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "005a53e0",
      "incomplete_value": true,
      "site": "005a53f0",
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
                "const:fe2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a53d0",
      "incomplete_value": true,
      "site": "005a53e0",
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
                "const:101:8"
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
      "005a53e0",
      "READ",
      [
        "storage",
        "002b5101",
        null,
        "string"
      ]
    ],
    [
      "005a53e8",
      "READ",
      [
        "storage",
        "002b510f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a53e0",
      "READ",
      [
        "storage",
        "002b4fe2",
        null,
        "string"
      ]
    ],
    [
      "005a53e8",
      "READ",
      [
        "storage",
        "002b4ff0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a53c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a53c4.md#insn-005a53c8) · [`005a53cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a53c4.md#insn-005a53cc)
- 新版 [`005a53d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md#insn-005a53d8) · [`005a53dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a53d4.md#insn-005a53dc)

~~~diff
- 005a53c8 ["COPY", "register:4050:8", ["const:2b5000:8"]]
+ 005a53d8 ["COPY", "register:4050:8", ["const:2b4000:8"]]
- 005a53c8 bytes 8ae8ff90
+ 005a53d8 bytes 6ae8fff0
- 005a53cc ["COPY", "tmp:0:8", ["const:101:8"]]
- 005a53cc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a53cc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a53cc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a53dc ["COPY", "tmp:0:8", ["const:fe2:8"]]
+ 005a53dc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a53dc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a53dc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a53cc bytes 4a050491
+ 005a53dc bytes 4a893f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-337b9a804ad514c27620974fe861d946"></a>

### [`005a54f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a54f0.md) → [`005a5500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md) FUN_005a5500

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a551c",
      "incomplete_value": false,
      "site": "005a5524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a550c",
      "incomplete_value": false,
      "site": "005a5514",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b20:8"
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
      "definition_site": "005a5534",
      "incomplete_value": false,
      "site": "005a5534",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5524",
      "incomplete_value": false,
      "site": "005a5524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "005a5524",
      "DATA",
      [
        "storage",
        "00c6fb20",
        null,
        "undefined *"
      ]
    ],
    [
      "005a5534",
      "DATA",
      [
        "storage",
        "00c6fa70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a5524",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a5534",
      "DATA",
      [
        "storage",
        "00c6fd00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a54f0.md#insn-005a5504) · [`005a550c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a54f0.md#insn-005a550c) · [`005a5518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a54f0.md#insn-005a5518)
- 新版 [`005a5514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md#insn-005a5514) · [`005a551c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5500.md#insn-005a551c)

~~~diff
- 005a5504 ["INT_ADD", "register:40f0:8", ["const:5a5504:8", "const:4:8"]]
- 005a5504 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a5514 ["INT_ADD", "register:40f0:8", ["const:5a5514:8", "const:4:8"]]
+ 005a5514 ["CALL", null, ["callee:00c591c0:8"]]
- 005a5504 bytes 8bce1a94
+ 005a5514 bytes 2bcf1a94
- 005a550c ["COPY", "tmp:0:8", ["const:b20:8"]]
- 005a550c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a550c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a550c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a551c ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 005a551c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a551c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a551c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a550c bytes 08812c91
+ 005a551c bytes 08c13691
- 005a5518 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005a5518 bytes 483600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35a3c14d3397ee7e9e61013fd375fbc0"></a>

### [`005a5538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5538.md) → [`005a5548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md) FUN_005a5548

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5574",
      "incomplete_value": false,
      "site": "005a5578",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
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
      "definition_site": "005a5564",
      "incomplete_value": false,
      "site": "005a5568",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a5578",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a5578",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5538.md#insn-005a5554) · [`005a555c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5538.md#insn-005a555c) · [`005a5574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5538.md#insn-005a5574)
- 新版 [`005a5564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a5564) · [`005a556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a556c) · [`005a5584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5548.md#insn-005a5584)

~~~diff
- 005a5554 ["INT_ADD", "register:40f0:8", ["const:5a5554:8", "const:4:8"]]
- 005a5554 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a5564 ["INT_ADD", "register:40f0:8", ["const:5a5564:8", "const:4:8"]]
+ 005a5564 ["CALL", null, ["callee:00c591e0:8"]]
- 005a5554 bytes 7fce1a94
+ 005a5564 bytes 1fcf1a94
- 005a555c ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005a555c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a555c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a555c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a556c ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005a556c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a556c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a556c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a555c bytes 08c12a91
+ 005a556c bytes 08013591
- 005a5574 ["INT_ADD", "register:40f0:8", ["const:5a5574:8", "const:4:8"]]
- 005a5574 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a5584 ["INT_ADD", "register:40f0:8", ["const:5a5584:8", "const:4:8"]]
+ 005a5584 ["CALL", null, ["callee:00c591e0:8"]]
- 005a5574 bytes 77ce1a94
+ 005a5584 bytes 17cf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08939ec459004b7b7de0a7f022184496"></a>

### [`005a559c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a559c.md) → [`005a55ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md) FUN_005a55ac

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
      "definition_site": "005a55d8",
      "incomplete_value": false,
      "site": "005a55dc",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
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
      "definition_site": "005a55c8",
      "incomplete_value": false,
      "site": "005a55cc",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a55dc",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a55dc",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a55b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a559c.md#insn-005a55b8) · [`005a55c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a559c.md#insn-005a55c0) · [`005a55d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a559c.md#insn-005a55d8)
- 新版 [`005a55c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55c8) · [`005a55d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55d0) · [`005a55e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a55ac.md#insn-005a55e8)

~~~diff
- 005a55b8 ["INT_ADD", "register:40f0:8", ["const:5a55b8:8", "const:4:8"]]
- 005a55b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a55c8 ["INT_ADD", "register:40f0:8", ["const:5a55c8:8", "const:4:8"]]
+ 005a55c8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a55b8 bytes 66ce1a94
+ 005a55c8 bytes 06cf1a94
- 005a55c0 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005a55c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a55c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a55c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a55d0 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005a55d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a55d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a55d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a55c0 bytes 08c12a91
+ 005a55d0 bytes 08013591
- 005a55d8 ["INT_ADD", "register:40f0:8", ["const:5a55d8:8", "const:4:8"]]
- 005a55d8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a55e8 ["INT_ADD", "register:40f0:8", ["const:5a55e8:8", "const:4:8"]]
+ 005a55e8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a55d8 bytes 5ece1a94
+ 005a55e8 bytes fece1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c03107cd5b710130cdc41e8b3f283188"></a>

### [`005a55fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a55fc.md) → [`005a560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md) FUN_005a560c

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
      "definition_site": "005a5614",
      "incomplete_value": false,
      "site": "005a5618",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5604",
      "incomplete_value": false,
      "site": "005a5608",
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
            "const:aa0:8"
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
      "005a5618",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a5618",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a55fc.md#insn-005a5604) · [`005a5628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a55fc.md#insn-005a5628)
- 新版 [`005a5614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md#insn-005a5614) · [`005a5638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a560c.md#insn-005a5638)

~~~diff
- 005a5604 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a5604 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5604 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5604 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a5614 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a5614 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5614 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5614 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5604 bytes 29812a91
+ 005a5614 bytes 29c13491
- 005a5628 ["INT_ADD", "register:40f0:8", ["const:5a5628:8", "const:4:8"]]
- 005a5628 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a5638 ["INT_ADD", "register:40f0:8", ["const:5a5638:8", "const:4:8"]]
+ 005a5638 ["CALL", null, ["callee:00c591e0:8"]]
- 005a5628 bytes 4ace1a94
+ 005a5638 bytes eace1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54ca93bd34740f9d0053e4f6efbdd9c1"></a>

### [`005a563c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a563c.md) → [`005a564c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md) FUN_005a564c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a51d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a51d4.md) · 呼出先 4件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005a51e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a51e4.md) · 呼出先 4件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5688",
      "incomplete_value": false,
      "site": "005a5690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5678",
      "incomplete_value": false,
      "site": "005a5680",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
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
      "definition_site": "005a56cc",
      "incomplete_value": false,
      "site": "005a56d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a56bc",
      "incomplete_value": false,
      "site": "005a56c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:9f8:8"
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
      "005a5690",
      "DATA",
      [
        "storage",
        "00c6fad0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a56d0",
      "DATA",
      [
        "storage",
        "00c6f9f8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a5690",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ],
    [
      "005a56d0",
      "DATA",
      [
        "storage",
        "00c6fc88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a563c.md#insn-005a5670) · [`005a56b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a563c.md#insn-005a56b0) · [`005a5678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a563c.md#insn-005a5678)
- 新版 [`005a5680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a5680) · [`005a56c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a56c0) · [`005a5688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a564c.md#insn-005a5688)

~~~diff
- 005a5670 ["INT_ADD", "register:40f0:8", ["const:5a5670:8", "const:4:8"]]
- 005a5670 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a5680 ["INT_ADD", "register:40f0:8", ["const:5a5680:8", "const:4:8"]]
+ 005a5680 ["CALL", null, ["callee:00c591c0:8"]]
- 005a5670 bytes 30ce1a94
+ 005a5680 bytes d0ce1a94
- 005a56b0 ["INT_ADD", "register:40f0:8", ["const:5a56b0:8", "const:4:8"]]
- 005a56b0 ["CALL", null, ["callee:0059bc4c:8"]]
+ 005a56c0 ["INT_ADD", "register:40f0:8", ["const:5a56c0:8", "const:4:8"]]
+ 005a56c0 ["CALL", null, ["callee:0059bc4c:8"]]
- 005a56b0 bytes 63d9ff97
+ 005a56c0 bytes 63d9ff97
- 005a5678 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005a5678 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5678 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5678 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a5688 ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 005a5688 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5688 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5688 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5678 bytes 08412b91
+ 005a5688 bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-395d3736a7b45cab15fb22f10e9951c3"></a>

### [`005a573c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a573c.md) → [`005a574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a574c.md) FUN_005a574c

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
      "definition_site": "005a5750",
      "incomplete_value": false,
      "site": "005a5754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5740",
      "incomplete_value": false,
      "site": "005a5744",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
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
      "005a5754",
      "DATA",
      [
        "storage",
        "00c6fad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a5754",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a573c.md#insn-005a5740)
- 新版 [`005a5750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a574c.md#insn-005a5750)

~~~diff
- 005a5740 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005a5740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a5750 ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 005a5750 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5750 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5750 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5740 bytes 08412b91
+ 005a5750 bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c72d8c51cb5a2d5ff8264b99b26c4ac"></a>

### [`005a574c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a574c.md) → [`005a575c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md) FUN_005a575c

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
      "definition_site": "005a576c",
      "incomplete_value": false,
      "site": "005a5774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a575c",
      "incomplete_value": false,
      "site": "005a5764",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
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
      "005a5774",
      "DATA",
      [
        "storage",
        "00c6fad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a5774",
      "DATA",
      [
        "storage",
        "00c6fd60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a575c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a574c.md#insn-005a575c) · [`005a5768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a574c.md#insn-005a5768)
- 新版 [`005a576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md#insn-005a576c) · [`005a5778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a575c.md#insn-005a5778)

~~~diff
- 005a575c ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 005a575c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a575c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a575c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a576c ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 005a576c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a576c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a576c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a575c bytes 08412b91
+ 005a576c bytes 08813591
- 005a5768 ["INT_ADD", "register:40f0:8", ["const:5a5768:8", "const:4:8"]]
- 005a5768 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a5778 ["INT_ADD", "register:40f0:8", ["const:5a5778:8", "const:4:8"]]
+ 005a5778 ["CALL", null, ["callee:00c591d0:8"]]
- 005a5768 bytes f6cd1a94
+ 005a5778 bytes 96ce1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e98b4d9a08a0fee9a5fb98eae44712f9"></a>

### [`005a577c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a577c.md) → [`005a578c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a578c.md) FUN_005a578c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a5794",
      "incomplete_value": false,
      "site": "005a5798",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5784",
      "incomplete_value": false,
      "site": "005a5788",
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
            "const:aa0:8"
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
      "005a5798",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a5798",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a577c.md#insn-005a5784)
- 新版 [`005a5794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a578c.md#insn-005a5794)

~~~diff
- 005a5784 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a5784 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5784 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5784 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a5794 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a5794 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5794 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5794 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5784 bytes 29812a91
+ 005a5794 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f9ebd7609e6ac0975c3f436d66b9a1a"></a>

### [`005a57a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57a0.md) → [`005a57b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57b0.md) FUN_005a57b0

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
      "definition_site": "005a57b4",
      "incomplete_value": false,
      "site": "005a57b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a57a4",
      "incomplete_value": false,
      "site": "005a57a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b20:8"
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
      "005a57b8",
      "DATA",
      [
        "storage",
        "00c6fb20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a57b8",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a57a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57a0.md#insn-005a57a4)
- 新版 [`005a57b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57b0.md#insn-005a57b4)

~~~diff
- 005a57a4 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 005a57a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a57a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a57a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a57b4 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 005a57b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a57b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a57b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a57a4 bytes 08812c91
+ 005a57b4 bytes 08c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ded9637a27cc666f4fe3bec8dababde"></a>

### [`005a57b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57b0.md) → [`005a57c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md) FUN_005a57c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a57d0",
      "incomplete_value": true,
      "site": "005a57d8",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a57c0",
      "incomplete_value": true,
      "site": "005a57c8",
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
            "const:b20:8"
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
      "005a57d8",
      "DATA",
      [
        "storage",
        "00c6fb20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a57d8",
      "DATA",
      [
        "storage",
        "00c6fdb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a57c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57b0.md#insn-005a57c0) · [`005a57cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57b0.md#insn-005a57cc)
- 新版 [`005a57d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md#insn-005a57d0) · [`005a57dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57c0.md#insn-005a57dc)

~~~diff
- 005a57c0 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 005a57c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a57c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a57c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a57d0 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 005a57d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a57d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a57d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a57c0 bytes 08812c91
+ 005a57d0 bytes 08c13691
- 005a57cc ["INT_ADD", "register:40f0:8", ["const:5a57cc:8", "const:4:8"]]
- 005a57cc ["CALL", null, ["callee:00c591d0:8"]]
+ 005a57dc ["INT_ADD", "register:40f0:8", ["const:5a57dc:8", "const:4:8"]]
+ 005a57dc ["CALL", null, ["callee:00c591d0:8"]]
- 005a57cc bytes ddcd1a94
+ 005a57dc bytes 7dce1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3c5ee6a408e1b9b3efa2cf413412e76"></a>

### [`005a57e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57e8.md) → [`005a57f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md) _INIT_50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5834",
      "incomplete_value": true,
      "site": "005a5850",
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
      "definition_site": "005a5824",
      "incomplete_value": true,
      "site": "005a5840",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a5a18",
      "incomplete_value": false,
      "site": "005a5a2c",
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
      "definition_site": "005a5a08",
      "incomplete_value": false,
      "site": "005a5a1c",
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
      "definition_site": "005a5a20",
      "incomplete_value": false,
      "site": "005a5a2c",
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
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5a10",
      "incomplete_value": false,
      "site": "005a5a1c",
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
            "const:7f8:8"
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
      "005a5834",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a5858",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a5878",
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
      "005a5834",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a5858",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a5878",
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

- 旧版 [`005a5a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57e8.md#insn-005a5a1c) · [`005a5814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57e8.md#insn-005a5814) · [`005a581c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a57e8.md#insn-005a581c)
- 新版 [`005a5a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md#insn-005a5a2c) · [`005a5824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a57f8.md#insn-005a5824)

~~~diff
- 005a5a1c ["INT_ADD", "register:40f0:8", ["const:5a5a1c:8", "const:4:8"]]
- 005a5a1c ["CALL", null, ["callee:00c59160:8"]]
+ 005a5a2c ["INT_ADD", "register:40f0:8", ["const:5a5a2c:8", "const:4:8"]]
+ 005a5a2c ["CALL", null, ["callee:00c59160:8"]]
- 005a5a1c bytes 2dcd1a94
+ 005a5a2c bytes cdcd1a94
- 005a5814 ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 005a5814 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a5814 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a5814 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a5824 ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 005a5824 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a5824 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a5824 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a5814 bytes 73e21f91
+ 005a5824 bytes 73e22991
- 005a581c ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a581c bytes 89e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e160c49c9bc1480159a2ed515747ce27"></a>

### [`005a5d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5d1c.md) → [`005a5d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md) FUN_005a5d2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`007ad7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ad/007ad7a0.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`007ad8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad8e0.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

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
      "definition_site": "005a5d48",
      "incomplete_value": false,
      "site": "005a5d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d38",
      "incomplete_value": false,
      "site": "005a5d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "005a5d4c",
      "DATA",
      [
        "storage",
        "00c6fb90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a5d4c",
      "DATA",
      [
        "storage",
        "00c6fe20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5d1c.md#insn-005a5d30) · [`005a5d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5d1c.md#insn-005a5d38)
- 新版 [`005a5d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md#insn-005a5d40) · [`005a5d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d2c.md#insn-005a5d48)

~~~diff
- 005a5d30 ["INT_ADD", "register:40f0:8", ["const:5a5d30:8", "const:4:8"]]
- 005a5d30 ["CALL", null, ["callee:0059bc78:8"]]
+ 005a5d40 ["INT_ADD", "register:40f0:8", ["const:5a5d40:8", "const:4:8"]]
+ 005a5d40 ["CALL", null, ["callee:0059bc78:8"]]
- 005a5d30 bytes ced7ff97
+ 005a5d40 bytes ced7ff97
- 005a5d38 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 005a5d38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5d38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5d38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a5d48 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 005a5d48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5d48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5d48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5d38 bytes 08412e91
+ 005a5d48 bytes 08813891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33a5dd46eb9a7c99068e561e813ef3ff"></a>

### [`005a5d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5d68.md) → [`005a5d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d78.md) FUN_005a5d78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5d94",
      "incomplete_value": true,
      "site": "005a5d94",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:6f8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d84",
      "incomplete_value": true,
      "site": "005a5d84",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:810:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005a5d98",
      "incomplete_value": true,
      "site": "005a5d98",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5d88",
      "incomplete_value": true,
      "site": "005a5d88",
      "value": [
        "LOAD",
        "8",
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
                "const:5:8"
              ]
            ]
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
      "005a5d84",
      "READ",
      [
        "storage",
        "002a5810",
        null,
        "string"
      ]
    ],
    [
      "005a5d8c",
      "READ",
      [
        "storage",
        "002a5815",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a5d84",
      "READ",
      [
        "storage",
        "002a56f8",
        null,
        "string"
      ]
    ],
    [
      "005a5d8c",
      "READ",
      [
        "storage",
        "002a56fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5d68.md#insn-005a5d70)
- 新版 [`005a5d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5d78.md#insn-005a5d80)

~~~diff
- 005a5d70 ["COPY", "tmp:0:8", ["const:810:8"]]
- 005a5d70 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a5d70 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a5d70 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a5d80 ["COPY", "tmp:0:8", ["const:6f8:8"]]
+ 005a5d80 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a5d80 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a5d80 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a5d70 bytes 4a412091
+ 005a5d80 bytes 4ae11b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-854dcc5bc7d9cf168ba498eef1bba56c"></a>

### [`005a5dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5dc0.md) → [`005a5dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md) FUN_005a5dd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451afc.md) [`0059c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059c/0059c2a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5e20",
      "incomplete_value": true,
      "site": "005a5e20",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5e10",
      "incomplete_value": true,
      "site": "005a5e10",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:c03:8"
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
      "005a5e0c",
      "READ",
      [
        "storage",
        "002afc03",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a5e0c",
      "READ",
      [
        "storage",
        "002afb78",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5dc0.md#insn-005a5e20) · [`005a5dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5dc0.md#insn-005a5dec) · [`005a5df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5dc0.md#insn-005a5df4)
- 新版 [`005a5e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5e30) · [`005a5dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5dfc) · [`005a5e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5dd0.md#insn-005a5e04)

~~~diff
- 005a5e20 ["INT_ADD", "register:40f0:8", ["const:5a5e20:8", "const:4:8"]]
- 005a5e20 ["CALL", null, ["callee:00451b0c:8"]]
+ 005a5e30 ["INT_ADD", "register:40f0:8", ["const:5a5e30:8", "const:4:8"]]
+ 005a5e30 ["CALL", null, ["callee:00451b0c:8"]]
- 005a5e20 bytes 37affa97
+ 005a5e30 bytes 37affa97
- 005a5dec ["INT_ADD", "register:40f0:8", ["const:5a5dec:8", "const:4:8"]]
- 005a5dec ["CALL", null, ["callee:0059c2b4:8"]]
+ 005a5dfc ["INT_ADD", "register:40f0:8", ["const:5a5dfc:8", "const:4:8"]]
+ 005a5dfc ["CALL", null, ["callee:0059c2b4:8"]]
- 005a5dec bytes 2ed9ff97
+ 005a5dfc bytes 2ed9ff97
- 005a5df4 ["COPY", "tmp:0:8", ["const:c03:8"]]
- 005a5df4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5df4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5df4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a5e04 ["COPY", "tmp:0:8", ["const:b78:8"]]
+ 005a5e04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5e04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5e04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5df4 bytes 290d3091
+ 005a5e04 bytes 29e12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a3cde08d5c1832994c239841a52b4a8"></a>

### [`005a5e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5e90.md) → [`005a5ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md) FUN_005a5ea0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a5ebc",
      "incomplete_value": false,
      "site": "005a5ec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5eac",
      "incomplete_value": false,
      "site": "005a5eb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c98:8"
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
      "definition_site": "005a5ed4",
      "incomplete_value": false,
      "site": "005a5ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5ec4",
      "incomplete_value": false,
      "site": "005a5ec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:be8:8"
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
      "005a5ec4",
      "DATA",
      [
        "storage",
        "00c6fc98",
        null,
        "undefined *"
      ]
    ],
    [
      "005a5ed4",
      "DATA",
      [
        "storage",
        "00c6fbe8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a5ec4",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ],
    [
      "005a5ed4",
      "DATA",
      [
        "storage",
        "00c6fe78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5e90.md#insn-005a5ea4) · [`005a5eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5e90.md#insn-005a5eac) · [`005a5ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5e90.md#insn-005a5ebc)
- 新版 [`005a5eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5eb4) · [`005a5ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5ebc) · [`005a5ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5ea0.md#insn-005a5ecc)

~~~diff
- 005a5ea4 ["INT_ADD", "register:40f0:8", ["const:5a5ea4:8", "const:4:8"]]
- 005a5ea4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a5eb4 ["INT_ADD", "register:40f0:8", ["const:5a5eb4:8", "const:4:8"]]
+ 005a5eb4 ["CALL", null, ["callee:00c591c0:8"]]
- 005a5ea4 bytes 23cc1a94
+ 005a5eb4 bytes c3cc1a94
- 005a5eac ["COPY", "tmp:0:8", ["const:c98:8"]]
- 005a5eac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5eac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5eac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a5ebc ["COPY", "tmp:0:8", ["const:f28:8"]]
+ 005a5ebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5ebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5ebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5eac bytes 08613291
+ 005a5ebc bytes 08a13c91
- 005a5ebc ["COPY", "tmp:0:8", ["const:be8:8"]]
- 005a5ebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a5ecc ["COPY", "tmp:0:8", ["const:e78:8"]]
+ 005a5ecc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5ecc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a5ecc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a5ebc bytes 08a12f91
+ 005a5ecc bytes 08e13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2400bb1145fa0bcc0713367175f6b23a"></a>

### [`005a5f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5f9c.md) → [`005a5fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md) FUN_005a5fac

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
      "definition_site": "005a5fb4",
      "incomplete_value": false,
      "site": "005a5fb8",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a5fa4",
      "incomplete_value": false,
      "site": "005a5fa8",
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
            "const:aa0:8"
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
      "005a5fb8",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a5fb8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a5fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5f9c.md#insn-005a5fa4) · [`005a5fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5f9c.md#insn-005a5fc8)
- 新版 [`005a5fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md#insn-005a5fb4) · [`005a5fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fac.md#insn-005a5fd8)

~~~diff
- 005a5fa4 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a5fa4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a5fa4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a5fa4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a5fb4 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a5fb4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5fb4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a5fb4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a5fa4 bytes 29812a91
+ 005a5fb4 bytes 29c13491
- 005a5fc8 ["INT_ADD", "register:40f0:8", ["const:5a5fc8:8", "const:4:8"]]
- 005a5fc8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a5fd8 ["INT_ADD", "register:40f0:8", ["const:5a5fd8:8", "const:4:8"]]
+ 005a5fd8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a5fc8 bytes e2cb1a94
+ 005a5fd8 bytes 82cc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90e9c877b90de6a766f51f0d2bffc488"></a>

### [`005a5fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5fdc.md) → [`005a5fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md) FUN_005a5fec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a5b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5b78.md) · 呼出先 4件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005a5b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5b88.md) · 呼出先 4件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.84% / 新版 91.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6028",
      "incomplete_value": false,
      "site": "005a6030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6018",
      "incomplete_value": false,
      "site": "005a6020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c48:8"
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
      "definition_site": "005a606c",
      "incomplete_value": false,
      "site": "005a6070",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a605c",
      "incomplete_value": false,
      "site": "005a6060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:b70:8"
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
      "005a6030",
      "DATA",
      [
        "storage",
        "00c6fc48",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6070",
      "DATA",
      [
        "storage",
        "00c6fb70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6030",
      "DATA",
      [
        "storage",
        "00c6fed8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6070",
      "DATA",
      [
        "storage",
        "00c6fe00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5fdc.md#insn-005a6010) · [`005a6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5fdc.md#insn-005a6050) · [`005a6018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a5/005a5fdc.md#insn-005a6018)
- 新版 [`005a6020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6020) · [`005a6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6060) · [`005a6028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a5/005a5fec.md#insn-005a6028)

~~~diff
- 005a6010 ["INT_ADD", "register:40f0:8", ["const:5a6010:8", "const:4:8"]]
- 005a6010 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a6020 ["INT_ADD", "register:40f0:8", ["const:5a6020:8", "const:4:8"]]
+ 005a6020 ["CALL", null, ["callee:00c591c0:8"]]
- 005a6010 bytes c8cb1a94
+ 005a6020 bytes 68cc1a94
- 005a6050 ["INT_ADD", "register:40f0:8", ["const:5a6050:8", "const:4:8"]]
- 005a6050 ["CALL", null, ["callee:0059bc4c:8"]]
+ 005a6060 ["INT_ADD", "register:40f0:8", ["const:5a6060:8", "const:4:8"]]
+ 005a6060 ["CALL", null, ["callee:0059bc4c:8"]]
- 005a6050 bytes fbd6ff97
+ 005a6060 bytes fbd6ff97
- 005a6018 ["COPY", "tmp:0:8", ["const:c48:8"]]
- 005a6018 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6018 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6018 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6028 ["COPY", "tmp:0:8", ["const:ed8:8"]]
+ 005a6028 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6028 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6028 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6018 bytes 08213191
+ 005a6028 bytes 08613b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6c365e11f3292b3a5088c4035348942"></a>

### [`005a60dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a60dc.md) → [`005a60ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a60ec.md) FUN_005a60ec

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
      "definition_site": "005a60f0",
      "incomplete_value": false,
      "site": "005a60f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a60e0",
      "incomplete_value": false,
      "site": "005a60e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c48:8"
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
      "005a60f4",
      "DATA",
      [
        "storage",
        "00c6fc48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a60f4",
      "DATA",
      [
        "storage",
        "00c6fed8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a60e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a60dc.md#insn-005a60e0)
- 新版 [`005a60f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a60ec.md#insn-005a60f0)

~~~diff
- 005a60e0 ["COPY", "tmp:0:8", ["const:c48:8"]]
- 005a60e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a60e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a60e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a60f0 ["COPY", "tmp:0:8", ["const:ed8:8"]]
+ 005a60f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a60f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a60f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a60e0 bytes 08213191
+ 005a60f0 bytes 08613b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f66060f06ac7a06214e2add7abb93a30"></a>

### [`005a611c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a611c.md) → [`005a612c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a612c.md) FUN_005a612c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a6134",
      "incomplete_value": false,
      "site": "005a6138",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6124",
      "incomplete_value": false,
      "site": "005a6128",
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
            "const:aa0:8"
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
      "005a6138",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6138",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a611c.md#insn-005a6124)
- 新版 [`005a6134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a612c.md#insn-005a6134)

~~~diff
- 005a6124 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a6124 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6124 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6124 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a6134 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a6134 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6134 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6134 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6124 bytes 29812a91
+ 005a6134 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-427855240669d4828ecac760b5c3ca85"></a>

### [`005a6140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6140.md) → [`005a6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6150.md) FUN_005a6150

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
      "definition_site": "005a6154",
      "incomplete_value": false,
      "site": "005a6158",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6144",
      "incomplete_value": false,
      "site": "005a6148",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c98:8"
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
      "005a6158",
      "DATA",
      [
        "storage",
        "00c6fc98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6158",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6140.md#insn-005a6144)
- 新版 [`005a6154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6150.md#insn-005a6154)

~~~diff
- 005a6144 ["COPY", "tmp:0:8", ["const:c98:8"]]
- 005a6144 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6144 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6144 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6154 ["COPY", "tmp:0:8", ["const:f28:8"]]
+ 005a6154 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6154 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6154 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6144 bytes 08613291
+ 005a6154 bytes 08a13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6765caecb6ee30f3c85e548aa0de2097"></a>

### [`005a6150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6150.md) → [`005a6160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md) FUN_005a6160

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
      "definition_site": "005a6170",
      "incomplete_value": false,
      "site": "005a6178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6160",
      "incomplete_value": false,
      "site": "005a6168",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:c98:8"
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
      "005a6178",
      "DATA",
      [
        "storage",
        "00c6fc98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6178",
      "DATA",
      [
        "storage",
        "00c6ff28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6150.md#insn-005a6160) · [`005a616c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6150.md#insn-005a616c)
- 新版 [`005a6170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md#insn-005a6170) · [`005a617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6160.md#insn-005a617c)

~~~diff
- 005a6160 ["COPY", "tmp:0:8", ["const:c98:8"]]
- 005a6160 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6160 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6160 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6170 ["COPY", "tmp:0:8", ["const:f28:8"]]
+ 005a6170 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6170 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6170 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6160 bytes 08613291
+ 005a6170 bytes 08a13c91
- 005a616c ["INT_ADD", "register:40f0:8", ["const:5a616c:8", "const:4:8"]]
- 005a616c ["CALL", null, ["callee:00c591d0:8"]]
+ 005a617c ["INT_ADD", "register:40f0:8", ["const:5a617c:8", "const:4:8"]]
+ 005a617c ["CALL", null, ["callee:00c591d0:8"]]
- 005a616c bytes 75cb1a94
+ 005a617c bytes 15cc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac6490bd770d49568a1b067c94f41ac0"></a>

### [`005a6188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6188.md) → [`005a6198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md) _INIT_51

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.57% / 新版 87.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a61f8",
      "incomplete_value": true,
      "site": "005a6214",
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
                "register:4050:8"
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
      "definition_site": "005a61e8",
      "incomplete_value": true,
      "site": "005a6204",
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
                "register:4050:8"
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
      "definition_site": "005a6218",
      "incomplete_value": true,
      "site": "005a6234",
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
      "definition_site": "005a6208",
      "incomplete_value": true,
      "site": "005a6224",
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
      "definition_site": "005a6238",
      "incomplete_value": true,
      "site": "005a6250",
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
      "definition_site": "005a6228",
      "incomplete_value": true,
      "site": "005a6240",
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
      "005a61d4",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a61f8",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a6218",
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
      "005a61d4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a61f8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a6218",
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

- 旧版 [`005a63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6188.md#insn-005a63bc) · [`005a61b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6188.md#insn-005a61b4) · [`005a61bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6188.md#insn-005a61bc)
- 新版 [`005a63cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md#insn-005a63cc) · [`005a61c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6198.md#insn-005a61c4)

~~~diff
- 005a63bc ["INT_ADD", "register:40f0:8", ["const:5a63bc:8", "const:4:8"]]
- 005a63bc ["CALL", null, ["callee:00c59160:8"]]
+ 005a63cc ["INT_ADD", "register:40f0:8", ["const:5a63cc:8", "const:4:8"]]
+ 005a63cc ["CALL", null, ["callee:00c59160:8"]]
- 005a63bc bytes c5ca1a94
+ 005a63cc bytes 65cb1a94
- 005a61b4 ["COPY", "tmp:0:8", ["const:810:8"]]
- 005a61b4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a61b4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a61b4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a61c4 ["COPY", "tmp:0:8", ["const:a90:8"]]
+ 005a61c4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a61c4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a61c4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a61b4 bytes 73422091
+ 005a61c4 bytes 73422a91
- 005a61bc ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a61bc bytes 89e8ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85cc8a8de5a0003542fa2bff306f54f8"></a>

### [`005a6518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6518.md) → [`005a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md) FUN_005a6528

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005a6a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6a6c.md) [`005a6df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6df0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a6a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md) [`005a6e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6e00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.55% / 新版 95.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6574",
      "incomplete_value": true,
      "site": "005a6574",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6564",
      "incomplete_value": true,
      "site": "005a6564",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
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
      "definition_site": "005a66b0",
      "incomplete_value": true,
      "site": "005a66b0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:b78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a66a0",
      "incomplete_value": true,
      "site": "005a66a0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:c03:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6734",
      "incomplete_value": true,
      "site": "005a6734",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:66a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6724",
      "incomplete_value": true,
      "site": "005a6724",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:782:8"
              ]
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
      "005a6558",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "005a66a0",
      "READ",
      [
        "storage",
        "002afc03",
        null,
        "string"
      ]
    ],
    [
      "005a6724",
      "READ",
      [
        "storage",
        "002a7782",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a6558",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a66a0",
      "READ",
      [
        "storage",
        "002afb78",
        null,
        "string"
      ]
    ],
    [
      "005a6724",
      "READ",
      [
        "storage",
        "002a766a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6518.md#insn-005a6574) · [`005a66b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6518.md#insn-005a66b0) · [`005a68f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6518.md#insn-005a68f8)
- 新版 [`005a6584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a6584) · [`005a66c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a66c0) · [`005a6908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md#insn-005a6908)

~~~diff
- 005a6574 ["INT_ADD", "register:40f0:8", ["const:5a6574:8", "const:4:8"]]
- 005a6574 ["CALL", null, ["callee:004413fc:8"]]
+ 005a6584 ["INT_ADD", "register:40f0:8", ["const:5a6584:8", "const:4:8"]]
+ 005a6584 ["CALL", null, ["callee:004413fc:8"]]
- 005a6574 bytes 9e6bfa97
+ 005a6584 bytes 9e6bfa97
- 005a66b0 ["INT_ADD", "register:40f0:8", ["const:5a66b0:8", "const:4:8"]]
- 005a66b0 ["CALL", null, ["callee:004413fc:8"]]
+ 005a66c0 ["INT_ADD", "register:40f0:8", ["const:5a66c0:8", "const:4:8"]]
+ 005a66c0 ["CALL", null, ["callee:004413fc:8"]]
- 005a66b0 bytes 4f6bfa97
+ 005a66c0 bytes 4f6bfa97
- 005a68f8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6908 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a68f8 bytes 483600b0
+ 005a6908 bytes 483600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88a721395d4c71d6d70bbe7c15c888ba"></a>

### [`005a6a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6a6c.md) → [`005a6a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md) FUN_005a6a7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005a6518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6518.md) · 呼出先 3件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005a6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6528.md) · 呼出先 3件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6b20",
      "incomplete_value": true,
      "site": "005a6b20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:48f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6b10",
      "incomplete_value": true,
      "site": "005a6b10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:51a:8"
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
      "005a6b0c",
      "READ",
      [
        "storage",
        "002a451a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a6b0c",
      "READ",
      [
        "storage",
        "002a448f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6a6c.md#insn-005a6b20) · [`005a6abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6a6c.md#insn-005a6abc) · [`005a6ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6a6c.md#insn-005a6ad8)
- 新版 [`005a6b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6b30) · [`005a6acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6acc) · [`005a6ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6a7c.md#insn-005a6ae8)

~~~diff
- 005a6b20 ["INT_ADD", "register:40f0:8", ["const:5a6b20:8", "const:4:8"]]
- 005a6b20 ["CALL", null, ["callee:004413fc:8"]]
+ 005a6b30 ["INT_ADD", "register:40f0:8", ["const:5a6b30:8", "const:4:8"]]
+ 005a6b30 ["CALL", null, ["callee:004413fc:8"]]
- 005a6b20 bytes 336afa97
+ 005a6b30 bytes 336afa97
- 005a6abc ["INT_ADD", "register:40f0:8", ["const:5a6abc:8", "const:4:8"]]
- 005a6abc ["CALL", null, ["callee:004413fc:8"]]
+ 005a6acc ["INT_ADD", "register:40f0:8", ["const:5a6acc:8", "const:4:8"]]
+ 005a6acc ["CALL", null, ["callee:004413fc:8"]]
- 005a6abc bytes 4c6afa97
+ 005a6acc bytes 4c6afa97
- 005a6ad8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a6ad8 ["INT_ADD", "register:40f0:8", ["const:5a6ad8:8", "const:4:8"]]
- 005a6ad8 ["CALLIND", null, ["register:0:8"]]
+ 005a6ae8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a6ae8 ["INT_ADD", "register:40f0:8", ["const:5a6ae8:8", "const:4:8"]]
+ 005a6ae8 ["CALLIND", null, ["register:0:8"]]
- 005a6ad8 bytes 00013fd6
+ 005a6ae8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-922660e57cb238f0e5b5888a9a70360f"></a>

### [`005a6c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c28.md) → [`005a6c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md) FUN_005a6c38

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6c54",
      "incomplete_value": false,
      "site": "005a6c5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6c44",
      "incomplete_value": false,
      "site": "005a6c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "definition_site": "005a6c6c",
      "incomplete_value": false,
      "site": "005a6c6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6c5c",
      "incomplete_value": false,
      "site": "005a6c5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:d08:8"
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
      "005a6c5c",
      "DATA",
      [
        "storage",
        "00c6fe10",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6c6c",
      "DATA",
      [
        "storage",
        "00c6fd08",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a6c5c",
      "DATA",
      [
        "storage",
        "00c700a0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a6c6c",
      "DATA",
      [
        "storage",
        "00c6ff98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c28.md#insn-005a6c3c) · [`005a6c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c28.md#insn-005a6c40) · [`005a6c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c28.md#insn-005a6c44)
- 新版 [`005a6c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c4c) · [`005a6c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c50) · [`005a6c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c38.md#insn-005a6c54)

~~~diff
- 005a6c3c ["INT_ADD", "register:40f0:8", ["const:5a6c3c:8", "const:4:8"]]
- 005a6c3c ["CALL", null, ["callee:00c591c0:8"]]
+ 005a6c4c ["INT_ADD", "register:40f0:8", ["const:5a6c4c:8", "const:4:8"]]
+ 005a6c4c ["CALL", null, ["callee:00c591c0:8"]]
- 005a6c3c bytes bdc81a94
+ 005a6c4c bytes 5dc91a94
- 005a6c40 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6c50 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a6c40 bytes 483600b0
+ 005a6c50 bytes 483600d0
- 005a6c44 ["COPY", "tmp:0:8", ["const:e10:8"]]
- 005a6c44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6c44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6c44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6c54 ["COPY", "tmp:0:8", ["const:a0:8"]]
+ 005a6c54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6c54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6c54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6c44 bytes 08413891
+ 005a6c54 bytes 08810291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65b52120864d7eb3d4334087c6a3b228"></a>

### [`005a6c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c70.md) → [`005a6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md) FUN_005a6c80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6c9c",
      "incomplete_value": true,
      "site": "005a6ca0",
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
      "definition_site": "005a6c8c",
      "incomplete_value": true,
      "site": "005a6c90",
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
      "005a6c94",
      "READ",
      [
        "storage",
        "00c9c3c0",
        null,
        "pointer"
      ]
    ],
    [
      "005a6ca0",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6c94",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a6ca0",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c70.md#insn-005a6c84) · [`005a6c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c70.md#insn-005a6c9c) · [`005a6cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6c70.md#insn-005a6cac)
- 新版 [`005a6c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6c94) · [`005a6cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6cac) · [`005a6cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6c80.md#insn-005a6cbc)

~~~diff
- 005a6c84 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3c0:8"]]
- 005a6c84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a6c94 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
+ 005a6c94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005a6c84 bytes 08e141f9
+ 005a6c94 bytes 082943f9
- 005a6c9c ["INT_ADD", "register:40f0:8", ["const:5a6c9c:8", "const:4:8"]]
- 005a6c9c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6cac ["INT_ADD", "register:40f0:8", ["const:5a6cac:8", "const:4:8"]]
+ 005a6cac ["CALL", null, ["callee:00c591e0:8"]]
- 005a6c9c bytes adc81a94
+ 005a6cac bytes 4dc91a94
- 005a6cac ["INT_ADD", "register:40f0:8", ["const:5a6cac:8", "const:4:8"]]
- 005a6cac ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6cbc ["INT_ADD", "register:40f0:8", ["const:5a6cbc:8", "const:4:8"]]
+ 005a6cbc ["CALL", null, ["callee:00c591e0:8"]]
- 005a6cac bytes a9c81a94
+ 005a6cbc bytes 49c91a94
~~~


<a id="compare-5fb86ef1de63b02a6d86433bfa72a67a"></a>

### [`005a6cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6cc0.md) → [`005a6cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md) FUN_005a6cd0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a6cf8",
      "incomplete_value": false,
      "site": "005a6cfc",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6ce8",
      "incomplete_value": false,
      "site": "005a6cec",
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
            "const:aa0:8"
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
      "005a6cfc",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6cfc",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6cc0.md#insn-005a6cdc) · [`005a6ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6cc0.md#insn-005a6ce8)
- 新版 [`005a6cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md#insn-005a6cec) · [`005a6cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6cd0.md#insn-005a6cf8)

~~~diff
- 005a6cdc ["INT_ADD", "register:40f0:8", ["const:5a6cdc:8", "const:4:8"]]
- 005a6cdc ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6cec ["INT_ADD", "register:40f0:8", ["const:5a6cec:8", "const:4:8"]]
+ 005a6cec ["CALL", null, ["callee:00c591e0:8"]]
- 005a6cdc bytes 9dc81a94
+ 005a6cec bytes 3dc91a94
- 005a6ce8 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a6ce8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6ce8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6ce8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a6cf8 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a6cf8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6cf8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6cf8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6ce8 bytes 29812a91
+ 005a6cf8 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01d4db3da946b96ae1e76305f2259429"></a>

### [`005a6d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d10.md) → [`005a6d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md) FUN_005a6d20

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6d48",
      "incomplete_value": false,
      "site": "005a6d4c",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d38",
      "incomplete_value": false,
      "site": "005a6d3c",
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
            "const:aa0:8"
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
      "005a6d4c",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6d4c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d10.md#insn-005a6d2c) · [`005a6d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d10.md#insn-005a6d38) · [`005a6d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d10.md#insn-005a6d48)
- 新版 [`005a6d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d3c) · [`005a6d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d48) · [`005a6d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d20.md#insn-005a6d58)

~~~diff
- 005a6d2c ["INT_ADD", "register:40f0:8", ["const:5a6d2c:8", "const:4:8"]]
- 005a6d2c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6d3c ["INT_ADD", "register:40f0:8", ["const:5a6d3c:8", "const:4:8"]]
+ 005a6d3c ["CALL", null, ["callee:00c591e0:8"]]
- 005a6d2c bytes 89c81a94
+ 005a6d3c bytes 29c91a94
- 005a6d38 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a6d38 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6d38 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6d38 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a6d48 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a6d48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6d48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6d48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6d38 bytes 29812a91
+ 005a6d48 bytes 29c13491
- 005a6d48 ["INT_ADD", "register:40f0:8", ["const:5a6d48:8", "const:4:8"]]
- 005a6d48 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6d58 ["INT_ADD", "register:40f0:8", ["const:5a6d58:8", "const:4:8"]]
+ 005a6d58 ["CALL", null, ["callee:00c591e0:8"]]
- 005a6d48 bytes 82c81a94
+ 005a6d58 bytes 22c91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-118134a25f41e263ced519153544bfc3"></a>

### [`005a6d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d5c.md) → [`005a6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md) FUN_005a6d6c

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
      "definition_site": "005a6d70",
      "incomplete_value": false,
      "site": "005a6d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d60",
      "incomplete_value": false,
      "site": "005a6d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "005a6d74",
      "DATA",
      [
        "storage",
        "00c6fdc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6d74",
      "DATA",
      [
        "storage",
        "00c70050",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d5c.md#insn-005a6d5c) · [`005a6d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d5c.md#insn-005a6d60)
- 新版 [`005a6d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md#insn-005a6d6c) · [`005a6d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d6c.md#insn-005a6d70)

~~~diff
- 005a6d5c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6d6c ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a6d5c bytes 483600b0
+ 005a6d6c bytes 483600d0
- 005a6d60 ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 005a6d60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6d70 ["COPY", "tmp:0:8", ["const:50:8"]]
+ 005a6d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6d60 bytes 08013791
+ 005a6d70 bytes 08410191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-882814288f8c66a79b1d4c4ee49420ea"></a>

### [`005a6d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d6c.md) → [`005a6d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md) FUN_005a6d7c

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
      "definition_site": "005a6d8c",
      "incomplete_value": false,
      "site": "005a6d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6d7c",
      "incomplete_value": false,
      "site": "005a6d84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "005a6d94",
      "DATA",
      [
        "storage",
        "00c6fdc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a6d94",
      "DATA",
      [
        "storage",
        "00c70050",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d6c.md#insn-005a6d78) · [`005a6d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d6c.md#insn-005a6d7c) · [`005a6d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d6c.md#insn-005a6d88)
- 新版 [`005a6d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d88) · [`005a6d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d8c) · [`005a6d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6d7c.md#insn-005a6d98)

~~~diff
- 005a6d78 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a6d88 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a6d78 bytes 483600b0
+ 005a6d88 bytes 483600d0
- 005a6d7c ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 005a6d7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a6d7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a6d8c ["COPY", "tmp:0:8", ["const:50:8"]]
+ 005a6d8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6d8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a6d8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a6d7c bytes 08013791
+ 005a6d8c bytes 08410191
- 005a6d88 ["INT_ADD", "register:40f0:8", ["const:5a6d88:8", "const:4:8"]]
- 005a6d88 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a6d98 ["INT_ADD", "register:40f0:8", ["const:5a6d98:8", "const:4:8"]]
+ 005a6d98 ["CALL", null, ["callee:00c591d0:8"]]
- 005a6d88 bytes 6ec81a94
+ 005a6d98 bytes 0ec91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f70e4fd53372ec5b1e8be6c027f0c4e9"></a>

### [`005a6d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d9c.md) → [`005a6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md) FUN_005a6dac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005a6dd4",
      "incomplete_value": false,
      "site": "005a6dd8",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a6dc4",
      "incomplete_value": false,
      "site": "005a6dc8",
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
            "const:aa0:8"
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
      "005a6dd8",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a6dd8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a6db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d9c.md#insn-005a6db8) · [`005a6dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6d9c.md#insn-005a6dc4)
- 新版 [`005a6dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md#insn-005a6dc8) · [`005a6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6dac.md#insn-005a6dd4)

~~~diff
- 005a6db8 ["INT_ADD", "register:40f0:8", ["const:5a6db8:8", "const:4:8"]]
- 005a6db8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a6dc8 ["INT_ADD", "register:40f0:8", ["const:5a6dc8:8", "const:4:8"]]
+ 005a6dc8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a6db8 bytes 66c81a94
+ 005a6dc8 bytes 06c91a94
- 005a6dc4 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a6dc4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a6dc4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a6dc4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a6dd4 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a6dd4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6dd4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a6dd4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a6dc4 bytes 29812a91
+ 005a6dd4 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5db7cb04be42d5a0232cedb0f1bd551d"></a>

### [`005a6f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6f6c.md) → [`005a6f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md) _INIT_52

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.27% / 新版 89.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a6fdc",
      "incomplete_value": true,
      "site": "005a6ff8",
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
      "definition_site": "005a6fcc",
      "incomplete_value": true,
      "site": "005a6fe8",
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
      "definition_site": "005a6ffc",
      "incomplete_value": true,
      "site": "005a7018",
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
      "definition_site": "005a6fec",
      "incomplete_value": true,
      "site": "005a7008",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a719c",
      "incomplete_value": false,
      "site": "005a71b0",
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
      "definition_site": "005a718c",
      "incomplete_value": false,
      "site": "005a71a0",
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
      "005a6fb8",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a6fdc",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a6ffc",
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
      "005a6fb8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a6fdc",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a6ffc",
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

- 旧版 [`005a71a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6f6c.md#insn-005a71a0) · [`005a6f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6f6c.md#insn-005a6f98) · [`005a6fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a6/005a6f6c.md#insn-005a6fa0)
- 新版 [`005a71b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md#insn-005a71b0) · [`005a6fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a6/005a6f7c.md#insn-005a6fa8)

~~~diff
- 005a71a0 ["INT_ADD", "register:40f0:8", ["const:5a71a0:8", "const:4:8"]]
- 005a71a0 ["CALL", null, ["callee:00c59160:8"]]
+ 005a71b0 ["INT_ADD", "register:40f0:8", ["const:5a71b0:8", "const:4:8"]]
+ 005a71b0 ["CALL", null, ["callee:00c59160:8"]]
- 005a71a0 bytes 4cc71a94
+ 005a71b0 bytes ecc71a94
- 005a6f98 ["COPY", "tmp:0:8", ["const:828:8"]]
- 005a6f98 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a6f98 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a6f98 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a6fa8 ["COPY", "tmp:0:8", ["const:aa8:8"]]
+ 005a6fa8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a6fa8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a6fa8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a6f98 bytes 73a22091
+ 005a6fa8 bytes 73a22a91
- 005a6fa0 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a6fa0 bytes 89e8ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-673b0aef5b60ab187aaf480aae233d92"></a>

### [`005a72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md) → [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) FUN_005a730c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005a7e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md) [`005a80a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.03% / 新版 99.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7360",
      "incomplete_value": true,
      "site": "005a7360",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7350",
      "incomplete_value": true,
      "site": "005a7350",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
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
      "005a7344",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a7344",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md#insn-005a7360) · [`005a7328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md#insn-005a7328) · [`005a737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md#insn-005a737c)
- 新版 [`005a7370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a7370) · [`005a7338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a7338) · [`005a738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md#insn-005a738c)

~~~diff
- 005a7360 ["INT_ADD", "register:40f0:8", ["const:5a7360:8", "const:4:8"]]
- 005a7360 ["CALL", null, ["callee:004413fc:8"]]
+ 005a7370 ["INT_ADD", "register:40f0:8", ["const:5a7370:8", "const:4:8"]]
+ 005a7370 ["CALL", null, ["callee:004413fc:8"]]
- 005a7360 bytes 2368fa97
+ 005a7370 bytes 2368fa97
- 005a7328 ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 005a7328 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a7328 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a7328 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a7338 ["COPY", "tmp:0:8", ["const:195:8"]]
+ 005a7338 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a7338 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a7338 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a7328 bytes 4ad10a91
+ 005a7338 bytes 4a550691
- 005a737c ["COPY", "register:0:8", ["register:4040:8"]]
- 005a737c ["INT_ADD", "register:40f0:8", ["const:5a737c:8", "const:4:8"]]
- 005a737c ["CALLIND", null, ["register:0:8"]]
+ 005a738c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a738c ["INT_ADD", "register:40f0:8", ["const:5a738c:8", "const:4:8"]]
+ 005a738c ["CALLIND", null, ["register:0:8"]]
- 005a737c bytes 00013fd6
+ 005a738c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be34c9693b8b2db5e90b74d504a16ccc"></a>

### [`005a7a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a44.md) → [`005a7a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md) FUN_005a7a54

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7a70",
      "incomplete_value": false,
      "site": "005a7a78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7a60",
      "incomplete_value": false,
      "site": "005a7a68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "definition_site": "005a7a88",
      "incomplete_value": false,
      "site": "005a7a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7a78",
      "incomplete_value": false,
      "site": "005a7a78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ed8:8"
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
      "005a7a78",
      "DATA",
      [
        "storage",
        "00c6ff88",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7a88",
      "DATA",
      [
        "storage",
        "00c6fed8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a7a78",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ],
    [
      "005a7a88",
      "DATA",
      [
        "storage",
        "00c70168",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a44.md#insn-005a7a58) · [`005a7a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a44.md#insn-005a7a5c) · [`005a7a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a44.md#insn-005a7a60)
- 新版 [`005a7a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a68) · [`005a7a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a6c) · [`005a7a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a54.md#insn-005a7a70)

~~~diff
- 005a7a58 ["INT_ADD", "register:40f0:8", ["const:5a7a58:8", "const:4:8"]]
- 005a7a58 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a7a68 ["INT_ADD", "register:40f0:8", ["const:5a7a68:8", "const:4:8"]]
+ 005a7a68 ["CALL", null, ["callee:00c591c0:8"]]
- 005a7a58 bytes 36c51a94
+ 005a7a68 bytes d6c51a94
- 005a7a5c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a7a6c ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a7a5c bytes 48360090
+ 005a7a6c bytes 483600b0
- 005a7a60 ["COPY", "tmp:0:8", ["const:f88:8"]]
- 005a7a60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a7a60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a7a60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a7a70 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a7a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a7a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a7a60 bytes 08213e91
+ 005a7a70 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d6d651e2b61375a8421fca28a7c6899"></a>

### [`005a7a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a8c.md) → [`005a7a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md) FUN_005a7a9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7ab8",
      "incomplete_value": true,
      "site": "005a7abc",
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
      "definition_site": "005a7aa8",
      "incomplete_value": true,
      "site": "005a7aac",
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
      "005a7ab0",
      "READ",
      [
        "storage",
        "00c9c3c0",
        null,
        "pointer"
      ]
    ],
    [
      "005a7abc",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a7ab0",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a7abc",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a8c.md#insn-005a7aa0) · [`005a7ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a8c.md#insn-005a7ab8) · [`005a7ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7a8c.md#insn-005a7ac8)
- 新版 [`005a7ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7ab0) · [`005a7ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7ac8) · [`005a7ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7a9c.md#insn-005a7ad8)

~~~diff
- 005a7aa0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3c0:8"]]
- 005a7aa0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a7ab0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
+ 005a7ab0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005a7aa0 bytes 08e141f9
+ 005a7ab0 bytes 082943f9
- 005a7ab8 ["INT_ADD", "register:40f0:8", ["const:5a7ab8:8", "const:4:8"]]
- 005a7ab8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7ac8 ["INT_ADD", "register:40f0:8", ["const:5a7ac8:8", "const:4:8"]]
+ 005a7ac8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7ab8 bytes 26c51a94
+ 005a7ac8 bytes c6c51a94
- 005a7ac8 ["INT_ADD", "register:40f0:8", ["const:5a7ac8:8", "const:4:8"]]
- 005a7ac8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7ad8 ["INT_ADD", "register:40f0:8", ["const:5a7ad8:8", "const:4:8"]]
+ 005a7ad8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7ac8 bytes 22c51a94
+ 005a7ad8 bytes c2c51a94
~~~


<a id="compare-e44ece699ed4fc37252584e8e4bb0b05"></a>

### [`005a7b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7b70.md) → [`005a7b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md) FUN_005a7b80

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a7be4",
      "incomplete_value": false,
      "site": "005a7be8",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a7bd4",
      "incomplete_value": false,
      "site": "005a7bd8",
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
            "const:aa0:8"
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
      "005a7be8",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a7be8",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a7bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7b70.md#insn-005a7bc8) · [`005a7bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7b70.md#insn-005a7bb8) · [`005a7bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7b70.md#insn-005a7bd4)
- 新版 [`005a7bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7bd8) · [`005a7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7bc8) · [`005a7be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7b80.md#insn-005a7be4)

~~~diff
- 005a7bc8 ["INT_ADD", "register:40f0:8", ["const:5a7bc8:8", "const:4:8"]]
- 005a7bc8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7bd8 ["INT_ADD", "register:40f0:8", ["const:5a7bd8:8", "const:4:8"]]
+ 005a7bd8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7bc8 bytes e2c41a94
+ 005a7bd8 bytes 82c51a94
- 005a7bb8 ["INT_ADD", "register:40f0:8", ["const:5a7bb8:8", "const:4:8"]]
- 005a7bb8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a7bc8 ["INT_ADD", "register:40f0:8", ["const:5a7bc8:8", "const:4:8"]]
+ 005a7bc8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a7bb8 bytes e6c41a94
+ 005a7bc8 bytes 86c51a94
- 005a7bd4 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a7bd4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a7bd4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a7bd4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a7be4 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a7be4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a7be4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a7be4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a7bd4 bytes 29812a91
+ 005a7be4 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a71ca0521df109e2b7e3fb9cc3b148e"></a>

### [`005a7de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md) → [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) FUN_005a7df0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005a7bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md) [`005a7e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7e48.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 2件 [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005a7dfc",
      "incomplete_value": false,
      "site": "005a7e00",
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
      "definition_site": "005a7dec",
      "incomplete_value": false,
      "site": "005a7df0",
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
      "005a7dfc",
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
      "005a7dfc",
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

- 旧版 [`005a7df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md#insn-005a7df0) · [`005a7de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md#insn-005a7de8) · [`005a7dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7de0.md#insn-005a7dec)
- 新版 [`005a7e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7e00) · [`005a7df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7df8) · [`005a7dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md#insn-005a7dfc)

~~~diff
- 005a7df0 ["INT_ADD", "register:40f0:8", ["const:5a7df0:8", "const:4:8"]]
- 005a7df0 ["CALL", null, ["callee:0043bae8:8"]]
+ 005a7e00 ["INT_ADD", "register:40f0:8", ["const:5a7e00:8", "const:4:8"]]
+ 005a7e00 ["CALL", null, ["callee:0043bae8:8"]]
- 005a7df0 bytes 3a4ffa97
+ 005a7e00 bytes 3a4ffa97
- 005a7de8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005a7df8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005a7de8 bytes 80e8ffb0
+ 005a7df8 bytes 80e8ff90
- 005a7dec ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005a7dec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005a7dec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005a7dec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005a7dfc ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005a7dfc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005a7dfc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005a7dfc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005a7dec bytes 006c0191
+ 005a7dfc bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c109e8726709f9aa084525f29cfeaa3"></a>

### [`005a80a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md) → [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) FUN_005a80b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005a72fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a72fc.md) · 呼出先 3件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`005a7bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) · 呼出先 3件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8124",
      "incomplete_value": false,
      "site": "005a8124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8114",
      "incomplete_value": false,
      "site": "005a8114",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:e60:8"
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
      "005a8100",
      "DATA",
      [
        "storage",
        "00c6ff38",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8124",
      "DATA",
      [
        "storage",
        "00c6fe60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8100",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8124",
      "DATA",
      [
        "storage",
        "00c700f0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md#insn-005a8104) · [`005a8124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md#insn-005a8124) · [`005a80d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a80a4.md#insn-005a80d0)
- 新版 [`005a8114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a8114) · [`005a8134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a8134) · [`005a80e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md#insn-005a80e0)

~~~diff
- 005a8104 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8114 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a8104 bytes 283600f0
+ 005a8114 bytes 48360090
- 005a8124 ["INT_ADD", "register:40f0:8", ["const:5a8124:8", "const:4:8"]]
- 005a8124 ["CALL", null, ["callee:005a7c0c:8"]]
+ 005a8134 ["INT_ADD", "register:40f0:8", ["const:5a8134:8", "const:4:8"]]
+ 005a8134 ["CALL", null, ["callee:005a7c0c:8"]]
- 005a8124 bytes b6feff97
+ 005a8134 bytes b6feff97
- 005a80d0 ["INT_ADD", "register:40f0:8", ["const:5a80d0:8", "const:4:8"]]
- 005a80d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a80e0 ["INT_ADD", "register:40f0:8", ["const:5a80e0:8", "const:4:8"]]
+ 005a80e0 ["CALL", null, ["callee:00c591c0:8"]]
- 005a80d0 bytes 98c31a94
+ 005a80e0 bytes 38c41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0479be6d063d9ab659f91c79c5f4bc7e"></a>

### [`005a8184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8184.md) → [`005a8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md) FUN_005a8194

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8198",
      "incomplete_value": true,
      "site": "005a819c",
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
            "const:1c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8188",
      "incomplete_value": true,
      "site": "005a818c",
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
            "const:f38:8"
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
      "005a819c",
      "DATA",
      [
        "storage",
        "00c6ff38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a819c",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8184.md#insn-005a8184) · [`005a8188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8184.md#insn-005a8188)
- 新版 [`005a8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md#insn-005a8194) · [`005a8198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8194.md#insn-005a8198)

~~~diff
- 005a8184 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8194 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a8184 bytes 283600f0
+ 005a8194 bytes 48360090
- 005a8188 ["COPY", "tmp:0:8", ["const:f38:8"]]
- 005a8188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8198 ["COPY", "tmp:0:8", ["const:1c8:8"]]
+ 005a8198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8188 bytes 08e13c91
+ 005a8198 bytes 08210791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37a0c354f287f6e0470fd06ef128dba5"></a>

### [`005a8194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8194.md) → [`005a81a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md) FUN_005a81a4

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
      "definition_site": "005a81b4",
      "incomplete_value": false,
      "site": "005a81bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a81a4",
      "incomplete_value": false,
      "site": "005a81ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:f38:8"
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
      "005a81bc",
      "DATA",
      [
        "storage",
        "00c6ff38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a81bc",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a81a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8194.md#insn-005a81a0) · [`005a81a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8194.md#insn-005a81a4) · [`005a81b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8194.md#insn-005a81b0)
- 新版 [`005a81b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81b0) · [`005a81b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81b4) · [`005a81c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81a4.md#insn-005a81c0)

~~~diff
- 005a81a0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a81b0 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a81a0 bytes 283600f0
+ 005a81b0 bytes 48360090
- 005a81a4 ["COPY", "tmp:0:8", ["const:f38:8"]]
- 005a81a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a81a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a81a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a81b4 ["COPY", "tmp:0:8", ["const:1c8:8"]]
+ 005a81b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a81b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a81b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a81a4 bytes 08e13c91
+ 005a81b4 bytes 08210791
- 005a81b0 ["INT_ADD", "register:40f0:8", ["const:5a81b0:8", "const:4:8"]]
- 005a81b0 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a81c0 ["INT_ADD", "register:40f0:8", ["const:5a81c0:8", "const:4:8"]]
+ 005a81c0 ["CALL", null, ["callee:00c591d0:8"]]
- 005a81b0 bytes 64c31a94
+ 005a81c0 bytes 04c41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-255dca3eccbad388afa75cada99b8dfa"></a>

### [`005a81c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a81c4.md) → [`005a81d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md) FUN_005a81d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8238",
      "incomplete_value": false,
      "site": "005a823c",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8228",
      "incomplete_value": false,
      "site": "005a822c",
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
            "const:aa0:8"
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
      "005a823c",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a823c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a821c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a81c4.md#insn-005a821c) · [`005a820c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a81c4.md#insn-005a820c) · [`005a8228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a81c4.md#insn-005a8228)
- 新版 [`005a822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a822c) · [`005a821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a821c) · [`005a8238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a81d4.md#insn-005a8238)

~~~diff
- 005a821c ["INT_ADD", "register:40f0:8", ["const:5a821c:8", "const:4:8"]]
- 005a821c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a822c ["INT_ADD", "register:40f0:8", ["const:5a822c:8", "const:4:8"]]
+ 005a822c ["CALL", null, ["callee:00c591e0:8"]]
- 005a821c bytes 4dc31a94
+ 005a822c bytes edc31a94
- 005a820c ["INT_ADD", "register:40f0:8", ["const:5a820c:8", "const:4:8"]]
- 005a820c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a821c ["INT_ADD", "register:40f0:8", ["const:5a821c:8", "const:4:8"]]
+ 005a821c ["CALL", null, ["callee:00c591e0:8"]]
- 005a820c bytes 51c31a94
+ 005a821c bytes f1c31a94
- 005a8228 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a8228 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a8228 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a8228 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8238 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a8238 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8238 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8238 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a8228 bytes 29812a91
+ 005a8238 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abeb869dd2499881da135e924c043595"></a>

### [`005a825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a825c.md) → [`005a826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md) FUN_005a826c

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
      "definition_site": "005a8270",
      "incomplete_value": false,
      "site": "005a8274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8260",
      "incomplete_value": false,
      "site": "005a8264",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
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
      "005a8274",
      "DATA",
      [
        "storage",
        "00c6ff88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8274",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a825c.md#insn-005a825c) · [`005a8260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a825c.md#insn-005a8260)
- 新版 [`005a826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md#insn-005a826c) · [`005a8270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a826c.md#insn-005a8270)

~~~diff
- 005a825c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a826c ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a825c bytes 283600f0
+ 005a826c bytes 48360090
- 005a8260 ["COPY", "tmp:0:8", ["const:f88:8"]]
- 005a8260 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8260 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8260 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8270 ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a8270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8260 bytes 08213e91
+ 005a8270 bytes 08610891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43372a33ea9f8bcb90353c4099fd1ab6"></a>

### [`005a826c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a826c.md) → [`005a827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md) FUN_005a827c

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
      "definition_site": "005a828c",
      "incomplete_value": false,
      "site": "005a8294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a827c",
      "incomplete_value": false,
      "site": "005a8284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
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
      "005a8294",
      "DATA",
      [
        "storage",
        "00c6ff88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8294",
      "DATA",
      [
        "storage",
        "00c70218",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a826c.md#insn-005a8278) · [`005a827c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a826c.md#insn-005a827c) · [`005a8288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a826c.md#insn-005a8288)
- 新版 [`005a8288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a8288) · [`005a828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a828c) · [`005a8298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a827c.md#insn-005a8298)

~~~diff
- 005a8278 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8288 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a8278 bytes 283600f0
+ 005a8288 bytes 48360090
- 005a827c ["COPY", "tmp:0:8", ["const:f88:8"]]
- 005a827c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a827c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a827c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a828c ["COPY", "tmp:0:8", ["const:218:8"]]
+ 005a828c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a828c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a828c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a827c bytes 08213e91
+ 005a828c bytes 08610891
- 005a8288 ["INT_ADD", "register:40f0:8", ["const:5a8288:8", "const:4:8"]]
- 005a8288 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a8298 ["INT_ADD", "register:40f0:8", ["const:5a8298:8", "const:4:8"]]
+ 005a8298 ["CALL", null, ["callee:00c591d0:8"]]
- 005a8288 bytes 2ec31a94
+ 005a8298 bytes cec31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4d56b081e3e28752d18ddae279b435b"></a>

### [`005a82a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a82a4.md) → [`005a82b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md) _INIT_53

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.01% / 新版 87.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a82f0",
      "incomplete_value": true,
      "site": "005a830c",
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
      "definition_site": "005a82e0",
      "incomplete_value": true,
      "site": "005a82fc",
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
      "definition_site": "005a8334",
      "incomplete_value": true,
      "site": "005a8350",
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
      "definition_site": "005a8324",
      "incomplete_value": true,
      "site": "005a8340",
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
      "definition_site": "005a8354",
      "incomplete_value": true,
      "site": "005a836c",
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
      "definition_site": "005a8344",
      "incomplete_value": true,
      "site": "005a835c",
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
      "005a82f0",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a8314",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a8334",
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
      "005a82f0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a8314",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a8334",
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

- 旧版 [`005a84d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a82a4.md#insn-005a84d8) · [`005a82d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a82a4.md#insn-005a82d0) · [`005a82d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a82a4.md#insn-005a82d8)
- 新版 [`005a84e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md#insn-005a84e8) · [`005a82e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a82b4.md#insn-005a82e0)

~~~diff
- 005a84d8 ["INT_ADD", "register:40f0:8", ["const:5a84d8:8", "const:4:8"]]
- 005a84d8 ["CALL", null, ["callee:00c59160:8"]]
+ 005a84e8 ["INT_ADD", "register:40f0:8", ["const:5a84e8:8", "const:4:8"]]
+ 005a84e8 ["CALL", null, ["callee:00c59160:8"]]
- 005a84d8 bytes 7ec21a94
+ 005a84e8 bytes 1ec31a94
- 005a82d0 ["COPY", "tmp:0:8", ["const:840:8"]]
- 005a82d0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a82d0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a82d0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a82e0 ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 005a82e0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a82e0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a82e0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a82d0 bytes 73022191
+ 005a82e0 bytes 73022b91
- 005a82d8 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a82d8 bytes 89e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09647d74d72ab71ecd17e9580e504d45"></a>

### [`005a8634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8634.md) → [`005a8644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md) FUN_005a8644

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.82% / 新版 96.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8848",
      "incomplete_value": false,
      "site": "005a8854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8838",
      "incomplete_value": false,
      "site": "005a8844",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a886c",
      "incomplete_value": false,
      "site": "005a8874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a885c",
      "incomplete_value": false,
      "site": "005a8864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a8674",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "005a8854",
      "DATA",
      [
        "storage",
        "00c700b0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8874",
      "DATA",
      [
        "storage",
        "00c6ffd8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8674",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a8854",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8874",
      "DATA",
      [
        "storage",
        "00c70268",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8634.md#insn-005a8854) · [`005a8658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8634.md#insn-005a8658) · [`005a8690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8634.md#insn-005a8690)
- 新版 [`005a8864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a8864) · [`005a8668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a8668) · [`005a86a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8644.md#insn-005a86a0)

~~~diff
- 005a8854 ["INT_ADD", "register:40f0:8", ["const:5a8854:8", "const:4:8"]]
- 005a8854 ["CALL", null, ["callee:0059bc4c:8"]]
+ 005a8864 ["INT_ADD", "register:40f0:8", ["const:5a8864:8", "const:4:8"]]
+ 005a8864 ["CALL", null, ["callee:0059bc4c:8"]]
- 005a8854 bytes faccff97
+ 005a8864 bytes faccff97
- 005a8658 ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 005a8658 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 005a8658 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 005a8658 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a8668 ["COPY", "tmp:0:8", ["const:195:8"]]
+ 005a8668 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a8668 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a8668 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 005a8658 bytes 4ad10a91
+ 005a8668 bytes 4a550691
- 005a8690 ["INT_ADD", "register:40f0:8", ["const:5a8690:8", "const:4:8"]]
- 005a8690 ["CALL", null, ["callee:004413fc:8"]]
+ 005a86a0 ["INT_ADD", "register:40f0:8", ["const:5a86a0:8", "const:4:8"]]
+ 005a86a0 ["CALL", null, ["callee:004413fc:8"]]
- 005a8690 bytes 5763fa97
+ 005a86a0 bytes 5763fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45d2adeb5b6eda86615a406caab60f4e"></a>

### [`005a8928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8928.md) → [`005a8938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md) FUN_005a8938

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009a67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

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
      "definition_site": "005a895c",
      "incomplete_value": false,
      "site": "005a8960",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:288:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a894c",
      "incomplete_value": false,
      "site": "005a8950",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:ff8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a8960",
      "DATA",
      [
        "storage",
        "00c6fff8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8960",
      "DATA",
      [
        "storage",
        "00c70288",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8928.md#insn-005a8944) · [`005a8948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8928.md#insn-005a8948) · [`005a894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8928.md#insn-005a894c)
- 新版 [`005a8954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a8954) · [`005a8958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a8958) · [`005a895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md#insn-005a895c)

~~~diff
- 005a8944 ["INT_ADD", "register:40f0:8", ["const:5a8944:8", "const:4:8"]]
- 005a8944 ["CALL", null, ["callee:0059bc78:8"]]
+ 005a8954 ["INT_ADD", "register:40f0:8", ["const:5a8954:8", "const:4:8"]]
+ 005a8954 ["CALL", null, ["callee:0059bc78:8"]]
- 005a8944 bytes c9ccff97
+ 005a8954 bytes c9ccff97
- 005a8948 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a8958 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a8948 bytes 283600f0
+ 005a8958 bytes 48360090
- 005a894c ["COPY", "tmp:0:8", ["const:ff8:8"]]
- 005a894c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a894c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a894c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a895c ["COPY", "tmp:0:8", ["const:288:8"]]
+ 005a895c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a895c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a895c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a894c bytes 08e13f91
+ 005a895c bytes 08210a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e5d5a0d2d960b4286a5d0abf696bc61"></a>

### [`005a896c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a896c.md) → [`005a897c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md) FUN_005a897c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.96% / 新版 97.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a89d8",
      "incomplete_value": false,
      "site": "005a89e0",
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
            "const:783:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a89c8",
      "incomplete_value": false,
      "site": "005a89d0",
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
            "const:826:8"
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
      "005a89d8",
      "PARAM",
      [
        "storage",
        "002bc826",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a89d8",
      "PARAM",
      [
        "storage",
        "002bc783",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a89d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a896c.md#insn-005a89d0) · [`005a8994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a896c.md#insn-005a8994) · [`005a89a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a896c.md#insn-005a89a8)
- 新版 [`005a89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89e0) · [`005a89a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89a4) · [`005a89b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89b8)

~~~diff
- 005a89d0 ["INT_ADD", "register:40f0:8", ["const:5a89d0:8", "const:4:8"]]
- 005a89d0 ["CALL", null, ["callee:00c592a0:8"]]
+ 005a89e0 ["INT_ADD", "register:40f0:8", ["const:5a89e0:8", "const:4:8"]]
+ 005a89e0 ["CALL", null, ["callee:00c592a0:8"]]
- 005a89d0 bytes 90c11a94
+ 005a89e0 bytes 30c21a94
- 005a8994 ["INT_ADD", "register:40f0:8", ["const:5a8994:8", "const:4:8"]]
- 005a8994 ["CALL", null, ["callee:00c59500:8"]]
+ 005a89a4 ["INT_ADD", "register:40f0:8", ["const:5a89a4:8", "const:4:8"]]
+ 005a89a4 ["CALL", null, ["callee:00c59500:8"]]
- 005a8994 bytes 37c21a94
+ 005a89a4 bytes d7c21a94
- 005a89a8 ["INT_ADD", "register:40f0:8", ["const:5a89a8:8", "const:4:8"]]
- 005a89a8 ["CALL", null, ["callee:00c59290:8"]]
+ 005a89b8 ["INT_ADD", "register:40f0:8", ["const:5a89b8:8", "const:4:8"]]
+ 005a89b8 ["CALL", null, ["callee:00c59290:8"]]
- 005a89a8 bytes 96c11a94
+ 005a89b8 bytes 36c21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8db46d84fef1a4967405f09949d5f0d9"></a>

### [`005a8b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8b78.md) → [`005a8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md) FUN_005a8b88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8ba4",
      "incomplete_value": false,
      "site": "005a8bac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8b94",
      "incomplete_value": false,
      "site": "005a8b9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8bbc",
      "incomplete_value": true,
      "site": "005a8bbc",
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
            "const:2e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8bac",
      "incomplete_value": true,
      "site": "005a8bac",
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
            "const:50:8"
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
      "005a8bac",
      "DATA",
      [
        "storage",
        "00c70100",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8bbc",
      "DATA",
      [
        "storage",
        "00c70050",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a8bac",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ],
    [
      "005a8bbc",
      "DATA",
      [
        "storage",
        "00c702e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8b78.md#insn-005a8b8c) · [`005a8b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8b78.md#insn-005a8b94) · [`005a8ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8b78.md#insn-005a8ba0)
- 新版 [`005a8b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md#insn-005a8b9c) · [`005a8ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md#insn-005a8ba4)

~~~diff
- 005a8b8c ["INT_ADD", "register:40f0:8", ["const:5a8b8c:8", "const:4:8"]]
- 005a8b8c ["CALL", null, ["callee:00c591c0:8"]]
+ 005a8b9c ["INT_ADD", "register:40f0:8", ["const:5a8b9c:8", "const:4:8"]]
+ 005a8b9c ["CALL", null, ["callee:00c591c0:8"]]
- 005a8b8c bytes e9c01a94
+ 005a8b9c bytes 89c11a94
- 005a8b94 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005a8b94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8b94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8b94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8ba4 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005a8ba4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8ba4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8ba4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8b94 bytes 08010491
+ 005a8ba4 bytes 08410e91
- 005a8ba0 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005a8ba0 bytes 48360090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b793326ed26ff428638efdc33fb86cb8"></a>

### [`005a8c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c10.md) → [`005a8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md) FUN_005a8c20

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
      "definition_site": "005a8c28",
      "incomplete_value": false,
      "site": "005a8c2c",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c18",
      "incomplete_value": false,
      "site": "005a8c1c",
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
            "const:aa0:8"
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
      "005a8c2c",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8c2c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c10.md#insn-005a8c18) · [`005a8c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c10.md#insn-005a8c3c)
- 新版 [`005a8c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md#insn-005a8c28) · [`005a8c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md#insn-005a8c4c)

~~~diff
- 005a8c18 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a8c18 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c18 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c18 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8c28 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a8c28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8c28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8c28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a8c18 bytes 29812a91
+ 005a8c28 bytes 29c13491
- 005a8c3c ["INT_ADD", "register:40f0:8", ["const:5a8c3c:8", "const:4:8"]]
- 005a8c3c ["CALL", null, ["callee:00c591e0:8"]]
+ 005a8c4c ["INT_ADD", "register:40f0:8", ["const:5a8c4c:8", "const:4:8"]]
+ 005a8c4c ["CALL", null, ["callee:00c591e0:8"]]
- 005a8c3c bytes c5c01a94
+ 005a8c4c bytes 65c11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-930015331c735ccf8085e6e23b519e6c"></a>

### [`005a8c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c50.md) → [`005a8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c60.md) FUN_005a8c60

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
      "definition_site": "005a8c64",
      "incomplete_value": false,
      "site": "005a8c68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c54",
      "incomplete_value": false,
      "site": "005a8c58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "005a8c68",
      "DATA",
      [
        "storage",
        "00c700b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8c68",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c50.md#insn-005a8c54)
- 新版 [`005a8c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c60.md#insn-005a8c64)

~~~diff
- 005a8c54 ["COPY", "tmp:0:8", ["const:b0:8"]]
- 005a8c54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8c64 ["COPY", "tmp:0:8", ["const:340:8"]]
+ 005a8c64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8c64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8c64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8c54 bytes 08c10291
+ 005a8c64 bytes 08010d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f13a7e335fdad4c5b47273dbf7874a0"></a>

### [`005a8c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c60.md) → [`005a8c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md) FUN_005a8c70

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
      "definition_site": "005a8c80",
      "incomplete_value": false,
      "site": "005a8c88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c70",
      "incomplete_value": false,
      "site": "005a8c78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "005a8c88",
      "DATA",
      [
        "storage",
        "00c700b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8c88",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c60.md#insn-005a8c70) · [`005a8c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c60.md#insn-005a8c7c)
- 新版 [`005a8c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md#insn-005a8c80) · [`005a8c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md#insn-005a8c8c)

~~~diff
- 005a8c70 ["COPY", "tmp:0:8", ["const:b0:8"]]
- 005a8c70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8c80 ["COPY", "tmp:0:8", ["const:340:8"]]
+ 005a8c80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8c80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8c80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8c70 bytes 08c10291
+ 005a8c80 bytes 08010d91
- 005a8c7c ["INT_ADD", "register:40f0:8", ["const:5a8c7c:8", "const:4:8"]]
- 005a8c7c ["CALL", null, ["callee:00c591d0:8"]]
+ 005a8c8c ["INT_ADD", "register:40f0:8", ["const:5a8c8c:8", "const:4:8"]]
+ 005a8c8c ["CALL", null, ["callee:00c591d0:8"]]
- 005a8c7c bytes b1c01a94
+ 005a8c8c bytes 51c11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-928f3bfc26ec4cda2b85bb55c5c1949e"></a>

### [`005a8c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c90.md) → [`005a8ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8ca0.md) FUN_005a8ca0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8ca8",
      "incomplete_value": true,
      "site": "005a8cac",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c98",
      "incomplete_value": true,
      "site": "005a8c9c",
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
            "const:aa0:8"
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
      "005a8cac",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a8cac",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8c90.md#insn-005a8c98)
- 新版 [`005a8ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8ca0.md#insn-005a8ca8)

~~~diff
- 005a8c98 ["COPY", "tmp:0:8", ["const:aa0:8"]]
- 005a8c98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a8ca8 ["COPY", "tmp:0:8", ["const:d30:8"]]
+ 005a8ca8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8ca8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a8ca8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a8c98 bytes 29812a91
+ 005a8ca8 bytes 29c13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3f4c9bfd3285c726802d5f7b8522c7d"></a>

### [`005a8cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cb4.md) → [`005a8cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cc4.md) FUN_005a8cc4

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
      "definition_site": "005a8cc8",
      "incomplete_value": false,
      "site": "005a8ccc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8cb8",
      "incomplete_value": false,
      "site": "005a8cbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:100:8"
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
      "005a8ccc",
      "DATA",
      [
        "storage",
        "00c70100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8ccc",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cb4.md#insn-005a8cb8)
- 新版 [`005a8cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cc4.md#insn-005a8cc8)

~~~diff
- 005a8cb8 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005a8cb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8cc8 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005a8cc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8cc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8cc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8cb8 bytes 08010491
+ 005a8cc8 bytes 08410e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4919bbdd7a5401178d6960985d2b010e"></a>

### [`005a8cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cc4.md) → [`005a8cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md) FUN_005a8cd4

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
      "definition_site": "005a8ce4",
      "incomplete_value": false,
      "site": "005a8cec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8cd4",
      "incomplete_value": false,
      "site": "005a8cdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:100:8"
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
      "005a8cec",
      "DATA",
      [
        "storage",
        "00c70100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a8cec",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cc4.md#insn-005a8cd4) · [`005a8ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cc4.md#insn-005a8ce0)
- 新版 [`005a8ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md#insn-005a8ce4) · [`005a8cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md#insn-005a8cf0)

~~~diff
- 005a8cd4 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005a8cd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a8ce4 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005a8ce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8ce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a8ce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8cd4 bytes 08010491
+ 005a8ce4 bytes 08410e91
- 005a8ce0 ["INT_ADD", "register:40f0:8", ["const:5a8ce0:8", "const:4:8"]]
- 005a8ce0 ["CALL", null, ["callee:00c591d0:8"]]
+ 005a8cf0 ["INT_ADD", "register:40f0:8", ["const:5a8cf0:8", "const:4:8"]]
+ 005a8cf0 ["CALL", null, ["callee:00c591d0:8"]]
- 005a8ce0 bytes 98c01a94
+ 005a8cf0 bytes 38c11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e0ccbf0780d53355d330184670be688"></a>

### [`005a8cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cfc.md) → [`005a8d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md) _INIT_54

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.40% / 新版 90.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a8dc8",
      "incomplete_value": true,
      "site": "005a8de4",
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
      "definition_site": "005a8db8",
      "incomplete_value": true,
      "site": "005a8dd4",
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
      "definition_site": "005a8f2c",
      "incomplete_value": false,
      "site": "005a8f40",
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
      "definition_site": "005a8f1c",
      "incomplete_value": false,
      "site": "005a8f30",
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
      "definition_site": "005a8f34",
      "incomplete_value": false,
      "site": "005a8f40",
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
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8f24",
      "incomplete_value": false,
      "site": "005a8f30",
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
            "const:858:8"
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
      "005a8d48",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005a8d6c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005a8d8c",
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
      "005a8d48",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a8d6c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a8d8c",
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

- 旧版 [`005a8f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cfc.md#insn-005a8f30) · [`005a8d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cfc.md#insn-005a8d28) · [`005a8d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8cfc.md#insn-005a8d30)
- 新版 [`005a8f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md#insn-005a8f40) · [`005a8d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md#insn-005a8d38)

~~~diff
- 005a8f30 ["INT_ADD", "register:40f0:8", ["const:5a8f30:8", "const:4:8"]]
- 005a8f30 ["CALL", null, ["callee:00c59160:8"]]
+ 005a8f40 ["INT_ADD", "register:40f0:8", ["const:5a8f40:8", "const:4:8"]]
+ 005a8f40 ["CALL", null, ["callee:00c59160:8"]]
- 005a8f30 bytes e8bf1a94
+ 005a8f40 bytes 88c01a94
- 005a8d28 ["COPY", "tmp:0:8", ["const:858:8"]]
- 005a8d28 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a8d28 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a8d28 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a8d38 ["COPY", "tmp:0:8", ["const:ad8:8"]]
+ 005a8d38 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a8d38 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a8d38 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a8d28 bytes 73622191
+ 005a8d38 bytes 73622b91
- 005a8d30 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005a8d30 bytes 89e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47ac4af26fa8f724370cc3b326106e58"></a>

### [`005a9218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md) → [`005a9228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md) FUN_005a9228

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005a908c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a908c.md) [`005aa574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa574.md) [`009b4134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a909c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a909c.md) [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.33% / 新版 96.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9284",
      "incomplete_value": true,
      "site": "005a9284",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9274",
      "incomplete_value": true,
      "site": "005a9274",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a949c",
      "incomplete_value": true,
      "site": "005a949c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e4b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a948c",
      "incomplete_value": true,
      "site": "005a948c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 51,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9590",
      "incomplete_value": true,
      "site": "005a95a0",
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
                "const:cee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9580",
      "incomplete_value": true,
      "site": "005a9590",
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
                "const:d79:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a9274",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "005a9408",
      "READ",
      [
        "storage",
        "002a6917",
        null,
        "string"
      ]
    ],
    [
      "005a948c",
      "READ",
      [
        "storage",
        "002a9ed6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a9274",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a9408",
      "READ",
      [
        "storage",
        "002a67ff",
        null,
        "string"
      ]
    ],
    [
      "005a948c",
      "READ",
      [
        "storage",
        "002a9e4b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md#insn-005a9260) · [`005a9280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md#insn-005a9280) · [`005a929c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md#insn-005a929c)
- 新版 [`005a9270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a9270) · [`005a9290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a9290) · [`005a92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a92ac)

~~~diff
- 005a9260 ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 005a9260 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a9260 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a9260 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a9270 ["COPY", "tmp:0:8", ["const:195:8"]]
+ 005a9270 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9270 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9270 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a9260 bytes 29d10a91
+ 005a9270 bytes 29550691
- 005a9280 ["INT_ADD", "register:40f0:8", ["const:5a9280:8", "const:4:8"]]
- 005a9280 ["CALL", null, ["callee:004413fc:8"]]
+ 005a9290 ["INT_ADD", "register:40f0:8", ["const:5a9290:8", "const:4:8"]]
+ 005a9290 ["CALL", null, ["callee:004413fc:8"]]
- 005a9280 bytes 5b60fa97
+ 005a9290 bytes 5b60fa97
- 005a929c ["COPY", "register:0:8", ["register:4040:8"]]
- 005a929c ["INT_ADD", "register:40f0:8", ["const:5a929c:8", "const:4:8"]]
- 005a929c ["CALLIND", null, ["register:0:8"]]
+ 005a92ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a92ac ["INT_ADD", "register:40f0:8", ["const:5a92ac:8", "const:4:8"]]
+ 005a92ac ["CALLIND", null, ["register:0:8"]]
- 005a929c bytes 00013fd6
+ 005a92ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dd70016e6f5ff588103d218ddc5e4dd"></a>

### [`005a9b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9b50.md) → [`005a9b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md) FUN_005a9b60

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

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
      "definition_site": "005a9b84",
      "incomplete_value": false,
      "site": "005a9b8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:400:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9b74",
      "incomplete_value": false,
      "site": "005a9b7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:170:8"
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
      "005a9b8c",
      "DATA",
      [
        "storage",
        "00c70170",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a9b8c",
      "DATA",
      [
        "storage",
        "00c70400",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9b50.md#insn-005a9b6c) · [`005a9b74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9b50.md#insn-005a9b74)
- 新版 [`005a9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md#insn-005a9b7c) · [`005a9b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md#insn-005a9b84)

~~~diff
- 005a9b6c ["INT_ADD", "register:40f0:8", ["const:5a9b6c:8", "const:4:8"]]
- 005a9b6c ["CALL", null, ["callee:0059bc78:8"]]
+ 005a9b7c ["INT_ADD", "register:40f0:8", ["const:5a9b7c:8", "const:4:8"]]
+ 005a9b7c ["CALL", null, ["callee:0059bc78:8"]]
- 005a9b6c bytes 3fc8ff97
+ 005a9b7c bytes 3fc8ff97
- 005a9b74 ["COPY", "tmp:0:8", ["const:170:8"]]
- 005a9b74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9b74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9b74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9b84 ["COPY", "tmp:0:8", ["const:400:8"]]
+ 005a9b84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9b84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9b84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9b74 bytes 08c10591
+ 005a9b84 bytes 08011091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d84b4caa89ec5dac6120aae2bac3fe66"></a>

### [`005a9bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9bac.md) → [`005a9bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md) FUN_005a9bbc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005a9bf4",
      "incomplete_value": false,
      "site": "005a9c00",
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
            "const:d76:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9be4",
      "incomplete_value": false,
      "site": "005a9bf0",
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
            "const:e01:8"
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
      "definition_site": "005a9c20",
      "incomplete_value": true,
      "site": "005a9c28",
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
            "const:706:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9c10",
      "incomplete_value": true,
      "site": "005a9c18",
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
            "const:81e:8"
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
      "005a9bf4",
      "PARAM",
      [
        "storage",
        "002b0e01",
        null,
        "string"
      ]
    ],
    [
      "005a9c20",
      "PARAM",
      [
        "storage",
        "002a581e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a9bf4",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005a9c20",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9bac.md#insn-005a9bf0) · [`005a9c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9bac.md#insn-005a9c18) · [`005a9bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9bac.md#insn-005a9bdc)
- 新版 [`005a9c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9c00) · [`005a9c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9c28) · [`005a9bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9bec)

~~~diff
- 005a9bf0 ["INT_ADD", "register:40f0:8", ["const:5a9bf0:8", "const:4:8"]]
- 005a9bf0 ["CALL", null, ["callee:00c59290:8"]]
+ 005a9c00 ["INT_ADD", "register:40f0:8", ["const:5a9c00:8", "const:4:8"]]
+ 005a9c00 ["CALL", null, ["callee:00c59290:8"]]
- 005a9bf0 bytes 04bd1a94
+ 005a9c00 bytes a4bd1a94
- 005a9c18 ["INT_ADD", "register:40f0:8", ["const:5a9c18:8", "const:4:8"]]
- 005a9c18 ["CALL", null, ["callee:00c592a0:8"]]
+ 005a9c28 ["INT_ADD", "register:40f0:8", ["const:5a9c28:8", "const:4:8"]]
+ 005a9c28 ["CALL", null, ["callee:00c592a0:8"]]
- 005a9c18 bytes febc1a94
+ 005a9c28 bytes 9ebd1a94
- 005a9bdc ["INT_ADD", "register:40f0:8", ["const:5a9bdc:8", "const:4:8"]]
- 005a9bdc ["CALL", null, ["callee:00c59280:8"]]
+ 005a9bec ["INT_ADD", "register:40f0:8", ["const:5a9bec:8", "const:4:8"]]
+ 005a9bec ["CALL", null, ["callee:00c59280:8"]]
- 005a9bdc bytes 05bd1a94
+ 005a9bec bytes a5bd1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cc242d6b02564950c47a3a694b9b77c"></a>

### [`005a9d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9d5c.md) → [`005a9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md) FUN_005a9d6c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) [`00597470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.11% / 新版 86.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9d9c",
      "incomplete_value": false,
      "site": "005a9da4",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9d8c",
      "incomplete_value": false,
      "site": "005a9d94",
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
            "const:b30:8"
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
      "definition_site": "005a9dbc",
      "incomplete_value": false,
      "site": "005a9dbc",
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
            "const:e10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9dac",
      "incomplete_value": false,
      "site": "005a9dac",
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
            "const:b80:8"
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
      "definition_site": "005a9e20",
      "incomplete_value": true,
      "site": "005a9e24",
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
      "definition_site": "005a9e10",
      "incomplete_value": true,
      "site": "005a9e14",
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
    "ordinal": 23,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a9da4",
      "DATA",
      [
        "storage",
        "00c64b30",
        null,
        "pointer"
      ]
    ],
    [
      "005a9dbc",
      "DATA",
      [
        "storage",
        "00c64b80",
        null,
        "pointer"
      ]
    ],
    [
      "005a9dd8",
      "READ",
      [
        "storage",
        "002b3989",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a9da4",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "005a9dbc",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "005a9dd8",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9d5c.md#insn-005a9d84) · [`005a9dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9d5c.md#insn-005a9dbc) · [`005a9d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9d5c.md#insn-005a9d8c)
- 新版 [`005a9d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9d94) · [`005a9dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9dcc) · [`005a9d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9d9c)

~~~diff
- 005a9d84 ["INT_ADD", "register:40f0:8", ["const:5a9d84:8", "const:4:8"]]
- 005a9d84 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a9d94 ["INT_ADD", "register:40f0:8", ["const:5a9d94:8", "const:4:8"]]
+ 005a9d94 ["CALL", null, ["callee:00c591c0:8"]]
- 005a9d84 bytes 6bbc1a94
+ 005a9d94 bytes 0bbd1a94
- 005a9dbc ["COPY", "tmp:0:8", ["const:989:8"]]
- 005a9dbc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a9dbc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a9dbc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a9dcc ["COPY", "tmp:0:8", ["const:8fe:8"]]
+ 005a9dcc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9dcc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a9dcc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a9dbc bytes 29252691
+ 005a9dcc bytes 29f92391
- 005a9d8c ["COPY", "tmp:0:8", ["const:b30:8"]]
- 005a9d8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9d8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9d8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9d9c ["COPY", "tmp:0:8", ["const:dc0:8"]]
+ 005a9d9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9d9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9d9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9d8c bytes 08c12c91
+ 005a9d9c bytes 08013791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca1373cae9e4e31d7dc00f4249cefc4a"></a>

### [`005a9f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f00.md) → [`005a9f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md) FUN_005a9f10

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "005a9f44",
      "incomplete_value": false,
      "site": "005a9f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:458:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9f34",
      "incomplete_value": false,
      "site": "005a9f34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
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
      "005a9f34",
      "DATA",
      [
        "storage",
        "00c70278",
        null,
        "undefined *"
      ]
    ],
    [
      "005a9f44",
      "DATA",
      [
        "storage",
        "00c701c8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a9f34",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ],
    [
      "005a9f44",
      "DATA",
      [
        "storage",
        "00c70458",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f00.md#insn-005a9f14) · [`005a9f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f00.md#insn-005a9f1c) · [`005a9f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f00.md#insn-005a9f2c)
- 新版 [`005a9f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f24) · [`005a9f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f2c) · [`005a9f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f3c)

~~~diff
- 005a9f14 ["INT_ADD", "register:40f0:8", ["const:5a9f14:8", "const:4:8"]]
- 005a9f14 ["CALL", null, ["callee:00c591c0:8"]]
+ 005a9f24 ["INT_ADD", "register:40f0:8", ["const:5a9f24:8", "const:4:8"]]
+ 005a9f24 ["CALL", null, ["callee:00c591c0:8"]]
- 005a9f14 bytes 07bc1a94
+ 005a9f24 bytes a7bc1a94
- 005a9f1c ["COPY", "tmp:0:8", ["const:278:8"]]
- 005a9f1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9f2c ["COPY", "tmp:0:8", ["const:508:8"]]
+ 005a9f2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9f1c bytes 08e10991
+ 005a9f2c bytes 08211491
- 005a9f2c ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 005a9f2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9f3c ["COPY", "tmp:0:8", ["const:458:8"]]
+ 005a9f3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c bytes 08210791
+ 005a9f3c bytes 08611191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3aabed2741fb2e9a07d251a56983702f"></a>

### [`005a9f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f48.md) → [`005a9f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md) FUN_005a9f58

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a9f84",
      "incomplete_value": true,
      "site": "005a9f88",
      "value": [
        "INT_ADD",
        "8",
        [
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
                "const:d40:8"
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
      "definition_site": "005a9f74",
      "incomplete_value": true,
      "site": "005a9f78",
      "value": [
        "INT_ADD",
        "8",
        [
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
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a9f88",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a9f88",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f48.md#insn-005a9f64) · [`005a9f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f48.md#insn-005a9f6c) · [`005a9f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9f48.md#insn-005a9f84)
- 新版 [`005a9f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f74) · [`005a9f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f7c) · [`005a9f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f94)

~~~diff
- 005a9f64 ["INT_ADD", "register:40f0:8", ["const:5a9f64:8", "const:4:8"]]
- 005a9f64 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a9f74 ["INT_ADD", "register:40f0:8", ["const:5a9f74:8", "const:4:8"]]
+ 005a9f74 ["CALL", null, ["callee:00c591e0:8"]]
- 005a9f64 bytes fbbb1a94
+ 005a9f74 bytes 9bbc1a94
- 005a9f6c ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005a9f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9f7c ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005a9f7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9f7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9f6c bytes 08c12a91
+ 005a9f7c bytes 08013591
- 005a9f84 ["INT_ADD", "register:40f0:8", ["const:5a9f84:8", "const:4:8"]]
- 005a9f84 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a9f94 ["INT_ADD", "register:40f0:8", ["const:5a9f94:8", "const:4:8"]]
+ 005a9f94 ["CALL", null, ["callee:00c591e0:8"]]
- 005a9f84 bytes f3bb1a94
+ 005a9f94 bytes 93bc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4f1606631f25edcbefb8af463862dbf"></a>

### [`005a9fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9fac.md) → [`005a9fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md) FUN_005a9fbc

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
      "definition_site": "005a9fe8",
      "incomplete_value": false,
      "site": "005a9fec",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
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
      "definition_site": "005a9fd8",
      "incomplete_value": false,
      "site": "005a9fdc",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a9fec",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a9fec",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9fac.md#insn-005a9fc8) · [`005a9fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9fac.md#insn-005a9fd0) · [`005a9fe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9fac.md#insn-005a9fe8)
- 新版 [`005a9fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9fd8) · [`005a9fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9fe0) · [`005a9ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9ff8)

~~~diff
- 005a9fc8 ["INT_ADD", "register:40f0:8", ["const:5a9fc8:8", "const:4:8"]]
- 005a9fc8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a9fd8 ["INT_ADD", "register:40f0:8", ["const:5a9fd8:8", "const:4:8"]]
+ 005a9fd8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a9fc8 bytes e2bb1a94
+ 005a9fd8 bytes 82bc1a94
- 005a9fd0 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005a9fd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9fd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9fd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a9fe0 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005a9fe0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9fe0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a9fe0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9fd0 bytes 08c12a91
+ 005a9fe0 bytes 08013591
- 005a9fe8 ["INT_ADD", "register:40f0:8", ["const:5a9fe8:8", "const:4:8"]]
- 005a9fe8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005a9ff8 ["INT_ADD", "register:40f0:8", ["const:5a9ff8:8", "const:4:8"]]
+ 005a9ff8 ["CALL", null, ["callee:00c591e0:8"]]
- 005a9fe8 bytes dabb1a94
+ 005a9ff8 bytes 7abc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf2ae49dcf6ad2248e7584b75ff3bb02"></a>

### [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) → [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) FUN_005aa570

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 12件 [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) [`005aaa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md) [`005abb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md) [`00747eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00747/00747eb8.md) [`00748614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00748/00748614.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 12件 [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) [`00747ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747ec4.md) [`00748620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748620.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005aa57c",
      "incomplete_value": false,
      "site": "005aa580",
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
      "definition_site": "005aa56c",
      "incomplete_value": false,
      "site": "005aa570",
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
      "005aa57c",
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
      "005aa57c",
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

- 旧版 [`005aa570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md#insn-005aa570) · [`005aa568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md#insn-005aa568) · [`005aa56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md#insn-005aa56c)
- 新版 [`005aa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa580) · [`005aa578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa578) · [`005aa57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa57c)

~~~diff
- 005aa570 ["INT_ADD", "register:40f0:8", ["const:5aa570:8", "const:4:8"]]
- 005aa570 ["CALL", null, ["callee:0043bae8:8"]]
+ 005aa580 ["INT_ADD", "register:40f0:8", ["const:5aa580:8", "const:4:8"]]
+ 005aa580 ["CALL", null, ["callee:0043bae8:8"]]
- 005aa570 bytes 5a45fa97
+ 005aa580 bytes 5a45fa97
- 005aa568 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005aa578 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005aa568 bytes 60e8ffd0
+ 005aa578 bytes 60e8ffb0
- 005aa56c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005aa56c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005aa56c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005aa56c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005aa57c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005aa57c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005aa57c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005aa57c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005aa56c bytes 006c0191
+ 005aa57c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1243e0b6864cbf4122af317bdf6f7b5"></a>

### [`005aa604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa604.md) → [`005aa614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa614.md) FUN_005aa614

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
      "definition_site": "005aa618",
      "incomplete_value": false,
      "site": "005aa61c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa608",
      "incomplete_value": false,
      "site": "005aa60c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:228:8"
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
      "005aa61c",
      "DATA",
      [
        "storage",
        "00c70228",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa61c",
      "DATA",
      [
        "storage",
        "00c704b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa604.md#insn-005aa608)
- 新版 [`005aa618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa614.md#insn-005aa618)

~~~diff
- 005aa608 ["COPY", "tmp:0:8", ["const:228:8"]]
- 005aa608 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa608 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa608 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa618 ["COPY", "tmp:0:8", ["const:4b8:8"]]
+ 005aa618 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa618 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa618 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa608 bytes 08a10891
+ 005aa618 bytes 08e11291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6b1e9e7adee42ab4603bc87f46aa2ef"></a>

### [`005aa614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa614.md) → [`005aa624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md) FUN_005aa624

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
      "definition_site": "005aa634",
      "incomplete_value": false,
      "site": "005aa63c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa624",
      "incomplete_value": false,
      "site": "005aa62c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:228:8"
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
      "005aa63c",
      "DATA",
      [
        "storage",
        "00c70228",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa63c",
      "DATA",
      [
        "storage",
        "00c704b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa614.md#insn-005aa624) · [`005aa630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa614.md#insn-005aa630)
- 新版 [`005aa634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md#insn-005aa634) · [`005aa640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md#insn-005aa640)

~~~diff
- 005aa624 ["COPY", "tmp:0:8", ["const:228:8"]]
- 005aa624 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa624 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa624 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa634 ["COPY", "tmp:0:8", ["const:4b8:8"]]
+ 005aa634 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa634 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa634 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa624 bytes 08a10891
+ 005aa634 bytes 08e11291
- 005aa630 ["INT_ADD", "register:40f0:8", ["const:5aa630:8", "const:4:8"]]
- 005aa630 ["CALL", null, ["callee:00c591d0:8"]]
+ 005aa640 ["INT_ADD", "register:40f0:8", ["const:5aa640:8", "const:4:8"]]
+ 005aa640 ["CALL", null, ["callee:00c591d0:8"]]
- 005aa630 bytes 44ba1a94
+ 005aa640 bytes e4ba1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8800d21ec5fbb4baee04cf32b3e1704"></a>

### [`005aa650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa650.md) → [`005aa660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa660.md) FUN_005aa660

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
      "definition_site": "005aa664",
      "incomplete_value": false,
      "site": "005aa668",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:508:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa654",
      "incomplete_value": false,
      "site": "005aa658",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:278:8"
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
      "005aa668",
      "DATA",
      [
        "storage",
        "00c70278",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa668",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa650.md#insn-005aa654)
- 新版 [`005aa664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa660.md#insn-005aa664)

~~~diff
- 005aa654 ["COPY", "tmp:0:8", ["const:278:8"]]
- 005aa654 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa654 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa654 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa664 ["COPY", "tmp:0:8", ["const:508:8"]]
+ 005aa664 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa664 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa664 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa654 bytes 08e10991
+ 005aa664 bytes 08211491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc9ebaa6520a11d7080d12be916401dd"></a>

### [`005aa660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa660.md) → [`005aa670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md) FUN_005aa670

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
      "definition_site": "005aa680",
      "incomplete_value": false,
      "site": "005aa688",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:508:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa670",
      "incomplete_value": false,
      "site": "005aa678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:278:8"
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
      "005aa688",
      "DATA",
      [
        "storage",
        "00c70278",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aa688",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa660.md#insn-005aa670) · [`005aa67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa660.md#insn-005aa67c)
- 新版 [`005aa680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md#insn-005aa680) · [`005aa68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md#insn-005aa68c)

~~~diff
- 005aa670 ["COPY", "tmp:0:8", ["const:278:8"]]
- 005aa670 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa670 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa670 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aa680 ["COPY", "tmp:0:8", ["const:508:8"]]
+ 005aa680 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa680 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aa680 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa670 bytes 08e10991
+ 005aa680 bytes 08211491
- 005aa67c ["INT_ADD", "register:40f0:8", ["const:5aa67c:8", "const:4:8"]]
- 005aa67c ["CALL", null, ["callee:00c591d0:8"]]
+ 005aa68c ["INT_ADD", "register:40f0:8", ["const:5aa68c:8", "const:4:8"]]
+ 005aa68c ["CALL", null, ["callee:00c591d0:8"]]
- 005aa67c bytes 31ba1a94
+ 005aa68c bytes d1ba1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd2a93f0b7eeadf115dc8cf310795836"></a>

### [`005aa698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa698.md) → [`005aa6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md) _INIT_55

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 84.18% / 新版 84.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aa6e4",
      "incomplete_value": true,
      "site": "005aa700",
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
      "definition_site": "005aa6d4",
      "incomplete_value": true,
      "site": "005aa6f0",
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
      "definition_site": "005aa708",
      "incomplete_value": true,
      "site": "005aa724",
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
      "definition_site": "005aa6f8",
      "incomplete_value": true,
      "site": "005aa714",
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
      "definition_site": "005aa728",
      "incomplete_value": true,
      "site": "005aa744",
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
      "definition_site": "005aa718",
      "incomplete_value": true,
      "site": "005aa734",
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
      "005aa6e4",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005aa708",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005aa728",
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
      "005aa6e4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005aa708",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005aa728",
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

- 旧版 [`005aa7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa698.md#insn-005aa7f8) · [`005aa8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa698.md#insn-005aa8cc) · [`005aa6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa698.md#insn-005aa6c4)
- 新版 [`005aa808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa808) · [`005aa8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa8dc) · [`005aa6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa6d4)

~~~diff
- 005aa7f8 ["INT_ADD", "register:40f0:8", ["const:5aa7f8:8", "const:4:8"]]
- 005aa7f8 ["CALL", null, ["callee:0043bb68:8"]]
+ 005aa808 ["INT_ADD", "register:40f0:8", ["const:5aa808:8", "const:4:8"]]
+ 005aa808 ["CALL", null, ["callee:0043bb68:8"]]
- 005aa7f8 bytes d844fa97
+ 005aa808 bytes d844fa97
- 005aa8cc ["INT_ADD", "register:40f0:8", ["const:5aa8cc:8", "const:4:8"]]
- 005aa8cc ["CALL", null, ["callee:00c59160:8"]]
+ 005aa8dc ["INT_ADD", "register:40f0:8", ["const:5aa8dc:8", "const:4:8"]]
+ 005aa8dc ["CALL", null, ["callee:00c59160:8"]]
- 005aa8cc bytes 81b91a94
+ 005aa8dc bytes 21ba1a94
- 005aa6c4 ["COPY", "tmp:0:8", ["const:870:8"]]
- 005aa6c4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005aa6c4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005aa6c4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005aa6d4 ["COPY", "tmp:0:8", ["const:af0:8"]]
+ 005aa6d4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005aa6d4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005aa6d4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005aa6c4 bytes 73c22191
+ 005aa6d4 bytes 73c22b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cca07cb3b63de20eda1860592e8337f"></a>

### [`005aaa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md) → [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) FUN_005aaa38

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005aab9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md) · 呼出先 6件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005aabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) · 呼出先 6件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.70% / 新版 95.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aaa6c",
      "incomplete_value": false,
      "site": "005aaa70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aaa5c",
      "incomplete_value": false,
      "site": "005aaa60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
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
      "definition_site": "005aab68",
      "incomplete_value": false,
      "site": "005aab6c",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aab58",
      "incomplete_value": false,
      "site": "005aab5c",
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
            "const:aa0:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005aaa70",
      "DATA",
      [
        "storage",
        "00c702c8",
        null,
        "pointer"
      ]
    ],
    [
      "005aab6c",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aaa70",
      "DATA",
      [
        "storage",
        "00c70558",
        null,
        "pointer"
      ]
    ],
    [
      "005aab6c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aab4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md#insn-005aab4c) · [`005aaa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md#insn-005aaa54) · [`005aaa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md#insn-005aaa5c)
- 新版 [`005aab5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aab5c) · [`005aaa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aaa64) · [`005aaa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aaa6c)

~~~diff
- 005aab4c ["INT_ADD", "register:40f0:8", ["const:5aab4c:8", "const:4:8"]]
- 005aab4c ["CALL", null, ["callee:00c591e0:8"]]
+ 005aab5c ["INT_ADD", "register:40f0:8", ["const:5aab5c:8", "const:4:8"]]
+ 005aab5c ["CALL", null, ["callee:00c591e0:8"]]
- 005aab4c bytes 01b91a94
+ 005aab5c bytes a1b91a94
- 005aaa54 ["INT_ADD", "register:40f0:8", ["const:5aaa54:8", "const:4:8"]]
- 005aaa54 ["CALL", null, ["callee:0059bc4c:8"]]
+ 005aaa64 ["INT_ADD", "register:40f0:8", ["const:5aaa64:8", "const:4:8"]]
+ 005aaa64 ["CALL", null, ["callee:0059bc4c:8"]]
- 005aaa54 bytes 7ac4ff97
+ 005aaa64 bytes 7ac4ff97
- 005aaa5c ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 005aaa5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aaa5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aaa5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aaa6c ["COPY", "tmp:0:8", ["const:558:8"]]
+ 005aaa6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaa6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaa6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aaa5c bytes 08210b91
+ 005aaa6c bytes 08611591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d0c3ae058512ae964c53bc0c3cac547"></a>

### [`005aab9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md) → [`005aabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) FUN_005aabac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005aaa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aaa28.md) [`009b4798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aac08",
      "incomplete_value": true,
      "site": "005aac08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aabf8",
      "incomplete_value": true,
      "site": "005aabf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aae74",
      "incomplete_value": true,
      "site": "005aae74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aae64",
      "incomplete_value": true,
      "site": "005aae64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:14d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aae68",
      "incomplete_value": true,
      "site": "005aae78",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aae58",
      "incomplete_value": true,
      "site": "005aae68",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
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
      "005aabf8",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "005aae64",
      "READ",
      [
        "storage",
        "002b914d",
        null,
        "string"
      ]
    ],
    [
      "005aae68",
      "READ",
      [
        "storage",
        "002b9154",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005aabf8",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005aae64",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ],
    [
      "005aae68",
      "READ",
      [
        "storage",
        "002b90c0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aae74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md#insn-005aae74) · [`005aabe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md#insn-005aabe4) · [`005aac04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md#insn-005aac04)
- 新版 [`005aae84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aae84) · [`005aabf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aabf4) · [`005aac14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aac14)

~~~diff
- 005aae74 ["INT_ADD", "register:40f0:8", ["const:5aae74:8", "const:4:8"]]
- 005aae74 ["CALL", null, ["callee:004413fc:8"]]
+ 005aae84 ["INT_ADD", "register:40f0:8", ["const:5aae84:8", "const:4:8"]]
+ 005aae84 ["CALL", null, ["callee:004413fc:8"]]
- 005aae74 bytes 5e59fa97
+ 005aae84 bytes 5e59fa97
- 005aabe4 ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 005aabe4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aabe4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aabe4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005aabf4 ["COPY", "tmp:0:8", ["const:195:8"]]
+ 005aabf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005aabf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005aabf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aabe4 bytes 29d10a91
+ 005aabf4 bytes 29550691
- 005aac04 ["INT_ADD", "register:40f0:8", ["const:5aac04:8", "const:4:8"]]
- 005aac04 ["CALL", null, ["callee:004413fc:8"]]
+ 005aac14 ["INT_ADD", "register:40f0:8", ["const:5aac14:8", "const:4:8"]]
+ 005aac14 ["CALL", null, ["callee:004413fc:8"]]
- 005aac04 bytes fa59fa97
+ 005aac14 bytes fa59fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54c0313cd2b3494828f1ee54af97474c"></a>

### [`005ab278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab278.md) → [`005ab288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md) FUN_005ab288

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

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
      "definition_site": "005ab2ac",
      "incomplete_value": false,
      "site": "005ab2b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab29c",
      "incomplete_value": false,
      "site": "005ab2a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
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
      "005ab2b4",
      "DATA",
      [
        "storage",
        "00c702e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab2b4",
      "DATA",
      [
        "storage",
        "00c70578",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab278.md#insn-005ab294) · [`005ab29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab278.md#insn-005ab29c)
- 新版 [`005ab2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md#insn-005ab2a4) · [`005ab2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md#insn-005ab2ac)

~~~diff
- 005ab294 ["INT_ADD", "register:40f0:8", ["const:5ab294:8", "const:4:8"]]
- 005ab294 ["CALL", null, ["callee:0059bc78:8"]]
+ 005ab2a4 ["INT_ADD", "register:40f0:8", ["const:5ab2a4:8", "const:4:8"]]
+ 005ab2a4 ["CALL", null, ["callee:0059bc78:8"]]
- 005ab294 bytes 75c2ff97
+ 005ab2a4 bytes 75c2ff97
- 005ab29c ["COPY", "tmp:0:8", ["const:2e8:8"]]
- 005ab29c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab29c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab29c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab2ac ["COPY", "tmp:0:8", ["const:578:8"]]
+ 005ab2ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab2ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab2ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab29c bytes 08a10b91
+ 005ab2ac bytes 08e11591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86f52ef3bbcba0d6510a32fce27e6930"></a>

### [`005ab2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab2d4.md) → [`005ab2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md) FUN_005ab2e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ab31c",
      "incomplete_value": false,
      "site": "005ab328",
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
            "const:d76:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab30c",
      "incomplete_value": false,
      "site": "005ab318",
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
            "const:e01:8"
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
      "definition_site": "005ab348",
      "incomplete_value": false,
      "site": "005ab350",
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
            "const:706:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab338",
      "incomplete_value": false,
      "site": "005ab340",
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
            "const:81e:8"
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
      "definition_site": "005ab3ac",
      "incomplete_value": false,
      "site": "005ab3b4",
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
            "const:d84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab39c",
      "incomplete_value": false,
      "site": "005ab3a4",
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
            "const:e0f:8"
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
      "005ab31c",
      "PARAM",
      [
        "storage",
        "002b0e01",
        null,
        "string"
      ]
    ],
    [
      "005ab348",
      "PARAM",
      [
        "storage",
        "002a581e",
        null,
        "string"
      ]
    ],
    [
      "005ab3ac",
      "PARAM",
      [
        "storage",
        "002b0e0f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005ab31c",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005ab348",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ],
    [
      "005ab3ac",
      "PARAM",
      [
        "storage",
        "002b0d84",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab2d4.md#insn-005ab318) · [`005ab340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab2d4.md#insn-005ab340) · [`005ab3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab2d4.md#insn-005ab3a4)
- 新版 [`005ab328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab328) · [`005ab350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab350) · [`005ab3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab3b4)

~~~diff
- 005ab318 ["INT_ADD", "register:40f0:8", ["const:5ab318:8", "const:4:8"]]
- 005ab318 ["CALL", null, ["callee:00c59290:8"]]
+ 005ab328 ["INT_ADD", "register:40f0:8", ["const:5ab328:8", "const:4:8"]]
+ 005ab328 ["CALL", null, ["callee:00c59290:8"]]
- 005ab318 bytes 3ab71a94
+ 005ab328 bytes dab71a94
- 005ab340 ["INT_ADD", "register:40f0:8", ["const:5ab340:8", "const:4:8"]]
- 005ab340 ["CALL", null, ["callee:00c592a0:8"]]
+ 005ab350 ["INT_ADD", "register:40f0:8", ["const:5ab350:8", "const:4:8"]]
+ 005ab350 ["CALL", null, ["callee:00c592a0:8"]]
- 005ab340 bytes 34b71a94
+ 005ab350 bytes d4b71a94
- 005ab3a4 ["INT_ADD", "register:40f0:8", ["const:5ab3a4:8", "const:4:8"]]
- 005ab3a4 ["CALL", null, ["callee:00c592a0:8"]]
+ 005ab3b4 ["INT_ADD", "register:40f0:8", ["const:5ab3b4:8", "const:4:8"]]
+ 005ab3b4 ["CALL", null, ["callee:00c592a0:8"]]
- 005ab3a4 bytes 1bb71a94
+ 005ab3b4 bytes bbb71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68634bf69d0ccbc878f0f5d40577f992"></a>

### [`005ab51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab51c.md) → [`005ab52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md) FUN_005ab52c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab548",
      "incomplete_value": false,
      "site": "005ab550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab538",
      "incomplete_value": false,
      "site": "005ab540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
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
      "definition_site": "005ab560",
      "incomplete_value": false,
      "site": "005ab560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab550",
      "incomplete_value": false,
      "site": "005ab550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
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
      "005ab550",
      "DATA",
      [
        "storage",
        "00c703f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005ab560",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005ab550",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ],
    [
      "005ab560",
      "DATA",
      [
        "storage",
        "00c705d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab51c.md#insn-005ab530) · [`005ab538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab51c.md#insn-005ab538) · [`005ab544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab51c.md#insn-005ab544)
- 新版 [`005ab540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md#insn-005ab540) · [`005ab548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md#insn-005ab548)

~~~diff
- 005ab530 ["INT_ADD", "register:40f0:8", ["const:5ab530:8", "const:4:8"]]
- 005ab530 ["CALL", null, ["callee:00c591c0:8"]]
+ 005ab540 ["INT_ADD", "register:40f0:8", ["const:5ab540:8", "const:4:8"]]
+ 005ab540 ["CALL", null, ["callee:00c591c0:8"]]
- 005ab530 bytes 80b61a94
+ 005ab540 bytes 20b71a94
- 005ab538 ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 005ab538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab548 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005ab548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab538 bytes 08c10f91
+ 005ab548 bytes 08011a91
- 005ab544 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005ab544 bytes 283600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1c0fe10f9663424bc0436a1aa8bcb4c"></a>

### [`005ab564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab564.md) → [`005ab574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md) FUN_005ab574

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab5a0",
      "incomplete_value": false,
      "site": "005ab5a4",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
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
      "definition_site": "005ab590",
      "incomplete_value": false,
      "site": "005ab594",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ab5a4",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab5a4",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab564.md#insn-005ab580) · [`005ab588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab564.md#insn-005ab588) · [`005ab5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab564.md#insn-005ab5a0)
- 新版 [`005ab590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab590) · [`005ab598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab598) · [`005ab5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab5b0)

~~~diff
- 005ab580 ["INT_ADD", "register:40f0:8", ["const:5ab580:8", "const:4:8"]]
- 005ab580 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab590 ["INT_ADD", "register:40f0:8", ["const:5ab590:8", "const:4:8"]]
+ 005ab590 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab580 bytes 74b61a94
+ 005ab590 bytes 14b71a94
- 005ab588 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005ab588 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab588 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab588 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab598 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005ab598 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab598 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab598 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab588 bytes 08c12a91
+ 005ab598 bytes 08013591
- 005ab5a0 ["INT_ADD", "register:40f0:8", ["const:5ab5a0:8", "const:4:8"]]
- 005ab5a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab5b0 ["INT_ADD", "register:40f0:8", ["const:5ab5b0:8", "const:4:8"]]
+ 005ab5b0 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab5a0 bytes 6cb61a94
+ 005ab5b0 bytes 0cb71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bd7ec81851cd1833d4c0b9fade10f3e"></a>

### [`005ab5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab5c8.md) → [`005ab5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md) FUN_005ab5d8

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
      "definition_site": "005ab604",
      "incomplete_value": false,
      "site": "005ab608",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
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
      "definition_site": "005ab5f4",
      "incomplete_value": false,
      "site": "005ab5f8",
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
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:ab0:8"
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ab608",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab608",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab5c8.md#insn-005ab5e4) · [`005ab5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab5c8.md#insn-005ab5ec) · [`005ab604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab5c8.md#insn-005ab604)
- 新版 [`005ab5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab5f4) · [`005ab5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab5fc) · [`005ab614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab614)

~~~diff
- 005ab5e4 ["INT_ADD", "register:40f0:8", ["const:5ab5e4:8", "const:4:8"]]
- 005ab5e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab5f4 ["INT_ADD", "register:40f0:8", ["const:5ab5f4:8", "const:4:8"]]
+ 005ab5f4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab5e4 bytes 5bb61a94
+ 005ab5f4 bytes fbb61a94
- 005ab5ec ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005ab5ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab5ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab5ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab5fc ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005ab5fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab5fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab5fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab5ec bytes 08c12a91
+ 005ab5fc bytes 08013591
- 005ab604 ["INT_ADD", "register:40f0:8", ["const:5ab604:8", "const:4:8"]]
- 005ab604 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab614 ["INT_ADD", "register:40f0:8", ["const:5ab614:8", "const:4:8"]]
+ 005ab614 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab604 bytes 53b61a94
+ 005ab614 bytes f3b61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-095b315d15928c5c911c5b872a247fd2"></a>

### [`005ab628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab628.md) → [`005ab638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md) FUN_005ab638

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab680",
      "incomplete_value": false,
      "site": "005ab684",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab670",
      "incomplete_value": false,
      "site": "005ab674",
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
            "const:aa0:8"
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
      "005ab684",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ab684",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab628.md#insn-005ab664) · [`005ab644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab628.md#insn-005ab644) · [`005ab654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab628.md#insn-005ab654)
- 新版 [`005ab674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab674) · [`005ab654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab654) · [`005ab664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab664)

~~~diff
- 005ab664 ["INT_ADD", "register:40f0:8", ["const:5ab664:8", "const:4:8"]]
- 005ab664 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab674 ["INT_ADD", "register:40f0:8", ["const:5ab674:8", "const:4:8"]]
+ 005ab674 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab664 bytes 3bb61a94
+ 005ab674 bytes dbb61a94
- 005ab644 ["INT_ADD", "register:40f0:8", ["const:5ab644:8", "const:4:8"]]
- 005ab644 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab654 ["INT_ADD", "register:40f0:8", ["const:5ab654:8", "const:4:8"]]
+ 005ab654 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab644 bytes 43b61a94
+ 005ab654 bytes e3b61a94
- 005ab654 ["INT_ADD", "register:40f0:8", ["const:5ab654:8", "const:4:8"]]
- 005ab654 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab664 ["INT_ADD", "register:40f0:8", ["const:5ab664:8", "const:4:8"]]
+ 005ab664 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab654 bytes 3fb61a94
+ 005ab664 bytes dfb61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c23b6207bda993010d7d57ea6bb28c1"></a>

### [`005ab698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab698.md) → [`005ab6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md) FUN_005ab6a8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab6f0",
      "incomplete_value": false,
      "site": "005ab6f4",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab6e0",
      "incomplete_value": false,
      "site": "005ab6e4",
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
            "const:aa0:8"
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
      "005ab6f4",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ab6f4",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab698.md#insn-005ab6d4) · [`005ab6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab698.md#insn-005ab6b4) · [`005ab6c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab698.md#insn-005ab6c4)
- 新版 [`005ab6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6e4) · [`005ab6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6c4) · [`005ab6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6d4)

~~~diff
- 005ab6d4 ["INT_ADD", "register:40f0:8", ["const:5ab6d4:8", "const:4:8"]]
- 005ab6d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab6e4 ["INT_ADD", "register:40f0:8", ["const:5ab6e4:8", "const:4:8"]]
+ 005ab6e4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab6d4 bytes 1fb61a94
+ 005ab6e4 bytes bfb61a94
- 005ab6b4 ["INT_ADD", "register:40f0:8", ["const:5ab6b4:8", "const:4:8"]]
- 005ab6b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab6c4 ["INT_ADD", "register:40f0:8", ["const:5ab6c4:8", "const:4:8"]]
+ 005ab6c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab6b4 bytes 27b61a94
+ 005ab6c4 bytes c7b61a94
- 005ab6c4 ["INT_ADD", "register:40f0:8", ["const:5ab6c4:8", "const:4:8"]]
- 005ab6c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab6d4 ["INT_ADD", "register:40f0:8", ["const:5ab6d4:8", "const:4:8"]]
+ 005ab6d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab6c4 bytes 23b61a94
+ 005ab6d4 bytes c3b61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0954e66fae14e819acb8fd27de2e2ba6"></a>

### [`005ab704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab704.md) → [`005ab714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab714.md) FUN_005ab714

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
      "definition_site": "005ab718",
      "incomplete_value": false,
      "site": "005ab71c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab708",
      "incomplete_value": false,
      "site": "005ab70c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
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
      "005ab71c",
      "DATA",
      [
        "storage",
        "00c703a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab71c",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab704.md#insn-005ab708)
- 新版 [`005ab718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab714.md#insn-005ab718)

~~~diff
- 005ab708 ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 005ab708 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab708 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab708 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab718 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 005ab718 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab718 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab718 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab708 bytes 08810e91
+ 005ab718 bytes 08c11891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a097748c972833bc92abdc6912eff528"></a>

### [`005ab714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab714.md) → [`005ab724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md) FUN_005ab724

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
      "definition_site": "005ab734",
      "incomplete_value": false,
      "site": "005ab73c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:630:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab724",
      "incomplete_value": false,
      "site": "005ab72c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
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
      "005ab73c",
      "DATA",
      [
        "storage",
        "00c703a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab73c",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab714.md#insn-005ab724) · [`005ab730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab714.md#insn-005ab730)
- 新版 [`005ab734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md#insn-005ab734) · [`005ab740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md#insn-005ab740)

~~~diff
- 005ab724 ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 005ab724 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab724 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab724 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab734 ["COPY", "tmp:0:8", ["const:630:8"]]
+ 005ab734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab724 bytes 08810e91
+ 005ab734 bytes 08c11891
- 005ab730 ["INT_ADD", "register:40f0:8", ["const:5ab730:8", "const:4:8"]]
- 005ab730 ["CALL", null, ["callee:00c591d0:8"]]
+ 005ab740 ["INT_ADD", "register:40f0:8", ["const:5ab740:8", "const:4:8"]]
+ 005ab740 ["CALL", null, ["callee:00c591d0:8"]]
- 005ab730 bytes 04b61a94
+ 005ab740 bytes a4b61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-591ee8c2d144a49b37bf5890258c8059"></a>

### [`005ab744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab744.md) → [`005ab754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md) FUN_005ab754

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab79c",
      "incomplete_value": false,
      "site": "005ab7a0",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab78c",
      "incomplete_value": false,
      "site": "005ab790",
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
            "const:aa0:8"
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
      "005ab7a0",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ab7a0",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab744.md#insn-005ab780) · [`005ab760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab744.md#insn-005ab760) · [`005ab770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab744.md#insn-005ab770)
- 新版 [`005ab790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab790) · [`005ab770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab770) · [`005ab780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab780)

~~~diff
- 005ab780 ["INT_ADD", "register:40f0:8", ["const:5ab780:8", "const:4:8"]]
- 005ab780 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab790 ["INT_ADD", "register:40f0:8", ["const:5ab790:8", "const:4:8"]]
+ 005ab790 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab780 bytes f4b51a94
+ 005ab790 bytes 94b61a94
- 005ab760 ["INT_ADD", "register:40f0:8", ["const:5ab760:8", "const:4:8"]]
- 005ab760 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab770 ["INT_ADD", "register:40f0:8", ["const:5ab770:8", "const:4:8"]]
+ 005ab770 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab760 bytes fcb51a94
+ 005ab770 bytes 9cb61a94
- 005ab770 ["INT_ADD", "register:40f0:8", ["const:5ab770:8", "const:4:8"]]
- 005ab770 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ab780 ["INT_ADD", "register:40f0:8", ["const:5ab780:8", "const:4:8"]]
+ 005ab780 ["CALL", null, ["callee:00c591e0:8"]]
- 005ab770 bytes f8b51a94
+ 005ab780 bytes 98b61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af14b67b97a328f37195bff393cc02fd"></a>

### [`005ab7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab7b8.md) → [`005ab7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7c8.md) FUN_005ab7c8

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
      "definition_site": "005ab7cc",
      "incomplete_value": false,
      "site": "005ab7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab7bc",
      "incomplete_value": false,
      "site": "005ab7c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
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
      "005ab7d0",
      "DATA",
      [
        "storage",
        "00c703f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab7d0",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab7b8.md#insn-005ab7bc)
- 新版 [`005ab7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7c8.md#insn-005ab7cc)

~~~diff
- 005ab7bc ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 005ab7bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab7cc ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005ab7cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab7cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab7cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab7bc bytes 08c10f91
+ 005ab7cc bytes 08011a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5a0580146e45733378d618fe57880d7"></a>

### [`005ab7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab7c8.md) → [`005ab7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md) FUN_005ab7d8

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
      "definition_site": "005ab7e8",
      "incomplete_value": false,
      "site": "005ab7f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab7d8",
      "incomplete_value": false,
      "site": "005ab7e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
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
      "005ab7f0",
      "DATA",
      [
        "storage",
        "00c703f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ab7f0",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab7c8.md#insn-005ab7d8) · [`005ab7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab7c8.md#insn-005ab7e4)
- 新版 [`005ab7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md#insn-005ab7e8) · [`005ab7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md#insn-005ab7f4)

~~~diff
- 005ab7d8 ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 005ab7d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ab7e8 ["COPY", "tmp:0:8", ["const:680:8"]]
+ 005ab7e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab7e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ab7e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab7d8 bytes 08c10f91
+ 005ab7e8 bytes 08011a91
- 005ab7e4 ["INT_ADD", "register:40f0:8", ["const:5ab7e4:8", "const:4:8"]]
- 005ab7e4 ["CALL", null, ["callee:00c591d0:8"]]
+ 005ab7f4 ["INT_ADD", "register:40f0:8", ["const:5ab7f4:8", "const:4:8"]]
+ 005ab7f4 ["CALL", null, ["callee:00c591d0:8"]]
- 005ab7e4 bytes d7b51a94
+ 005ab7f4 bytes 77b61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-995314abf22793eaae5a6b958ac90291"></a>

### [`005ab800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab800.md) → [`005ab810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md) _INIT_56

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 84.18% / 新版 84.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab84c",
      "incomplete_value": true,
      "site": "005ab868",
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
      "definition_site": "005ab83c",
      "incomplete_value": true,
      "site": "005ab858",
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
      "definition_site": "005ab870",
      "incomplete_value": true,
      "site": "005ab88c",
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
      "definition_site": "005ab860",
      "incomplete_value": true,
      "site": "005ab87c",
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
      "definition_site": "005ab890",
      "incomplete_value": true,
      "site": "005ab8ac",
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
      "definition_site": "005ab880",
      "incomplete_value": true,
      "site": "005ab89c",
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
      "005ab84c",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005ab870",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005ab890",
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
      "005ab84c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005ab870",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005ab890",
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

- 旧版 [`005ab960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab800.md#insn-005ab960) · [`005aba34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab800.md#insn-005aba34) · [`005ab82c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab800.md#insn-005ab82c)
- 新版 [`005ab970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005ab970) · [`005aba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005aba44) · [`005ab83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005ab83c)

~~~diff
- 005ab960 ["INT_ADD", "register:40f0:8", ["const:5ab960:8", "const:4:8"]]
- 005ab960 ["CALL", null, ["callee:0043bb68:8"]]
+ 005ab970 ["INT_ADD", "register:40f0:8", ["const:5ab970:8", "const:4:8"]]
+ 005ab970 ["CALL", null, ["callee:0043bb68:8"]]
- 005ab960 bytes 7e40fa97
+ 005ab970 bytes 7e40fa97
- 005aba34 ["INT_ADD", "register:40f0:8", ["const:5aba34:8", "const:4:8"]]
- 005aba34 ["CALL", null, ["callee:00c59160:8"]]
+ 005aba44 ["INT_ADD", "register:40f0:8", ["const:5aba44:8", "const:4:8"]]
+ 005aba44 ["CALL", null, ["callee:00c59160:8"]]
- 005aba34 bytes 27b51a94
+ 005aba44 bytes c7b51a94
- 005ab82c ["COPY", "tmp:0:8", ["const:888:8"]]
- 005ab82c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005ab82c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005ab82c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005ab83c ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 005ab83c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005ab83c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005ab83c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005ab82c bytes 73222291
+ 005ab83c bytes 73222c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4242bbfb511261e887ee82ed065e585a"></a>

### [`005abb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md) → [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) FUN_005abba0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005abd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md) · 呼出先 6件 [`0059bc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc3c.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005abd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md) · 呼出先 6件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.70% / 新版 95.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005abbd4",
      "incomplete_value": false,
      "site": "005abbd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abbc4",
      "incomplete_value": false,
      "site": "005abbc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:440:8"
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
      "definition_site": "005abcd0",
      "incomplete_value": false,
      "site": "005abcd4",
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
            "const:d30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abcc0",
      "incomplete_value": false,
      "site": "005abcc4",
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
            "const:aa0:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005abbd8",
      "DATA",
      [
        "storage",
        "00c70440",
        null,
        "pointer"
      ]
    ],
    [
      "005abcd4",
      "DATA",
      [
        "storage",
        "00c6eaa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005abbd8",
      "DATA",
      [
        "storage",
        "00c706d0",
        null,
        "pointer"
      ]
    ],
    [
      "005abcd4",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005abcb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md#insn-005abcb4) · [`005abbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md#insn-005abbbc) · [`005abbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md#insn-005abbc4)
- 新版 [`005abcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abcc4) · [`005abbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abbcc) · [`005abbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abbd4)

~~~diff
- 005abcb4 ["INT_ADD", "register:40f0:8", ["const:5abcb4:8", "const:4:8"]]
- 005abcb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005abcc4 ["INT_ADD", "register:40f0:8", ["const:5abcc4:8", "const:4:8"]]
+ 005abcc4 ["CALL", null, ["callee:00c591e0:8"]]
- 005abcb4 bytes a7b41a94
+ 005abcc4 bytes 47b51a94
- 005abbbc ["INT_ADD", "register:40f0:8", ["const:5abbbc:8", "const:4:8"]]
- 005abbbc ["CALL", null, ["callee:0059bc4c:8"]]
+ 005abbcc ["INT_ADD", "register:40f0:8", ["const:5abbcc:8", "const:4:8"]]
+ 005abbcc ["CALL", null, ["callee:0059bc4c:8"]]
- 005abbbc bytes 20c0ff97
+ 005abbcc bytes 20c0ff97
- 005abbc4 ["COPY", "tmp:0:8", ["const:440:8"]]
- 005abbc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005abbc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005abbc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005abbd4 ["COPY", "tmp:0:8", ["const:6d0:8"]]
+ 005abbd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005abbd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005abbd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005abbc4 bytes 08011191
+ 005abbd4 bytes 08411b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0db1ad7e2387f91da757f47f06b1c5b6"></a>

### [`005abd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md) → [`005abd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md) FUN_005abd14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005abb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abb90.md) [`009b4798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005abd70",
      "incomplete_value": true,
      "site": "005abd70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:195:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abd60",
      "incomplete_value": true,
      "site": "005abd60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2b4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005abfdc",
      "incomplete_value": true,
      "site": "005abfdc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abfcc",
      "incomplete_value": true,
      "site": "005abfcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:14d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005abfd0",
      "incomplete_value": true,
      "site": "005abfe0",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abfc0",
      "incomplete_value": true,
      "site": "005abfd0",
      "value": [
        "LOAD",
        "8",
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
                "const:7:8"
              ]
            ]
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
      "005abd60",
      "READ",
      [
        "storage",
        "002b72b4",
        null,
        "string"
      ]
    ],
    [
      "005abfcc",
      "READ",
      [
        "storage",
        "002b914d",
        null,
        "string"
      ]
    ],
    [
      "005abfd0",
      "READ",
      [
        "storage",
        "002b9154",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005abd60",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005abfcc",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ],
    [
      "005abfd0",
      "READ",
      [
        "storage",
        "002b90c0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005abfdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md#insn-005abfdc) · [`005abd4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md#insn-005abd4c) · [`005abd6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md#insn-005abd6c)
- 新版 [`005abfec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abfec) · [`005abd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abd5c) · [`005abd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abd7c)

~~~diff
- 005abfdc ["INT_ADD", "register:40f0:8", ["const:5abfdc:8", "const:4:8"]]
- 005abfdc ["CALL", null, ["callee:004413fc:8"]]
+ 005abfec ["INT_ADD", "register:40f0:8", ["const:5abfec:8", "const:4:8"]]
+ 005abfec ["CALL", null, ["callee:004413fc:8"]]
- 005abfdc bytes 0455fa97
+ 005abfec bytes 0455fa97
- 005abd4c ["COPY", "tmp:0:8", ["const:2b4:8"]]
- 005abd4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005abd4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005abd4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005abd5c ["COPY", "tmp:0:8", ["const:195:8"]]
+ 005abd5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005abd5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005abd5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005abd4c bytes 29d10a91
+ 005abd5c bytes 29550691
- 005abd6c ["INT_ADD", "register:40f0:8", ["const:5abd6c:8", "const:4:8"]]
- 005abd6c ["CALL", null, ["callee:004413fc:8"]]
+ 005abd7c ["INT_ADD", "register:40f0:8", ["const:5abd7c:8", "const:4:8"]]
+ 005abd7c ["CALL", null, ["callee:004413fc:8"]]
- 005abd6c bytes a055fa97
+ 005abd7c bytes a055fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12e416a05cedc35c721afa8f633f163b"></a>

### [`005ac3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac3e0.md) → [`005ac3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md) FUN_005ac3f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b5164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md) · 呼出先 1件 [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md)
- 新版 呼出元 1件 [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ac418",
      "incomplete_value": false,
      "site": "005ac420",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac408",
      "incomplete_value": false,
      "site": "005ac410",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:460:8"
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
      "005ac420",
      "DATA",
      [
        "storage",
        "00c70460",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac420",
      "DATA",
      [
        "storage",
        "00c706f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac3e0.md#insn-005ac400) · [`005ac408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac3e0.md#insn-005ac408)
- 新版 [`005ac410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md#insn-005ac410) · [`005ac418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md#insn-005ac418)

~~~diff
- 005ac400 ["INT_ADD", "register:40f0:8", ["const:5ac400:8", "const:4:8"]]
- 005ac400 ["CALL", null, ["callee:0059bc78:8"]]
+ 005ac410 ["INT_ADD", "register:40f0:8", ["const:5ac410:8", "const:4:8"]]
+ 005ac410 ["CALL", null, ["callee:0059bc78:8"]]
- 005ac400 bytes 1abeff97
+ 005ac410 bytes 1abeff97
- 005ac408 ["COPY", "tmp:0:8", ["const:460:8"]]
- 005ac408 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac408 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac408 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac418 ["COPY", "tmp:0:8", ["const:6f0:8"]]
+ 005ac418 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac418 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac418 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac408 bytes 08811191
+ 005ac418 bytes 08c11b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

