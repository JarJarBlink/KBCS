# v16.0.3 → v16.0.4 · 最優先の変更候補 (88)

[一覧の目次](README.md)

<a id="compare-c46c349cc4efa301b66d84c03f6f3875"></a>

### [`00c399a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c399a4.md) → [`00c39c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md) FUN_00c39c28

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39c88",
      "incomplete_value": true,
      "site": "00c39c8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39a04",
      "incomplete_value": true,
      "site": "00c39a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f18:8"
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
      "definition_site": "00c39c78",
      "incomplete_value": true,
      "site": "00c39c8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c399f4",
      "incomplete_value": true,
      "site": "00c39a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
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
      "00c39c74",
      "READ",
      [
        "storage",
        "00c9cf18",
        null,
        "pointer"
      ]
    ],
    [
      "00c39c78",
      "READ",
      [
        "storage",
        "00c9cf28",
        null,
        "pointer"
      ]
    ],
    [
      "00c39c78",
      "PARAM",
      [
        "storage",
        "00c97a88",
        "_ZTIN10__cxxabiv117__pbase_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c39c74",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39c78",
      "READ",
      [
        "storage",
        "00c9d1b8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39c78",
      "PARAM",
      [
        "storage",
        "00c97d18",
        "_ZTIN10__cxxabiv117__pbase_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c399a4.md#insn-00c39a08) · [`00c399d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c399a4.md#insn-00c399d0) · [`00c399e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c399a4.md#insn-00c399e4)
- 新版 [`00c39c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c8c) · [`00c39c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c54) · [`00c39c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39c28.md#insn-00c39c68)

~~~diff
- 00c39a08 ["INT_ADD", "register:40f0:8", ["const:c39a08:8", "const:4:8"]]
- 00c39a08 ["CALL", null, ["callee:00c59940:8"]]
+ 00c39c8c ["INT_ADD", "register:40f0:8", ["const:c39c8c:8", "const:4:8"]]
+ 00c39c8c ["CALL", null, ["callee:00c59940:8"]]
- 00c39a08 bytes 2a7f0094
+ 00c39c8c bytes 2d7f0094
- 00c399d0 ["INT_ADD", "register:40f0:8", ["const:c399d0:8", "const:4:8"]]
- 00c399d0 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c39c54 ["INT_ADD", "register:40f0:8", ["const:c39c54:8", "const:4:8"]]
+ 00c39c54 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c399d0 bytes c88b0094
+ 00c39c54 bytes cb8b0094
- 00c399e4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c39c68 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c399e4 bytes 080300f0
+ 00c39c68 bytes 28030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5308711d747e2a461574ddfc3215619a"></a>

### [`00c39a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39a50.md) → [`00c39cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md) FUN_00c39cd4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c39d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39d0c.md) [`00c39e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39e00.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c39f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39f90.md) [`00c3a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a084.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 89.14% / 新版 89.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 11件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c39d00",
      "incomplete_value": true,
      "site": "00c39d04",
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
      "definition_site": "00c39a7c",
      "incomplete_value": true,
      "site": "00c39a80",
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
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c39e14",
      "incomplete_value": true,
      "site": "00c39e18",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4040:8"
              ],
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
      "definition_site": "00c39b90",
      "incomplete_value": true,
      "site": "00c39b94",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4040:8"
              ],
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
    "ordinal": 13,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39d64",
      "incomplete_value": true,
      "site": "00c39d70",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4008:8"
              ],
              [
                "leaf",
                "const:1a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39ae0",
      "incomplete_value": true,
      "site": "00c39aec",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:4008:8"
              ],
              [
                "leaf",
                "const:f18:8"
              ]
            ]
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
      "00c39cfc",
      "READ",
      [
        "storage",
        "00c9cf30",
        null,
        "pointer"
      ]
    ],
    [
      "00c39d64",
      "READ",
      [
        "storage",
        "00c9cf18",
        null,
        "pointer"
      ]
    ],
    [
      "00c39d64",
      "PARAM",
      [
        "storage",
        "00c97a58",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c39cfc",
      "READ",
      [
        "storage",
        "00c9d1c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c39d64",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39d64",
      "PARAM",
      [
        "storage",
        "00c97ce8",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39a50.md#insn-00c39aec) · [`00c39b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39a50.md#insn-00c39b24) · [`00c39ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39a50.md#insn-00c39ba8)
- 新版 [`00c39d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39d70) · [`00c39da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39da8) · [`00c39e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39cd4.md#insn-00c39e2c)

~~~diff
- 00c39aec ["INT_ADD", "register:40f0:8", ["const:c39aec:8", "const:4:8"]]
- 00c39aec ["CALL", null, ["callee:00c59940:8"]]
+ 00c39d70 ["INT_ADD", "register:40f0:8", ["const:c39d70:8", "const:4:8"]]
+ 00c39d70 ["CALL", null, ["callee:00c59940:8"]]
- 00c39aec bytes f17e0094
+ 00c39d70 bytes f47e0094
- 00c39b24 ["INT_ADD", "register:40f0:8", ["const:c39b24:8", "const:4:8"]]
- 00c39b24 ["CALL", null, ["callee:00c59940:8"]]
+ 00c39da8 ["INT_ADD", "register:40f0:8", ["const:c39da8:8", "const:4:8"]]
+ 00c39da8 ["CALL", null, ["callee:00c59940:8"]]
- 00c39b24 bytes e37e0094
+ 00c39da8 bytes e67e0094
- 00c39ba8 ["INT_ADD", "register:40f0:8", ["const:c39ba8:8", "const:4:8"]]
- 00c39ba8 ["CALL", null, ["callee:00c59940:8"]]
+ 00c39e2c ["INT_ADD", "register:40f0:8", ["const:c39e2c:8", "const:4:8"]]
+ 00c39e2c ["CALL", null, ["callee:00c59940:8"]]
- 00c39ba8 bytes c27e0094
+ 00c39e2c bytes c57e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc8d074a0c5889a4b9a3de1763367cf1"></a>

### [`00c39ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39ea0.md) → [`00c3a124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md) FUN_00c3a124

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.01% / 新版 89.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c3a148",
      "incomplete_value": true,
      "site": "00c3a14c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40a8:8"
              ],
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
      "definition_site": "00c39ec4",
      "incomplete_value": true,
      "site": "00c39ec8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:40a8:8"
              ],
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3a194",
      "incomplete_value": true,
      "site": "00c3a1a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39f10",
      "incomplete_value": true,
      "site": "00c39f20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f18:8"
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
      "definition_site": "00c3a1a0",
      "incomplete_value": true,
      "site": "00c3a1a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:1d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c39f1c",
      "incomplete_value": true,
      "site": "00c39f20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f48:8"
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
      "00c3a144",
      "READ",
      [
        "storage",
        "00c9cf30",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a194",
      "READ",
      [
        "storage",
        "00c9cf18",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a194",
      "PARAM",
      [
        "storage",
        "00c97a58",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c3a144",
      "READ",
      [
        "storage",
        "00c9d1c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a194",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c3a194",
      "PARAM",
      [
        "storage",
        "00c97ce8",
        "_ZTIN10__cxxabiv116__shim_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39ea0.md#insn-00c39f20) · [`00c39f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39ea0.md#insn-00c39f50) · [`00c39f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39ea0.md#insn-00c39f88)
- 新版 [`00c3a1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a1a4) · [`00c3a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a1d4) · [`00c3a20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a124.md#insn-00c3a20c)

~~~diff
- 00c39f20 ["INT_ADD", "register:40f0:8", ["const:c39f20:8", "const:4:8"]]
- 00c39f20 ["CALL", null, ["callee:00c59940:8"]]
+ 00c3a1a4 ["INT_ADD", "register:40f0:8", ["const:c3a1a4:8", "const:4:8"]]
+ 00c3a1a4 ["CALL", null, ["callee:00c59940:8"]]
- 00c39f20 bytes e47d0094
+ 00c3a1a4 bytes e77d0094
- 00c39f50 ["INT_ADD", "register:40f0:8", ["const:c39f50:8", "const:4:8"]]
- 00c39f50 ["CALL", null, ["callee:00c59940:8"]]
+ 00c3a1d4 ["INT_ADD", "register:40f0:8", ["const:c3a1d4:8", "const:4:8"]]
+ 00c3a1d4 ["CALL", null, ["callee:00c59940:8"]]
- 00c39f50 bytes d87d0094
+ 00c3a1d4 bytes db7d0094
- 00c39f88 ["INT_ADD", "register:40f0:8", ["const:c39f88:8", "const:4:8"]]
- 00c39f88 ["CALL", null, ["callee:00c59940:8"]]
+ 00c3a20c ["INT_ADD", "register:40f0:8", ["const:c3a20c:8", "const:4:8"]]
+ 00c3a20c ["CALL", null, ["callee:00c59940:8"]]
- 00c39f88 bytes ca7d0094
+ 00c3a20c bytes cd7d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88bb4d6b9ca1758a150e720c1aaf3cd8"></a>

### [`00c3ab10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md) → [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) __cxa_demangle

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5fe90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe90.md) · 呼出先 10件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c60120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60120.md) · 呼出先 10件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.90% / 新版 98.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3b0dc",
      "incomplete_value": false,
      "site": "00c3b0dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ae58",
      "incomplete_value": false,
      "site": "00c3ae58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "ordinal": 90,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b234",
      "incomplete_value": false,
      "site": "00c3b240",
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
            "const:e3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3afb0",
      "incomplete_value": false,
      "site": "00c3afbc",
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
            "const:edd:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3b32c",
      "incomplete_value": false,
      "site": "00c3b334",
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
      "definition_site": "00c3b0a8",
      "incomplete_value": false,
      "site": "00c3b0b0",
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
    "ordinal": 15,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3b0dc",
      "DATA",
      [
        "storage",
        "00c9a880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b234",
      "PARAM",
      [
        "storage",
        "002b9edd",
        null,
        "string"
      ]
    ],
    [
      "00c3b32c",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3b0dc",
      "DATA",
      [
        "storage",
        "00c9ab10",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b234",
      "PARAM",
      [
        "storage",
        "002b9e3a",
        null,
        "string"
      ]
    ],
    [
      "00c3b32c",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3afbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md#insn-00c3afbc) · [`00c3b0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md#insn-00c3b0b0) · [`00c3ab6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md#insn-00c3ab6c)
- 新版 [`00c3b240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3b240) · [`00c3b334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3b334) · [`00c3adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md#insn-00c3adf0)

~~~diff
- 00c3afbc ["INT_ADD", "register:40f0:8", ["const:c3afbc:8", "const:4:8"]]
- 00c3afbc ["CALL", null, ["callee:00c3bf2c:8"]]
+ 00c3b240 ["INT_ADD", "register:40f0:8", ["const:c3b240:8", "const:4:8"]]
+ 00c3b240 ["CALL", null, ["callee:00c3bf2c:8"]]
- 00c3afbc bytes 3b030094
+ 00c3b240 bytes 3b030094
- 00c3b0b0 ["INT_ADD", "register:40f0:8", ["const:c3b0b0:8", "const:4:8"]]
- 00c3b0b0 ["CALL", null, ["callee:00c39320:8"]]
+ 00c3b334 ["INT_ADD", "register:40f0:8", ["const:c3b334:8", "const:4:8"]]
+ 00c3b334 ["CALL", null, ["callee:00c39320:8"]]
- 00c3b0b0 bytes fbf7ff97
+ 00c3b334 bytes fbf7ff97
- 00c3ab6c ["INT_ADD", "register:40f0:8", ["const:c3ab6c:8", "const:4:8"]]
- 00c3ab6c ["CALL", null, ["callee:00c59310:8"]]
+ 00c3adf0 ["INT_ADD", "register:40f0:8", ["const:c3adf0:8", "const:4:8"]]
+ 00c3adf0 ["CALL", null, ["callee:00c59310:8"]]
- 00c3ab6c bytes 45790094
+ 00c3adf0 bytes 48790094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7abc13a04bd86b97992a5eb3e448bf86"></a>

### [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) → [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) FUN_00c3b48c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00c3ab10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 31件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bc1c.md) [`00c3bca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md)
- 新版 呼出元 5件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 31件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.42% / 新版 98.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3b6b4",
      "incomplete_value": false,
      "site": "00c3b6b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b430",
      "incomplete_value": false,
      "site": "00c3b430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3baf8",
      "incomplete_value": false,
      "site": "00c3baf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3b874",
      "incomplete_value": false,
      "site": "00c3b874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:7a0:8"
          ]
        ]
      ]
    },
    "ordinal": 67,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3bcfc",
      "incomplete_value": false,
      "site": "00c3bd08",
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
            "const:f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ba78",
      "incomplete_value": false,
      "site": "00c3ba84",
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
            "const:12e:8"
          ]
        ]
      ]
    },
    "ordinal": 42,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3b6b4",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b958",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b97c",
      "DATA",
      [
        "storage",
        "002b0989",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3b6b4",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b958",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3b97c",
      "DATA",
      [
        "storage",
        "002b08fe",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ba84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md#insn-00c3ba84) · [`00c3bbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md#insn-00c3bbcc) · [`00c3b238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md#insn-00c3b238)
- 新版 [`00c3bd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3bd08) · [`00c3be50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3be50) · [`00c3b4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md#insn-00c3b4bc)

~~~diff
- 00c3ba84 ["INT_ADD", "register:40f0:8", ["const:c3ba84:8", "const:4:8"]]
- 00c3ba84 ["CALL", null, ["callee:00c3bf2c:8"]]
+ 00c3bd08 ["INT_ADD", "register:40f0:8", ["const:c3bd08:8", "const:4:8"]]
+ 00c3bd08 ["CALL", null, ["callee:00c3bf2c:8"]]
- 00c3ba84 bytes 89000094
+ 00c3bd08 bytes 89000094
- 00c3bbcc ["INT_ADD", "register:40f0:8", ["const:c3bbcc:8", "const:4:8"]]
- 00c3bbcc ["CALL", null, ["callee:00c39320:8"]]
+ 00c3be50 ["INT_ADD", "register:40f0:8", ["const:c3be50:8", "const:4:8"]]
+ 00c3be50 ["CALL", null, ["callee:00c39320:8"]]
- 00c3bbcc bytes 34f5ff97
+ 00c3be50 bytes 34f5ff97
- 00c3b238 ["INT_ADD", "register:40f0:8", ["const:c3b238:8", "const:4:8"]]
- 00c3b238 ["CALL", null, ["callee:00c3d378:8"]]
+ 00c3b4bc ["INT_ADD", "register:40f0:8", ["const:c3b4bc:8", "const:4:8"]]
+ 00c3b4bc ["CALL", null, ["callee:00c3d378:8"]]
- 00c3b238 bytes af070094
+ 00c3b4bc bytes af070094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25cd825847e8afc0bd2b127255f3f14b"></a>

### [`00c3bca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md) → [`00c3bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md) FUN_00c3bf2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3ab10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3bf9c",
      "incomplete_value": false,
      "site": "00c3bf9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3bd18",
      "incomplete_value": false,
      "site": "00c3bd18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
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
      "00c3bf9c",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3bf9c",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3bce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md#insn-00c3bce0) · [`00c3bd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md#insn-00c3bd08) · [`00c3bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bca8.md#insn-00c3bd10)
- 新版 [`00c3bf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf64) · [`00c3bf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf8c) · [`00c3bf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bf2c.md#insn-00c3bf94)

~~~diff
- 00c3bce0 ["INT_ADD", "register:40f0:8", ["const:c3bce0:8", "const:4:8"]]
- 00c3bce0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3bf64 ["INT_ADD", "register:40f0:8", ["const:c3bf64:8", "const:4:8"]]
+ 00c3bf64 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3bce0 bytes f87c0094
+ 00c3bf64 bytes fb7c0094
- 00c3bd08 ["INT_ADD", "register:40f0:8", ["const:c3bd08:8", "const:4:8"]]
- 00c3bd08 ["CALL", null, ["callee:00c59310:8"]]
+ 00c3bf8c ["INT_ADD", "register:40f0:8", ["const:c3bf8c:8", "const:4:8"]]
+ 00c3bf8c ["CALL", null, ["callee:00c59310:8"]]
- 00c3bd08 bytes de740094
+ 00c3bf8c bytes e1740094
- 00c3bd10 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3bd10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3bd10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3bd10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3bf94 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3bf94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3bf94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3bf94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3bd10 bytes 08c11791
+ 00c3bf94 bytes 08012291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccf5ee36108dfe228accc9be753174c7"></a>

### [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) → [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) FUN_00c3bfe0

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 15件 [`00c3ab10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3ab10.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 38件 [`00c3bc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bc1c.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3dcf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md) [`00c3f26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f26c.md)
- 新版 呼出元 15件 [`00c3ad94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ad94.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 38件 [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md) [`00c3f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.82% / 新版 94.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 21件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3c1c4",
      "incomplete_value": false,
      "site": "00c3c1c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3bf40",
      "incomplete_value": false,
      "site": "00c3bf40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3c234",
      "incomplete_value": false,
      "site": "00c3c234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3bfb0",
      "incomplete_value": false,
      "site": "00c3bfb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3c2a4",
      "incomplete_value": false,
      "site": "00c3c2a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3c020",
      "incomplete_value": false,
      "site": "00c3c020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3c02c",
      "DATA",
      [
        "storage",
        "00312a60",
        "switchD_00c3bdb0::switchdataD_00312a60",
        "ushort"
      ]
    ],
    [
      "00c3c144",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3c1c4",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3c02c",
      "DATA",
      [
        "storage",
        "00312a60",
        "switchD_00c3c034::switchdataD_00312a60",
        "ushort"
      ]
    ],
    [
      "00c3c144",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3c1c4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3c7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md#insn-00c3c7dc) · [`00c3c8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md#insn-00c3c8bc) · [`00c3bda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md#insn-00c3bda4)
- 新版 [`00c3ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3ca60) · [`00c3cb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3cb40) · [`00c3c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md#insn-00c3c028)

~~~diff
- 00c3c7dc ["INT_ADD", "register:40f0:8", ["const:c3c7dc:8", "const:4:8"]]
- 00c3c7dc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ca60 ["INT_ADD", "register:40f0:8", ["const:c3ca60:8", "const:4:8"]]
+ 00c3ca60 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3c7dc bytes 397a0094
+ 00c3ca60 bytes 3c7a0094
- 00c3c8bc ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c3c8bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3c8bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3c8bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3cb40 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c3cb40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3cb40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3cb40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3c8bc bytes 08811b91
+ 00c3cb40 bytes 08c12591
- 00c3bda4 ["COPY", "register:4070:8", ["const:c3bdb4:8"]]
+ 00c3c028 ["COPY", "register:4070:8", ["const:c3c038:8"]]
- 00c3bda4 bytes 8e000010
+ 00c3c028 bytes 8e000010
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd2707cd8d238236d625c647ad5febea"></a>

### [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) → [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) FUN_00c3d520

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 7件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c43a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43a50.md) · 呼出先 19件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bc1c.md) [`00c3d0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d0f4.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3e0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e0c0.md)
- 新版 呼出元 7件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c43cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md) · 呼出先 19件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c3d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.24% / 新版 98.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3d91c",
      "incomplete_value": false,
      "site": "00c3d91c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3d698",
      "incomplete_value": false,
      "site": "00c3d698",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "definition_site": "00c3d940",
      "incomplete_value": false,
      "site": "00c3d940",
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
            "const:d6b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3d6bc",
      "incomplete_value": false,
      "site": "00c3d6bc",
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
            "const:dff:8"
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3dc08",
      "incomplete_value": false,
      "site": "00c3dc08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3d984",
      "incomplete_value": false,
      "site": "00c3d984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
          ]
        ]
      ]
    },
    "ordinal": 74,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3d680",
      "PARAM",
      [
        "storage",
        "002b1975",
        null,
        "string"
      ]
    ],
    [
      "00c3d800",
      "DATA",
      [
        "storage",
        "00c9a5e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3d91c",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3d680",
      "PARAM",
      [
        "storage",
        "002b18ea",
        null,
        "string"
      ]
    ],
    [
      "00c3d800",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3d91c",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3d404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md#insn-00c3d404) · [`00c3d32c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md#insn-00c3d32c) · [`00c3d37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md#insn-00c3d37c)
- 新版 [`00c3d688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d688) · [`00c3d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d5b0) · [`00c3d600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md#insn-00c3d600)

~~~diff
- 00c3d404 ["INT_ADD", "register:40f0:8", ["const:c3d404:8", "const:4:8"]]
- 00c3d404 ["CALL", null, ["callee:00c4e404:8"]]
+ 00c3d688 ["INT_ADD", "register:40f0:8", ["const:c3d688:8", "const:4:8"]]
+ 00c3d688 ["CALL", null, ["callee:00c4e404:8"]]
- 00c3d404 bytes 5f430094
+ 00c3d688 bytes 5f430094
- 00c3d32c ["INT_ADD", "register:40f0:8", ["const:c3d32c:8", "const:4:8"]]
- 00c3d32c ["CALL", null, ["callee:00c3f768:8"]]
+ 00c3d5b0 ["INT_ADD", "register:40f0:8", ["const:c3d5b0:8", "const:4:8"]]
+ 00c3d5b0 ["CALL", null, ["callee:00c3f768:8"]]
- 00c3d32c bytes 6e080094
+ 00c3d5b0 bytes 6e080094
- 00c3d37c ["INT_ADD", "register:40f0:8", ["const:c3d37c:8", "const:4:8"]]
- 00c3d37c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3d600 ["INT_ADD", "register:40f0:8", ["const:c3d600:8", "const:4:8"]]
+ 00c3d600 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3d37c bytes 71770094
+ 00c3d600 bytes 74770094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57d3eabd3ee944289a665fbabe2054cd"></a>

### [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) → [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) FUN_00c3dc54

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 13件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md)
- 新版 呼出元 4件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 13件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.02% / 新版 98.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3decc",
      "incomplete_value": false,
      "site": "00c3ded0",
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
            "const:272:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3dc48",
      "incomplete_value": false,
      "site": "00c3dc4c",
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
            "const:2fd:8"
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
      "00c3de84",
      "DATA",
      [
        "storage",
        "00c9a650",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3de84",
      "DATA",
      [
        "storage",
        "00c9a6c0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3decc",
      "PARAM",
      [
        "storage",
        "002a52fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3de84",
      "DATA",
      [
        "storage",
        "00c9a8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3de84",
      "DATA",
      [
        "storage",
        "00c9a950",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3decc",
      "PARAM",
      [
        "storage",
        "002a5272",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3dc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md#insn-00c3dc4c) · [`00c3da40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md#insn-00c3da40) · [`00c3da68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md#insn-00c3da68)
- 新版 [`00c3ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3ded0) · [`00c3dcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3dcc4) · [`00c3dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md#insn-00c3dcec)

~~~diff
- 00c3dc4c ["INT_ADD", "register:40f0:8", ["const:c3dc4c:8", "const:4:8"]]
- 00c3dc4c ["CALL", null, ["callee:00c59300:8"]]
+ 00c3ded0 ["INT_ADD", "register:40f0:8", ["const:c3ded0:8", "const:4:8"]]
+ 00c3ded0 ["CALL", null, ["callee:00c59300:8"]]
- 00c3dc4c bytes 096d0094
+ 00c3ded0 bytes 0c6d0094
- 00c3da40 ["INT_ADD", "register:40f0:8", ["const:c3da40:8", "const:4:8"]]
- 00c3da40 ["CALL", null, ["callee:00c3b48c:8"]]
+ 00c3dcc4 ["INT_ADD", "register:40f0:8", ["const:c3dcc4:8", "const:4:8"]]
+ 00c3dcc4 ["CALL", null, ["callee:00c3b48c:8"]]
- 00c3da40 bytes f2f5ff97
+ 00c3dcc4 bytes f2f5ff97
- 00c3da68 ["INT_ADD", "register:40f0:8", ["const:c3da68:8", "const:4:8"]]
- 00c3da68 ["CALL", null, ["callee:00c41090:8"]]
+ 00c3dcec ["INT_ADD", "register:40f0:8", ["const:c3dcec:8", "const:4:8"]]
+ 00c3dcec ["CALL", null, ["callee:00c41090:8"]]
- 00c3da68 bytes e90c0094
+ 00c3dcec bytes e90c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39e6c9344a506d2b21d555601871db4d"></a>

### [`00c3ddd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3ddd0.md) → [`00c3e054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md) FUN_00c3e054

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e0b8",
      "incomplete_value": false,
      "site": "00c3e0b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3de34",
      "incomplete_value": false,
      "site": "00c3de34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:730:8"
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
      "00c3e0b8",
      "DATA",
      [
        "storage",
        "00c9a730",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3e0b8",
      "DATA",
      [
        "storage",
        "00c9a9c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3de04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3ddd0.md#insn-00c3de04) · [`00c3de28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3ddd0.md#insn-00c3de28) · [`00c3de6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3ddd0.md#insn-00c3de6c)
- 新版 [`00c3e088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e088) · [`00c3e0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e0ac) · [`00c3e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e054.md#insn-00c3e0f0)

~~~diff
- 00c3de04 ["INT_ADD", "register:40f0:8", ["const:c3de04:8", "const:4:8"]]
- 00c3de04 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e088 ["INT_ADD", "register:40f0:8", ["const:c3e088:8", "const:4:8"]]
+ 00c3e088 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3de04 bytes af740094
+ 00c3e088 bytes b2740094
- 00c3de28 ["COPY", "tmp:0:8", ["const:730:8"]]
- 00c3de28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3de28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3de28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e0ac ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 00c3e0ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e0ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e0ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3de28 bytes 08c11c91
+ 00c3e0ac bytes 08012791
- 00c3de6c ["INT_ADD", "register:40f0:8", ["const:c3de6c:8", "const:4:8"]]
- 00c3de6c ["CALL", null, ["callee:00c59350:8"]]
+ 00c3e0f0 ["INT_ADD", "register:40f0:8", ["const:c3e0f0:8", "const:4:8"]]
+ 00c3e0f0 ["CALL", null, ["callee:00c59350:8"]]
- 00c3de6c bytes 956c0094
+ 00c3e0f0 bytes 986c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68b00f9c5eebe6af7d4e7ff377e4dc08"></a>

### [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) → [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) FUN_00c3e0f4

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 10件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 4件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 10件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3e218",
      "incomplete_value": false,
      "site": "00c3e228",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3df94",
      "incomplete_value": false,
      "site": "00c3dfa4",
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
            "const:911:8"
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
      "definition_site": "00c3e220",
      "incomplete_value": false,
      "site": "00c3e228",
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
      "definition_site": "00c3df9c",
      "incomplete_value": false,
      "site": "00c3dfa4",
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
    "ordinal": 3,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3e238",
      "incomplete_value": false,
      "site": "00c3e248",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3dfb4",
      "incomplete_value": false,
      "site": "00c3dfc4",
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
            "const:911:8"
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
      "00c3e218",
      "PARAM",
      [
        "storage",
        "002b2911",
        null,
        "string"
      ]
    ],
    [
      "00c3e220",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3e238",
      "PARAM",
      [
        "storage",
        "002b2911",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3e218",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c3e220",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3e238",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3dfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md#insn-00c3dfa4) · [`00c3dfc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md#insn-00c3dfc4) · [`00c3dedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md#insn-00c3dedc)
- 新版 [`00c3e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e228) · [`00c3e248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e248) · [`00c3e160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md#insn-00c3e160)

~~~diff
- 00c3dfa4 ["INT_ADD", "register:40f0:8", ["const:c3dfa4:8", "const:4:8"]]
- 00c3dfa4 ["CALL", null, ["callee:00c39320:8"]]
+ 00c3e228 ["INT_ADD", "register:40f0:8", ["const:c3e228:8", "const:4:8"]]
+ 00c3e228 ["CALL", null, ["callee:00c39320:8"]]
- 00c3dfa4 bytes 3eecff97
+ 00c3e228 bytes 3eecff97
- 00c3dfc4 ["INT_ADD", "register:40f0:8", ["const:c3dfc4:8", "const:4:8"]]
- 00c3dfc4 ["CALL", null, ["callee:00c39320:8"]]
+ 00c3e248 ["INT_ADD", "register:40f0:8", ["const:c3e248:8", "const:4:8"]]
+ 00c3e248 ["CALL", null, ["callee:00c39320:8"]]
- 00c3dfc4 bytes 36ecff97
+ 00c3e248 bytes 36ecff97
- 00c3dedc ["INT_ADD", "register:40f0:8", ["const:c3dedc:8", "const:4:8"]]
- 00c3dedc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e160 ["INT_ADD", "register:40f0:8", ["const:c3e160:8", "const:4:8"]]
+ 00c3e160 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3dedc bytes 79740094
+ 00c3e160 bytes 7c740094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7097534ab372b9c108d837cd33e9e66f"></a>

### [`00c3dfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dfcc.md) → [`00c3e250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md) FUN_00c3e250

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e2d8",
      "incomplete_value": false,
      "site": "00c3e2d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:aa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e054",
      "incomplete_value": false,
      "site": "00c3e054",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:810:8"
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
      "00c3e2d8",
      "DATA",
      [
        "storage",
        "00c9a810",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3e2d8",
      "DATA",
      [
        "storage",
        "00c9aaa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dfcc.md#insn-00c3e024) · [`00c3e048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dfcc.md#insn-00c3e048) · [`00c3e0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dfcc.md#insn-00c3e0bc)
- 新版 [`00c3e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e2a8) · [`00c3e2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e2cc) · [`00c3e340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e250.md#insn-00c3e340)

~~~diff
- 00c3e024 ["INT_ADD", "register:40f0:8", ["const:c3e024:8", "const:4:8"]]
- 00c3e024 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e2a8 ["INT_ADD", "register:40f0:8", ["const:c3e2a8:8", "const:4:8"]]
+ 00c3e2a8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e024 bytes 27740094
+ 00c3e2a8 bytes 2a740094
- 00c3e048 ["COPY", "tmp:0:8", ["const:810:8"]]
- 00c3e048 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e048 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e048 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e2cc ["COPY", "tmp:0:8", ["const:aa0:8"]]
+ 00c3e2cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e2cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e2cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e048 bytes 08412091
+ 00c3e2cc bytes 08812a91
- 00c3e0bc ["INT_ADD", "register:40f0:8", ["const:c3e0bc:8", "const:4:8"]]
- 00c3e0bc ["CALL", null, ["callee:00c59350:8"]]
+ 00c3e340 ["INT_ADD", "register:40f0:8", ["const:c3e340:8", "const:4:8"]]
+ 00c3e340 ["CALL", null, ["callee:00c59350:8"]]
- 00c3e0bc bytes 016c0094
+ 00c3e340 bytes 046c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28be0de3156c39ecf070f13510099090"></a>

### [`00c3e2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e2a0.md) → [`00c3e524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md) FUN_00c3e524

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e588",
      "incomplete_value": false,
      "site": "00c3e588",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e304",
      "incomplete_value": false,
      "site": "00c3e304",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e5ac",
      "incomplete_value": false,
      "site": "00c3e5ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bb000:8"
          ],
          [
            "leaf",
            "const:124:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e328",
      "incomplete_value": false,
      "site": "00c3e328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bb000:8"
          ],
          [
            "leaf",
            "const:1c7:8"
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
      "00c3e588",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e5ac",
      "DATA",
      [
        "storage",
        "002bb1c7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3e588",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e5ac",
      "DATA",
      [
        "storage",
        "002bb124",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e2a0.md#insn-00c3e2d4) · [`00c3e2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e2a0.md#insn-00c3e2f8) · [`00c3e320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e2a0.md#insn-00c3e320)
- 新版 [`00c3e558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e558) · [`00c3e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e57c) · [`00c3e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e524.md#insn-00c3e5a4)

~~~diff
- 00c3e2d4 ["INT_ADD", "register:40f0:8", ["const:c3e2d4:8", "const:4:8"]]
- 00c3e2d4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e558 ["INT_ADD", "register:40f0:8", ["const:c3e558:8", "const:4:8"]]
+ 00c3e558 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e2d4 bytes 7b730094
+ 00c3e558 bytes 7e730094
- 00c3e2f8 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e2f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e2f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e2f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e57c ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3e57c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e57c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e57c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e2f8 bytes 08c11791
+ 00c3e57c bytes 08012291
- 00c3e320 ["COPY", "tmp:0:8", ["const:1c7:8"]]
- 00c3e320 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e320 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e320 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e5a4 ["COPY", "tmp:0:8", ["const:124:8"]]
+ 00c3e5a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e5a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e5a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e320 bytes 081d0791
+ 00c3e5a4 bytes 08910491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bae154615c0d1c3f555293c6ebd35441"></a>

### [`00c3e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e350.md) → [`00c3e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md) FUN_00c3e5d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e638",
      "incomplete_value": false,
      "site": "00c3e638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e3b4",
      "incomplete_value": false,
      "site": "00c3e3b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e65c",
      "incomplete_value": false,
      "site": "00c3e65c",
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
            "const:8c1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e3d8",
      "incomplete_value": false,
      "site": "00c3e3d8",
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
            "const:94c:8"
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
      "00c3e638",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e65c",
      "DATA",
      [
        "storage",
        "002b194c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3e638",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e65c",
      "DATA",
      [
        "storage",
        "002b18c1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e350.md#insn-00c3e384) · [`00c3e3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e350.md#insn-00c3e3a8) · [`00c3e3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e350.md#insn-00c3e3d0)
- 新版 [`00c3e608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e608) · [`00c3e62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e62c) · [`00c3e654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e5d4.md#insn-00c3e654)

~~~diff
- 00c3e384 ["INT_ADD", "register:40f0:8", ["const:c3e384:8", "const:4:8"]]
- 00c3e384 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e608 ["INT_ADD", "register:40f0:8", ["const:c3e608:8", "const:4:8"]]
+ 00c3e608 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e384 bytes 4f730094
+ 00c3e608 bytes 52730094
- 00c3e3a8 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e3a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e3a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e3a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e62c ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3e62c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e62c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e62c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e3a8 bytes 08c11791
+ 00c3e62c bytes 08012291
- 00c3e3d0 ["COPY", "tmp:0:8", ["const:94c:8"]]
- 00c3e3d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e3d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e3d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e654 ["COPY", "tmp:0:8", ["const:8c1:8"]]
+ 00c3e654 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e654 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e654 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e3d0 bytes 08312591
+ 00c3e654 bytes 08052391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b62323867db28824a90d72202fe98d5d"></a>

### [`00c3e400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e400.md) → [`00c3e684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md) FUN_00c3e684

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e6e8",
      "incomplete_value": false,
      "site": "00c3e6e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e464",
      "incomplete_value": false,
      "site": "00c3e464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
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
      "00c3e6e8",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3e6e8",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e400.md#insn-00c3e434) · [`00c3e458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e400.md#insn-00c3e458) · [`00c3e4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e400.md#insn-00c3e4ac)
- 新版 [`00c3e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e6b8) · [`00c3e6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e6dc) · [`00c3e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e684.md#insn-00c3e730)

~~~diff
- 00c3e434 ["INT_ADD", "register:40f0:8", ["const:c3e434:8", "const:4:8"]]
- 00c3e434 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e6b8 ["INT_ADD", "register:40f0:8", ["const:c3e6b8:8", "const:4:8"]]
+ 00c3e6b8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e434 bytes 23730094
+ 00c3e6b8 bytes 26730094
- 00c3e458 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e458 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e458 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e458 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e6dc ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3e6dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e6dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e6dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e458 bytes 08c11791
+ 00c3e6dc bytes 08012291
- 00c3e4ac ["INT_ADD", "register:40f0:8", ["const:c3e4ac:8", "const:4:8"]]
- 00c3e4ac ["CALL", null, ["callee:00c59350:8"]]
+ 00c3e730 ["INT_ADD", "register:40f0:8", ["const:c3e730:8", "const:4:8"]]
+ 00c3e730 ["CALL", null, ["callee:00c59350:8"]]
- 00c3e4ac bytes 056b0094
+ 00c3e730 bytes 086b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8dbf82863d03e828069329d99a5cdfe9"></a>

### [`00c3e4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e4b0.md) → [`00c3e734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md) FUN_00c3e734

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e798",
      "incomplete_value": false,
      "site": "00c3e798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e514",
      "incomplete_value": false,
      "site": "00c3e514",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e7bc",
      "incomplete_value": false,
      "site": "00c3e7bc",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e538",
      "incomplete_value": false,
      "site": "00c3e538",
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
            "const:903:8"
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
      "00c3e798",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e7bc",
      "DATA",
      [
        "storage",
        "002b2903",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3e798",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e7bc",
      "DATA",
      [
        "storage",
        "002b2878",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e4b0.md#insn-00c3e4e4) · [`00c3e508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e4b0.md#insn-00c3e508) · [`00c3e530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e4b0.md#insn-00c3e530)
- 新版 [`00c3e768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e768) · [`00c3e78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e78c) · [`00c3e7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e734.md#insn-00c3e7b4)

~~~diff
- 00c3e4e4 ["INT_ADD", "register:40f0:8", ["const:c3e4e4:8", "const:4:8"]]
- 00c3e4e4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e768 ["INT_ADD", "register:40f0:8", ["const:c3e768:8", "const:4:8"]]
+ 00c3e768 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e4e4 bytes f7720094
+ 00c3e768 bytes fa720094
- 00c3e508 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e508 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e508 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e508 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e78c ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3e78c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e78c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e78c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e508 bytes 08c11791
+ 00c3e78c bytes 08012291
- 00c3e530 ["COPY", "tmp:0:8", ["const:903:8"]]
- 00c3e530 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e530 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e530 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e7b4 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 00c3e7b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e7b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e7b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e530 bytes 080d2491
+ 00c3e7b4 bytes 08e12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f15f43eb8bd6a45a2e4695c418a26ad8"></a>

### [`00c3e560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e560.md) → [`00c3e7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md) FUN_00c3e7e4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e848",
      "incomplete_value": false,
      "site": "00c3e848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e5c4",
      "incomplete_value": false,
      "site": "00c3e5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3e86c",
      "incomplete_value": false,
      "site": "00c3e86c",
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
            "const:a1d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e5e8",
      "incomplete_value": false,
      "site": "00c3e5e8",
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
            "const:aa8:8"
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
      "00c3e848",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e86c",
      "DATA",
      [
        "storage",
        "002a9aa8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3e848",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3e86c",
      "DATA",
      [
        "storage",
        "002a9a1d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e560.md#insn-00c3e594) · [`00c3e5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e560.md#insn-00c3e5b8) · [`00c3e5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e560.md#insn-00c3e5e0)
- 新版 [`00c3e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e818) · [`00c3e83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e83c) · [`00c3e864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e7e4.md#insn-00c3e864)

~~~diff
- 00c3e594 ["INT_ADD", "register:40f0:8", ["const:c3e594:8", "const:4:8"]]
- 00c3e594 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3e818 ["INT_ADD", "register:40f0:8", ["const:c3e818:8", "const:4:8"]]
+ 00c3e818 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e594 bytes cb720094
+ 00c3e818 bytes ce720094
- 00c3e5b8 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e5b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e5b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e5b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e83c ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3e83c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e83c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e83c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e5b8 bytes 08c11791
+ 00c3e83c bytes 08012291
- 00c3e5e0 ["COPY", "tmp:0:8", ["const:aa8:8"]]
- 00c3e5e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e5e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e5e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3e864 ["COPY", "tmp:0:8", ["const:a1d:8"]]
+ 00c3e864 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e864 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3e864 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e5e0 bytes 08a12a91
+ 00c3e864 bytes 08752891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65ea62649d3cfa7a45b2db9b19283d71"></a>

### [`00c3e7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e7c0.md) → [`00c3ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md) FUN_00c3ea44

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3eaa8",
      "incomplete_value": false,
      "site": "00c3eaa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e824",
      "incomplete_value": false,
      "site": "00c3e824",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3eacc",
      "incomplete_value": false,
      "site": "00c3eacc",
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
            "const:e5c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e848",
      "incomplete_value": false,
      "site": "00c3e848",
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
            "const:eff:8"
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
      "00c3eaa8",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3eacc",
      "DATA",
      [
        "storage",
        "002b9eff",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3eaa8",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3eacc",
      "DATA",
      [
        "storage",
        "002b9e5c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e7c0.md#insn-00c3e7f4) · [`00c3e818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e7c0.md#insn-00c3e818) · [`00c3e840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e7c0.md#insn-00c3e840)
- 新版 [`00c3ea78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3ea78) · [`00c3ea9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3ea9c) · [`00c3eac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ea44.md#insn-00c3eac4)

~~~diff
- 00c3e7f4 ["INT_ADD", "register:40f0:8", ["const:c3e7f4:8", "const:4:8"]]
- 00c3e7f4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ea78 ["INT_ADD", "register:40f0:8", ["const:c3ea78:8", "const:4:8"]]
+ 00c3ea78 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e7f4 bytes 33720094
+ 00c3ea78 bytes 36720094
- 00c3e818 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ea9c ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3ea9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ea9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ea9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e818 bytes 08c11791
+ 00c3ea9c bytes 08012291
- 00c3e840 ["COPY", "tmp:0:8", ["const:eff:8"]]
- 00c3e840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3eac4 ["COPY", "tmp:0:8", ["const:e5c:8"]]
+ 00c3eac4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eac4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eac4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e840 bytes 08fd3b91
+ 00c3eac4 bytes 08713991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24ff7545a94579fe8961ac511288d46a"></a>

### [`00c3e870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e870.md) → [`00c3eaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md) FUN_00c3eaf4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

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
      "definition_site": "00c3eb5c",
      "incomplete_value": false,
      "site": "00c3eb5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e8d8",
      "incomplete_value": false,
      "site": "00c3e8d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:670:8"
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
      "00c3eb5c",
      "DATA",
      [
        "storage",
        "00c98670",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3eb5c",
      "DATA",
      [
        "storage",
        "00c98900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e870.md#insn-00c3e8a8) · [`00c3e8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e870.md#insn-00c3e8cc) · [`00c3e914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e870.md#insn-00c3e914)
- 新版 [`00c3eb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb2c) · [`00c3eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb50) · [`00c3eb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eaf4.md#insn-00c3eb98)

~~~diff
- 00c3e8a8 ["INT_ADD", "register:40f0:8", ["const:c3e8a8:8", "const:4:8"]]
- 00c3e8a8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3eb2c ["INT_ADD", "register:40f0:8", ["const:c3eb2c:8", "const:4:8"]]
+ 00c3eb2c ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e8a8 bytes 06720094
+ 00c3eb2c bytes 09720094
- 00c3e8cc ["COPY", "tmp:0:8", ["const:670:8"]]
- 00c3e8cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e8cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e8cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3eb50 ["COPY", "tmp:0:8", ["const:900:8"]]
+ 00c3eb50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eb50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eb50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e8cc bytes 08c11991
+ 00c3eb50 bytes 08012491
- 00c3e914 ["INT_ADD", "register:40f0:8", ["const:c3e914:8", "const:4:8"]]
- 00c3e914 ["CALL", null, ["callee:00c59350:8"]]
+ 00c3eb98 ["INT_ADD", "register:40f0:8", ["const:c3eb98:8", "const:4:8"]]
+ 00c3eb98 ["CALL", null, ["callee:00c59350:8"]]
- 00c3e914 bytes eb690094
+ 00c3eb98 bytes ee690094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a284ed9625b455b7197406841ec6849"></a>

### [`00c3e918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e918.md) → [`00c3eb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md) FUN_00c3eb9c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ec00",
      "incomplete_value": false,
      "site": "00c3ec00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e97c",
      "incomplete_value": false,
      "site": "00c3e97c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ec24",
      "incomplete_value": false,
      "site": "00c3ec24",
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
            "const:8d5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3e9a0",
      "incomplete_value": false,
      "site": "00c3e9a0",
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
            "const:960:8"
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
      "00c3ec00",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3ec24",
      "DATA",
      [
        "storage",
        "002b0960",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3ec00",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3ec24",
      "DATA",
      [
        "storage",
        "002b08d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e918.md#insn-00c3e94c) · [`00c3e970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e918.md#insn-00c3e970) · [`00c3e998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e918.md#insn-00c3e998)
- 新版 [`00c3ebd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ebd0) · [`00c3ebf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ebf4) · [`00c3ec1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eb9c.md#insn-00c3ec1c)

~~~diff
- 00c3e94c ["INT_ADD", "register:40f0:8", ["const:c3e94c:8", "const:4:8"]]
- 00c3e94c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ebd0 ["INT_ADD", "register:40f0:8", ["const:c3ebd0:8", "const:4:8"]]
+ 00c3ebd0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e94c bytes dd710094
+ 00c3ebd0 bytes e0710094
- 00c3e970 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3e970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ebf4 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3ebf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ebf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ebf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e970 bytes 08c11791
+ 00c3ebf4 bytes 08012291
- 00c3e998 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00c3e998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3e998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ec1c ["COPY", "tmp:0:8", ["const:8d5:8"]]
+ 00c3ec1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ec1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ec1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3e998 bytes 08812591
+ 00c3ec1c bytes 08552391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6454a136678b40dfb3a8043288a26dfb"></a>

### [`00c3e9c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e9c8.md) → [`00c3ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md) FUN_00c3ec4c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ecb0",
      "incomplete_value": false,
      "site": "00c3ecb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ea2c",
      "incomplete_value": false,
      "site": "00c3ea2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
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
      "00c3ecb0",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3ecb0",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3e9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e9c8.md#insn-00c3e9fc) · [`00c3ea20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e9c8.md#insn-00c3ea20) · [`00c3ea74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e9c8.md#insn-00c3ea74)
- 新版 [`00c3ec80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3ec80) · [`00c3eca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3eca4) · [`00c3ecf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ec4c.md#insn-00c3ecf8)

~~~diff
- 00c3e9fc ["INT_ADD", "register:40f0:8", ["const:c3e9fc:8", "const:4:8"]]
- 00c3e9fc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ec80 ["INT_ADD", "register:40f0:8", ["const:c3ec80:8", "const:4:8"]]
+ 00c3ec80 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3e9fc bytes b1710094
+ 00c3ec80 bytes b4710094
- 00c3ea20 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3ea20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ea20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ea20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3eca4 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3eca4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eca4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3eca4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ea20 bytes 08c11791
+ 00c3eca4 bytes 08012291
- 00c3ea74 ["INT_ADD", "register:40f0:8", ["const:c3ea74:8", "const:4:8"]]
- 00c3ea74 ["CALL", null, ["callee:00c59350:8"]]
+ 00c3ecf8 ["INT_ADD", "register:40f0:8", ["const:c3ecf8:8", "const:4:8"]]
+ 00c3ecf8 ["CALL", null, ["callee:00c59350:8"]]
- 00c3ea74 bytes 93690094
+ 00c3ecf8 bytes 96690094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6abd7bf60e9cfd52f2328a96feb0aa0"></a>

### [`00c3ea78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ea78.md) → [`00c3ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md) FUN_00c3ecfc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.70% / 新版 90.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ed60",
      "incomplete_value": false,
      "site": "00c3ed60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eadc",
      "incomplete_value": false,
      "site": "00c3eadc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ed84",
      "incomplete_value": false,
      "site": "00c3ed84",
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
            "const:a0c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eb00",
      "incomplete_value": false,
      "site": "00c3eb00",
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
            "const:a97:8"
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
      "00c3ed60",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3ed84",
      "DATA",
      [
        "storage",
        "002a8a97",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3ed60",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3ed84",
      "DATA",
      [
        "storage",
        "002a8a0c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3eaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ea78.md#insn-00c3eaac) · [`00c3ead0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ea78.md#insn-00c3ead0) · [`00c3eaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ea78.md#insn-00c3eaf0)
- 新版 [`00c3ed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed30) · [`00c3ed54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed54) · [`00c3ed74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ecfc.md#insn-00c3ed74)

~~~diff
- 00c3eaac ["INT_ADD", "register:40f0:8", ["const:c3eaac:8", "const:4:8"]]
- 00c3eaac ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ed30 ["INT_ADD", "register:40f0:8", ["const:c3ed30:8", "const:4:8"]]
+ 00c3ed30 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3eaac bytes 85710094
+ 00c3ed30 bytes 88710094
- 00c3ead0 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3ead0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ead0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3ead0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ed54 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3ed54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ed54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ed54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3ead0 bytes 08c11791
+ 00c3ed54 bytes 08012291
- 00c3eaf0 ["COPY", "tmp:0:8", ["const:a97:8"]]
- 00c3eaf0 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
- 00c3eaf0 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
- 00c3eaf0 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
+ 00c3ed74 ["COPY", "tmp:0:8", ["const:a0c:8"]]
+ 00c3ed74 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
+ 00c3ed74 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
+ 00c3ed74 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
- 00c3eaf0 bytes 6b5d2a91
+ 00c3ed74 bytes 6b312891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-734a6dd01f457989a341f1bcf1a4b4a9"></a>

### [`00c3eb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eb24.md) → [`00c3eda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md) FUN_00c3eda8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3ee0c",
      "incomplete_value": false,
      "site": "00c3ee0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:880:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3eb88",
      "incomplete_value": false,
      "site": "00c3eb88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:5f0:8"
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
      "00c3ee0c",
      "DATA",
      [
        "storage",
        "00c985f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3ee0c",
      "DATA",
      [
        "storage",
        "00c98880",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3eb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eb24.md#insn-00c3eb58) · [`00c3eb7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eb24.md#insn-00c3eb7c) · [`00c3ebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eb24.md#insn-00c3ebd0)
- 新版 [`00c3eddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3eddc) · [`00c3ee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3ee00) · [`00c3ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3eda8.md#insn-00c3ee54)

~~~diff
- 00c3eb58 ["INT_ADD", "register:40f0:8", ["const:c3eb58:8", "const:4:8"]]
- 00c3eb58 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3eddc ["INT_ADD", "register:40f0:8", ["const:c3eddc:8", "const:4:8"]]
+ 00c3eddc ["CALL", null, ["callee:00c5b350:8"]]
- 00c3eb58 bytes 5a710094
+ 00c3eddc bytes 5d710094
- 00c3eb7c ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00c3eb7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eb7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3eb7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ee00 ["COPY", "tmp:0:8", ["const:880:8"]]
+ 00c3ee00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ee00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ee00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3eb7c bytes 08c11791
+ 00c3ee00 bytes 08012291
- 00c3ebd0 ["INT_ADD", "register:40f0:8", ["const:c3ebd0:8", "const:4:8"]]
- 00c3ebd0 ["CALL", null, ["callee:00c59350:8"]]
+ 00c3ee54 ["INT_ADD", "register:40f0:8", ["const:c3ee54:8", "const:4:8"]]
+ 00c3ee54 ["CALL", null, ["callee:00c59350:8"]]
- 00c3ebd0 bytes 3c690094
+ 00c3ee54 bytes 3f690094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-857be368b4752fc053f1be0567dade77"></a>

### [`00c3eec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eec0.md) → [`00c3f144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md) FUN_00c3f144

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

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
      "definition_site": "00c3f1ac",
      "incomplete_value": true,
      "site": "00c3f1b8",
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
                "const:143:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3ef28",
      "incomplete_value": true,
      "site": "00c3ef34",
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
                "const:1e6:8"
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
      "definition_site": "00c3f1b0",
      "incomplete_value": true,
      "site": "00c3f1bc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00c3ef2c",
      "incomplete_value": true,
      "site": "00c3ef38",
      "value": [
        "LOAD",
        "8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3f1ac",
      "READ",
      [
        "storage",
        "002bb1e6",
        null,
        "string"
      ]
    ],
    [
      "00c3f1b0",
      "READ",
      [
        "storage",
        "002bb1f6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3f1ac",
      "READ",
      [
        "storage",
        "002bb143",
        null,
        "string"
      ]
    ],
    [
      "00c3f1b0",
      "READ",
      [
        "storage",
        "002bb153",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3ef08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eec0.md#insn-00c3ef08) · [`00c3ef20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eec0.md#insn-00c3ef20) · [`00c3ef58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3eec0.md#insn-00c3ef58)
- 新版 [`00c3f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f18c) · [`00c3f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f1a4) · [`00c3f1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f144.md#insn-00c3f1dc)

~~~diff
- 00c3ef08 ["INT_ADD", "register:40f0:8", ["const:c3ef08:8", "const:4:8"]]
- 00c3ef08 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3f18c ["INT_ADD", "register:40f0:8", ["const:c3f18c:8", "const:4:8"]]
+ 00c3f18c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3ef08 bytes 8e700094
+ 00c3f18c bytes 91700094
- 00c3ef20 ["COPY", "tmp:0:8", ["const:1e6:8"]]
- 00c3ef20 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c3ef20 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c3ef20 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c3f1a4 ["COPY", "tmp:0:8", ["const:143:8"]]
+ 00c3f1a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c3f1a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c3f1a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c3ef20 bytes 4a990791
+ 00c3f1a4 bytes 4a0d0591
- 00c3ef58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3ef58 ["INT_ADD", "register:40f0:8", ["const:c3ef58:8", "const:4:8"]]
- 00c3ef58 ["CALLIND", null, ["register:0:8"]]
+ 00c3f1dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3f1dc ["INT_ADD", "register:40f0:8", ["const:c3f1dc:8", "const:4:8"]]
+ 00c3f1dc ["CALLIND", null, ["register:0:8"]]
- 00c3ef58 bytes 00013fd6
+ 00c3f1dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0750bcc72913059154e6b5f46c3e630f"></a>

### [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) → [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) FUN_00c3f2c4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 7件 [`00c3ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ebd4.md) [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c4351c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md) [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 7件 [`00c3ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ee58.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.26% / 新版 96.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3f3e4",
      "incomplete_value": false,
      "site": "00c3f3e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f160",
      "incomplete_value": false,
      "site": "00c3f160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c3f3e4",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f3f0",
      "DATA",
      [
        "storage",
        "002af7df",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3f3e4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f3f0",
      "DATA",
      [
        "storage",
        "002af754",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md#insn-00c3f130) · [`00c3f154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md#insn-00c3f154) · [`00c3f1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md#insn-00c3f1b8)
- 新版 [`00c3f3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f3b4) · [`00c3f3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f3d8) · [`00c3f43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md#insn-00c3f43c)

~~~diff
- 00c3f130 ["INT_ADD", "register:40f0:8", ["const:c3f130:8", "const:4:8"]]
- 00c3f130 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3f3b4 ["INT_ADD", "register:40f0:8", ["const:c3f3b4:8", "const:4:8"]]
+ 00c3f3b4 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3f130 bytes e46f0094
+ 00c3f3b4 bytes e76f0094
- 00c3f154 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c3f154 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f154 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f154 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3f3d8 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c3f3d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3f3d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3f3d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3f154 bytes 08811b91
+ 00c3f3d8 bytes 08c12591
- 00c3f1b8 ["INT_ADD", "register:40f0:8", ["const:c3f1b8:8", "const:4:8"]]
- 00c3f1b8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3f43c ["INT_ADD", "register:40f0:8", ["const:c3f43c:8", "const:4:8"]]
+ 00c3f43c ["CALL", null, ["callee:00c5b350:8"]]
- 00c3f1b8 bytes c26f0094
+ 00c3f43c bytes c56f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-efe391bbbf46159a2a872ebeaa750721"></a>

### [`00c3f26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f26c.md) → [`00c3f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md) FUN_00c3f4f0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3f554",
      "incomplete_value": false,
      "site": "00c3f554",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f2d0",
      "incomplete_value": false,
      "site": "00c3f2d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c3f554",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3f554",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f26c.md#insn-00c3f2a0) · [`00c3f2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f26c.md#insn-00c3f2c4) · [`00c3f308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f26c.md#insn-00c3f308)
- 新版 [`00c3f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f524) · [`00c3f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f548) · [`00c3f58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f4f0.md#insn-00c3f58c)

~~~diff
- 00c3f2a0 ["INT_ADD", "register:40f0:8", ["const:c3f2a0:8", "const:4:8"]]
- 00c3f2a0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3f524 ["INT_ADD", "register:40f0:8", ["const:c3f524:8", "const:4:8"]]
+ 00c3f524 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3f2a0 bytes 886f0094
+ 00c3f524 bytes 8b6f0094
- 00c3f2c4 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c3f2c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f2c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3f2c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3f548 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c3f548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3f548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3f548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3f2c4 bytes 08811b91
+ 00c3f548 bytes 08c12591
- 00c3f308 ["INT_ADD", "register:40f0:8", ["const:c3f308:8", "const:4:8"]]
- 00c3f308 ["CALL", null, ["callee:00c59350:8"]]
+ 00c3f58c ["INT_ADD", "register:40f0:8", ["const:c3f58c:8", "const:4:8"]]
+ 00c3f58c ["CALL", null, ["callee:00c59350:8"]]
- 00c3f308 bytes 6e670094
+ 00c3f58c bytes 71670094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae91c1dc43e6b408f8e4ed2d550a241b"></a>

### [`00c3f4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md) → [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) FUN_00c3f768

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) · 呼出先 4件 [`00c400c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md) [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 4件 [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3f86c",
      "incomplete_value": false,
      "site": "00c3f878",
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
            "const:d6b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3f5e8",
      "incomplete_value": false,
      "site": "00c3f5f4",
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
            "const:dff:8"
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
      "00c3f850",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f878",
      "DATA",
      [
        "storage",
        "002b8dff",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c3f850",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3f878",
      "DATA",
      [
        "storage",
        "002b8d6b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md#insn-00c3f53c) · [`00c3f58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md#insn-00c3f58c) · [`00c3f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md#insn-00c3f5c0)
- 新版 [`00c3f7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f7c0) · [`00c3f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f810) · [`00c3f844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md#insn-00c3f844)

~~~diff
- 00c3f53c ["INT_ADD", "register:40f0:8", ["const:c3f53c:8", "const:4:8"]]
- 00c3f53c ["CALL", null, ["callee:00c40348:8"]]
+ 00c3f7c0 ["INT_ADD", "register:40f0:8", ["const:c3f7c0:8", "const:4:8"]]
+ 00c3f7c0 ["CALL", null, ["callee:00c40348:8"]]
- 00c3f53c bytes e2020094
+ 00c3f7c0 bytes e2020094
- 00c3f58c ["INT_ADD", "register:40f0:8", ["const:c3f58c:8", "const:4:8"]]
- 00c3f58c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3f810 ["INT_ADD", "register:40f0:8", ["const:c3f810:8", "const:4:8"]]
+ 00c3f810 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3f58c bytes cd6e0094
+ 00c3f810 bytes d06e0094
- 00c3f5c0 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c3f5c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c3f5c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c3f5c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c3f844 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c3f844 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c3f844 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c3f844 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c3f5c0 bytes 29811b91
+ 00c3f844 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aff1a6750bf6b26de9b7a7781b13c9d0"></a>

### [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) → [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) FUN_00c3f8d8

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 5件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) [`00c4c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md) [`00c4f678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md) · 呼出先 8件 [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) · 呼出先 8件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.02% / 新版 99.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3fd58",
      "incomplete_value": false,
      "site": "00c3fd58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3fad4",
      "incomplete_value": false,
      "site": "00c3fad4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:570:8"
          ]
        ]
      ]
    },
    "ordinal": 59,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3faec",
      "DATA",
      [
        "storage",
        "00c9a500",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3fd58",
      "DATA",
      [
        "storage",
        "00c9a570",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3faec",
      "DATA",
      [
        "storage",
        "00c9a790",
        null,
        "undefined *"
      ]
    ],
    [
      "00c3fd58",
      "DATA",
      [
        "storage",
        "00c9a800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3f6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md#insn-00c3f6c8) · [`00c3f6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md#insn-00c3f6d4) · [`00c3f6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md#insn-00c3f6dc)
- 新版 [`00c3f94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f94c) · [`00c3f958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f958) · [`00c3f960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md#insn-00c3f960)

~~~diff
- 00c3f6c8 ["INT_ADD", "register:40f0:8", ["const:c3f6c8:8", "const:4:8"]]
- 00c3f6c8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3f94c ["INT_ADD", "register:40f0:8", ["const:c3f94c:8", "const:4:8"]]
+ 00c3f94c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3f6c8 bytes 9e6e0094
+ 00c3f94c bytes a16e0094
- 00c3f6d4 ["INT_ADD", "register:40f0:8", ["const:c3f6d4:8", "const:4:8"]]
- 00c3f6d4 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c3f958 ["INT_ADD", "register:40f0:8", ["const:c3f958:8", "const:4:8"]]
+ 00c3f958 ["CALL", null, ["callee:00c5c470:8"]]
- 00c3f6d4 bytes c3720094
+ 00c3f958 bytes c6720094
- 00c3f6dc ["INT_ADD", "register:40f0:8", ["const:c3f6dc:8", "const:4:8"]]
- 00c3f6dc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3f960 ["INT_ADD", "register:40f0:8", ["const:c3f960:8", "const:4:8"]]
+ 00c3f960 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3f6dc bytes 796e0094
+ 00c3f960 bytes 7c6e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c574e77611927469dbdcf7e02200596a"></a>

### [`00c3fb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fb24.md) → [`00c3fda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md) FUN_00c3fda8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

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
      "definition_site": "00c3fe10",
      "incomplete_value": false,
      "site": "00c3fe10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3fb8c",
      "incomplete_value": false,
      "site": "00c3fb8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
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
      "00c3fe10",
      "DATA",
      [
        "storage",
        "00c9a5e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3fe10",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3fb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fb24.md#insn-00c3fb5c) · [`00c3fb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fb24.md#insn-00c3fb80) · [`00c3fbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fb24.md#insn-00c3fbc8)
- 新版 [`00c3fde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fde0) · [`00c3fe04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fe04) · [`00c3fe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md#insn-00c3fe4c)

~~~diff
- 00c3fb5c ["INT_ADD", "register:40f0:8", ["const:c3fb5c:8", "const:4:8"]]
- 00c3fb5c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3fde0 ["INT_ADD", "register:40f0:8", ["const:c3fde0:8", "const:4:8"]]
+ 00c3fde0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3fb5c bytes 596d0094
+ 00c3fde0 bytes 5c6d0094
- 00c3fb80 ["COPY", "tmp:0:8", ["const:5e0:8"]]
- 00c3fb80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fb80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fb80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3fe04 ["COPY", "tmp:0:8", ["const:870:8"]]
+ 00c3fe04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3fe04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3fe04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3fb80 bytes 08811791
+ 00c3fe04 bytes 08c12191
- 00c3fbc8 ["INT_ADD", "register:40f0:8", ["const:c3fbc8:8", "const:4:8"]]
- 00c3fbc8 ["CALL", null, ["callee:00c59350:8"]]
+ 00c3fe4c ["INT_ADD", "register:40f0:8", ["const:c3fe4c:8", "const:4:8"]]
+ 00c3fe4c ["CALL", null, ["callee:00c59350:8"]]
- 00c3fbc8 bytes 3e650094
+ 00c3fe4c bytes 41650094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21d77f7b046b2593d5cdc2df6f459733"></a>

### [`00c3fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md) → [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) FUN_00c3fe50

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 4件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) · 呼出先 7件 [`00c40a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40a00.md) [`00c40ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40ad8.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 4件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 7件 [`00c40c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md) [`00c40d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.76% / 新版 98.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c400bc",
      "incomplete_value": false,
      "site": "00c400bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3fe38",
      "incomplete_value": false,
      "site": "00c3fe38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3ffa4",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c400bc",
      "DATA",
      [
        "storage",
        "00c987c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c3ffa4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c400bc",
      "DATA",
      [
        "storage",
        "00c98a50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3fcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md#insn-00c3fcf0) · [`00c3fd14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md#insn-00c3fd14) · [`00c3fe00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md#insn-00c3fe00)
- 新版 [`00c3ff74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c3ff74) · [`00c3ff98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c3ff98) · [`00c40084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md#insn-00c40084)

~~~diff
- 00c3fcf0 ["INT_ADD", "register:40f0:8", ["const:c3fcf0:8", "const:4:8"]]
- 00c3fcf0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3ff74 ["INT_ADD", "register:40f0:8", ["const:c3ff74:8", "const:4:8"]]
+ 00c3ff74 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3fcf0 bytes f46c0094
+ 00c3ff74 bytes f76c0094
- 00c3fd14 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c3fd14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fd14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c3fd14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3ff98 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c3ff98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ff98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3ff98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c3fd14 bytes 08811b91
+ 00c3ff98 bytes 08c12591
- 00c3fe00 ["INT_ADD", "register:40f0:8", ["const:c3fe00:8", "const:4:8"]]
- 00c3fe00 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c40084 ["INT_ADD", "register:40f0:8", ["const:c40084:8", "const:4:8"]]
+ 00c40084 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3fe00 bytes b06c0094
+ 00c40084 bytes b36c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bbb72632913d8ca12b41da685449542"></a>

### [`00c3ff90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md) → [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) FUN_00c40214

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) · 呼出先 3件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 3件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 3件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c402f0",
      "incomplete_value": false,
      "site": "00c402f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4006c",
      "incomplete_value": false,
      "site": "00c4006c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c40310",
      "incomplete_value": false,
      "site": "00c40310",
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
            "const:572:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4008c",
      "incomplete_value": false,
      "site": "00c4008c",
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
            "const:5fd:8"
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
      "00c402f0",
      "DATA",
      [
        "storage",
        "00c990e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c40310",
      "DATA",
      [
        "storage",
        "002ae5fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c402f0",
      "DATA",
      [
        "storage",
        "00c99370",
        null,
        "undefined *"
      ]
    ],
    [
      "00c40310",
      "DATA",
      [
        "storage",
        "002ae572",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3fff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md#insn-00c3fff0) · [`00c40038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md#insn-00c40038) · [`00c40060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md#insn-00c40060)
- 新版 [`00c40274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c40274) · [`00c402bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c402bc) · [`00c402e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md#insn-00c402e4)

~~~diff
- 00c3fff0 ["INT_ADD", "register:40f0:8", ["const:c3fff0:8", "const:4:8"]]
- 00c3fff0 ["CALL", null, ["callee:00c41090:8"]]
+ 00c40274 ["INT_ADD", "register:40f0:8", ["const:c40274:8", "const:4:8"]]
+ 00c40274 ["CALL", null, ["callee:00c41090:8"]]
- 00c3fff0 bytes 87030094
+ 00c40274 bytes 87030094
- 00c40038 ["INT_ADD", "register:40f0:8", ["const:c40038:8", "const:4:8"]]
- 00c40038 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c402bc ["INT_ADD", "register:40f0:8", ["const:c402bc:8", "const:4:8"]]
+ 00c402bc ["CALL", null, ["callee:00c5b350:8"]]
- 00c40038 bytes 226c0094
+ 00c402bc bytes 256c0094
- 00c40060 ["COPY", "tmp:0:8", ["const:e0:8"]]
- 00c40060 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c40060 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c40060 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c402e4 ["COPY", "tmp:0:8", ["const:370:8"]]
+ 00c402e4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c402e4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c402e4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c40060 bytes 4a810391
+ 00c402e4 bytes 4ac10d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43d7c6283bb56e3f4fc7582a8253c641"></a>

### [`00c400c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md) → [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) FUN_00c40348

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3f4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md) [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) · 呼出先 6件 [`00c4d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d2b8.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md)
- 新版 呼出元 3件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) · 呼出先 6件 [`00c4d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d53c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.91% / 新版 98.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4056c",
      "incomplete_value": false,
      "site": "00c40570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c402e8",
      "incomplete_value": false,
      "site": "00c402ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:110:8"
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
      "00c40570",
      "DATA",
      [
        "storage",
        "00c9a110",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c40570",
      "DATA",
      [
        "storage",
        "00c9a3a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md#insn-00c40290) · [`00c402e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md#insn-00c402e8) · [`00c402f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md#insn-00c402f0)
- 新版 [`00c40514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c40514) · [`00c4056c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c4056c) · [`00c40574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md#insn-00c40574)

~~~diff
- 00c40290 ["INT_ADD", "register:40f0:8", ["const:c40290:8", "const:4:8"]]
- 00c40290 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c40514 ["INT_ADD", "register:40f0:8", ["const:c40514:8", "const:4:8"]]
+ 00c40514 ["CALL", null, ["callee:00c5b350:8"]]
- 00c40290 bytes 8c6b0094
+ 00c40514 bytes 8f6b0094
- 00c402e8 ["COPY", "tmp:0:8", ["const:110:8"]]
- 00c402e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c402e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c402e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4056c ["COPY", "tmp:0:8", ["const:3a0:8"]]
+ 00c4056c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4056c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4056c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c402e8 bytes 08410491
+ 00c4056c bytes 08810e91
- 00c402f0 ["INT_ADD", "register:40f0:8", ["const:c402f0:8", "const:4:8"]]
- 00c402f0 ["CALL", null, ["callee:00c4d53c:8"]]
+ 00c40574 ["INT_ADD", "register:40f0:8", ["const:c40574:8", "const:4:8"]]
+ 00c40574 ["CALL", null, ["callee:00c4d53c:8"]]
- 00c402f0 bytes f2330094
+ 00c40574 bytes f2330094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07aadc88d5cb6571f71b597348337dcd"></a>

### [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) → [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) FUN_00c40624

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3f4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f4e4.md) · 呼出先 13件 [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c3ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3ebd4.md) [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) [`00c475b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md)
- 新版 呼出元 2件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f768.md) · 呼出先 13件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c3ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3ee58.md) [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.10% / 新版 98.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4086c",
      "incomplete_value": false,
      "site": "00c4086c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c405e8",
      "incomplete_value": false,
      "site": "00c405e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:340:8"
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
      "definition_site": "00c40ad4",
      "incomplete_value": false,
      "site": "00c40ad4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40850",
      "incomplete_value": false,
      "site": "00c40850",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:260:8"
          ]
        ]
      ]
    },
    "ordinal": 58,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c407b0",
      "DATA",
      [
        "storage",
        "00c9a198",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4086c",
      "DATA",
      [
        "storage",
        "00c9a340",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4095c",
      "DATA",
      [
        "storage",
        "00c9a420",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c407b0",
      "DATA",
      [
        "storage",
        "00c9a428",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4086c",
      "DATA",
      [
        "storage",
        "00c9a5d0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4095c",
      "DATA",
      [
        "storage",
        "00c9a6b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c403d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md#insn-00c403d4) · [`00c40458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md#insn-00c40458) · [`00c40478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md#insn-00c40478)
- 新版 [`00c40658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c40658) · [`00c406dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c406dc) · [`00c406fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md#insn-00c406fc)

~~~diff
- 00c403d4 ["INT_ADD", "register:40f0:8", ["const:c403d4:8", "const:4:8"]]
- 00c403d4 ["CALL", null, ["callee:00c3ee58:8"]]
+ 00c40658 ["INT_ADD", "register:40f0:8", ["const:c40658:8", "const:4:8"]]
+ 00c40658 ["CALL", null, ["callee:00c3ee58:8"]]
- 00c403d4 bytes 00faff97
+ 00c40658 bytes 00faff97
- 00c40458 ["INT_ADD", "register:40f0:8", ["const:c40458:8", "const:4:8"]]
- 00c40458 ["CALL", null, ["callee:00c3f2c4:8"]]
+ 00c406dc ["INT_ADD", "register:40f0:8", ["const:c406dc:8", "const:4:8"]]
+ 00c406dc ["CALL", null, ["callee:00c3f2c4:8"]]
- 00c40458 bytes fafaff97
+ 00c406dc bytes fafaff97
- 00c40478 ["INT_ADD", "register:40f0:8", ["const:c40478:8", "const:4:8"]]
- 00c40478 ["CALL", null, ["callee:00c47834:8"]]
+ 00c406fc ["INT_ADD", "register:40f0:8", ["const:c406fc:8", "const:4:8"]]
+ 00c406fc ["CALL", null, ["callee:00c47834:8"]]
- 00c40478 bytes 4e1c0094
+ 00c406fc bytes 4e1c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52064f2e63a4432892e506e27690dbf0"></a>

### [`00c40960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40960.md) → [`00c40be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md) FUN_00c40be4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c40c48",
      "incomplete_value": false,
      "site": "00c40c48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c409c4",
      "incomplete_value": false,
      "site": "00c409c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c40c48",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c40c48",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40960.md#insn-00c40994) · [`00c409b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40960.md#insn-00c409b8) · [`00c409fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40960.md#insn-00c409fc)
- 新版 [`00c40c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c18) · [`00c40c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c3c) · [`00c40c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40be4.md#insn-00c40c80)

~~~diff
- 00c40994 ["INT_ADD", "register:40f0:8", ["const:c40994:8", "const:4:8"]]
- 00c40994 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c40c18 ["INT_ADD", "register:40f0:8", ["const:c40c18:8", "const:4:8"]]
+ 00c40c18 ["CALL", null, ["callee:00c5b350:8"]]
- 00c40994 bytes cb690094
+ 00c40c18 bytes ce690094
- 00c409b8 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c409b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c409b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c409b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c40c3c ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c40c3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c40c3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c40c3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c409b8 bytes 08811b91
+ 00c40c3c bytes 08c12591
- 00c409fc ["INT_ADD", "register:40f0:8", ["const:c409fc:8", "const:4:8"]]
- 00c409fc ["CALL", null, ["callee:00c59350:8"]]
+ 00c40c80 ["INT_ADD", "register:40f0:8", ["const:c40c80:8", "const:4:8"]]
+ 00c40c80 ["CALL", null, ["callee:00c59350:8"]]
- 00c409fc bytes b1610094
+ 00c40c80 bytes b4610094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40d3647beffe9ead62a93ea23a5f6915"></a>

### [`00c40ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40ad8.md) → [`00c40d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md) FUN_00c40d5c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c40dc8",
      "incomplete_value": false,
      "site": "00c40dc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c40b44",
      "incomplete_value": false,
      "site": "00c40b44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c40dc8",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c40dc8",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c40b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40ad8.md#insn-00c40b0c) · [`00c40b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40ad8.md#insn-00c40b34) · [`00c40b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40ad8.md#insn-00c40b3c)
- 新版 [`00c40d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40d90) · [`00c40db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40db8) · [`00c40dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40d5c.md#insn-00c40dc0)

~~~diff
- 00c40b0c ["INT_ADD", "register:40f0:8", ["const:c40b0c:8", "const:4:8"]]
- 00c40b0c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c40d90 ["INT_ADD", "register:40f0:8", ["const:c40d90:8", "const:4:8"]]
+ 00c40d90 ["CALL", null, ["callee:00c5b350:8"]]
- 00c40b0c bytes 6d690094
+ 00c40d90 bytes 70690094
- 00c40b34 ["INT_ADD", "register:40f0:8", ["const:c40b34:8", "const:4:8"]]
- 00c40b34 ["CALL", null, ["callee:00c59310:8"]]
+ 00c40db8 ["INT_ADD", "register:40f0:8", ["const:c40db8:8", "const:4:8"]]
+ 00c40db8 ["CALL", null, ["callee:00c59310:8"]]
- 00c40b34 bytes 53610094
+ 00c40db8 bytes 56610094
- 00c40b3c ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c40b3c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c40b3c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c40b3c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c40dc0 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c40dc0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c40dc0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c40dc0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c40b3c bytes 29811b91
+ 00c40dc0 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46cba394bea1a002bf6db3757715e347"></a>

### [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) → [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) FUN_00c41090

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 14件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c3ff90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md) · 呼出先 42件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c3b1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b1a8.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c3dcf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md)
- 新版 呼出元 14件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) · 呼出先 42件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.64% / 新版 98.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41824",
      "incomplete_value": false,
      "site": "00c41824",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c415a0",
      "incomplete_value": false,
      "site": "00c415a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c41c64",
      "incomplete_value": false,
      "site": "00c41c64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c419e0",
      "incomplete_value": false,
      "site": "00c419e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "ordinal": 105,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42310",
      "incomplete_value": false,
      "site": "00c42310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4208c",
      "incomplete_value": false,
      "site": "00c4208c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:8c0:8"
          ]
        ]
      ]
    },
    "ordinal": 164,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c41164",
      "READ",
      [
        "storage",
        "00c98a00",
        null,
        "undefined1"
      ]
    ],
    [
      "00c41174",
      "READ",
      [
        "storage",
        "00c98a01",
        null,
        "undefined1"
      ]
    ],
    [
      "00c411a0",
      "READ",
      [
        "storage",
        "00c98a10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c41164",
      "READ",
      [
        "storage",
        "00c98c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c41174",
      "READ",
      [
        "storage",
        "00c98c91",
        null,
        "undefined1"
      ]
    ],
    [
      "00c411a0",
      "READ",
      [
        "storage",
        "00c98ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c412c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md#insn-00c412c4) · [`00c41324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md#insn-00c41324) · [`00c418c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md#insn-00c418c8)
- 新版 [`00c41548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c41548) · [`00c415a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c415a8) · [`00c41b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md#insn-00c41b4c)

~~~diff
- 00c412c4 ["INT_ADD", "register:40f0:8", ["const:c412c4:8", "const:4:8"]]
- 00c412c4 ["CALL", null, ["callee:00c3b42c:8"]]
+ 00c41548 ["INT_ADD", "register:40f0:8", ["const:c41548:8", "const:4:8"]]
+ 00c41548 ["CALL", null, ["callee:00c3b42c:8"]]
- 00c412c4 bytes b9e7ff97
+ 00c41548 bytes b9e7ff97
- 00c41324 ["INT_ADD", "register:40f0:8", ["const:c41324:8", "const:4:8"]]
- 00c41324 ["CALL", null, ["callee:00c3b42c:8"]]
+ 00c415a8 ["INT_ADD", "register:40f0:8", ["const:c415a8:8", "const:4:8"]]
+ 00c415a8 ["CALL", null, ["callee:00c3b42c:8"]]
- 00c41324 bytes a1e7ff97
+ 00c415a8 bytes a1e7ff97
- 00c418c8 ["INT_ADD", "register:40f0:8", ["const:c418c8:8", "const:4:8"]]
- 00c418c8 ["CALL", null, ["callee:00c3b42c:8"]]
+ 00c41b4c ["INT_ADD", "register:40f0:8", ["const:c41b4c:8", "const:4:8"]]
+ 00c41b4c ["CALL", null, ["callee:00c3b42c:8"]]
- 00c418c8 bytes 38e6ff97
+ 00c41b4c bytes 38e6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3436be9c67693b035d8e550be363c3bc"></a>

### [`00c4219c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4219c.md) → [`00c42420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md) FUN_00c42420

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42490",
      "incomplete_value": false,
      "site": "00c42490",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:f80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4220c",
      "incomplete_value": false,
      "site": "00c4220c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "00c42490",
      "DATA",
      [
        "storage",
        "00c98cf0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42490",
      "DATA",
      [
        "storage",
        "00c98f80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c421dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4219c.md#insn-00c421dc) · [`00c42200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4219c.md#insn-00c42200) · [`00c42258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4219c.md#insn-00c42258)
- 新版 [`00c42460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c42460) · [`00c42484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c42484) · [`00c424dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42420.md#insn-00c424dc)

~~~diff
- 00c421dc ["INT_ADD", "register:40f0:8", ["const:c421dc:8", "const:4:8"]]
- 00c421dc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c42460 ["INT_ADD", "register:40f0:8", ["const:c42460:8", "const:4:8"]]
+ 00c42460 ["CALL", null, ["callee:00c5b350:8"]]
- 00c421dc bytes b9630094
+ 00c42460 bytes bc630094
- 00c42200 ["COPY", "tmp:0:8", ["const:cf0:8"]]
- 00c42200 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42200 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42200 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42484 ["COPY", "tmp:0:8", ["const:f80:8"]]
+ 00c42484 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42484 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42484 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42200 bytes 08c13391
+ 00c42484 bytes 08013e91
- 00c42258 ["INT_ADD", "register:40f0:8", ["const:c42258:8", "const:4:8"]]
- 00c42258 ["CALL", null, ["callee:00c59350:8"]]
+ 00c424dc ["INT_ADD", "register:40f0:8", ["const:c424dc:8", "const:4:8"]]
+ 00c424dc ["CALL", null, ["callee:00c59350:8"]]
- 00c42258 bytes 9a5b0094
+ 00c424dc bytes 9d5b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40878a092c3ba6cb3db8ed711eb0c663"></a>

### [`00c4225c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4225c.md) → [`00c424e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md) FUN_00c424e0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42550",
      "incomplete_value": false,
      "site": "00c42550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c422cc",
      "incomplete_value": false,
      "site": "00c422cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c42550",
      "DATA",
      [
        "storage",
        "00c98d60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42550",
      "DATA",
      [
        "storage",
        "00c98ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4229c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4225c.md#insn-00c4229c) · [`00c422c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4225c.md#insn-00c422c0) · [`00c42314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c4225c.md#insn-00c42314)
- 新版 [`00c42520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42520) · [`00c42544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42544) · [`00c42598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c424e0.md#insn-00c42598)

~~~diff
- 00c4229c ["INT_ADD", "register:40f0:8", ["const:c4229c:8", "const:4:8"]]
- 00c4229c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c42520 ["INT_ADD", "register:40f0:8", ["const:c42520:8", "const:4:8"]]
+ 00c42520 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4229c bytes 89630094
+ 00c42520 bytes 8c630094
- 00c422c0 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c422c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c422c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c422c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42544 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 00c42544 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42544 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42544 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c422c0 bytes 08813591
+ 00c42544 bytes 08c13f91
- 00c42314 ["INT_ADD", "register:40f0:8", ["const:c42314:8", "const:4:8"]]
- 00c42314 ["CALL", null, ["callee:00c59350:8"]]
+ 00c42598 ["INT_ADD", "register:40f0:8", ["const:c42598:8", "const:4:8"]]
+ 00c42598 ["CALL", null, ["callee:00c59350:8"]]
- 00c42314 bytes 6b5b0094
+ 00c42598 bytes 6e5b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cfcd51f0e31fa854aa816d5489b3050"></a>

### [`00c42318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42318.md) → [`00c4259c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md) FUN_00c4259c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42610",
      "incomplete_value": false,
      "site": "00c42610",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4238c",
      "incomplete_value": false,
      "site": "00c4238c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:dd0:8"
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
      "00c42610",
      "DATA",
      [
        "storage",
        "00c98dd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42610",
      "DATA",
      [
        "storage",
        "00c99060",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42318.md#insn-00c4235c) · [`00c4237c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42318.md#insn-00c4237c) · [`00c42380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42318.md#insn-00c42380)
- 新版 [`00c425e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c425e0) · [`00c42600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c42600) · [`00c42604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4259c.md#insn-00c42604)

~~~diff
- 00c4235c ["INT_ADD", "register:40f0:8", ["const:c4235c:8", "const:4:8"]]
- 00c4235c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c425e0 ["INT_ADD", "register:40f0:8", ["const:c425e0:8", "const:4:8"]]
+ 00c425e0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4235c bytes 59630094
+ 00c425e0 bytes 5c630094
- 00c4237c ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42600 ["COPY", "register:4040:8", ["const:c99000:8"]]
- 00c4237c bytes a80200d0
+ 00c42600 bytes a80200f0
- 00c42380 ["COPY", "tmp:0:8", ["const:dd0:8"]]
- 00c42380 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42380 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42380 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42604 ["COPY", "tmp:0:8", ["const:60:8"]]
+ 00c42604 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42604 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42604 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42380 bytes 08413791
+ 00c42604 bytes 08810191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb805e55ceea120a5e6b08348ab397df"></a>

### [`00c423e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c423e4.md) → [`00c42668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md) FUN_00c42668

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.61% / 新版 96.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c426e8",
      "incomplete_value": false,
      "site": "00c426e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42464",
      "incomplete_value": false,
      "site": "00c42464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:e40:8"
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
      "00c426e8",
      "DATA",
      [
        "storage",
        "00c98e40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c426e8",
      "DATA",
      [
        "storage",
        "00c990d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c423e4.md#insn-00c42434) · [`00c42454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c423e4.md#insn-00c42454) · [`00c42458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c423e4.md#insn-00c42458)
- 新版 [`00c426b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426b8) · [`00c426d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426d8) · [`00c426dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42668.md#insn-00c426dc)

~~~diff
- 00c42434 ["INT_ADD", "register:40f0:8", ["const:c42434:8", "const:4:8"]]
- 00c42434 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c426b8 ["INT_ADD", "register:40f0:8", ["const:c426b8:8", "const:4:8"]]
+ 00c426b8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c42434 bytes 23630094
+ 00c426b8 bytes 26630094
- 00c42454 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c426d8 ["COPY", "register:4040:8", ["const:c99000:8"]]
- 00c42454 bytes a80200d0
+ 00c426d8 bytes a80200f0
- 00c42458 ["COPY", "tmp:0:8", ["const:e40:8"]]
- 00c42458 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42458 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42458 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c426dc ["COPY", "tmp:0:8", ["const:d0:8"]]
+ 00c426dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c426dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c426dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42458 bytes 08013991
+ 00c426dc bytes 08410391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43e6ca3078125898ca4520e02d71c213"></a>

### [`00c424d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c424d0.md) → [`00c42754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md) FUN_00c42754

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c427c4",
      "incomplete_value": false,
      "site": "00c427c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42540",
      "incomplete_value": false,
      "site": "00c42540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:f20:8"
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
      "00c427c4",
      "DATA",
      [
        "storage",
        "00c98f20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c427c4",
      "DATA",
      [
        "storage",
        "00c991b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c424d0.md#insn-00c42510) · [`00c42530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c424d0.md#insn-00c42530) · [`00c42534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c424d0.md#insn-00c42534)
- 新版 [`00c42794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c42794) · [`00c427b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c427b4) · [`00c427b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42754.md#insn-00c427b8)

~~~diff
- 00c42510 ["INT_ADD", "register:40f0:8", ["const:c42510:8", "const:4:8"]]
- 00c42510 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c42794 ["INT_ADD", "register:40f0:8", ["const:c42794:8", "const:4:8"]]
+ 00c42794 ["CALL", null, ["callee:00c5b350:8"]]
- 00c42510 bytes ec620094
+ 00c42794 bytes ef620094
- 00c42530 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c427b4 ["COPY", "register:4040:8", ["const:c99000:8"]]
- 00c42530 bytes a80200d0
+ 00c427b4 bytes a80200f0
- 00c42534 ["COPY", "tmp:0:8", ["const:f20:8"]]
- 00c42534 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42534 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42534 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c427b8 ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 00c427b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c427b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c427b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42534 bytes 08813c91
+ 00c427b8 bytes 08c10691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d73dc7892b4b33b81abc87da9a79d7b"></a>

### [`00c42590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42590.md) → [`00c42814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md) FUN_00c42814

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42884",
      "incomplete_value": false,
      "site": "00c42884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:220:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42600",
      "incomplete_value": false,
      "site": "00c42600",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "00c42884",
      "DATA",
      [
        "storage",
        "00c98f90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42884",
      "DATA",
      [
        "storage",
        "00c99220",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c425d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42590.md#insn-00c425d0) · [`00c425f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42590.md#insn-00c425f0) · [`00c425f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42590.md#insn-00c425f4)
- 新版 [`00c42854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42854) · [`00c42874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42874) · [`00c42878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42814.md#insn-00c42878)

~~~diff
- 00c425d0 ["INT_ADD", "register:40f0:8", ["const:c425d0:8", "const:4:8"]]
- 00c425d0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c42854 ["INT_ADD", "register:40f0:8", ["const:c42854:8", "const:4:8"]]
+ 00c42854 ["CALL", null, ["callee:00c5b350:8"]]
- 00c425d0 bytes bc620094
+ 00c42854 bytes bf620094
- 00c425f0 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c42874 ["COPY", "register:4040:8", ["const:c99000:8"]]
- 00c425f0 bytes a80200d0
+ 00c42874 bytes a80200f0
- 00c425f4 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 00c425f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c425f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c425f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42878 ["COPY", "tmp:0:8", ["const:220:8"]]
+ 00c42878 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42878 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42878 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c425f4 bytes 08413e91
+ 00c42878 bytes 08810891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3af067409416edf5583e78787184eb3"></a>

### [`00c42650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42650.md) → [`00c428d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md) FUN_00c428d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42948",
      "incomplete_value": false,
      "site": "00c42948",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c426c4",
      "incomplete_value": false,
      "site": "00c426c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:0:8"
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
      "00c42948",
      "DATA",
      [
        "storage",
        "00c99000",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42948",
      "DATA",
      [
        "storage",
        "00c99290",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42650.md#insn-00c42694) · [`00c426b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42650.md#insn-00c426b8) · [`00c42714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42650.md#insn-00c42714)
- 新版 [`00c42918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c42918) · [`00c4293c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c4293c) · [`00c42998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c428d4.md#insn-00c42998)

~~~diff
- 00c42694 ["INT_ADD", "register:40f0:8", ["const:c42694:8", "const:4:8"]]
- 00c42694 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c42918 ["INT_ADD", "register:40f0:8", ["const:c42918:8", "const:4:8"]]
+ 00c42918 ["CALL", null, ["callee:00c5b350:8"]]
- 00c42694 bytes 8b620094
+ 00c42918 bytes 8e620094
- 00c426b8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c426b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c426b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c426b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4293c ["COPY", "tmp:0:8", ["const:290:8"]]
+ 00c4293c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4293c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4293c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c426b8 bytes 08010091
+ 00c4293c bytes 08410a91
- 00c42714 ["INT_ADD", "register:40f0:8", ["const:c42714:8", "const:4:8"]]
- 00c42714 ["CALL", null, ["callee:00c59350:8"]]
+ 00c42998 ["INT_ADD", "register:40f0:8", ["const:c42998:8", "const:4:8"]]
+ 00c42998 ["CALL", null, ["callee:00c59350:8"]]
- 00c42714 bytes 6b5a0094
+ 00c42998 bytes 6e5a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b740b2b9c62d003bf105d5252dee7cdb"></a>

### [`00c42718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42718.md) → [`00c4299c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md) FUN_00c4299c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42a10",
      "incomplete_value": false,
      "site": "00c42a10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4278c",
      "incomplete_value": false,
      "site": "00c4278c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:70:8"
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
      "00c42a10",
      "DATA",
      [
        "storage",
        "00c99070",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c42a10",
      "DATA",
      [
        "storage",
        "00c99300",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4275c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42718.md#insn-00c4275c) · [`00c42780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42718.md#insn-00c42780) · [`00c427dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c42718.md#insn-00c427dc)
- 新版 [`00c429e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c429e0) · [`00c42a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c42a04) · [`00c42a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c4299c.md#insn-00c42a60)

~~~diff
- 00c4275c ["INT_ADD", "register:40f0:8", ["const:c4275c:8", "const:4:8"]]
- 00c4275c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c429e0 ["INT_ADD", "register:40f0:8", ["const:c429e0:8", "const:4:8"]]
+ 00c429e0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4275c bytes 59620094
+ 00c429e0 bytes 5c620094
- 00c42780 ["COPY", "tmp:0:8", ["const:70:8"]]
- 00c42780 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c42780 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c42780 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c42a04 ["COPY", "tmp:0:8", ["const:300:8"]]
+ 00c42a04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42a04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c42a04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c42780 bytes 08c10191
+ 00c42a04 bytes 08010c91
- 00c427dc ["INT_ADD", "register:40f0:8", ["const:c427dc:8", "const:4:8"]]
- 00c427dc ["CALL", null, ["callee:00c59350:8"]]
+ 00c42a60 ["INT_ADD", "register:40f0:8", ["const:c42a60:8", "const:4:8"]]
+ 00c42a60 ["CALL", null, ["callee:00c59350:8"]]
- 00c427dc bytes 395a0094
+ 00c42a60 bytes 3c5a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a01f95cc094647bb6f5b4276ddb21f99"></a>

### [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) → [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) FUN_00c42a64

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 12件 [`00c3b1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b1a8.md) [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c472c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c472c8.md) [`00c473bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c473bc.md)
- 新版 呼出元 2件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 12件 [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c4754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md) [`00c47640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.04% / 新版 97.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c42da8",
      "incomplete_value": false,
      "site": "00c42da8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:4c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42b24",
      "incomplete_value": false,
      "site": "00c42b24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c430c4",
      "incomplete_value": false,
      "site": "00c430c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c42e40",
      "incomplete_value": false,
      "site": "00c42e40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:310:8"
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43340",
      "incomplete_value": false,
      "site": "00c43340",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:530:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c430bc",
      "incomplete_value": false,
      "site": "00c430bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:2a0:8"
          ]
        ]
      ]
    },
    "ordinal": 53,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c42ac4",
      "DATA",
      [
        "storage",
        "00312b5c",
        "switchD_00c42848::switchdataD_00312b5c",
        "ushort"
      ]
    ],
    [
      "00c42bfc",
      "PARAM",
      [
        "storage",
        "002ad25e",
        null,
        "string"
      ]
    ],
    [
      "00c42c14",
      "PARAM",
      [
        "storage",
        "002ac539",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c42ac4",
      "DATA",
      [
        "storage",
        "00312b5c",
        "switchD_00c42acc::switchdataD_00312b5c",
        "ushort"
      ]
    ],
    [
      "00c42bfc",
      "PARAM",
      [
        "storage",
        "002ad1d3",
        null,
        "string"
      ]
    ],
    [
      "00c42c14",
      "PARAM",
      [
        "storage",
        "002ac4ae",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c42d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md#insn-00c42d2c) · [`00c4283c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md#insn-00c4283c) · [`00c42854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md#insn-00c42854)
- 新版 [`00c42fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42fb0) · [`00c42ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42ac0) · [`00c42ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md#insn-00c42ad8)

~~~diff
- 00c42d2c ["INT_ADD", "register:40f0:8", ["const:c42d2c:8", "const:4:8"]]
- 00c42d2c ["CALL", null, ["callee:00c3b42c:8"]]
+ 00c42fb0 ["INT_ADD", "register:40f0:8", ["const:c42fb0:8", "const:4:8"]]
+ 00c42fb0 ["CALL", null, ["callee:00c3b42c:8"]]
- 00c42d2c bytes 1fe1ff97
+ 00c42fb0 bytes 1fe1ff97
- 00c4283c ["COPY", "register:4078:8", ["const:c4284c:8"]]
+ 00c42ac0 ["COPY", "register:4078:8", ["const:c42ad0:8"]]
- 00c4283c bytes 8f000010
+ 00c42ac0 bytes 8f000010
- 00c42854 ["INT_ADD", "register:40f0:8", ["const:c42854:8", "const:4:8"]]
- 00c42854 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c42ad8 ["INT_ADD", "register:40f0:8", ["const:c42ad8:8", "const:4:8"]]
+ 00c42ad8 ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c42854 bytes 42e5ff97
+ 00c42ad8 bytes 42e5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc36d2836347dbcdf1527f599fa5df96"></a>

### [`00c43160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43160.md) → [`00c433e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md) FUN_00c433e4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 3件 [`00c4a5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a5ec.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 3件 [`00c4a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.33% / 新版 98.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43610",
      "incomplete_value": false,
      "site": "00c43610",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4338c",
      "incomplete_value": false,
      "site": "00c4338c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c436e8",
      "incomplete_value": false,
      "site": "00c436e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43464",
      "incomplete_value": false,
      "site": "00c43464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:850:8"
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
      "00c43610",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c436e8",
      "DATA",
      [
        "storage",
        "00c99850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43610",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c436e8",
      "DATA",
      [
        "storage",
        "00c99ae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4335c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43160.md#insn-00c4335c) · [`00c43380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43160.md#insn-00c43380) · [`00c43434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43160.md#insn-00c43434)
- 新版 [`00c435e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c435e0) · [`00c43604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c43604) · [`00c436b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c436b8)

~~~diff
- 00c4335c ["INT_ADD", "register:40f0:8", ["const:c4335c:8", "const:4:8"]]
- 00c4335c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c435e0 ["INT_ADD", "register:40f0:8", ["const:c435e0:8", "const:4:8"]]
+ 00c435e0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4335c bytes 595f0094
+ 00c435e0 bytes 5c5f0094
- 00c43380 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c43380 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c43380 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c43380 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c43604 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c43604 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c43604 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c43604 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c43380 bytes 4a811b91
+ 00c43604 bytes 4ac12591
- 00c43434 ["INT_ADD", "register:40f0:8", ["const:c43434:8", "const:4:8"]]
- 00c43434 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c436b8 ["INT_ADD", "register:40f0:8", ["const:c436b8:8", "const:4:8"]]
+ 00c436b8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c43434 bytes 235f0094
+ 00c436b8 bytes 265f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0fc345dc3c88af09cbde55f064b3347f"></a>

### [`00c4351c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md) → [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) FUN_00c437a0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c4351c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md) · 呼出先 5件 [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c4351c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) · 呼出先 5件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43868",
      "incomplete_value": false,
      "site": "00c43868",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c435e4",
      "incomplete_value": false,
      "site": "00c435e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:9a0:8"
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
      "00c43868",
      "DATA",
      [
        "storage",
        "00c999a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43918",
      "DATA",
      [
        "storage",
        "00c999a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c439c8",
      "DATA",
      [
        "storage",
        "00c99a10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43868",
      "DATA",
      [
        "storage",
        "00c99c30",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43918",
      "DATA",
      [
        "storage",
        "00c99c30",
        null,
        "undefined *"
      ]
    ],
    [
      "00c439c8",
      "DATA",
      [
        "storage",
        "00c99ca0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4357c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md#insn-00c4357c) · [`00c4358c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md#insn-00c4358c) · [`00c435b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c4351c.md#insn-00c435b4)
- 新版 [`00c43800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43800) · [`00c43810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43810) · [`00c43838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43838)

~~~diff
- 00c4357c ["INT_ADD", "register:40f0:8", ["const:c4357c:8", "const:4:8"]]
- 00c4357c ["CALL", null, ["callee:00c3f2c4:8"]]
+ 00c43800 ["INT_ADD", "register:40f0:8", ["const:c43800:8", "const:4:8"]]
+ 00c43800 ["CALL", null, ["callee:00c3f2c4:8"]]
- 00c4357c bytes b1eeff97
+ 00c43800 bytes b1eeff97
- 00c4358c ["INT_ADD", "register:40f0:8", ["const:c4358c:8", "const:4:8"]]
- 00c4358c ["CALL", null, ["local:b0:8"]]
+ 00c43810 ["INT_ADD", "register:40f0:8", ["const:c43810:8", "const:4:8"]]
+ 00c43810 ["CALL", null, ["local:b0:8"]]
- 00c4358c bytes e4ffff97
+ 00c43810 bytes e4ffff97
- 00c435b4 ["INT_ADD", "register:40f0:8", ["const:c435b4:8", "const:4:8"]]
- 00c435b4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c43838 ["INT_ADD", "register:40f0:8", ["const:c43838:8", "const:4:8"]]
+ 00c43838 ["CALL", null, ["callee:00c5b350:8"]]
- 00c435b4 bytes c35e0094
+ 00c43838 bytes c65e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-068fa4722a7e23eeb30eea2d47309751"></a>

### [`00c43784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43784.md) → [`00c43a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md) FUN_00c43a08

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43a6c",
      "incomplete_value": true,
      "site": "00c43a6c",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c437e8",
      "incomplete_value": true,
      "site": "00c437e8",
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
            "const:a80:8"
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
      "00c43a6c",
      "DATA",
      [
        "storage",
        "00c99a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43a6c",
      "DATA",
      [
        "storage",
        "00c99d10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c437b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43784.md#insn-00c437b8) · [`00c437dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43784.md#insn-00c437dc) · [`00c43824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43784.md#insn-00c43824)
- 新版 [`00c43a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43a3c) · [`00c43a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43a60) · [`00c43aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43aa8)

~~~diff
- 00c437b8 ["INT_ADD", "register:40f0:8", ["const:c437b8:8", "const:4:8"]]
- 00c437b8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c43a3c ["INT_ADD", "register:40f0:8", ["const:c43a3c:8", "const:4:8"]]
+ 00c43a3c ["CALL", null, ["callee:00c5b350:8"]]
- 00c437b8 bytes 425e0094
+ 00c43a3c bytes 455e0094
- 00c437dc ["COPY", "tmp:0:8", ["const:a80:8"]]
- 00c437dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c437dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c437dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c43a60 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00c43a60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43a60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43a60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c437dc bytes 08012a91
+ 00c43a60 bytes 08413491
- 00c43824 ["INT_ADD", "register:40f0:8", ["const:c43824:8", "const:4:8"]]
- 00c43824 ["CALL", null, ["callee:00c59350:8"]]
+ 00c43aa8 ["INT_ADD", "register:40f0:8", ["const:c43aa8:8", "const:4:8"]]
+ 00c43aa8 ["CALL", null, ["callee:00c59350:8"]]
- 00c43824 bytes 27560094
+ 00c43aa8 bytes 2a560094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-420b01e01c889c3e4ce4bc309ded41b8"></a>

### [`00c43828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43828.md) → [`00c43aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md) FUN_00c43aac

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 4件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.78% / 新版 97.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43bc8",
      "incomplete_value": false,
      "site": "00c43bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43944",
      "incomplete_value": false,
      "site": "00c43944",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:af0:8"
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
      "00c43bc8",
      "DATA",
      [
        "storage",
        "00c99af0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43bc8",
      "DATA",
      [
        "storage",
        "00c99d80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43828.md#insn-00c43844) · [`00c43854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43828.md#insn-00c43854) · [`00c43910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43828.md#insn-00c43910)
- 新版 [`00c43ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43ac8) · [`00c43ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43ad8) · [`00c43b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43b94)

~~~diff
- 00c43844 ["INT_ADD", "register:40f0:8", ["const:c43844:8", "const:4:8"]]
- 00c43844 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c43ac8 ["INT_ADD", "register:40f0:8", ["const:c43ac8:8", "const:4:8"]]
+ 00c43ac8 ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c43844 bytes 46e1ff97
+ 00c43ac8 bytes 46e1ff97
- 00c43854 ["INT_ADD", "register:40f0:8", ["const:c43854:8", "const:4:8"]]
- 00c43854 ["CALL", null, ["callee:00c41090:8"]]
+ 00c43ad8 ["INT_ADD", "register:40f0:8", ["const:c43ad8:8", "const:4:8"]]
+ 00c43ad8 ["CALL", null, ["callee:00c41090:8"]]
- 00c43854 bytes 6ef5ff97
+ 00c43ad8 bytes 6ef5ff97
- 00c43910 ["INT_ADD", "register:40f0:8", ["const:c43910:8", "const:4:8"]]
- 00c43910 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c43b94 ["INT_ADD", "register:40f0:8", ["const:c43b94:8", "const:4:8"]]
+ 00c43b94 ["CALL", null, ["callee:00c5b350:8"]]
- 00c43910 bytes ec5d0094
+ 00c43b94 bytes ef5d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dee7fd3453ce8e17631f72dd20572d03"></a>

### [`00c43990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43990.md) → [`00c43c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md) FUN_00c43c14

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43c7c",
      "incomplete_value": false,
      "site": "00c43c7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c439f8",
      "incomplete_value": false,
      "site": "00c439f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c43ca8",
      "incomplete_value": false,
      "site": "00c43ca8",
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
            "const:f05:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43a24",
      "incomplete_value": false,
      "site": "00c43a24",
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
            "const:f99:8"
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
      "00c43c7c",
      "DATA",
      [
        "storage",
        "00c990e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43ca8",
      "DATA",
      [
        "storage",
        "002b7f99",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c43c7c",
      "DATA",
      [
        "storage",
        "00c99370",
        null,
        "undefined *"
      ]
    ],
    [
      "00c43ca8",
      "DATA",
      [
        "storage",
        "002b7f05",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c439c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43990.md#insn-00c439c8) · [`00c439ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43990.md#insn-00c439ec) · [`00c43a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43990.md#insn-00c43a0c)
- 新版 [`00c43c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c4c) · [`00c43c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c70) · [`00c43c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c90)

~~~diff
- 00c439c8 ["INT_ADD", "register:40f0:8", ["const:c439c8:8", "const:4:8"]]
- 00c439c8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c43c4c ["INT_ADD", "register:40f0:8", ["const:c43c4c:8", "const:4:8"]]
+ 00c43c4c ["CALL", null, ["callee:00c5b350:8"]]
- 00c439c8 bytes be5d0094
+ 00c43c4c bytes c15d0094
- 00c439ec ["COPY", "tmp:0:8", ["const:e0:8"]]
- 00c439ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c439ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c439ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c43c70 ["COPY", "tmp:0:8", ["const:370:8"]]
+ 00c43c70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43c70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c43c70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c439ec bytes 08810391
+ 00c43c70 bytes 08c10d91
- 00c43a0c ["COPY", "tmp:0:8", ["const:f99:8"]]
- 00c43a0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c43a0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c43a0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c43c90 ["COPY", "tmp:0:8", ["const:f05:8"]]
+ 00c43c90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c43c90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c43c90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c43a0c bytes 29653e91
+ 00c43c90 bytes 29153c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0665ca17fc0943af49c1fdba5271fe29"></a>

### [`00c43a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43a50.md) → [`00c43cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md) FUN_00c43cd4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 9件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 9件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.38% / 新版 98.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44164",
      "incomplete_value": false,
      "site": "00c44164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43ee0",
      "incomplete_value": false,
      "site": "00c43ee0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "ordinal": 60,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c43fc0",
      "DATA",
      [
        "storage",
        "00c99b60",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44054",
      "DATA",
      [
        "storage",
        "00c99bd0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44054",
      "DATA",
      [
        "storage",
        "00c99c40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c43fc0",
      "DATA",
      [
        "storage",
        "00c99df0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44054",
      "DATA",
      [
        "storage",
        "00c99e60",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44054",
      "DATA",
      [
        "storage",
        "00c99ed0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43a50.md#insn-00c43aec) · [`00c43b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43a50.md#insn-00c43b34) · [`00c43b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43a50.md#insn-00c43b64)
- 新版 [`00c43d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43d70) · [`00c43db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43db8) · [`00c43de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43de8)

~~~diff
- 00c43aec ["INT_ADD", "register:40f0:8", ["const:c43aec:8", "const:4:8"]]
- 00c43aec ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c43d70 ["INT_ADD", "register:40f0:8", ["const:c43d70:8", "const:4:8"]]
+ 00c43d70 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c43aec bytes 955d0094
+ 00c43d70 bytes 985d0094
- 00c43b34 ["INT_ADD", "register:40f0:8", ["const:c43b34:8", "const:4:8"]]
- 00c43b34 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c43db8 ["INT_ADD", "register:40f0:8", ["const:c43db8:8", "const:4:8"]]
+ 00c43db8 ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c43b34 bytes 8ae0ff97
+ 00c43db8 bytes 8ae0ff97
- 00c43b64 ["INT_ADD", "register:40f0:8", ["const:c43b64:8", "const:4:8"]]
- 00c43b64 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c43de8 ["INT_ADD", "register:40f0:8", ["const:c43de8:8", "const:4:8"]]
+ 00c43de8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c43b64 bytes 575d0094
+ 00c43de8 bytes 5a5d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ea0a42fe955023d0a4f654cf41d4153"></a>

### [`00c43f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43f20.md) → [`00c441a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md) FUN_00c441a4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 8件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 8件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.59% / 新版 98.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44488",
      "incomplete_value": true,
      "site": "00c44488",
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
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44204",
      "incomplete_value": true,
      "site": "00c44204",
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
            "const:d20:8"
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
      "00c442b0",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44488",
      "DATA",
      [
        "storage",
        "00c99d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c442b0",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44488",
      "DATA",
      [
        "storage",
        "00c99fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43f20.md#insn-00c43f48) · [`00c43f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43f20.md#insn-00c43f58) · [`00c43ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43f20.md#insn-00c43ff0)
- 新版 [`00c441cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c441cc) · [`00c441dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c441dc) · [`00c44274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c44274)

~~~diff
- 00c43f48 ["INT_ADD", "register:40f0:8", ["const:c43f48:8", "const:4:8"]]
- 00c43f48 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c441cc ["INT_ADD", "register:40f0:8", ["const:c441cc:8", "const:4:8"]]
+ 00c441cc ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c43f48 bytes 85dfff97
+ 00c441cc bytes 85dfff97
- 00c43f58 ["INT_ADD", "register:40f0:8", ["const:c43f58:8", "const:4:8"]]
- 00c43f58 ["CALL", null, ["callee:00c41090:8"]]
+ 00c441dc ["INT_ADD", "register:40f0:8", ["const:c441dc:8", "const:4:8"]]
+ 00c441dc ["CALL", null, ["callee:00c41090:8"]]
- 00c43f58 bytes adf3ff97
+ 00c441dc bytes adf3ff97
- 00c43ff0 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c43ff0 ["INT_CARRY", "register:105:1", ["register:40e0:8", "tmp:0:8"]]
- 00c43ff0 ["INT_SCARRY", "register:106:1", ["register:40e0:8", "tmp:0:8"]]
- 00c43ff0 ["INT_ADD", "tmp:1:8", ["register:40e0:8", "tmp:0:8"]]
+ 00c44274 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c44274 ["INT_CARRY", "register:105:1", ["register:40e0:8", "tmp:0:8"]]
+ 00c44274 ["INT_SCARRY", "register:106:1", ["register:40e0:8", "tmp:0:8"]]
+ 00c44274 ["INT_ADD", "tmp:1:8", ["register:40e0:8", "tmp:0:8"]]
- 00c43ff0 bytes 9c831b91
+ 00c44274 bytes 9cc32591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad7a22f12f13ae6dbc6f2fb5babb1a4b"></a>

### [`00c44468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44468.md) → [`00c446ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md) FUN_00c446ec

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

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
      "definition_site": "00c44750",
      "incomplete_value": false,
      "site": "00c44750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c444cc",
      "incomplete_value": false,
      "site": "00c444cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:e00:8"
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
      "00c44750",
      "DATA",
      [
        "storage",
        "00c99e00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c44750",
      "DATA",
      [
        "storage",
        "00c9a090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4449c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44468.md#insn-00c4449c) · [`00c444bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44468.md#insn-00c444bc) · [`00c444c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44468.md#insn-00c444c0)
- 新版 [`00c44720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44720) · [`00c44740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44740) · [`00c44744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44744)

~~~diff
- 00c4449c ["INT_ADD", "register:40f0:8", ["const:c4449c:8", "const:4:8"]]
- 00c4449c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c44720 ["INT_ADD", "register:40f0:8", ["const:c44720:8", "const:4:8"]]
+ 00c44720 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4449c bytes 095b0094
+ 00c44720 bytes 0c5b0094
- 00c444bc ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c44740 ["COPY", "register:4040:8", ["const:c9a000:8"]]
- 00c444bc bytes a80200b0
+ 00c44740 bytes a80200d0
- 00c444c0 ["COPY", "tmp:0:8", ["const:e00:8"]]
- 00c444c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c444c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c444c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c44744 ["COPY", "tmp:0:8", ["const:90:8"]]
+ 00c44744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c444c0 bytes 08013891
+ 00c44744 bytes 08410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65dd1284d81b03c080cac66628d3d698"></a>

### [`00c44504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44504.md) → [`00c44788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md) FUN_00c44788

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c447f0",
      "incomplete_value": false,
      "site": "00c447f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4456c",
      "incomplete_value": false,
      "site": "00c4456c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:a80:8"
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
      "00c447f0",
      "DATA",
      [
        "storage",
        "00c99a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c447f0",
      "DATA",
      [
        "storage",
        "00c99d10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4453c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44504.md#insn-00c4453c) · [`00c44560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44504.md#insn-00c44560) · [`00c445ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44504.md#insn-00c445ac)
- 新版 [`00c447c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c447c0) · [`00c447e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c447e4) · [`00c44830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c44830)

~~~diff
- 00c4453c ["INT_ADD", "register:40f0:8", ["const:c4453c:8", "const:4:8"]]
- 00c4453c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c447c0 ["INT_ADD", "register:40f0:8", ["const:c447c0:8", "const:4:8"]]
+ 00c447c0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4453c bytes e15a0094
+ 00c447c0 bytes e45a0094
- 00c44560 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 00c44560 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c44560 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c44560 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c447e4 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00c447e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c447e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c447e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c44560 bytes 08012a91
+ 00c447e4 bytes 08413491
- 00c445ac ["INT_ADD", "register:40f0:8", ["const:c445ac:8", "const:4:8"]]
- 00c445ac ["CALL", null, ["callee:00c59350:8"]]
+ 00c44830 ["INT_ADD", "register:40f0:8", ["const:c44830:8", "const:4:8"]]
+ 00c44830 ["CALL", null, ["callee:00c59350:8"]]
- 00c445ac bytes c5520094
+ 00c44830 bytes c8520094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df5eb9b30776f06a7cce39c2b02cd735"></a>

### [`00c4465c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c4465c.md) → [`00c448e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md) FUN_00c448e0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44944",
      "incomplete_value": true,
      "site": "00c44944",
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
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c446c0",
      "incomplete_value": true,
      "site": "00c446c0",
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
            "const:e70:8"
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
      "00c44944",
      "DATA",
      [
        "storage",
        "00c99e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c44944",
      "DATA",
      [
        "storage",
        "00c9a100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c44690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c4465c.md#insn-00c44690) · [`00c446b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c4465c.md#insn-00c446b0) · [`00c446b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c4465c.md#insn-00c446b4)
- 新版 [`00c44914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44914) · [`00c44934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44934) · [`00c44938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44938)

~~~diff
- 00c44690 ["INT_ADD", "register:40f0:8", ["const:c44690:8", "const:4:8"]]
- 00c44690 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c44914 ["INT_ADD", "register:40f0:8", ["const:c44914:8", "const:4:8"]]
+ 00c44914 ["CALL", null, ["callee:00c5b350:8"]]
- 00c44690 bytes 8c5a0094
+ 00c44914 bytes 8f5a0094
- 00c446b0 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c44934 ["COPY", "register:4040:8", ["const:c9a000:8"]]
- 00c446b0 bytes a80200b0
+ 00c44934 bytes a80200d0
- 00c446b4 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 00c446b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c446b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c446b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c44938 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 00c44938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c44938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c446b4 bytes 08c13991
+ 00c44938 bytes 08010491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4c685c0153096dfe4b9f5e783b46378"></a>

### [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) → [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) FUN_00c44980

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 7件 [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c3fb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fb24.md) [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) [`00c4c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 7件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c3fda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.34% / 新版 97.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44a54",
      "incomplete_value": false,
      "site": "00c44a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c447d0",
      "incomplete_value": false,
      "site": "00c447d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:a0:8"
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
      "definition_site": "00c44d54",
      "incomplete_value": false,
      "site": "00c44d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44ad0",
      "incomplete_value": false,
      "site": "00c44ad0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
          ]
        ]
      ]
    },
    "ordinal": 54,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c44e24",
      "incomplete_value": false,
      "site": "00c44e24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44ba0",
      "incomplete_value": false,
      "site": "00c44ba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "ordinal": 71,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c44a54",
      "DATA",
      [
        "storage",
        "00c9a0a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44b88",
      "DATA",
      [
        "storage",
        "00c9a5e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44bcc",
      "DATA",
      [
        "storage",
        "00c99ee0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c44a54",
      "DATA",
      [
        "storage",
        "00c9a330",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44b88",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c44bcc",
      "DATA",
      [
        "storage",
        "00c9a170",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4484c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md#insn-00c4484c) · [`00c44774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md#insn-00c44774) · [`00c4479c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md#insn-00c4479c)
- 新版 [`00c44ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c44ad0) · [`00c449f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c449f8) · [`00c44a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c44a20)

~~~diff
- 00c4484c ["INT_ADD", "register:40f0:8", ["const:c4484c:8", "const:4:8"]]
- 00c4484c ["CALL", null, ["callee:00c3f8d8:8"]]
+ 00c44ad0 ["INT_ADD", "register:40f0:8", ["const:c44ad0:8", "const:4:8"]]
+ 00c44ad0 ["CALL", null, ["callee:00c3f8d8:8"]]
- 00c4484c bytes 82ebff97
+ 00c44ad0 bytes 82ebff97
- 00c44774 ["INT_ADD", "register:40f0:8", ["const:c44774:8", "const:4:8"]]
- 00c44774 ["CALL", null, ["callee:00c4cac0:8"]]
+ 00c449f8 ["INT_ADD", "register:40f0:8", ["const:c449f8:8", "const:4:8"]]
+ 00c449f8 ["CALL", null, ["callee:00c4cac0:8"]]
- 00c44774 bytes 32200094
+ 00c449f8 bytes 32200094
- 00c4479c ["INT_ADD", "register:40f0:8", ["const:c4479c:8", "const:4:8"]]
- 00c4479c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c44a20 ["INT_ADD", "register:40f0:8", ["const:c44a20:8", "const:4:8"]]
+ 00c44a20 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4479c bytes 495a0094
+ 00c44a20 bytes 4c5a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d694fdc9b931181da4a0c988bd41b7f2"></a>

### [`00c44d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44d70.md) → [`00c44ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md) FUN_00c44ff4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c45068",
      "incomplete_value": false,
      "site": "00c45068",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44de4",
      "incomplete_value": false,
      "site": "00c44de4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:c10:8"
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
      "00c45068",
      "DATA",
      [
        "storage",
        "00c98c10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c45068",
      "DATA",
      [
        "storage",
        "00c98ea0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c44db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44d70.md#insn-00c44db4) · [`00c44dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44d70.md#insn-00c44dd8) · [`00c44e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44d70.md#insn-00c44e38)
- 新版 [`00c45038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c45038) · [`00c4505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c4505c) · [`00c450bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c450bc)

~~~diff
- 00c44db4 ["INT_ADD", "register:40f0:8", ["const:c44db4:8", "const:4:8"]]
- 00c44db4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c45038 ["INT_ADD", "register:40f0:8", ["const:c45038:8", "const:4:8"]]
+ 00c45038 ["CALL", null, ["callee:00c5b350:8"]]
- 00c44db4 bytes c3580094
+ 00c45038 bytes c6580094
- 00c44dd8 ["COPY", "tmp:0:8", ["const:c10:8"]]
- 00c44dd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c44dd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c44dd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4505c ["COPY", "tmp:0:8", ["const:ea0:8"]]
+ 00c4505c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4505c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4505c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c44dd8 bytes 08413091
+ 00c4505c bytes 08813a91
- 00c44e38 ["INT_ADD", "register:40f0:8", ["const:c44e38:8", "const:4:8"]]
- 00c44e38 ["CALL", null, ["callee:00c59350:8"]]
+ 00c450bc ["INT_ADD", "register:40f0:8", ["const:c450bc:8", "const:4:8"]]
+ 00c450bc ["CALL", null, ["callee:00c59350:8"]]
- 00c44e38 bytes a2500094
+ 00c450bc bytes a5500094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1967d6031c641f02062c76abe81b886a"></a>

### [`00c45350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45350.md) → [`00c455d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md) FUN_00c455d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c45644",
      "incomplete_value": false,
      "site": "00c45644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:f10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c453c0",
      "incomplete_value": false,
      "site": "00c453c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:c80:8"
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
      "00c45644",
      "DATA",
      [
        "storage",
        "00c98c80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c45644",
      "DATA",
      [
        "storage",
        "00c98f10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c45390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45350.md#insn-00c45390) · [`00c453b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45350.md#insn-00c453b4) · [`00c4540c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45350.md#insn-00c4540c)
- 新版 [`00c45614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45614) · [`00c45638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45638) · [`00c45690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45690)

~~~diff
- 00c45390 ["INT_ADD", "register:40f0:8", ["const:c45390:8", "const:4:8"]]
- 00c45390 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c45614 ["INT_ADD", "register:40f0:8", ["const:c45614:8", "const:4:8"]]
+ 00c45614 ["CALL", null, ["callee:00c5b350:8"]]
- 00c45390 bytes 4c570094
+ 00c45614 bytes 4f570094
- 00c453b4 ["COPY", "tmp:0:8", ["const:c80:8"]]
- 00c453b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c453b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c453b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c45638 ["COPY", "tmp:0:8", ["const:f10:8"]]
+ 00c45638 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45638 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c45638 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c453b4 bytes 08013291
+ 00c45638 bytes 08413c91
- 00c4540c ["INT_ADD", "register:40f0:8", ["const:c4540c:8", "const:4:8"]]
- 00c4540c ["CALL", null, ["callee:00c59350:8"]]
+ 00c45690 ["INT_ADD", "register:40f0:8", ["const:c45690:8", "const:4:8"]]
+ 00c45690 ["CALL", null, ["callee:00c59350:8"]]
- 00c4540c bytes 2d4f0094
+ 00c45690 bytes 304f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-859a8b596d45269d3b7aaf819b72d3b4"></a>

### [`00c472c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c472c8.md) → [`00c4754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md) FUN_00c4754c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 3件 [`00c3bc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bc1c.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 3件 [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c475f4",
      "incomplete_value": false,
      "site": "00c475f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47370",
      "incomplete_value": false,
      "site": "00c47370",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:150:8"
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
      "00c475f4",
      "DATA",
      [
        "storage",
        "00c99150",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c475f4",
      "DATA",
      [
        "storage",
        "00c993e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c472f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c472c8.md#insn-00c472f0) · [`00c47338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c472c8.md#insn-00c47338) · [`00c4736c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c472c8.md#insn-00c4736c)
- 新版 [`00c47574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c47574) · [`00c475bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c475bc) · [`00c475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c475f0)

~~~diff
- 00c472f0 ["INT_ADD", "register:40f0:8", ["const:c472f0:8", "const:4:8"]]
- 00c472f0 ["CALL", null, ["callee:00c3bea0:8"]]
+ 00c47574 ["INT_ADD", "register:40f0:8", ["const:c47574:8", "const:4:8"]]
+ 00c47574 ["CALL", null, ["callee:00c3bea0:8"]]
- 00c472f0 bytes 4bd2ff97
+ 00c47574 bytes 4bd2ff97
- 00c47338 ["INT_ADD", "register:40f0:8", ["const:c47338:8", "const:4:8"]]
- 00c47338 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c475bc ["INT_ADD", "register:40f0:8", ["const:c475bc:8", "const:4:8"]]
+ 00c475bc ["CALL", null, ["callee:00c5b350:8"]]
- 00c47338 bytes 624f0094
+ 00c475bc bytes 654f0094
- 00c4736c ["COPY", "tmp:0:8", ["const:150:8"]]
- 00c4736c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4736c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4736c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c475f0 ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 00c475f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c475f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c475f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4736c bytes 29410591
+ 00c475f0 bytes 29810f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-411432c30c1f661fb8d3446f9bd7cf9b"></a>

### [`00c473bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c473bc.md) → [`00c47640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md) FUN_00c47640

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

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
      "definition_site": "00c476b0",
      "incomplete_value": false,
      "site": "00c476bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4742c",
      "incomplete_value": false,
      "site": "00c47438",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "00c476bc",
      "DATA",
      [
        "storage",
        "00c991c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c476bc",
      "DATA",
      [
        "storage",
        "00c99450",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c473f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c473bc.md#insn-00c473f0) · [`00c4742c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c473bc.md#insn-00c4742c) · [`00c47460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c473bc.md#insn-00c47460)
- 新版 [`00c47674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c47674) · [`00c476b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c476b0) · [`00c476e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c476e4)

~~~diff
- 00c473f0 ["INT_ADD", "register:40f0:8", ["const:c473f0:8", "const:4:8"]]
- 00c473f0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c47674 ["INT_ADD", "register:40f0:8", ["const:c47674:8", "const:4:8"]]
+ 00c47674 ["CALL", null, ["callee:00c5b350:8"]]
- 00c473f0 bytes 344f0094
+ 00c47674 bytes 374f0094
- 00c4742c ["COPY", "tmp:0:8", ["const:1c0:8"]]
- 00c4742c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4742c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4742c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c476b0 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 00c476b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c476b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c476b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4742c bytes 08010791
+ 00c476b0 bytes 08411191
- 00c47460 ["INT_ADD", "register:40f0:8", ["const:c47460:8", "const:4:8"]]
- 00c47460 ["CALL", null, ["callee:00c59350:8"]]
+ 00c476e4 ["INT_ADD", "register:40f0:8", ["const:c476e4:8", "const:4:8"]]
+ 00c476e4 ["CALL", null, ["callee:00c59350:8"]]
- 00c47460 bytes 18470094
+ 00c476e4 bytes 1b470094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d7eedc2e8f9abbc4e6e75c86a442e03"></a>

### [`00c47464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47464.md) → [`00c476e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md) FUN_00c476e8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4774c",
      "incomplete_value": false,
      "site": "00c4774c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:610:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c474c8",
      "incomplete_value": false,
      "site": "00c474c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:380:8"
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
      "00c4774c",
      "DATA",
      [
        "storage",
        "00c99380",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4774c",
      "DATA",
      [
        "storage",
        "00c99610",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47464.md#insn-00c47498) · [`00c474bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47464.md#insn-00c474bc) · [`00c47500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47464.md#insn-00c47500)
- 新版 [`00c4771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c4771c) · [`00c47740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c47740) · [`00c47784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c47784)

~~~diff
- 00c47498 ["INT_ADD", "register:40f0:8", ["const:c47498:8", "const:4:8"]]
- 00c47498 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4771c ["INT_ADD", "register:40f0:8", ["const:c4771c:8", "const:4:8"]]
+ 00c4771c ["CALL", null, ["callee:00c5b350:8"]]
- 00c47498 bytes 0a4f0094
+ 00c4771c bytes 0d4f0094
- 00c474bc ["COPY", "tmp:0:8", ["const:380:8"]]
- 00c474bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c474bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c474bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c47740 ["COPY", "tmp:0:8", ["const:610:8"]]
+ 00c47740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c47740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c47740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c474bc bytes 08010e91
+ 00c47740 bytes 08411891
- 00c47500 ["INT_ADD", "register:40f0:8", ["const:c47500:8", "const:4:8"]]
- 00c47500 ["CALL", null, ["callee:00c59350:8"]]
+ 00c47784 ["INT_ADD", "register:40f0:8", ["const:c47784:8", "const:4:8"]]
+ 00c47784 ["CALL", null, ["callee:00c59350:8"]]
- 00c47500 bytes f0460094
+ 00c47784 bytes f3460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e88522f47a19ac2e96e1d89edcc9bd3"></a>

### [`00c47504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47504.md) → [`00c47788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md) FUN_00c47788

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c477f4",
      "incomplete_value": false,
      "site": "00c477f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47570",
      "incomplete_value": false,
      "site": "00c47570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c477f4",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c477f4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47504.md#insn-00c47538) · [`00c47560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47504.md#insn-00c47560) · [`00c47568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47504.md#insn-00c47568)
- 新版 [`00c477bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477bc) · [`00c477e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477e4) · [`00c477ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477ec)

~~~diff
- 00c47538 ["INT_ADD", "register:40f0:8", ["const:c47538:8", "const:4:8"]]
- 00c47538 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c477bc ["INT_ADD", "register:40f0:8", ["const:c477bc:8", "const:4:8"]]
+ 00c477bc ["CALL", null, ["callee:00c5b350:8"]]
- 00c47538 bytes e24e0094
+ 00c477bc bytes e54e0094
- 00c47560 ["INT_ADD", "register:40f0:8", ["const:c47560:8", "const:4:8"]]
- 00c47560 ["CALL", null, ["callee:00c59310:8"]]
+ 00c477e4 ["INT_ADD", "register:40f0:8", ["const:c477e4:8", "const:4:8"]]
+ 00c477e4 ["CALL", null, ["callee:00c59310:8"]]
- 00c47560 bytes c8460094
+ 00c477e4 bytes cb460094
- 00c47568 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c47568 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c47568 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c47568 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c477ec ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c477ec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c477ec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c477ec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c47568 bytes 29811b91
+ 00c477ec bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a300dfbedd143f9347b7f2e642e2cac8"></a>

### [`00c475b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md) → [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) FUN_00c47834

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 14件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c488c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md)
- 新版 呼出元 2件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 14件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.63% / 新版 97.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47954",
      "incomplete_value": false,
      "site": "00c47954",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c476d0",
      "incomplete_value": false,
      "site": "00c476d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "definition_site": "00c4797c",
      "incomplete_value": false,
      "site": "00c4797c",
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
            "const:d6f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c476f8",
      "incomplete_value": false,
      "site": "00c476f8",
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
            "const:e03:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47b08",
      "incomplete_value": false,
      "site": "00c47b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47884",
      "incomplete_value": false,
      "site": "00c47884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c47954",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4797c",
      "DATA",
      [
        "storage",
        "002b8e03",
        null,
        "string"
      ]
    ],
    [
      "00c47b08",
      "DATA",
      [
        "storage",
        "00c993f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c47954",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4797c",
      "DATA",
      [
        "storage",
        "002b8d6f",
        null,
        "string"
      ]
    ],
    [
      "00c47b08",
      "DATA",
      [
        "storage",
        "00c99680",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md#insn-00c47cc4) · [`00c47ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md#insn-00c47ce8) · [`00c476a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md#insn-00c476a0)
- 新版 [`00c47f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47f48) · [`00c47f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47f6c) · [`00c47924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47924)

~~~diff
- 00c47cc4 ["INT_ADD", "register:40f0:8", ["const:c47cc4:8", "const:4:8"]]
- 00c47cc4 ["CALL", null, ["callee:00c39320:8"]]
+ 00c47f48 ["INT_ADD", "register:40f0:8", ["const:c47f48:8", "const:4:8"]]
+ 00c47f48 ["CALL", null, ["callee:00c39320:8"]]
- 00c47cc4 bytes f6c4ff97
+ 00c47f48 bytes f6c4ff97
- 00c47ce8 ["INT_ADD", "register:40f0:8", ["const:c47ce8:8", "const:4:8"]]
- 00c47ce8 ["CALL", null, ["callee:00c39320:8"]]
+ 00c47f6c ["INT_ADD", "register:40f0:8", ["const:c47f6c:8", "const:4:8"]]
+ 00c47f6c ["CALL", null, ["callee:00c39320:8"]]
- 00c47ce8 bytes edc4ff97
+ 00c47f6c bytes edc4ff97
- 00c476a0 ["INT_ADD", "register:40f0:8", ["const:c476a0:8", "const:4:8"]]
- 00c476a0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c47924 ["INT_ADD", "register:40f0:8", ["const:c47924:8", "const:4:8"]]
+ 00c47924 ["CALL", null, ["callee:00c5b350:8"]]
- 00c476a0 bytes 884e0094
+ 00c47924 bytes 8b4e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0061d6b9acc6c8c6cfdd86b61323ba1b"></a>

### [`00c47d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47d30.md) → [`00c47fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md) FUN_00c47fb4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48018",
      "incomplete_value": false,
      "site": "00c48018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:a00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47d94",
      "incomplete_value": false,
      "site": "00c47d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:770:8"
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
      "00c48018",
      "DATA",
      [
        "storage",
        "00c99770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c48018",
      "DATA",
      [
        "storage",
        "00c99a00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47d30.md#insn-00c47d64) · [`00c47d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47d30.md#insn-00c47d88) · [`00c47dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47d30.md#insn-00c47dcc)
- 新版 [`00c47fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c47fe8) · [`00c4800c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c4800c) · [`00c48050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c48050)

~~~diff
- 00c47d64 ["INT_ADD", "register:40f0:8", ["const:c47d64:8", "const:4:8"]]
- 00c47d64 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c47fe8 ["INT_ADD", "register:40f0:8", ["const:c47fe8:8", "const:4:8"]]
+ 00c47fe8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c47d64 bytes d74c0094
+ 00c47fe8 bytes da4c0094
- 00c47d88 ["COPY", "tmp:0:8", ["const:770:8"]]
- 00c47d88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c47d88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c47d88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4800c ["COPY", "tmp:0:8", ["const:a00:8"]]
+ 00c4800c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4800c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4800c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c47d88 bytes 08c11d91
+ 00c4800c bytes 08012891
- 00c47dcc ["INT_ADD", "register:40f0:8", ["const:c47dcc:8", "const:4:8"]]
- 00c47dcc ["CALL", null, ["callee:00c59350:8"]]
+ 00c48050 ["INT_ADD", "register:40f0:8", ["const:c48050:8", "const:4:8"]]
+ 00c48050 ["CALL", null, ["callee:00c59350:8"]]
- 00c47dcc bytes bd440094
+ 00c48050 bytes c0440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f4c6ed37878238f2fe3513d0c37f228"></a>

### [`00c47dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47dd0.md) → [`00c48054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md) FUN_00c48054

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c480bc",
      "incomplete_value": false,
      "site": "00c480bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47e38",
      "incomplete_value": false,
      "site": "00c47e38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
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
      "00c480bc",
      "DATA",
      [
        "storage",
        "00c997e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c480bc",
      "DATA",
      [
        "storage",
        "00c99a70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47dd0.md#insn-00c47e08) · [`00c47e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47dd0.md#insn-00c47e2c) · [`00c47e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47dd0.md#insn-00c47e78)
- 新版 [`00c4808c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c4808c) · [`00c480b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c480b0) · [`00c480fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c480fc)

~~~diff
- 00c47e08 ["INT_ADD", "register:40f0:8", ["const:c47e08:8", "const:4:8"]]
- 00c47e08 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4808c ["INT_ADD", "register:40f0:8", ["const:c4808c:8", "const:4:8"]]
+ 00c4808c ["CALL", null, ["callee:00c5b350:8"]]
- 00c47e08 bytes ae4c0094
+ 00c4808c bytes b14c0094
- 00c47e2c ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 00c47e2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c47e2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c47e2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c480b0 ["COPY", "tmp:0:8", ["const:a70:8"]]
+ 00c480b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c480b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c480b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c47e2c bytes 08811f91
+ 00c480b0 bytes 08c12991
- 00c47e78 ["INT_ADD", "register:40f0:8", ["const:c47e78:8", "const:4:8"]]
- 00c47e78 ["CALL", null, ["callee:00c59350:8"]]
+ 00c480fc ["INT_ADD", "register:40f0:8", ["const:c480fc:8", "const:4:8"]]
+ 00c480fc ["CALL", null, ["callee:00c59350:8"]]
- 00c47e78 bytes 92440094
+ 00c480fc bytes 95440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6910a7acde3d451874455ad96e14cc9"></a>

### [`00c48220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c48220.md) → [`00c484a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md) FUN_00c484a4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5f1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)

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
      "definition_site": "00c485c8",
      "incomplete_value": false,
      "site": "00c485e0",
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
            "const:d67:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48344",
      "incomplete_value": false,
      "site": "00c4835c",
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
            "const:dfb:8"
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
      "00c485c8",
      "PARAM",
      [
        "storage",
        "002b8dfb",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c485c8",
      "PARAM",
      [
        "storage",
        "002b8d67",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c48220.md#insn-00c4835c) · [`00c48344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c48220.md#insn-00c48344) · [`00c48390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c48220.md#insn-00c48390)
- 新版 [`00c485e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c485e0) · [`00c485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c485c8) · [`00c48614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c48614)

~~~diff
- 00c4835c ["INT_ADD", "register:40f0:8", ["const:c4835c:8", "const:4:8"]]
- 00c4835c ["CALL", null, ["callee:00c5f430:8"]]
+ 00c485e0 ["INT_ADD", "register:40f0:8", ["const:c485e0:8", "const:4:8"]]
+ 00c485e0 ["CALL", null, ["callee:00c5f430:8"]]
- 00c4835c bytes 915b0094
+ 00c485e0 bytes 945b0094
- 00c48344 ["COPY", "tmp:0:8", ["const:dfb:8"]]
- 00c48344 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c48344 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c48344 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c485c8 ["COPY", "tmp:0:8", ["const:d67:8"]]
+ 00c485c8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c485c8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c485c8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c48344 bytes 42ec3791
+ 00c485c8 bytes 429c3591
- 00c48390 ["INT_ADD", "register:40f0:8", ["const:c48390:8", "const:4:8"]]
- 00c48390 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c48614 ["INT_ADD", "register:40f0:8", ["const:c48614:8", "const:4:8"]]
+ 00c48614 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c48390 bytes 6c4b0094
+ 00c48614 bytes 6f4b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eae0819498e40d6275e17f089d1b4289"></a>

### [`00c483dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c483dc.md) → [`00c48660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md) FUN_00c48660

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5f1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.12% / 新版 99.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4879c",
      "incomplete_value": false,
      "site": "00c487ac",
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
            "const:503:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48518",
      "incomplete_value": false,
      "site": "00c48528",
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
            "const:58e:8"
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
      "00c4879c",
      "PARAM",
      [
        "storage",
        "002ac58e",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c4879c",
      "PARAM",
      [
        "storage",
        "002ac503",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c48528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c483dc.md#insn-00c48528) · [`00c48518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c483dc.md#insn-00c48518) · [`00c4855c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c483dc.md#insn-00c4855c)
- 新版 [`00c487ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c487ac) · [`00c4879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c4879c) · [`00c487e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c487e0)

~~~diff
- 00c48528 ["INT_ADD", "register:40f0:8", ["const:c48528:8", "const:4:8"]]
- 00c48528 ["CALL", null, ["callee:00c5f430:8"]]
+ 00c487ac ["INT_ADD", "register:40f0:8", ["const:c487ac:8", "const:4:8"]]
+ 00c487ac ["CALL", null, ["callee:00c5f430:8"]]
- 00c48528 bytes 1e5b0094
+ 00c487ac bytes 215b0094
- 00c48518 ["COPY", "tmp:0:8", ["const:58e:8"]]
- 00c48518 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c48518 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c48518 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c4879c ["COPY", "tmp:0:8", ["const:503:8"]]
+ 00c4879c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4879c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4879c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c48518 bytes 42381691
+ 00c4879c bytes 420c1491
- 00c4855c ["INT_ADD", "register:40f0:8", ["const:c4855c:8", "const:4:8"]]
- 00c4855c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c487e0 ["INT_ADD", "register:40f0:8", ["const:c487e0:8", "const:4:8"]]
+ 00c487e0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4855c bytes f94a0094
+ 00c487e0 bytes fc4a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d53688271d58dace2176cfe9c618caa"></a>

### [`00c485a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c485a8.md) → [`00c4882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md) FUN_00c4882c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5f1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f1a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c489a0",
      "incomplete_value": false,
      "site": "00c489b4",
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
            "const:e35:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4871c",
      "incomplete_value": false,
      "site": "00c48730",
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
            "const:ed8:8"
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
      "00c489a0",
      "PARAM",
      [
        "storage",
        "002b9ed8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c489a0",
      "PARAM",
      [
        "storage",
        "002b9e35",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c48730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c485a8.md#insn-00c48730) · [`00c4871c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c485a8.md#insn-00c4871c) · [`00c48764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c485a8.md#insn-00c48764)
- 新版 [`00c489b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c489b4) · [`00c489a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c489a0) · [`00c489e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c489e8)

~~~diff
- 00c48730 ["INT_ADD", "register:40f0:8", ["const:c48730:8", "const:4:8"]]
- 00c48730 ["CALL", null, ["callee:00c5f430:8"]]
+ 00c489b4 ["INT_ADD", "register:40f0:8", ["const:c489b4:8", "const:4:8"]]
+ 00c489b4 ["CALL", null, ["callee:00c5f430:8"]]
- 00c48730 bytes 9c5a0094
+ 00c489b4 bytes 9f5a0094
- 00c4871c ["COPY", "tmp:0:8", ["const:ed8:8"]]
- 00c4871c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c4871c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c4871c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c489a0 ["COPY", "tmp:0:8", ["const:e35:8"]]
+ 00c489a0 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c489a0 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c489a0 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c4871c bytes 42603b91
+ 00c489a0 bytes 42d43891
- 00c48764 ["INT_ADD", "register:40f0:8", ["const:c48764:8", "const:4:8"]]
- 00c48764 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c489e8 ["INT_ADD", "register:40f0:8", ["const:c489e8:8", "const:4:8"]]
+ 00c489e8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c48764 bytes 774a0094
+ 00c489e8 bytes 7a4a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca8ed817b6d11f5881ae1cb129acab54"></a>

### [`00c488c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md) → [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) FUN_00c48b48

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c3d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d9d0.md) [`00c475b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md) [`00c488c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md) · 呼出先 14件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md)
- 新版 呼出元 3件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) · 呼出先 14件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.96% / 新版 96.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 8件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48c64",
      "incomplete_value": false,
      "site": "00c48c64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c489e0",
      "incomplete_value": false,
      "site": "00c489e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:460:8"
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
      "definition_site": "00c48d3c",
      "incomplete_value": false,
      "site": "00c48d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48ab8",
      "incomplete_value": false,
      "site": "00c48ab8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:460:8"
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48dfc",
      "incomplete_value": false,
      "site": "00c48dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48b78",
      "incomplete_value": false,
      "site": "00c48b78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:460:8"
          ]
        ]
      ]
    },
    "ordinal": 43,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c48c64",
      "DATA",
      [
        "storage",
        "00c99460",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48d3c",
      "DATA",
      [
        "storage",
        "00c99460",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48dfc",
      "DATA",
      [
        "storage",
        "00c99460",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c48c64",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48d3c",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48dfc",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c48dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md#insn-00c48dfc) · [`00c491f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md#insn-00c491f0) · [`00c48960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md#insn-00c48960)
- 新版 [`00c49080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c49080) · [`00c49474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c49474) · [`00c48be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c48be4)

~~~diff
- 00c48dfc ["INT_ADD", "register:40f0:8", ["const:c48dfc:8", "const:4:8"]]
- 00c48dfc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c49080 ["INT_ADD", "register:40f0:8", ["const:c49080:8", "const:4:8"]]
+ 00c49080 ["CALL", null, ["callee:00c5b350:8"]]
- 00c48dfc bytes b1480094
+ 00c49080 bytes b4480094
- 00c491f0 ["INT_ADD", "register:40f0:8", ["const:c491f0:8", "const:4:8"]]
- 00c491f0 ["CALL", null, ["callee:00c39320:8"]]
+ 00c49474 ["INT_ADD", "register:40f0:8", ["const:c49474:8", "const:4:8"]]
+ 00c49474 ["CALL", null, ["callee:00c39320:8"]]
- 00c491f0 bytes abbfff97
+ 00c49474 bytes abbfff97
- 00c48960 ["INT_ADD", "register:40f0:8", ["const:c48960:8", "const:4:8"]]
- 00c48960 ["CALL", null, ["local:b0:8"]]
+ 00c48be4 ["INT_ADD", "register:40f0:8", ["const:c48be4:8", "const:4:8"]]
+ 00c48be4 ["CALL", null, ["local:b0:8"]]
- 00c48960 bytes d9ffff97
+ 00c48be4 bytes d9ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc08d68e8cd7d7b9bb7b325f0aee77d6"></a>

### [`00c49230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49230.md) → [`00c494b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md) FUN_00c494b4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c475b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c475b0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c49530",
      "incomplete_value": false,
      "site": "00c49530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c492ac",
      "incomplete_value": false,
      "site": "00c492ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:700:8"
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
      "00c49530",
      "DATA",
      [
        "storage",
        "00c99700",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c49530",
      "DATA",
      [
        "storage",
        "00c99990",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4927c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49230.md#insn-00c4927c) · [`00c492a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49230.md#insn-00c492a0) · [`00c4930c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49230.md#insn-00c4930c)
- 新版 [`00c49500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49500) · [`00c49524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49524) · [`00c49590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49590)

~~~diff
- 00c4927c ["INT_ADD", "register:40f0:8", ["const:c4927c:8", "const:4:8"]]
- 00c4927c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c49500 ["INT_ADD", "register:40f0:8", ["const:c49500:8", "const:4:8"]]
+ 00c49500 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4927c bytes 91470094
+ 00c49500 bytes 94470094
- 00c492a0 ["COPY", "tmp:0:8", ["const:700:8"]]
- 00c492a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c492a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c492a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c49524 ["COPY", "tmp:0:8", ["const:990:8"]]
+ 00c49524 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c49524 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c49524 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c492a0 bytes 08011c91
+ 00c49524 bytes 08412691
- 00c4930c ["INT_ADD", "register:40f0:8", ["const:c4930c:8", "const:4:8"]]
- 00c4930c ["CALL", null, ["callee:00c59350:8"]]
+ 00c49590 ["INT_ADD", "register:40f0:8", ["const:c49590:8", "const:4:8"]]
+ 00c49590 ["CALL", null, ["callee:00c59350:8"]]
- 00c4930c bytes 6d3f0094
+ 00c49590 bytes 703f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c3fdb29e9484916002acf5c27f9a122"></a>

### [`00c49310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49310.md) → [`00c49594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md) FUN_00c49594

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c495f8",
      "incomplete_value": false,
      "site": "00c49608",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49374",
      "incomplete_value": false,
      "site": "00c49384",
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
            "const:911:8"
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
      "definition_site": "00c49600",
      "incomplete_value": false,
      "site": "00c49608",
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
      "definition_site": "00c4937c",
      "incomplete_value": false,
      "site": "00c49384",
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
      "00c495f8",
      "PARAM",
      [
        "storage",
        "002b2911",
        null,
        "string"
      ]
    ],
    [
      "00c49600",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c495f8",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c49600",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49310.md#insn-00c49384) · [`00c49374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49310.md#insn-00c49374) · [`00c4937c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49310.md#insn-00c4937c)
- 新版 [`00c49608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c49608) · [`00c495f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c495f8) · [`00c49600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c49600)

~~~diff
- 00c49384 ["INT_ADD", "register:40f0:8", ["const:c49384:8", "const:4:8"]]
- 00c49384 ["CALL", null, ["callee:00c39320:8"]]
+ 00c49608 ["INT_ADD", "register:40f0:8", ["const:c49608:8", "const:4:8"]]
+ 00c49608 ["CALL", null, ["callee:00c39320:8"]]
- 00c49384 bytes 46bfff97
+ 00c49608 bytes 46bfff97
- 00c49374 ["COPY", "tmp:0:8", ["const:911:8"]]
- 00c49374 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c49374 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c49374 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c495f8 ["COPY", "tmp:0:8", ["const:886:8"]]
+ 00c495f8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c495f8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c495f8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c49374 bytes 21442491
+ 00c495f8 bytes 21182291
- 00c4937c ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 00c4937c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00c4937c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00c4937c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00c49600 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 00c49600 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00c49600 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00c49600 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00c4937c bytes 63981391
+ 00c49600 bytes 63380f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebcc55de16d3cdcf60d9c682ffad45c7"></a>

### [`00c494dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c494dc.md) → [`00c49760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md) FUN_00c49760

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c488c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c488c4.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c497c4",
      "incomplete_value": false,
      "site": "00c497c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:920:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49540",
      "incomplete_value": false,
      "site": "00c49540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:690:8"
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
      "00c497c4",
      "DATA",
      [
        "storage",
        "00c99690",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c497c4",
      "DATA",
      [
        "storage",
        "00c99920",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c494dc.md#insn-00c49510) · [`00c49534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c494dc.md#insn-00c49534) · [`00c49578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c494dc.md#insn-00c49578)
- 新版 [`00c49794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c49794) · [`00c497b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c497b8) · [`00c497fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c497fc)

~~~diff
- 00c49510 ["INT_ADD", "register:40f0:8", ["const:c49510:8", "const:4:8"]]
- 00c49510 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c49794 ["INT_ADD", "register:40f0:8", ["const:c49794:8", "const:4:8"]]
+ 00c49794 ["CALL", null, ["callee:00c5b350:8"]]
- 00c49510 bytes ec460094
+ 00c49794 bytes ef460094
- 00c49534 ["COPY", "tmp:0:8", ["const:690:8"]]
- 00c49534 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c49534 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c49534 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c497b8 ["COPY", "tmp:0:8", ["const:920:8"]]
+ 00c497b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c497b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c497b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c49534 bytes 08411a91
+ 00c497b8 bytes 08812491
- 00c49578 ["INT_ADD", "register:40f0:8", ["const:c49578:8", "const:4:8"]]
- 00c49578 ["CALL", null, ["callee:00c59350:8"]]
+ 00c497fc ["INT_ADD", "register:40f0:8", ["const:c497fc:8", "const:4:8"]]
+ 00c497fc ["CALL", null, ["callee:00c59350:8"]]
- 00c49578 bytes d23e0094
+ 00c497fc bytes d53e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79c84a2f0ad48aa91ea79b3fb27aa326"></a>

### [`00c49b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49b00.md) → [`00c49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md) FUN_00c49d84

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c49e58",
      "incomplete_value": true,
      "site": "00c49e64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:933:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49bd4",
      "incomplete_value": true,
      "site": "00c49be0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9be:8"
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
      "00c49e58",
      "READ",
      [
        "storage",
        "002b09be",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c49e58",
      "READ",
      [
        "storage",
        "002b0933",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49b00.md#insn-00c49b4c) · [`00c49b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49b00.md#insn-00c49b8c) · [`00c49bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49b00.md#insn-00c49bb8)
- 新版 [`00c49dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49dd0) · [`00c49e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49e10) · [`00c49e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49e3c)

~~~diff
- 00c49b4c ["INT_ADD", "register:40f0:8", ["const:c49b4c:8", "const:4:8"]]
- 00c49b4c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49dd0 ["INT_ADD", "register:40f0:8", ["const:c49dd0:8", "const:4:8"]]
+ 00c49dd0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49b4c bytes 7d450094
+ 00c49dd0 bytes 80450094
- 00c49b8c ["INT_ADD", "register:40f0:8", ["const:c49b8c:8", "const:4:8"]]
- 00c49b8c ["CALL", null, ["callee:00c46458:8"]]
+ 00c49e10 ["INT_ADD", "register:40f0:8", ["const:c49e10:8", "const:4:8"]]
+ 00c49e10 ["CALL", null, ["callee:00c46458:8"]]
- 00c49b8c bytes 92f1ff97
+ 00c49e10 bytes 92f1ff97
- 00c49bb8 ["INT_ADD", "register:40f0:8", ["const:c49bb8:8", "const:4:8"]]
- 00c49bb8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49e3c ["INT_ADD", "register:40f0:8", ["const:c49e3c:8", "const:4:8"]]
+ 00c49e3c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49bb8 bytes 62450094
+ 00c49e3c bytes 65450094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-944abadeb3934bd080a6434b64767a3b"></a>

### [`00c4a5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a5ec.md) → [`00c4a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md) FUN_00c4a870

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c43160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c43/00c43160.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c433e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4a8d4",
      "incomplete_value": false,
      "site": "00c4a8d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4a650",
      "incomplete_value": false,
      "site": "00c4a650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:850:8"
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
      "00c4a8d4",
      "DATA",
      [
        "storage",
        "00c99850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4a8d4",
      "DATA",
      [
        "storage",
        "00c99ae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4a620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a5ec.md#insn-00c4a620) · [`00c4a644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a5ec.md#insn-00c4a644) · [`00c4a688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a5ec.md#insn-00c4a688)
- 新版 [`00c4a8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a8a4) · [`00c4a8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a8c8) · [`00c4a90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a90c)

~~~diff
- 00c4a620 ["INT_ADD", "register:40f0:8", ["const:c4a620:8", "const:4:8"]]
- 00c4a620 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4a8a4 ["INT_ADD", "register:40f0:8", ["const:c4a8a4:8", "const:4:8"]]
+ 00c4a8a4 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4a620 bytes a8420094
+ 00c4a8a4 bytes ab420094
- 00c4a644 ["COPY", "tmp:0:8", ["const:850:8"]]
- 00c4a644 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4a644 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4a644 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4a8c8 ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 00c4a8c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4a8c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4a8c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4a644 bytes 08412191
+ 00c4a8c8 bytes 08812b91
- 00c4a688 ["INT_ADD", "register:40f0:8", ["const:c4a688:8", "const:4:8"]]
- 00c4a688 ["CALL", null, ["callee:00c59350:8"]]
+ 00c4a90c ["INT_ADD", "register:40f0:8", ["const:c4a90c:8", "const:4:8"]]
+ 00c4a90c ["CALL", null, ["callee:00c59350:8"]]
- 00c4a688 bytes 8e3a0094
+ 00c4a90c bytes 913a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dcb602bf8ff6f23101b9e23dc0c838d"></a>

### [`00c4a780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a780.md) → [`00c4aa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md) FUN_00c4aa04

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c4af04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.16% / 新版 99.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4abe4",
      "incomplete_value": false,
      "site": "00c4abe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4a960",
      "incomplete_value": false,
      "site": "00c4a964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4af1c",
      "incomplete_value": false,
      "site": "00c4af20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ac98",
      "incomplete_value": false,
      "site": "00c4ac9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "ordinal": 67,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4abe8",
      "DATA",
      [
        "storage",
        "00c99930",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4af20",
      "DATA",
      [
        "storage",
        "00c99930",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4abe8",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4af20",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4a7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a780.md#insn-00c4a7d4) · [`00c4a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a780.md#insn-00c4a850) · [`00c4a880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a780.md#insn-00c4a880)
- 新版 [`00c4aa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4aa58) · [`00c4aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4aad4) · [`00c4ab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4ab04)

~~~diff
- 00c4a7d4 ["INT_ADD", "register:40f0:8", ["const:c4a7d4:8", "const:4:8"]]
- 00c4a7d4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4aa58 ["INT_ADD", "register:40f0:8", ["const:c4aa58:8", "const:4:8"]]
+ 00c4aa58 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a7d4 bytes 5b420094
+ 00c4aa58 bytes 5e420094
- 00c4a850 ["INT_ADD", "register:40f0:8", ["const:c4a850:8", "const:4:8"]]
- 00c4a850 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4aad4 ["INT_ADD", "register:40f0:8", ["const:c4aad4:8", "const:4:8"]]
+ 00c4aad4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a850 bytes 3c420094
+ 00c4aad4 bytes 3f420094
- 00c4a880 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4a880 ["INT_ADD", "register:40f0:8", ["const:c4a880:8", "const:4:8"]]
- 00c4a880 ["CALLIND", null, ["register:0:8"]]
+ 00c4ab04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ab04 ["INT_ADD", "register:40f0:8", ["const:c4ab04:8", "const:4:8"]]
+ 00c4ab04 ["CALLIND", null, ["register:0:8"]]
- 00c4a880 bytes 00013fd6
+ 00c4ab04 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38310d94b641645956adfc5bdcd3a678"></a>

### [`00c4b8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b8a8.md) → [`00c4bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md) FUN_00c4bb2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.38% / 新版 98.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4bcec",
      "incomplete_value": true,
      "site": "00c4bcf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ba68",
      "incomplete_value": true,
      "site": "00c4ba74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:96b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4bcec",
      "READ",
      [
        "storage",
        "002b196b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4bcec",
      "READ",
      [
        "storage",
        "002b18e0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b8a8.md#insn-00c4b8f0) · [`00c4b95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b8a8.md#insn-00c4b95c) · [`00c4b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b8a8.md#insn-00c4b990)
- 新版 [`00c4bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bb74) · [`00c4bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bbe0) · [`00c4bc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bc14)

~~~diff
- 00c4b8f0 ["INT_ADD", "register:40f0:8", ["const:c4b8f0:8", "const:4:8"]]
- 00c4b8f0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4bb74 ["INT_ADD", "register:40f0:8", ["const:c4bb74:8", "const:4:8"]]
+ 00c4bb74 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b8f0 bytes 143e0094
+ 00c4bb74 bytes 173e0094
- 00c4b95c ["INT_ADD", "register:40f0:8", ["const:c4b95c:8", "const:4:8"]]
- 00c4b95c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4bbe0 ["INT_ADD", "register:40f0:8", ["const:c4bbe0:8", "const:4:8"]]
+ 00c4bbe0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b95c bytes f93d0094
+ 00c4bbe0 bytes fc3d0094
- 00c4b990 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b990 ["INT_ADD", "register:40f0:8", ["const:c4b990:8", "const:4:8"]]
- 00c4b990 ["CALLIND", null, ["register:0:8"]]
+ 00c4bc14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4bc14 ["INT_ADD", "register:40f0:8", ["const:c4bc14:8", "const:4:8"]]
+ 00c4bc14 ["CALLIND", null, ["register:0:8"]]
- 00c4b990 bytes 00013fd6
+ 00c4bc14 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3486ff18db91b692359d48b9385fc8d9"></a>

### [`00c4bb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bb94.md) → [`00c4be18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md) FUN_00c4be18

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4be7c",
      "incomplete_value": true,
      "site": "00c4be8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:2e9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4bbf8",
      "incomplete_value": true,
      "site": "00c4bc08",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:38c:8"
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
      "00c4be7c",
      "READ",
      [
        "storage",
        "002bc38c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4be7c",
      "READ",
      [
        "storage",
        "002bc2e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4bbd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bb94.md#insn-00c4bbd8) · [`00c4bbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bb94.md#insn-00c4bbf0) · [`00c4bc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bb94.md#insn-00c4bc28)
- 新版 [`00c4be5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4be5c) · [`00c4be74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4be74) · [`00c4beac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4beac)

~~~diff
- 00c4bbd8 ["INT_ADD", "register:40f0:8", ["const:c4bbd8:8", "const:4:8"]]
- 00c4bbd8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4be5c ["INT_ADD", "register:40f0:8", ["const:c4be5c:8", "const:4:8"]]
+ 00c4be5c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4bbd8 bytes 5a3d0094
+ 00c4be5c bytes 5d3d0094
- 00c4bbf0 ["COPY", "tmp:0:8", ["const:38c:8"]]
- 00c4bbf0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4bbf0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4bbf0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4be74 ["COPY", "tmp:0:8", ["const:2e9:8"]]
+ 00c4be74 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4be74 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4be74 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4bbf0 bytes 4a310e91
+ 00c4be74 bytes 4aa50b91
- 00c4bc28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4bc28 ["INT_ADD", "register:40f0:8", ["const:c4bc28:8", "const:4:8"]]
- 00c4bc28 ["CALLIND", null, ["register:0:8"]]
+ 00c4beac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4beac ["INT_ADD", "register:40f0:8", ["const:c4beac:8", "const:4:8"]]
+ 00c4beac ["CALLIND", null, ["register:0:8"]]
- 00c4bc28 bytes 00013fd6
+ 00c4beac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16995448dfe503f9037dc5dc9b50c29c"></a>

### [`00c4c134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c134.md) → [`00c4c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md) FUN_00c4c3b8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.45% / 新版 98.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4c4d8",
      "incomplete_value": true,
      "site": "00c4c4e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f1f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c254",
      "incomplete_value": true,
      "site": "00c4c260",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb3:8"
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
      "00c4c4d8",
      "READ",
      [
        "storage",
        "002b7fb3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4c4d8",
      "READ",
      [
        "storage",
        "002b7f1f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4c160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c134.md#insn-00c4c160) · [`00c4c184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c134.md#insn-00c4c184) · [`00c4c1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c134.md#insn-00c4c1b0)
- 新版 [`00c4c3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c3e4) · [`00c4c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c408) · [`00c4c434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c434)

~~~diff
- 00c4c160 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c160 ["INT_ADD", "register:40f0:8", ["const:c4c160:8", "const:4:8"]]
- 00c4c160 ["CALLIND", null, ["register:0:8"]]
+ 00c4c3e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4c3e4 ["INT_ADD", "register:40f0:8", ["const:c4c3e4:8", "const:4:8"]]
+ 00c4c3e4 ["CALLIND", null, ["register:0:8"]]
- 00c4c160 bytes 00013fd6
+ 00c4c3e4 bytes 00013fd6
- 00c4c184 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c184 ["INT_ADD", "register:40f0:8", ["const:c4c184:8", "const:4:8"]]
- 00c4c184 ["CALLIND", null, ["register:0:8"]]
+ 00c4c408 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4c408 ["INT_ADD", "register:40f0:8", ["const:c4c408:8", "const:4:8"]]
+ 00c4c408 ["CALLIND", null, ["register:0:8"]]
- 00c4c184 bytes 00013fd6
+ 00c4c408 bytes 00013fd6
- 00c4c1b0 ["INT_ADD", "register:40f0:8", ["const:c4c1b0:8", "const:4:8"]]
- 00c4c1b0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c434 ["INT_ADD", "register:40f0:8", ["const:c4c434:8", "const:4:8"]]
+ 00c4c434 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4c1b0 bytes e43b0094
+ 00c4c434 bytes e73b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-481d2f50d1b843aab990990d8b02ac10"></a>

### [`00c4c444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c444.md) → [`00c4c6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md) FUN_00c4c6c8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c4af04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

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
      "definition_site": "00c4c730",
      "incomplete_value": true,
      "site": "00c4c73c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:566:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c4ac",
      "incomplete_value": true,
      "site": "00c4c4b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5f1:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4c7bc",
      "incomplete_value": false,
      "site": "00c4c7c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c538",
      "incomplete_value": false,
      "site": "00c4c53c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:930:8"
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
      "00c4c730",
      "READ",
      [
        "storage",
        "002ac5f1",
        null,
        "string"
      ]
    ],
    [
      "00c4c7c0",
      "DATA",
      [
        "storage",
        "00c99930",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4c730",
      "READ",
      [
        "storage",
        "002ac566",
        null,
        "string"
      ]
    ],
    [
      "00c4c7c0",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4c48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c444.md#insn-00c4c48c) · [`00c4c4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c444.md#insn-00c4c4a4) · [`00c4c4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c444.md#insn-00c4c4f8)
- 新版 [`00c4c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c710) · [`00c4c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c728) · [`00c4c77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c77c)

~~~diff
- 00c4c48c ["INT_ADD", "register:40f0:8", ["const:c4c48c:8", "const:4:8"]]
- 00c4c48c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c710 ["INT_ADD", "register:40f0:8", ["const:c4c710:8", "const:4:8"]]
+ 00c4c710 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4c48c bytes 2d3b0094
+ 00c4c710 bytes 303b0094
- 00c4c4a4 ["COPY", "tmp:0:8", ["const:5f1:8"]]
- 00c4c4a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4c4a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4c4a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4c728 ["COPY", "tmp:0:8", ["const:566:8"]]
+ 00c4c728 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4c728 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4c728 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4c4a4 bytes 4ac51791
+ 00c4c728 bytes 4a991591
- 00c4c4f8 ["INT_ADD", "register:40f0:8", ["const:c4c4f8:8", "const:4:8"]]
- 00c4c4f8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c77c ["INT_ADD", "register:40f0:8", ["const:c4c77c:8", "const:4:8"]]
+ 00c4c77c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4c4f8 bytes 123b0094
+ 00c4c77c bytes 153b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c59bfe6ed5ccb4cc7bec9bb6636680e6"></a>

### [`00c4c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md) → [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) FUN_00c4cac0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) · 呼出先 6件 [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) [`00c4cbec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cbec.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 6件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) [`00c4ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.34% / 新版 96.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4cbc0",
      "incomplete_value": false,
      "site": "00c4cbc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c93c",
      "incomplete_value": false,
      "site": "00c4c93c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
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
      "definition_site": "00c4cc68",
      "incomplete_value": false,
      "site": "00c4cc68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c9e4",
      "incomplete_value": false,
      "site": "00c4c9e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4cd28",
      "incomplete_value": false,
      "site": "00c4cd28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4caa4",
      "incomplete_value": false,
      "site": "00c4caa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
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
      "00c4cbc0",
      "DATA",
      [
        "storage",
        "00c9a5e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4cc68",
      "DATA",
      [
        "storage",
        "00c99f50",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4cd28",
      "DATA",
      [
        "storage",
        "00c9a5e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4cbc0",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4cc68",
      "DATA",
      [
        "storage",
        "00c9a1e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4cd28",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4c8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md#insn-00c4c8a8) · [`00c4c8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md#insn-00c4c8b8) · [`00c4c8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md#insn-00c4c8e4)
- 新版 [`00c4cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb2c) · [`00c4cb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb3c) · [`00c4cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb68)

~~~diff
- 00c4c8a8 ["INT_ADD", "register:40f0:8", ["const:c4c8a8:8", "const:4:8"]]
- 00c4c8a8 ["CALL", null, ["callee:00c4ce70:8"]]
+ 00c4cb2c ["INT_ADD", "register:40f0:8", ["const:c4cb2c:8", "const:4:8"]]
+ 00c4cb2c ["CALL", null, ["callee:00c4ce70:8"]]
- 00c4c8a8 bytes d1000094
+ 00c4cb2c bytes d1000094
- 00c4c8b8 ["INT_ADD", "register:40f0:8", ["const:c4c8b8:8", "const:4:8"]]
- 00c4c8b8 ["CALL", null, ["callee:00c3f2c4:8"]]
+ 00c4cb3c ["INT_ADD", "register:40f0:8", ["const:c4cb3c:8", "const:4:8"]]
+ 00c4cb3c ["CALL", null, ["callee:00c3f2c4:8"]]
- 00c4c8b8 bytes e2c9ff97
+ 00c4cb3c bytes e2c9ff97
- 00c4c8e4 ["INT_ADD", "register:40f0:8", ["const:c4c8e4:8", "const:4:8"]]
- 00c4c8e4 ["CALL", null, ["callee:00c3f8d8:8"]]
+ 00c4cb68 ["INT_ADD", "register:40f0:8", ["const:c4cb68:8", "const:4:8"]]
+ 00c4cb68 ["CALL", null, ["callee:00c3f8d8:8"]]
- 00c4c8e4 bytes 5ccbff97
+ 00c4cb68 bytes 5ccbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5e23392b18c6828e3f6f5ed24392077"></a>

### [`00c4cbec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cbec.md) → [`00c4ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md) FUN_00c4ce70

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) [`00c4c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md) · 呼出先 5件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f040.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) · 呼出先 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.29% / 新版 97.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4cfbc",
      "incomplete_value": false,
      "site": "00c4cfbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cd38",
      "incomplete_value": false,
      "site": "00c4cd38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d1a8",
      "incomplete_value": false,
      "site": "00c4d1a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cf24",
      "incomplete_value": false,
      "site": "00c4cf24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4cec8",
      "READ",
      [
        "storage",
        "00c98a00",
        null,
        "undefined1"
      ]
    ],
    [
      "00c4ced8",
      "READ",
      [
        "storage",
        "00c98a01",
        null,
        "undefined1"
      ]
    ],
    [
      "00c4cf04",
      "READ",
      [
        "storage",
        "00c98a10",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c4cec8",
      "READ",
      [
        "storage",
        "00c98c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c4ced8",
      "READ",
      [
        "storage",
        "00c98c91",
        null,
        "undefined1"
      ]
    ],
    [
      "00c4cf04",
      "READ",
      [
        "storage",
        "00c98ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4cc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cbec.md#insn-00c4cc24) · [`00c4ccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cbec.md#insn-00c4ccd0) · [`00c4cd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cbec.md#insn-00c4cd04)
- 新版 [`00c4cea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cea8) · [`00c4cf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cf54) · [`00c4cf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cf88)

~~~diff
- 00c4cc24 ["COPY", "register:4060:8", ["const:c98820:8"]]
+ 00c4cea8 ["COPY", "register:4060:8", ["const:c98ab0:8"]]
- 00c4cc24 bytes ecdf2510
+ 00c4cea8 bytes 4ce02510
- 00c4ccd0 ["INT_ADD", "register:40f0:8", ["const:c4ccd0:8", "const:4:8"]]
- 00c4ccd0 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c4cf54 ["INT_ADD", "register:40f0:8", ["const:c4cf54:8", "const:4:8"]]
+ 00c4cf54 ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c4ccd0 bytes 23bcff97
+ 00c4cf54 bytes 23bcff97
- 00c4cd04 ["INT_ADD", "register:40f0:8", ["const:c4cd04:8", "const:4:8"]]
- 00c4cd04 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4cf88 ["INT_ADD", "register:40f0:8", ["const:c4cf88:8", "const:4:8"]]
+ 00c4cf88 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4cd04 bytes ef380094
+ 00c4cf88 bytes f2380094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3181616962df0dc2b04b7230bda3b1f2"></a>

### [`00c4d008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d008.md) → [`00c4d28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md) FUN_00c4d28c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d2f0",
      "incomplete_value": true,
      "site": "00c4d300",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:68b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d06c",
      "incomplete_value": true,
      "site": "00c4d07c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:71f:8"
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
      "00c4d2f0",
      "READ",
      [
        "storage",
        "002bd71f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d2f0",
      "READ",
      [
        "storage",
        "002bd68b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d008.md#insn-00c4d04c) · [`00c4d064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d008.md#insn-00c4d064) · [`00c4d09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d008.md#insn-00c4d09c)
- 新版 [`00c4d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d2d0) · [`00c4d2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d2e8) · [`00c4d320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d320)

~~~diff
- 00c4d04c ["INT_ADD", "register:40f0:8", ["const:c4d04c:8", "const:4:8"]]
- 00c4d04c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d2d0 ["INT_ADD", "register:40f0:8", ["const:c4d2d0:8", "const:4:8"]]
+ 00c4d2d0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d04c bytes 3d380094
+ 00c4d2d0 bytes 40380094
- 00c4d064 ["COPY", "tmp:0:8", ["const:71f:8"]]
- 00c4d064 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d064 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d064 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4d2e8 ["COPY", "tmp:0:8", ["const:68b:8"]]
+ 00c4d2e8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4d2e8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4d2e8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4d064 bytes 4a7d1c91
+ 00c4d2e8 bytes 4a2d1a91
- 00c4d09c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d09c ["INT_ADD", "register:40f0:8", ["const:c4d09c:8", "const:4:8"]]
- 00c4d09c ["CALLIND", null, ["register:0:8"]]
+ 00c4d320 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d320 ["INT_ADD", "register:40f0:8", ["const:c4d320:8", "const:4:8"]]
+ 00c4d320 ["CALLIND", null, ["register:0:8"]]
- 00c4d09c bytes 00013fd6
+ 00c4d320 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15a9e05d50385c0c7eba2af02054aa8a"></a>

### [`00c4d0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d0ec.md) → [`00c4d370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md) FUN_00c4d370

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.64% / 新版 94.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d3d4",
      "incomplete_value": true,
      "site": "00c4d3e4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:2f4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d150",
      "incomplete_value": true,
      "site": "00c4d160",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:397:8"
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
      "00c4d3d4",
      "READ",
      [
        "storage",
        "002bc397",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d3d4",
      "READ",
      [
        "storage",
        "002bc2f4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d0ec.md#insn-00c4d130) · [`00c4d148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d0ec.md#insn-00c4d148) · [`00c4d184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d0ec.md#insn-00c4d184)
- 新版 [`00c4d3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d3b4) · [`00c4d3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d3cc) · [`00c4d408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d408)

~~~diff
- 00c4d130 ["INT_ADD", "register:40f0:8", ["const:c4d130:8", "const:4:8"]]
- 00c4d130 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d3b4 ["INT_ADD", "register:40f0:8", ["const:c4d3b4:8", "const:4:8"]]
+ 00c4d3b4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d130 bytes 04380094
+ 00c4d3b4 bytes 07380094
- 00c4d148 ["COPY", "tmp:0:8", ["const:397:8"]]
- 00c4d148 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d148 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d148 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4d3cc ["COPY", "tmp:0:8", ["const:2f4:8"]]
+ 00c4d3cc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4d3cc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4d3cc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4d148 bytes 4a5d0e91
+ 00c4d3cc bytes 4ad10b91
- 00c4d184 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d184 ["INT_ADD", "register:40f0:8", ["const:c4d184:8", "const:4:8"]]
- 00c4d184 ["CALLIND", null, ["register:0:8"]]
+ 00c4d408 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d408 ["INT_ADD", "register:40f0:8", ["const:c4d408:8", "const:4:8"]]
+ 00c4d408 ["CALLIND", null, ["register:0:8"]]
- 00c4d184 bytes 00013fd6
+ 00c4d408 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-834c92de20161550ea4b6a92a7e07fef"></a>

### [`00c4d3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d3c8.md) → [`00c4d64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md) FUN_00c4d64c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.64% / 新版 93.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4d7e8",
      "incomplete_value": false,
      "site": "00c4d7f8",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d564",
      "incomplete_value": false,
      "site": "00c4d574",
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
            "const:911:8"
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
      "definition_site": "00c4d7f0",
      "incomplete_value": false,
      "site": "00c4d7f8",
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
      "definition_site": "00c4d56c",
      "incomplete_value": false,
      "site": "00c4d574",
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
    "ordinal": 3,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ],
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002bd729",
        null,
        "string"
      ]
    ],
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002b8e13",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ],
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002bd695",
        null,
        "string"
      ]
    ],
    [
      "00c4d750",
      "READ",
      [
        "storage",
        "002b8d7f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d3c8.md#insn-00c4d574) · [`00c4d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d3c8.md#insn-00c4d410) · [`00c4d464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d3c8.md#insn-00c4d464)
- 新版 [`00c4d7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d7f8) · [`00c4d694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d694) · [`00c4d6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d6e8)

~~~diff
- 00c4d574 ["INT_ADD", "register:40f0:8", ["const:c4d574:8", "const:4:8"]]
- 00c4d574 ["CALL", null, ["callee:00c39320:8"]]
+ 00c4d7f8 ["INT_ADD", "register:40f0:8", ["const:c4d7f8:8", "const:4:8"]]
+ 00c4d7f8 ["CALL", null, ["callee:00c39320:8"]]
- 00c4d574 bytes caaeff97
+ 00c4d7f8 bytes caaeff97
- 00c4d410 ["INT_ADD", "register:40f0:8", ["const:c4d410:8", "const:4:8"]]
- 00c4d410 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d694 ["INT_ADD", "register:40f0:8", ["const:c4d694:8", "const:4:8"]]
+ 00c4d694 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d410 bytes 4c370094
+ 00c4d694 bytes 4f370094
- 00c4d464 ["COPY", "tmp:0:8", ["const:fad:8"]]
- 00c4d464 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c4d464 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c4d464 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c4d6e8 ["COPY", "tmp:0:8", ["const:f0a:8"]]
+ 00c4d6e8 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c4d6e8 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c4d6e8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c4d464 bytes b5b63e91
+ 00c4d6e8 bytes b52a3c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e294cb232e419b465836f47e98a15e90"></a>

### [`00c4d580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d580.md) → [`00c4d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md) FUN_00c4d804

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 87.27% / 新版 87.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4d8cc",
      "incomplete_value": false,
      "site": "00c4d8dc",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d648",
      "incomplete_value": false,
      "site": "00c4d658",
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
            "const:911:8"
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
      "definition_site": "00c4d8d4",
      "incomplete_value": false,
      "site": "00c4d8dc",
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
      "definition_site": "00c4d650",
      "incomplete_value": false,
      "site": "00c4d658",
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
    "ordinal": 0,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c4d824",
      "incomplete_value": false,
      "site": "00c4d82c",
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
            "const:f0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d5a0",
      "incomplete_value": false,
      "site": "00c4d5a8",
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
            "const:fad:8"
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
      "00c4d824",
      "DATA",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ],
    [
      "00c4d854",
      "DATA",
      [
        "storage",
        "002b7fbf",
        null,
        "string"
      ]
    ],
    [
      "00c4d88c",
      "READ",
      [
        "storage",
        "002b9fad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d824",
      "DATA",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ],
    [
      "00c4d854",
      "DATA",
      [
        "storage",
        "002b7f2b",
        null,
        "string"
      ]
    ],
    [
      "00c4d88c",
      "READ",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d580.md#insn-00c4d658) · [`00c4d5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d580.md#insn-00c4d5a0) · [`00c4d5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d580.md#insn-00c4d5c0)
- 新版 [`00c4d8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d8dc) · [`00c4d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d824) · [`00c4d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d844)

~~~diff
- 00c4d658 ["INT_ADD", "register:40f0:8", ["const:c4d658:8", "const:4:8"]]
- 00c4d658 ["CALL", null, ["callee:00c39320:8"]]
+ 00c4d8dc ["INT_ADD", "register:40f0:8", ["const:c4d8dc:8", "const:4:8"]]
+ 00c4d8dc ["CALL", null, ["callee:00c39320:8"]]
- 00c4d658 bytes 91aeff97
+ 00c4d8dc bytes 91aeff97
- 00c4d5a0 ["COPY", "tmp:0:8", ["const:fad:8"]]
- 00c4d5a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c4d5a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c4d5a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c4d824 ["COPY", "tmp:0:8", ["const:f0a:8"]]
+ 00c4d824 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c4d824 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c4d824 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c4d5a0 bytes 00b43e91
+ 00c4d824 bytes 00283c91
- 00c4d5c0 ["COPY", "tmp:0:8", ["const:729:8"]]
- 00c4d5c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4d5c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4d5c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4d844 ["COPY", "tmp:0:8", ["const:695:8"]]
+ 00c4d844 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4d844 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4d844 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4d5c0 bytes 08a51c91
+ 00c4d844 bytes 08551a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f85b2d8050c12c03534e8323413f8b3"></a>

### [`00c4d664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d664.md) → [`00c4d8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md) FUN_00c4d8e8

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.01% / 新版 93.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4da28",
      "incomplete_value": true,
      "site": "00c4da30",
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
                "const:aa0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d7a4",
      "incomplete_value": true,
      "site": "00c4d7ac",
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
                "const:bbf:8"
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
      "definition_site": "00c4da2c",
      "incomplete_value": true,
      "site": "00c4da34",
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
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d7a8",
      "incomplete_value": true,
      "site": "00c4d7b0",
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
                "const:d:8"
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
      "definition_site": "00c4da94",
      "incomplete_value": true,
      "site": "00c4da9c",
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
                "const:17d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d810",
      "incomplete_value": true,
      "site": "00c4d818",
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
                "const:220:8"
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
      "00c4da28",
      "READ",
      [
        "storage",
        "002b4bbf",
        null,
        "string"
      ]
    ],
    [
      "00c4da2c",
      "READ",
      [
        "storage",
        "002b4bcc",
        null,
        "string"
      ]
    ],
    [
      "00c4da94",
      "READ",
      [
        "storage",
        "002bb220",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4da28",
      "READ",
      [
        "storage",
        "002b4aa0",
        null,
        "string"
      ]
    ],
    [
      "00c4da2c",
      "READ",
      [
        "storage",
        "002b4aad",
        null,
        "string"
      ]
    ],
    [
      "00c4da94",
      "READ",
      [
        "storage",
        "002bb17d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d664.md#insn-00c4d6ac) · [`00c4d6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d664.md#insn-00c4d6f0) · [`00c4d728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d664.md#insn-00c4d728)
- 新版 [`00c4d930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d930) · [`00c4d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d974) · [`00c4d9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d9ac)

~~~diff
- 00c4d6ac ["INT_ADD", "register:40f0:8", ["const:c4d6ac:8", "const:4:8"]]
- 00c4d6ac ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d930 ["INT_ADD", "register:40f0:8", ["const:c4d930:8", "const:4:8"]]
+ 00c4d930 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d6ac bytes a5360094
+ 00c4d930 bytes a8360094
- 00c4d6f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d6f0 ["INT_ADD", "register:40f0:8", ["const:c4d6f0:8", "const:4:8"]]
- 00c4d6f0 ["CALLIND", null, ["register:0:8"]]
+ 00c4d974 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d974 ["INT_ADD", "register:40f0:8", ["const:c4d974:8", "const:4:8"]]
+ 00c4d974 ["CALLIND", null, ["register:0:8"]]
- 00c4d6f0 bytes 00013fd6
+ 00c4d974 bytes 00013fd6
- 00c4d728 ["INT_ADD", "register:40f0:8", ["const:c4d728:8", "const:4:8"]]
- 00c4d728 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d9ac ["INT_ADD", "register:40f0:8", ["const:c4d9ac:8", "const:4:8"]]
+ 00c4d9ac ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d728 bytes 86360094
+ 00c4d9ac bytes 89360094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a49871ff08720a9dce5bf580fb9e3780"></a>

### [`00c4db94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4db94.md) → [`00c4de18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md) FUN_00c4de18

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c403a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c403a0.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4de88",
      "incomplete_value": false,
      "site": "00c4de88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:560:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4dc04",
      "incomplete_value": false,
      "site": "00c4dc04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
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
      "00c4de88",
      "DATA",
      [
        "storage",
        "00c9a2d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4de88",
      "DATA",
      [
        "storage",
        "00c9a560",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4dbd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4db94.md#insn-00c4dbd4) · [`00c4dc00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4db94.md#insn-00c4dc00) · [`00c4dc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4db94.md#insn-00c4dc50)
- 新版 [`00c4de58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4de58) · [`00c4de84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4de84) · [`00c4ded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4ded4)

~~~diff
- 00c4dbd4 ["INT_ADD", "register:40f0:8", ["const:c4dbd4:8", "const:4:8"]]
- 00c4dbd4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4de58 ["INT_ADD", "register:40f0:8", ["const:c4de58:8", "const:4:8"]]
+ 00c4de58 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4dbd4 bytes 3b350094
+ 00c4de58 bytes 3e350094
- 00c4dc00 ["COPY", "tmp:0:8", ["const:2d0:8"]]
- 00c4dc00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4dc00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4dc00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4de84 ["COPY", "tmp:0:8", ["const:560:8"]]
+ 00c4de84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4de84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4de84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4dc00 bytes 29410b91
+ 00c4de84 bytes 29811591
- 00c4dc50 ["INT_ADD", "register:40f0:8", ["const:c4dc50:8", "const:4:8"]]
- 00c4dc50 ["CALL", null, ["callee:00c59350:8"]]
+ 00c4ded4 ["INT_ADD", "register:40f0:8", ["const:c4ded4:8", "const:4:8"]]
+ 00c4ded4 ["CALL", null, ["callee:00c59350:8"]]
- 00c4dc50 bytes 1c2d0094
+ 00c4ded4 bytes 1f2d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87cf830c405201a5ddae5291227992d5"></a>

### [`00c4de7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4de7c.md) → [`00c4e100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md) FUN_00c4e100

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.71% / 新版 95.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4e198",
      "incomplete_value": true,
      "site": "00c4e1a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:278:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4df14",
      "incomplete_value": true,
      "site": "00c4df24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:303:8"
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
      "00c4e198",
      "READ",
      [
        "storage",
        "002a5303",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4e198",
      "READ",
      [
        "storage",
        "002a5278",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4dea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4de7c.md#insn-00c4dea8) · [`00c4decc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4de7c.md#insn-00c4decc) · [`00c4def8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4de7c.md#insn-00c4def8)
- 新版 [`00c4e12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e12c) · [`00c4e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e150) · [`00c4e17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e17c)

~~~diff
- 00c4dea8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4dea8 ["INT_ADD", "register:40f0:8", ["const:c4dea8:8", "const:4:8"]]
- 00c4dea8 ["CALLIND", null, ["register:0:8"]]
+ 00c4e12c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e12c ["INT_ADD", "register:40f0:8", ["const:c4e12c:8", "const:4:8"]]
+ 00c4e12c ["CALLIND", null, ["register:0:8"]]
- 00c4dea8 bytes 00013fd6
+ 00c4e12c bytes 00013fd6
- 00c4decc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4decc ["INT_ADD", "register:40f0:8", ["const:c4decc:8", "const:4:8"]]
- 00c4decc ["CALLIND", null, ["register:0:8"]]
+ 00c4e150 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e150 ["INT_ADD", "register:40f0:8", ["const:c4e150:8", "const:4:8"]]
+ 00c4e150 ["CALLIND", null, ["register:0:8"]]
- 00c4decc bytes 00013fd6
+ 00c4e150 bytes 00013fd6
- 00c4def8 ["INT_ADD", "register:40f0:8", ["const:c4def8:8", "const:4:8"]]
- 00c4def8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e17c ["INT_ADD", "register:40f0:8", ["const:c4e17c:8", "const:4:8"]]
+ 00c4e17c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4def8 bytes 92340094
+ 00c4e17c bytes 95340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb0e606b8fc9d45ecac5ad5ddf0b0fd0"></a>

### [`00c4e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e180.md) → [`00c4e404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md) FUN_00c4e404

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4e470",
      "incomplete_value": false,
      "site": "00c4e470",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e1ec",
      "incomplete_value": false,
      "site": "00c4e1ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c4e470",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4e470",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e180.md#insn-00c4e1b4) · [`00c4e1dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e180.md#insn-00c4e1dc) · [`00c4e1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e180.md#insn-00c4e1e4)
- 新版 [`00c4e438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e438) · [`00c4e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e460) · [`00c4e468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e468)

~~~diff
- 00c4e1b4 ["INT_ADD", "register:40f0:8", ["const:c4e1b4:8", "const:4:8"]]
- 00c4e1b4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4e438 ["INT_ADD", "register:40f0:8", ["const:c4e438:8", "const:4:8"]]
+ 00c4e438 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4e1b4 bytes c3330094
+ 00c4e438 bytes c6330094
- 00c4e1dc ["INT_ADD", "register:40f0:8", ["const:c4e1dc:8", "const:4:8"]]
- 00c4e1dc ["CALL", null, ["callee:00c59310:8"]]
+ 00c4e460 ["INT_ADD", "register:40f0:8", ["const:c4e460:8", "const:4:8"]]
+ 00c4e460 ["CALL", null, ["callee:00c59310:8"]]
- 00c4e1dc bytes a92b0094
+ 00c4e460 bytes ac2b0094
- 00c4e1e4 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c4e1e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4e1e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4e1e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4e468 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c4e468 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4e468 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4e468 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4e1e4 bytes 29811b91
+ 00c4e468 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c06a54a91e0bf1f0a82178f8ea9101e"></a>

### [`00c4e22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e22c.md) → [`00c4e4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md) FUN_00c4e4b0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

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
      "definition_site": "00c4e518",
      "incomplete_value": false,
      "site": "00c4e518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:720:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e294",
      "incomplete_value": false,
      "site": "00c4e294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:490:8"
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
      "00c4e518",
      "DATA",
      [
        "storage",
        "00c9a490",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4e518",
      "DATA",
      [
        "storage",
        "00c9a720",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e22c.md#insn-00c4e264) · [`00c4e288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e22c.md#insn-00c4e288) · [`00c4e2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e22c.md#insn-00c4e2d0)
- 新版 [`00c4e4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e4e8) · [`00c4e50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e50c) · [`00c4e554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e554)

~~~diff
- 00c4e264 ["INT_ADD", "register:40f0:8", ["const:c4e264:8", "const:4:8"]]
- 00c4e264 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4e4e8 ["INT_ADD", "register:40f0:8", ["const:c4e4e8:8", "const:4:8"]]
+ 00c4e4e8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4e264 bytes 97330094
+ 00c4e4e8 bytes 9a330094
- 00c4e288 ["COPY", "tmp:0:8", ["const:490:8"]]
- 00c4e288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4e288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4e288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4e50c ["COPY", "tmp:0:8", ["const:720:8"]]
+ 00c4e50c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4e50c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4e50c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4e288 bytes 08411291
+ 00c4e50c bytes 08811c91
- 00c4e2d0 ["INT_ADD", "register:40f0:8", ["const:c4e2d0:8", "const:4:8"]]
- 00c4e2d0 ["CALL", null, ["callee:00c59350:8"]]
+ 00c4e554 ["INT_ADD", "register:40f0:8", ["const:c4e554:8", "const:4:8"]]
+ 00c4e554 ["CALL", null, ["callee:00c59350:8"]]
- 00c4e2d0 bytes 7c2b0094
+ 00c4e554 bytes 7f2b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-235c4eda09b29a432d670d60b4c53d21"></a>

### [`00c4e85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e85c.md) → [`00c4eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md) FUN_00c4eae0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4eb44",
      "incomplete_value": true,
      "site": "00c4eb58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e6f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e8c0",
      "incomplete_value": true,
      "site": "00c4e8d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:efa:8"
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
      "00c4eb44",
      "READ",
      [
        "storage",
        "002a3efa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4eb44",
      "READ",
      [
        "storage",
        "002a3e6f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e85c.md#insn-00c4e8a0) · [`00c4e8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e85c.md#insn-00c4e8b8) · [`00c4e8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e85c.md#insn-00c4e8e8)
- 新版 [`00c4eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb24) · [`00c4eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb3c) · [`00c4eb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb6c)

~~~diff
- 00c4e8a0 ["INT_ADD", "register:40f0:8", ["const:c4e8a0:8", "const:4:8"]]
- 00c4e8a0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4eb24 ["INT_ADD", "register:40f0:8", ["const:c4eb24:8", "const:4:8"]]
+ 00c4eb24 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e8a0 bytes 28320094
+ 00c4eb24 bytes 2b320094
- 00c4e8b8 ["COPY", "tmp:0:8", ["const:efa:8"]]
- 00c4e8b8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4e8b8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4e8b8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4eb3c ["COPY", "tmp:0:8", ["const:e6f:8"]]
+ 00c4eb3c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4eb3c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4eb3c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4e8b8 bytes 4ae93b91
+ 00c4eb3c bytes 4abd3991
- 00c4e8e8 ["INT_ADD", "register:40f0:8", ["const:c4e8e8:8", "const:4:8"]]
- 00c4e8e8 ["CALL", null, ["callee:00c46458:8"]]
+ 00c4eb6c ["INT_ADD", "register:40f0:8", ["const:c4eb6c:8", "const:4:8"]]
+ 00c4eb6c ["CALL", null, ["callee:00c46458:8"]]
- 00c4e8e8 bytes 3bdeff97
+ 00c4eb6c bytes 3bdeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1b4afb6246092885241312051569920"></a>

### [`00c4eb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4eb58.md) → [`00c4eddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md) FUN_00c4eddc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.82% / 新版 98.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4ef74",
      "incomplete_value": true,
      "site": "00c4ef80",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:6a3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ecf0",
      "incomplete_value": true,
      "site": "00c4ecfc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:737:8"
              ]
            ]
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
      "00c4ef74",
      "READ",
      [
        "storage",
        "002bd737",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4ef74",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4eba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4eb58.md#insn-00c4eba8) · [`00c4ebd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4eb58.md#insn-00c4ebd0) · [`00c4ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4eb58.md#insn-00c4ec08)
- 新版 [`00c4ee2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee2c) · [`00c4ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee54) · [`00c4ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee8c)

~~~diff
- 00c4eba8 ["INT_ADD", "register:40f0:8", ["const:c4eba8:8", "const:4:8"]]
- 00c4eba8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4ee2c ["INT_ADD", "register:40f0:8", ["const:c4ee2c:8", "const:4:8"]]
+ 00c4ee2c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4eba8 bytes 66310094
+ 00c4ee2c bytes 69310094
- 00c4ebd0 ["INT_ADD", "register:40f0:8", ["const:c4ebd0:8", "const:4:8"]]
- 00c4ebd0 ["CALL", null, ["callee:00c46458:8"]]
+ 00c4ee54 ["INT_ADD", "register:40f0:8", ["const:c4ee54:8", "const:4:8"]]
+ 00c4ee54 ["CALL", null, ["callee:00c46458:8"]]
- 00c4ebd0 bytes 81ddff97
+ 00c4ee54 bytes 81ddff97
- 00c4ec08 ["INT_ADD", "register:40f0:8", ["const:c4ec08:8", "const:4:8"]]
- 00c4ec08 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4ee8c ["INT_ADD", "register:40f0:8", ["const:c4ee8c:8", "const:4:8"]]
+ 00c4ee8c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4ec08 bytes 4e310094
+ 00c4ee8c bytes 51310094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62343f0b7fe1d6302a5df1516999f0c4"></a>

### [`00c4f0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f0d0.md) → [`00c4f354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md) FUN_00c4f354

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 8件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3de70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3de70.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 8件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.24% / 新版 97.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4f54c",
      "incomplete_value": false,
      "site": "00c4f54c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f2c8",
      "incomplete_value": false,
      "site": "00c4f2c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4f570",
      "incomplete_value": false,
      "site": "00c4f570",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f2ec",
      "incomplete_value": false,
      "site": "00c4f2ec",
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
            "const:aeb:8"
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
      "definition_site": "00c4f5fc",
      "incomplete_value": false,
      "site": "00c4f5fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f378",
      "incomplete_value": false,
      "site": "00c4f378",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:8f0:8"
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
      "00c4f54c",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4f570",
      "DATA",
      [
        "storage",
        "002a8aeb",
        null,
        "string"
      ]
    ],
    [
      "00c4f5fc",
      "DATA",
      [
        "storage",
        "00c9a8f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4f54c",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4f570",
      "DATA",
      [
        "storage",
        "002a8a60",
        null,
        "string"
      ]
    ],
    [
      "00c4f5fc",
      "DATA",
      [
        "storage",
        "00c9ab80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4f54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f0d0.md#insn-00c4f54c) · [`00c4f674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f0d0.md#insn-00c4f674) · [`00c4f1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f0d0.md#insn-00c4f1d4)
- 新版 [`00c4f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f7d0) · [`00c4f8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f8f8) · [`00c4f458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f458)

~~~diff
- 00c4f54c ["INT_ADD", "register:40f0:8", ["const:c4f54c:8", "const:4:8"]]
- 00c4f54c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4f7d0 ["INT_ADD", "register:40f0:8", ["const:c4f7d0:8", "const:4:8"]]
+ 00c4f7d0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4f54c bytes dd2e0094
+ 00c4f7d0 bytes e02e0094
- 00c4f674 ["INT_ADD", "register:40f0:8", ["const:c4f674:8", "const:4:8"]]
- 00c4f674 ["CALL", null, ["callee:00c59350:8"]]
+ 00c4f8f8 ["INT_ADD", "register:40f0:8", ["const:c4f8f8:8", "const:4:8"]]
+ 00c4f8f8 ["CALL", null, ["callee:00c59350:8"]]
- 00c4f674 bytes 93260094
+ 00c4f8f8 bytes 96260094
- 00c4f1d4 ["INT_ADD", "register:40f0:8", ["const:c4f1d4:8", "const:4:8"]]
- 00c4f1d4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4f458 ["INT_ADD", "register:40f0:8", ["const:c4f458:8", "const:4:8"]]
+ 00c4f458 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4f1d4 bytes db2f0094
+ 00c4f458 bytes de2f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daf46445200a9a2c2cb6b0c2be9d39a9"></a>

### [`00c4f678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md) → [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) FUN_00c4f8fc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c4f678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md) · 呼出先 5件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c3f654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f654.md) [`00c4f678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) · 呼出先 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4faf4",
      "incomplete_value": false,
      "site": "00c4faf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f870",
      "incomplete_value": false,
      "site": "00c4f870",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b20:8"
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
      "definition_site": "00c4fb7c",
      "incomplete_value": false,
      "site": "00c4fb7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:d40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f8f8",
      "incomplete_value": false,
      "site": "00c4f8f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:ab0:8"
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
      "definition_site": "00c4fc8c",
      "incomplete_value": false,
      "site": "00c4fc8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:cd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fa08",
      "incomplete_value": false,
      "site": "00c4fa08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:a40:8"
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4faf4",
      "DATA",
      [
        "storage",
        "00c9ab20",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4fb7c",
      "DATA",
      [
        "storage",
        "00c9aab0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4fc8c",
      "DATA",
      [
        "storage",
        "00c9aa40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4faf4",
      "DATA",
      [
        "storage",
        "00c9adb0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4fb7c",
      "DATA",
      [
        "storage",
        "00c9ad40",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4fc8c",
      "DATA",
      [
        "storage",
        "00c9acd0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4f794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md#insn-00c4f794) · [`00c4f810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md#insn-00c4f810) · [`00c4f838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4f678.md#insn-00c4f838)
- 新版 [`00c4fa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fa18) · [`00c4fa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fa94) · [`00c4fabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fabc)

~~~diff
- 00c4f794 ["INT_ADD", "register:40f0:8", ["const:c4f794:8", "const:4:8"]]
- 00c4f794 ["CALL", null, ["callee:00c3f8d8:8"]]
+ 00c4fa18 ["INT_ADD", "register:40f0:8", ["const:c4fa18:8", "const:4:8"]]
+ 00c4fa18 ["CALL", null, ["callee:00c3f8d8:8"]]
- 00c4f794 bytes b0bfff97
+ 00c4fa18 bytes b0bfff97
- 00c4f810 ["INT_ADD", "register:40f0:8", ["const:c4f810:8", "const:4:8"]]
- 00c4f810 ["CALL", null, ["callee:00c3bfe0:8"]]
+ 00c4fa94 ["INT_ADD", "register:40f0:8", ["const:c4fa94:8", "const:4:8"]]
+ 00c4fa94 ["CALL", null, ["callee:00c3bfe0:8"]]
- 00c4f810 bytes 53b1ff97
+ 00c4fa94 bytes 53b1ff97
- 00c4f838 ["INT_ADD", "register:40f0:8", ["const:c4f838:8", "const:4:8"]]
- 00c4f838 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4fabc ["INT_ADD", "register:40f0:8", ["const:c4fabc:8", "const:4:8"]]
+ 00c4fabc ["CALL", null, ["callee:00c5b350:8"]]
- 00c4f838 bytes 222e0094
+ 00c4fabc bytes 252e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7c60f0e1645776a15bf17dc7c429343"></a>

### [`00c4fa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fa50.md) → [`00c4fcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md) FUN_00c4fcd4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4fd40",
      "incomplete_value": false,
      "site": "00c4fd40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fabc",
      "incomplete_value": false,
      "site": "00c4fabc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c4fd40",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4fd40",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fa84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fa50.md#insn-00c4fa84) · [`00c4faac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fa50.md#insn-00c4faac) · [`00c4fab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fa50.md#insn-00c4fab4)
- 新版 [`00c4fd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd08) · [`00c4fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd30) · [`00c4fd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd38)

~~~diff
- 00c4fa84 ["INT_ADD", "register:40f0:8", ["const:c4fa84:8", "const:4:8"]]
- 00c4fa84 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4fd08 ["INT_ADD", "register:40f0:8", ["const:c4fd08:8", "const:4:8"]]
+ 00c4fd08 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fa84 bytes 8f2d0094
+ 00c4fd08 bytes 922d0094
- 00c4faac ["INT_ADD", "register:40f0:8", ["const:c4faac:8", "const:4:8"]]
- 00c4faac ["CALL", null, ["callee:00c59310:8"]]
+ 00c4fd30 ["INT_ADD", "register:40f0:8", ["const:c4fd30:8", "const:4:8"]]
+ 00c4fd30 ["CALL", null, ["callee:00c59310:8"]]
- 00c4faac bytes 75250094
+ 00c4fd30 bytes 78250094
- 00c4fab4 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c4fab4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fab4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fab4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4fd38 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c4fd38 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fd38 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fd38 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4fab4 bytes 29811b91
+ 00c4fd38 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f84964fa375fc1cb840fe1c687cd4fd"></a>

### [`00c4fafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fafc.md) → [`00c4fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md) FUN_00c4fd80

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4fdec",
      "incomplete_value": false,
      "site": "00c4fdec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fb68",
      "incomplete_value": false,
      "site": "00c4fb68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c4fdec",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4fdec",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fafc.md#insn-00c4fb30) · [`00c4fb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fafc.md#insn-00c4fb58) · [`00c4fb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fafc.md#insn-00c4fb60)
- 新版 [`00c4fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fdb4) · [`00c4fddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fddc) · [`00c4fde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fde4)

~~~diff
- 00c4fb30 ["INT_ADD", "register:40f0:8", ["const:c4fb30:8", "const:4:8"]]
- 00c4fb30 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4fdb4 ["INT_ADD", "register:40f0:8", ["const:c4fdb4:8", "const:4:8"]]
+ 00c4fdb4 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fb30 bytes 642d0094
+ 00c4fdb4 bytes 672d0094
- 00c4fb58 ["INT_ADD", "register:40f0:8", ["const:c4fb58:8", "const:4:8"]]
- 00c4fb58 ["CALL", null, ["callee:00c59310:8"]]
+ 00c4fddc ["INT_ADD", "register:40f0:8", ["const:c4fddc:8", "const:4:8"]]
+ 00c4fddc ["CALL", null, ["callee:00c59310:8"]]
- 00c4fb58 bytes 4a250094
+ 00c4fddc bytes 4d250094
- 00c4fb60 ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c4fb60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fb60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fb60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4fde4 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c4fde4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fde4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fde4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4fb60 bytes 29811b91
+ 00c4fde4 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-163473abf563b2a5e056e61923f5e28d"></a>

### [`00c4fba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fba8.md) → [`00c4fe2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md) FUN_00c4fe2c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 3件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4fe98",
      "incomplete_value": false,
      "site": "00c4fe98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:970:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fc14",
      "incomplete_value": false,
      "site": "00c4fc14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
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
      "00c4fe98",
      "DATA",
      [
        "storage",
        "00c986e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4fe98",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fbdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fba8.md#insn-00c4fbdc) · [`00c4fc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fba8.md#insn-00c4fc04) · [`00c4fc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fba8.md#insn-00c4fc0c)
- 新版 [`00c4fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe60) · [`00c4fe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe88) · [`00c4fe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe90)

~~~diff
- 00c4fbdc ["INT_ADD", "register:40f0:8", ["const:c4fbdc:8", "const:4:8"]]
- 00c4fbdc ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4fe60 ["INT_ADD", "register:40f0:8", ["const:c4fe60:8", "const:4:8"]]
+ 00c4fe60 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fbdc bytes 392d0094
+ 00c4fe60 bytes 3c2d0094
- 00c4fc04 ["INT_ADD", "register:40f0:8", ["const:c4fc04:8", "const:4:8"]]
- 00c4fc04 ["CALL", null, ["callee:00c59310:8"]]
+ 00c4fe88 ["INT_ADD", "register:40f0:8", ["const:c4fe88:8", "const:4:8"]]
+ 00c4fe88 ["CALL", null, ["callee:00c59310:8"]]
- 00c4fc04 bytes 1f250094
+ 00c4fe88 bytes 22250094
- 00c4fc0c ["COPY", "tmp:0:8", ["const:6e0:8"]]
- 00c4fc0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fc0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4fc0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4fe90 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00c4fe90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fe90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4fe90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4fc0c bytes 29811b91
+ 00c4fe90 bytes 29c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14dcfc7de0f592b55e060935ef737c61"></a>

### [`00c4fc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fc54.md) → [`00c4fed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md) FUN_00c4fed8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4ff40",
      "incomplete_value": false,
      "site": "00c4ff40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fcbc",
      "incomplete_value": false,
      "site": "00c4fcbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b90:8"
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
      "00c4ff40",
      "DATA",
      [
        "storage",
        "00c9ab90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4ff40",
      "DATA",
      [
        "storage",
        "00c9ae20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fc54.md#insn-00c4fc8c) · [`00c4fcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fc54.md#insn-00c4fcb0) · [`00c4fcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fc54.md#insn-00c4fcfc)
- 新版 [`00c4ff10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff10) · [`00c4ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff34) · [`00c4ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff80)

~~~diff
- 00c4fc8c ["INT_ADD", "register:40f0:8", ["const:c4fc8c:8", "const:4:8"]]
- 00c4fc8c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4ff10 ["INT_ADD", "register:40f0:8", ["const:c4ff10:8", "const:4:8"]]
+ 00c4ff10 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fc8c bytes 0d2d0094
+ 00c4ff10 bytes 102d0094
- 00c4fcb0 ["COPY", "tmp:0:8", ["const:b90:8"]]
- 00c4fcb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fcb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fcb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4ff34 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00c4ff34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ff34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ff34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4fcb0 bytes 08412e91
+ 00c4ff34 bytes 08813891
- 00c4fcfc ["INT_ADD", "register:40f0:8", ["const:c4fcfc:8", "const:4:8"]]
- 00c4fcfc ["CALL", null, ["callee:00c59350:8"]]
+ 00c4ff80 ["INT_ADD", "register:40f0:8", ["const:c4ff80:8", "const:4:8"]]
+ 00c4ff80 ["CALL", null, ["callee:00c59350:8"]]
- 00c4fcfc bytes f1240094
+ 00c4ff80 bytes f4240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64de6f379e99dd3a19c6a36db58c3e91"></a>

### [`00c4fd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fd00.md) → [`00c4ff84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md) FUN_00c4ff84

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4ffe8",
      "incomplete_value": false,
      "site": "00c4ffe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fd64",
      "incomplete_value": false,
      "site": "00c4fd64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:c00:8"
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
      "00c4ffe8",
      "DATA",
      [
        "storage",
        "00c9ac00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4ffe8",
      "DATA",
      [
        "storage",
        "00c9ae90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fd34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fd00.md#insn-00c4fd34) · [`00c4fd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fd00.md#insn-00c4fd58) · [`00c4fd9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fd00.md#insn-00c4fd9c)
- 新版 [`00c4ffb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c4ffb8) · [`00c4ffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c4ffdc) · [`00c50020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c50020)

~~~diff
- 00c4fd34 ["INT_ADD", "register:40f0:8", ["const:c4fd34:8", "const:4:8"]]
- 00c4fd34 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c4ffb8 ["INT_ADD", "register:40f0:8", ["const:c4ffb8:8", "const:4:8"]]
+ 00c4ffb8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fd34 bytes e32c0094
+ 00c4ffb8 bytes e62c0094
- 00c4fd58 ["COPY", "tmp:0:8", ["const:c00:8"]]
- 00c4fd58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fd58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fd58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4ffdc ["COPY", "tmp:0:8", ["const:e90:8"]]
+ 00c4ffdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ffdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ffdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4fd58 bytes 08013091
+ 00c4ffdc bytes 08413a91
- 00c4fd9c ["INT_ADD", "register:40f0:8", ["const:c4fd9c:8", "const:4:8"]]
- 00c4fd9c ["CALL", null, ["callee:00c59350:8"]]
+ 00c50020 ["INT_ADD", "register:40f0:8", ["const:c50020:8", "const:4:8"]]
+ 00c50020 ["CALL", null, ["callee:00c59350:8"]]
- 00c4fd9c bytes c9240094
+ 00c50020 bytes cc240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e0be2da27b7100b4709458369ea2db4"></a>

### [`00c4fda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fda0.md) → [`00c50024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md) FUN_00c50024

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c5008c",
      "incomplete_value": false,
      "site": "00c5008c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fe08",
      "incomplete_value": false,
      "site": "00c4fe08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:c70:8"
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
      "00c5008c",
      "DATA",
      [
        "storage",
        "00c9ac70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c5008c",
      "DATA",
      [
        "storage",
        "00c9af00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fdd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fda0.md#insn-00c4fdd8) · [`00c4fdfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fda0.md#insn-00c4fdfc) · [`00c4fe48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4f/00c4fda0.md#insn-00c4fe48)
- 新版 [`00c5005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c5005c) · [`00c50080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c50080) · [`00c500cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c500cc)

~~~diff
- 00c4fdd8 ["INT_ADD", "register:40f0:8", ["const:c4fdd8:8", "const:4:8"]]
- 00c4fdd8 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c5005c ["INT_ADD", "register:40f0:8", ["const:c5005c:8", "const:4:8"]]
+ 00c5005c ["CALL", null, ["callee:00c5b350:8"]]
- 00c4fdd8 bytes ba2c0094
+ 00c5005c bytes bd2c0094
- 00c4fdfc ["COPY", "tmp:0:8", ["const:c70:8"]]
- 00c4fdfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fdfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4fdfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c50080 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 00c50080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c50080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4fdfc bytes 08c13191
+ 00c50080 bytes 08013c91
- 00c4fe48 ["INT_ADD", "register:40f0:8", ["const:c4fe48:8", "const:4:8"]]
- 00c4fe48 ["CALL", null, ["callee:00c59350:8"]]
+ 00c500cc ["INT_ADD", "register:40f0:8", ["const:c500cc:8", "const:4:8"]]
+ 00c500cc ["CALL", null, ["callee:00c59350:8"]]
- 00c4fe48 bytes 9e240094
+ 00c500cc bytes a1240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

