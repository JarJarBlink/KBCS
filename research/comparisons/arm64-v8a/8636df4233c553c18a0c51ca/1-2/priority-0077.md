# v16.0.3 → v16.0.4 · 最優先の変更候補 (77)

[一覧の目次](README.md)

<a id="compare-fc8170b47e33135a085ed3f456babdfa"></a>

### [`00b99950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md) → [`00b99bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md) FUN_00b99bd4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b7f520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f520.md) [`00b98b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98b34.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0a0.md)
- 新版 呼出元 2件 [`00b7f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f7a4.md) [`00b98db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98db8.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99c08",
      "incomplete_value": false,
      "site": "00b99c18",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99984",
      "incomplete_value": false,
      "site": "00b99994",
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
            "const:b56:8"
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
      "definition_site": "00b99c28",
      "incomplete_value": false,
      "site": "00b99c44",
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
            "const:761:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b999a4",
      "incomplete_value": false,
      "site": "00b999c0",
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
            "const:7ec:8"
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
      "definition_site": "00b99ca0",
      "incomplete_value": false,
      "site": "00b99cbc",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99a1c",
      "incomplete_value": false,
      "site": "00b99a38",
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
            "const:9b6:8"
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
      "00b99c08",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b99c28",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b99ca0",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99c08",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b99c28",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b99ca0",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md#insn-00b99994) · [`00b999c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md#insn-00b999c0) · [`00b99a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99950.md#insn-00b99a38)
- 新版 [`00b99c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md#insn-00b99c18) · [`00b99c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md#insn-00b99c44) · [`00b99cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99bd4.md#insn-00b99cbc)

~~~diff
- 00b99994 ["INT_ADD", "register:40f0:8", ["const:b99994:8", "const:4:8"]]
- 00b99994 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99c18 ["INT_ADD", "register:40f0:8", ["const:b99c18:8", "const:4:8"]]
+ 00b99c18 ["CALL", null, ["callee:00c5a300:8"]]
- 00b99994 bytes b7010394
+ 00b99c18 bytes ba010394
- 00b999c0 ["INT_ADD", "register:40f0:8", ["const:b999c0:8", "const:4:8"]]
- 00b999c0 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99c44 ["INT_ADD", "register:40f0:8", ["const:b99c44:8", "const:4:8"]]
+ 00b99c44 ["CALL", null, ["callee:00c592b0:8"]]
- 00b999c0 bytes 98fd0294
+ 00b99c44 bytes 9bfd0294
- 00b99a38 ["INT_ADD", "register:40f0:8", ["const:b99a38:8", "const:4:8"]]
- 00b99a38 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99cbc ["INT_ADD", "register:40f0:8", ["const:b99cbc:8", "const:4:8"]]
+ 00b99cbc ["CALL", null, ["callee:00c592b0:8"]]
- 00b99a38 bytes 7afd0294
+ 00b99cbc bytes 7dfd0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b2ebeaaad12088cb6f174cffd60bf44"></a>

### [`00b99af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md) → [`00b99d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md) FUN_00b99d74

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00b7f9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f9e4.md) [`00b98d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b98/00b98d64.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5d0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0b0.md)
- 新版 呼出元 2件 [`00b7fc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fc68.md) [`00b98fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b98/00b98fe8.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5d340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d340.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.12% / 新版 97.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b99da8",
      "incomplete_value": false,
      "site": "00b99db8",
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
            "const:acb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99b24",
      "incomplete_value": false,
      "site": "00b99b34",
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
            "const:b56:8"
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
      "definition_site": "00b99dc8",
      "incomplete_value": false,
      "site": "00b99de4",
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
            "const:761:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99b44",
      "incomplete_value": false,
      "site": "00b99b60",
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
            "const:7ec:8"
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
      "definition_site": "00b99e40",
      "incomplete_value": false,
      "site": "00b99e5c",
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
            "const:92b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99bbc",
      "incomplete_value": false,
      "site": "00b99bd8",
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
            "const:9b6:8"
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
      "00b99da8",
      "PARAM",
      [
        "storage",
        "002a9b56",
        null,
        null
      ]
    ],
    [
      "00b99dc8",
      "PARAM",
      [
        "storage",
        "002b07ec",
        null,
        null
      ]
    ],
    [
      "00b99e40",
      "PARAM",
      [
        "storage",
        "002b39b6",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b99da8",
      "PARAM",
      [
        "storage",
        "002a9acb",
        null,
        null
      ]
    ],
    [
      "00b99dc8",
      "PARAM",
      [
        "storage",
        "002b0761",
        null,
        null
      ]
    ],
    [
      "00b99e40",
      "PARAM",
      [
        "storage",
        "002b392b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md#insn-00b99b34) · [`00b99b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md#insn-00b99b60) · [`00b99bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99af0.md#insn-00b99bd8)
- 新版 [`00b99db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md#insn-00b99db8) · [`00b99de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md#insn-00b99de4) · [`00b99e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99d74.md#insn-00b99e5c)

~~~diff
- 00b99b34 ["INT_ADD", "register:40f0:8", ["const:b99b34:8", "const:4:8"]]
- 00b99b34 ["CALL", null, ["callee:00c5a300:8"]]
+ 00b99db8 ["INT_ADD", "register:40f0:8", ["const:b99db8:8", "const:4:8"]]
+ 00b99db8 ["CALL", null, ["callee:00c5a300:8"]]
- 00b99b34 bytes 4f010394
+ 00b99db8 bytes 52010394
- 00b99b60 ["INT_ADD", "register:40f0:8", ["const:b99b60:8", "const:4:8"]]
- 00b99b60 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99de4 ["INT_ADD", "register:40f0:8", ["const:b99de4:8", "const:4:8"]]
+ 00b99de4 ["CALL", null, ["callee:00c592b0:8"]]
- 00b99b60 bytes 30fd0294
+ 00b99de4 bytes 33fd0294
- 00b99bd8 ["INT_ADD", "register:40f0:8", ["const:b99bd8:8", "const:4:8"]]
- 00b99bd8 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b99e5c ["INT_ADD", "register:40f0:8", ["const:b99e5c:8", "const:4:8"]]
+ 00b99e5c ["CALL", null, ["callee:00c592b0:8"]]
- 00b99bd8 bytes 12fd0294
+ 00b99e5c bytes 15fd0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44d14fa33e1b8e4a4567a60636b75e1c"></a>

### [`00b99d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d04.md) → [`00b99f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f88.md) FUN_00b99f88

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 70.97% / 新版 70.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b99fac",
      "incomplete_value": true,
      "site": "00b99fbc",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99d28",
      "incomplete_value": true,
      "site": "00b99d38",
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
            "const:18:8"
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
      "definition_site": "00b99fb0",
      "incomplete_value": true,
      "site": "00b99fc0",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99d2c",
      "incomplete_value": true,
      "site": "00b99d3c",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b99fc4",
      "incomplete_value": true,
      "site": "00b99fc4",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99d40",
      "incomplete_value": true,
      "site": "00b99d40",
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
            "const:40:8"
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
      "00b99f9c",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b99fa0",
      "READ",
      [
        "storage",
        "00c9bc60",
        null,
        "pointer"
      ]
    ],
    [
      "00b99fbc",
      "DATA",
      [
        "storage",
        "00c91b30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b99f9c",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b99fa0",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00b99fbc",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d04.md#insn-00b99d18) · [`00b99d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d04.md#insn-00b99d1c) · [`00b99d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d04.md#insn-00b99d4c)
- 新版 [`00b99f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f88.md#insn-00b99f9c) · [`00b99fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f88.md#insn-00b99fa0) · [`00b99fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f88.md#insn-00b99fd0)

~~~diff
- 00b99d18 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
- 00b99d18 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b99f9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
+ 00b99f9c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99d18 bytes 085d46f9
+ 00b99f9c bytes 08a547f9
- 00b99d1c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00b99d1c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b99fa0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00b99fa0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99d1c bytes 293146f9
+ 00b99fa0 bytes 297947f9
- 00b99d4c ["INT_ADD", "register:40f0:8", ["const:b99d4c:8", "const:4:8"]]
- 00b99d4c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b99fd0 ["INT_ADD", "register:40f0:8", ["const:b99fd0:8", "const:4:8"]]
+ 00b99fd0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b99d4c bytes 81fc0294
+ 00b99fd0 bytes 84fc0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8c0f5534a019319dd1f1af64be25d02"></a>

### [`00b99d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d80.md) → [`00b9a004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a004.md) FUN_00b9a004

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a028",
      "incomplete_value": true,
      "site": "00b9a028",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99da4",
      "incomplete_value": true,
      "site": "00b99da4",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a02c",
      "incomplete_value": true,
      "site": "00b9a02c",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99da8",
      "incomplete_value": true,
      "site": "00b99da8",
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
            "const:68:8"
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
      "definition_site": "00b9a044",
      "incomplete_value": true,
      "site": "00b9a044",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99dc0",
      "incomplete_value": true,
      "site": "00b99dc0",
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
            "const:40:8"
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
      "00b9a014",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a028",
      "DATA",
      [
        "storage",
        "00c91b30",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a02c",
      "DATA",
      [
        "storage",
        "00c91b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a014",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a028",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a02c",
      "DATA",
      [
        "storage",
        "00c91e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d80.md#insn-00b99d90) · [`00b99db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d80.md#insn-00b99db4) · [`00b99dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99d80.md#insn-00b99dcc)
- 新版 [`00b9a014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a004.md#insn-00b9a014) · [`00b9a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a004.md#insn-00b9a038) · [`00b9a050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a004.md#insn-00b9a050)

~~~diff
- 00b99d90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
- 00b99d90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a014 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
+ 00b9a014 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99d90 bytes 085d46f9
+ 00b9a014 bytes 08a547f9
- 00b99db4 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:c60:8"]]
- 00b99db4 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a038 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:ef0:8"]]
+ 00b9a038 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99db4 bytes 4a3146f9
+ 00b9a038 bytes 4a7947f9
- 00b99dcc ["INT_ADD", "register:40f0:8", ["const:b99dcc:8", "const:4:8"]]
- 00b99dcc ["CALL", null, ["callee:00c591e0:8"]]
+ 00b9a050 ["INT_ADD", "register:40f0:8", ["const:b9a050:8", "const:4:8"]]
+ 00b9a050 ["CALL", null, ["callee:00c591e0:8"]]
- 00b99dcc bytes 61fc0294
+ 00b9a050 bytes 64fc0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-218c0328cdfd980284306fdeed8687a9"></a>

### [`00b99df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99df8.md) → [`00b9a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a07c.md) FUN_00b9a07c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a0a0",
      "incomplete_value": true,
      "site": "00b9a0a0",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99e1c",
      "incomplete_value": true,
      "site": "00b99e1c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a0a4",
      "incomplete_value": true,
      "site": "00b9a0a4",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99e20",
      "incomplete_value": true,
      "site": "00b99e20",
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
            "const:68:8"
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
      "definition_site": "00b9a0bc",
      "incomplete_value": true,
      "site": "00b9a0bc",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99e38",
      "incomplete_value": true,
      "site": "00b99e38",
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
            "const:40:8"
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
      "00b9a08c",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a0a0",
      "DATA",
      [
        "storage",
        "00c91b30",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a0a4",
      "DATA",
      [
        "storage",
        "00c91b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a08c",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a0a0",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a0a4",
      "DATA",
      [
        "storage",
        "00c91e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99df8.md#insn-00b99e08) · [`00b99e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99df8.md#insn-00b99e2c) · [`00b99e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99df8.md#insn-00b99e44)
- 新版 [`00b9a08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a07c.md#insn-00b9a08c) · [`00b9a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a07c.md#insn-00b9a0b0) · [`00b9a0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a07c.md#insn-00b9a0c8)

~~~diff
- 00b99e08 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
- 00b99e08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a08c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
+ 00b9a08c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99e08 bytes 085d46f9
+ 00b9a08c bytes 08a547f9
- 00b99e2c ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:c60:8"]]
- 00b99e2c ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a0b0 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:ef0:8"]]
+ 00b9a0b0 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99e2c bytes 4a3146f9
+ 00b9a0b0 bytes 4a7947f9
- 00b99e44 ["INT_ADD", "register:40f0:8", ["const:b99e44:8", "const:4:8"]]
- 00b99e44 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b9a0c8 ["INT_ADD", "register:40f0:8", ["const:b9a0c8:8", "const:4:8"]]
+ 00b9a0c8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b99e44 bytes 43fc0294
+ 00b9a0c8 bytes 46fc0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccdaf3fabded0fb212b7e6c77979c979"></a>

### [`00b99e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99e78.md) → [`00b9a0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a0fc.md) FUN_00b9a0fc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a11c",
      "incomplete_value": true,
      "site": "00b9a128",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99e98",
      "incomplete_value": true,
      "site": "00b99ea4",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a12c",
      "incomplete_value": true,
      "site": "00b9a12c",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99ea8",
      "incomplete_value": true,
      "site": "00b99ea8",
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
            "const:68:8"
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
      "definition_site": "00b9a144",
      "incomplete_value": true,
      "site": "00b9a144",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99ec0",
      "incomplete_value": true,
      "site": "00b99ec0",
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
            "const:40:8"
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
      "00b9a114",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a128",
      "DATA",
      [
        "storage",
        "00c91b30",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a12c",
      "DATA",
      [
        "storage",
        "00c91b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a114",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a128",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a12c",
      "DATA",
      [
        "storage",
        "00c91e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99e78.md#insn-00b99e90) · [`00b99eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99e78.md#insn-00b99eac) · [`00b99eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99e78.md#insn-00b99eb8)
- 新版 [`00b9a114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a0fc.md#insn-00b9a114) · [`00b9a13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a0fc.md#insn-00b9a13c)

~~~diff
- 00b99e90 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cb8:8"]]
- 00b99e90 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a114 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f48:8"]]
+ 00b9a114 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99e90 bytes 295d46f9
+ 00b9a114 bytes 29a547f9
- 00b99eac ["COPY", "register:4050:8", ["const:c9b000:8"]]
- 00b99eac bytes 0a0800d0
- 00b99eb8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:c60:8"]]
- 00b99eb8 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a13c ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:ef0:8"]]
+ 00b9a13c ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99eb8 bytes 4a3146f9
+ 00b9a13c bytes 4a7947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39b48bb4c983850400d13f127cce0fb8"></a>

### [`00b99ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99ef8.md) → [`00b9a17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a17c.md) FUN_00b9a17c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a19c",
      "incomplete_value": true,
      "site": "00b9a1a8",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99f18",
      "incomplete_value": true,
      "site": "00b99f24",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a1ac",
      "incomplete_value": true,
      "site": "00b9a1ac",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99f28",
      "incomplete_value": true,
      "site": "00b99f28",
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
            "const:68:8"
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
      "definition_site": "00b9a1c4",
      "incomplete_value": true,
      "site": "00b9a1c4",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b99f40",
      "incomplete_value": true,
      "site": "00b99f40",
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
            "const:40:8"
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
      "00b9a194",
      "READ",
      [
        "storage",
        "00c9bcb8",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a1a8",
      "DATA",
      [
        "storage",
        "00c91b30",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a1ac",
      "DATA",
      [
        "storage",
        "00c91b80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a194",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a1a8",
      "DATA",
      [
        "storage",
        "00c91dc0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a1ac",
      "DATA",
      [
        "storage",
        "00c91e10",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99ef8.md#insn-00b99f10) · [`00b99f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99ef8.md#insn-00b99f2c) · [`00b99f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99ef8.md#insn-00b99f38)
- 新版 [`00b9a194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a17c.md#insn-00b9a194) · [`00b9a1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a17c.md#insn-00b9a1bc)

~~~diff
- 00b99f10 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cb8:8"]]
- 00b99f10 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a194 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f48:8"]]
+ 00b9a194 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99f10 bytes 295d46f9
+ 00b9a194 bytes 29a547f9
- 00b99f2c ["COPY", "register:4050:8", ["const:c9b000:8"]]
- 00b99f2c bytes 0a0800d0
- 00b99f38 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:c60:8"]]
- 00b99f38 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a1bc ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:ef0:8"]]
+ 00b9a1bc ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99f38 bytes 4a3146f9
+ 00b9a1bc bytes 4a7947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07c21c6757fd2dd4c460e91b51dba40e"></a>

### [`00b99f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99f80.md) → [`00b9a204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a204.md) FUN_00b9a204

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a220",
      "incomplete_value": true,
      "site": "00b9a224",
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
      "definition_site": "00b99f9c",
      "incomplete_value": true,
      "site": "00b99fa0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a240",
      "incomplete_value": true,
      "site": "00b9a240",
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
      "definition_site": "00b99fbc",
      "incomplete_value": true,
      "site": "00b99fbc",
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
      "00b9a218",
      "READ",
      [
        "storage",
        "00c9bc60",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a224",
      "DATA",
      [
        "storage",
        "00c91ca8",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00b9a238",
      "READ",
      [
        "storage",
        "00c9c8e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a218",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a224",
      "DATA",
      [
        "storage",
        "00c91f38",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00b9a238",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99f80.md#insn-00b99f94) · [`00b99fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99f80.md#insn-00b99fac) · [`00b99fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99f80.md#insn-00b99fb4)
- 新版 [`00b9a218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a204.md#insn-00b9a218) · [`00b9a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a204.md#insn-00b9a230) · [`00b9a238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a204.md#insn-00b9a238)

~~~diff
- 00b99f94 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00b99f94 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a218 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00b9a218 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99f94 bytes 293146f9
+ 00b9a218 bytes 297947f9
- 00b99fac ["INT_ADD", "register:40f0:8", ["const:b99fac:8", "const:4:8"]]
- 00b99fac ["CALL", null, ["callee:00c591e0:8"]]
+ 00b9a230 ["INT_ADD", "register:40f0:8", ["const:b9a230:8", "const:4:8"]]
+ 00b9a230 ["CALL", null, ["callee:00c591e0:8"]]
- 00b99fac bytes e9fb0294
+ 00b9a230 bytes ecfb0294
- 00b99fb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e8:8"]]
- 00b99fb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a238 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b78:8"]]
+ 00b9a238 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99fb4 bytes 087544f9
+ 00b9a238 bytes 08bd45f9
~~~


<a id="compare-e22c727954eeb46f538cacfcb8259f76"></a>

### [`00b99fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99fd0.md) → [`00b9a254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md) FUN_00b9a254

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a270",
      "incomplete_value": true,
      "site": "00b9a274",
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
      "definition_site": "00b99fec",
      "incomplete_value": true,
      "site": "00b99ff0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00b9a294",
      "incomplete_value": true,
      "site": "00b9a294",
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
      "definition_site": "00b9a010",
      "incomplete_value": true,
      "site": "00b9a010",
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
      "00b9a268",
      "READ",
      [
        "storage",
        "00c9bc60",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a274",
      "DATA",
      [
        "storage",
        "00c91ca8",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00b9a288",
      "READ",
      [
        "storage",
        "00c9c8e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00b9a268",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00b9a274",
      "DATA",
      [
        "storage",
        "00c91f38",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00b9a288",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b99fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99fd0.md#insn-00b99fe4) · [`00b99ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99fd0.md#insn-00b99ffc) · [`00b9a004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99fd0.md#insn-00b9a004)
- 新版 [`00b9a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md#insn-00b9a268) · [`00b9a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md#insn-00b9a280) · [`00b9a288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a254.md#insn-00b9a288)

~~~diff
- 00b99fe4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00b99fe4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a268 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00b9a268 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00b99fe4 bytes 293146f9
+ 00b9a268 bytes 297947f9
- 00b99ffc ["INT_ADD", "register:40f0:8", ["const:b99ffc:8", "const:4:8"]]
- 00b99ffc ["CALL", null, ["callee:00c591e0:8"]]
+ 00b9a280 ["INT_ADD", "register:40f0:8", ["const:b9a280:8", "const:4:8"]]
+ 00b9a280 ["CALL", null, ["callee:00c591e0:8"]]
- 00b99ffc bytes d5fb0294
+ 00b9a280 bytes d8fb0294
- 00b9a004 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:8e8:8"]]
- 00b9a004 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00b9a288 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b78:8"]]
+ 00b9a288 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00b9a004 bytes 087544f9
+ 00b9a288 bytes 08bd45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a08d2fa7f169add3f0ed9e8c9d78e8ee"></a>

### [`00bb3778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3778.md) → [`00bb39fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39fc.md) _ZN11flatbuffers19SetLoadFileFunctionEPFbPKcbPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bb379c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb379c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bb3a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3a20.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb3a18",
      "incomplete_value": true,
      "site": "00bb3a18",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3794",
      "incomplete_value": true,
      "site": "00bb3794",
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
            "const:748:8"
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
      "00bb3a00",
      "READ",
      [
        "storage",
        "00ca5748",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3a14",
      "DATA",
      [
        "storage",
        "00bb379c",
        null,
        null
      ]
    ],
    [
      "00bb3a18",
      "WRITE",
      [
        "storage",
        "00ca5748",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb3a00",
      "READ",
      [
        "storage",
        "00ca59d8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3a14",
      "DATA",
      [
        "storage",
        "00bb3a20",
        null,
        null
      ]
    ],
    [
      "00bb3a18",
      "WRITE",
      [
        "storage",
        "00ca59d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3778.md#insn-00bb3794) · [`00bb377c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3778.md#insn-00bb377c) · [`00bb3784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3778.md#insn-00bb3784)
- 新版 [`00bb3a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39fc.md#insn-00bb3a18) · [`00bb3a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39fc.md#insn-00bb3a00) · [`00bb3a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39fc.md#insn-00bb3a08)

~~~diff
- 00bb3794 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:748:8"]]
- 00bb3794 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 00bb3a18 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9d8:8"]]
+ 00bb3a18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00bb3794 bytes 2aa503f9
+ 00bb3a18 bytes 2aed04f9
- 00bb377c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:748:8"]]
- 00bb377c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb3a00 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9d8:8"]]
+ 00bb3a00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb377c bytes 28a543f9
+ 00bb3a00 bytes 28ed44f9
- 00bb3784 ["COPY", "register:4050:8", ["const:bb379c:8"]]
+ 00bb3a08 ["COPY", "register:4050:8", ["const:bb3a20:8"]]
- 00bb3784 bytes ca000010
+ 00bb3a08 bytes ca000010
~~~


<a id="compare-f8af5f61fab40a6d79c6ddd223dc9bec"></a>

### [`00bb3ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3ba0.md) → [`00bb3e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md) _ZN11flatbuffers21SetFileExistsFunctionEPFbPKcE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00bb3bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3bc4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00bb3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb3e40",
      "incomplete_value": true,
      "site": "00bb3e40",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3bbc",
      "incomplete_value": true,
      "site": "00bb3bbc",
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
            "const:750:8"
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
      "00bb3e28",
      "READ",
      [
        "storage",
        "00ca5750",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3e3c",
      "DATA",
      [
        "storage",
        "00bb3bc4",
        null,
        null
      ]
    ],
    [
      "00bb3e40",
      "WRITE",
      [
        "storage",
        "00ca5750",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb3e28",
      "READ",
      [
        "storage",
        "00ca59e0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3e3c",
      "DATA",
      [
        "storage",
        "00bb3e48",
        null,
        null
      ]
    ],
    [
      "00bb3e40",
      "WRITE",
      [
        "storage",
        "00ca59e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3ba0.md#insn-00bb3bbc) · [`00bb3ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3ba0.md#insn-00bb3ba4) · [`00bb3bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3ba0.md#insn-00bb3bac)
- 新版 [`00bb3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md#insn-00bb3e40) · [`00bb3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md#insn-00bb3e28) · [`00bb3e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md#insn-00bb3e30)

~~~diff
- 00bb3bbc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:750:8"]]
- 00bb3bbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
+ 00bb3e40 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9e0:8"]]
+ 00bb3e40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00bb3bbc bytes 2aa903f9
+ 00bb3e40 bytes 2af104f9
- 00bb3ba4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:750:8"]]
- 00bb3ba4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb3e28 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9e0:8"]]
+ 00bb3e28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb3ba4 bytes 28a943f9
+ 00bb3e28 bytes 28f144f9
- 00bb3bac ["COPY", "register:4050:8", ["const:bb3bc4:8"]]
+ 00bb3e30 ["COPY", "register:4050:8", ["const:bb3e48:8"]]
- 00bb3bac bytes ca000010
+ 00bb3e30 bytes ca000010
~~~


<a id="compare-9ee4084d8d9dc952955ceba52b23c0e5"></a>

### [`00bb3bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3bc4.md) → [`00bb3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md) FUN_00bb3e48

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00bb3738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3738.md) [`00bb3ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3ba0.md) · 呼出先 7件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 2件 [`00bb39bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39bc.md) [`00bb3e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e24.md) · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb3e84",
      "incomplete_value": true,
      "site": "00bb3ea0",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3c00",
      "incomplete_value": true,
      "site": "00bb3c1c",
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
            "const:40:8"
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
      "definition_site": "00bb3ec0",
      "incomplete_value": true,
      "site": "00bb3ec8",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3c3c",
      "incomplete_value": true,
      "site": "00bb3c44",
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
            "const:18:8"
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
      "definition_site": "00bb3ec4",
      "incomplete_value": true,
      "site": "00bb3ed0",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3c40",
      "incomplete_value": true,
      "site": "00bb3c4c",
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
            "const:40:8"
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
      "00bb3e6c",
      "READ",
      [
        "storage",
        "00c9c960",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ea0",
      "DATA",
      [
        "storage",
        "00c91fd8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ea4",
      "DATA",
      [
        "storage",
        "00c91fb0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb3e6c",
      "READ",
      [
        "storage",
        "00c9cbf0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ea0",
      "DATA",
      [
        "storage",
        "00c92268",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ea4",
      "DATA",
      [
        "storage",
        "00c92240",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3bc4.md#insn-00bb3c84) · [`00bb3be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3bc4.md#insn-00bb3be8) · [`00bb3c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3bc4.md#insn-00bb3c24)
- 新版 [`00bb3f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md#insn-00bb3f08) · [`00bb3e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md#insn-00bb3e6c) · [`00bb3ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3e48.md#insn-00bb3ea8)

~~~diff
- 00bb3c84 ["INT_ADD", "register:40f0:8", ["const:bb3c84:8", "const:4:8"]]
- 00bb3c84 ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00bb3f08 ["INT_ADD", "register:40f0:8", ["const:bb3f08:8", "const:4:8"]]
+ 00bb3f08 ["CALL", null, ["callee:00c5b3c0:8"]]
- 00bb3c84 bytes 2b9d0294
+ 00bb3f08 bytes 2e9d0294
- 00bb3be8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:960:8"]]
- 00bb3be8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb3e6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:bf0:8"]]
+ 00bb3e6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb3be8 bytes 08b144f9
+ 00bb3e6c bytes 08f945f9
- 00bb3c24 ["INT_ADD", "register:40f0:8", ["const:bb3c24:8", "const:4:8"]]
- 00bb3c24 ["CALL", null, ["callee:00c59510:8"]]
+ 00bb3ea8 ["INT_ADD", "register:40f0:8", ["const:bb3ea8:8", "const:4:8"]]
+ 00bb3ea8 ["CALL", null, ["callee:00c59510:8"]]
- 00bb3c24 bytes 97950294
+ 00bb3ea8 bytes 9a950294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbabd2b9823006f2cf0f29b477d00228"></a>

### [`00bb3d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3d08.md) → [`00bb3f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3f8c.md) _ZN11flatbuffers8SaveFileEPKcS1_mb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d10.md) [`00c59fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fb0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c59fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fa0.md) [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.51% / 新版 94.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb3fd8",
      "incomplete_value": true,
      "site": "00bb3fec",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3d54",
      "incomplete_value": true,
      "site": "00bb3d68",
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
            "const:40:8"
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
      "definition_site": "00bb3fd4",
      "incomplete_value": true,
      "site": "00bb3ff0",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3d50",
      "incomplete_value": true,
      "site": "00bb3d6c",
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
            "const:18:8"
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
      "definition_site": "00bb400c",
      "incomplete_value": true,
      "site": "00bb4014",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb3d88",
      "incomplete_value": true,
      "site": "00bb3d90",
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
            "const:18:8"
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
      "00bb3fb8",
      "READ",
      [
        "storage",
        "00c9c968",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3fec",
      "DATA",
      [
        "storage",
        "00c921e0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ff0",
      "DATA",
      [
        "storage",
        "00c921b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb3fb8",
      "READ",
      [
        "storage",
        "00c9cbf8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3fec",
      "DATA",
      [
        "storage",
        "00c92470",
        null,
        "pointer"
      ]
    ],
    [
      "00bb3ff0",
      "DATA",
      [
        "storage",
        "00c92448",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb3d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3d08.md#insn-00bb3d34) · [`00bb3d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3d08.md#insn-00bb3d70) · [`00bb3d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3d08.md#insn-00bb3d74)
- 新版 [`00bb3fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3f8c.md#insn-00bb3fb8) · [`00bb3ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3f8c.md#insn-00bb3ff4) · [`00bb3ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3f8c.md#insn-00bb3ff8)

~~~diff
- 00bb3d34 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:968:8"]]
- 00bb3d34 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb3fb8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:bf8:8"]]
+ 00bb3fb8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb3d34 bytes 29b544f9
+ 00bb3fb8 bytes 29fd45f9
- 00bb3d70 ["INT_ADD", "register:40f0:8", ["const:bb3d70:8", "const:4:8"]]
- 00bb3d70 ["CALL", null, ["callee:00c59510:8"]]
+ 00bb3ff4 ["INT_ADD", "register:40f0:8", ["const:bb3ff4:8", "const:4:8"]]
+ 00bb3ff4 ["CALL", null, ["callee:00c59510:8"]]
- 00bb3d70 bytes 44950294
+ 00bb3ff4 bytes 47950294
- 00bb3d74 ["COPY", "register:40d0:8", ["const:c9b000:8"]]
+ 00bb3ff8 ["COPY", "register:40d0:8", ["const:c9c000:8"]]
- 00bb3d74 bytes 5a070090
+ 00bb3ff8 bytes 5a0700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ea3237a6c15eb018b8df479cd92b3bf"></a>

### [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) → [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) _ZN11flatbuffers11ConvertCaseERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_4CaseES9_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) [`00c5d7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7b0.md) · 呼出先 19件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md) [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) [`00bb5e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb5e14.md) [`00bb61e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61e0.md) [`00bb61f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61f8.md)
- 新版 呼出元 2件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) [`00c5da40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da40.md) · 呼出先 19件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) [`00bb6098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md) [`00bb6464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md) [`00bb647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb647c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.65% / 新版 99.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb57c0",
      "incomplete_value": true,
      "site": "00bb57c0",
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
      "definition_site": "00bb553c",
      "incomplete_value": true,
      "site": "00bb553c",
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
    "ordinal": 39,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb57c0",
      "incomplete_value": true,
      "site": "00bb57c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb553c",
      "incomplete_value": true,
      "site": "00bb553c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:940:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb5b5c",
      "incomplete_value": true,
      "site": "00bb5b5c",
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
      "definition_site": "00bb58d8",
      "incomplete_value": true,
      "site": "00bb58d8",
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
    "ordinal": 65,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bb5398",
      "PARAM",
      [
        "storage",
        "002bc0f1",
        null,
        "string"
      ]
    ],
    [
      "00bb53b8",
      "DATA",
      [
        "storage",
        "0030e5c4",
        "switchD_00bb513c::switchdataD_0030e5c4",
        "ushort"
      ]
    ],
    [
      "00bb567c",
      "PARAM",
      [
        "storage",
        "002b2547",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb5398",
      "PARAM",
      [
        "storage",
        "002bc04e",
        null,
        "string"
      ]
    ],
    [
      "00bb53b8",
      "DATA",
      [
        "storage",
        "0030e5c4",
        "switchD_00bb53c0::switchdataD_0030e5c4",
        "ushort"
      ]
    ],
    [
      "00bb567c",
      "PARAM",
      [
        "storage",
        "002b24bc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb5118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md#insn-00bb5118) · [`00bb5654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md#insn-00bb5654) · [`00bb50e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md#insn-00bb50e4)
- 新版 [`00bb539c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md#insn-00bb539c) · [`00bb58d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md#insn-00bb58d8) · [`00bb5368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md#insn-00bb5368)

~~~diff
- 00bb5118 ["INT_ADD", "register:40f0:8", ["const:bb5118:8", "const:4:8"]]
- 00bb5118 ["CALL", null, ["callee:00c597a0:8"]]
+ 00bb539c ["INT_ADD", "register:40f0:8", ["const:bb539c:8", "const:4:8"]]
+ 00bb539c ["CALL", null, ["callee:00c597a0:8"]]
- 00bb5118 bytes fe900294
+ 00bb539c bytes 01910294
- 00bb5654 ["INT_ADD", "register:40f0:8", ["const:bb5654:8", "const:4:8"]]
- 00bb5654 ["CALL", null, ["callee:00bb6098:8"]]
+ 00bb58d8 ["INT_ADD", "register:40f0:8", ["const:bb58d8:8", "const:4:8"]]
+ 00bb58d8 ["CALL", null, ["callee:00bb6098:8"]]
- 00bb5654 bytes f0010094
+ 00bb58d8 bytes f0010094
- 00bb50e4 ["INT_ADD", "register:40f0:8", ["const:bb50e4:8", "const:4:8"]]
- 00bb50e4 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bb5368 ["INT_ADD", "register:40f0:8", ["const:bb5368:8", "const:4:8"]]
+ 00bb5368 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bb50e4 bytes 5b9d0294
+ 00bb5368 bytes 5e9d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df0c0289bd3d57293d1a846504ccc3f0"></a>

### [`00bb6578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6578.md) → [`00bb67fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67fc.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEEC2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e240.md) · 呼出先 7件 [`00bb6a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59320.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b840.md)
- 新版 呼出元 1件 [`00c5e4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4d0.md) · 呼出先 7件 [`00bb6cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb682c",
      "incomplete_value": true,
      "site": "00bb6830",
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
      "definition_site": "00bb65a8",
      "incomplete_value": true,
      "site": "00bb65ac",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6850",
      "incomplete_value": true,
      "site": "00bb686c",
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
      "definition_site": "00bb65cc",
      "incomplete_value": true,
      "site": "00bb65e8",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb687c",
      "incomplete_value": true,
      "site": "00bb6884",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb65f8",
      "incomplete_value": true,
      "site": "00bb6600",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:958:8"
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
      "00bb681c",
      "READ",
      [
        "storage",
        "00c9c8e8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6830",
      "DATA",
      [
        "storage",
        "00c91d50",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00bb6840",
      "READ",
      [
        "storage",
        "00c9c990",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb681c",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6830",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6840",
      "READ",
      [
        "storage",
        "00c9cc20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb6600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6578.md#insn-00bb6600) · [`00bb662c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6578.md#insn-00bb662c) · [`00bb6598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6578.md#insn-00bb6598)
- 新版 [`00bb6884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67fc.md#insn-00bb6884) · [`00bb68b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67fc.md#insn-00bb68b0) · [`00bb681c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67fc.md#insn-00bb681c)

~~~diff
- 00bb6600 ["INT_ADD", "register:40f0:8", ["const:bb6600:8", "const:4:8"]]
- 00bb6600 ["CALL", null, ["callee:00c5e4b0:8"]]
+ 00bb6884 ["INT_ADD", "register:40f0:8", ["const:bb6884:8", "const:4:8"]]
+ 00bb6884 ["CALL", null, ["callee:00c5e4b0:8"]]
- 00bb6600 bytes 089f0294
+ 00bb6884 bytes 0b9f0294
- 00bb662c ["INT_ADD", "register:40f0:8", ["const:bb662c:8", "const:4:8"]]
- 00bb662c ["CALL", null, ["callee:00c595b0:8"]]
+ 00bb68b0 ["INT_ADD", "register:40f0:8", ["const:bb68b0:8", "const:4:8"]]
+ 00bb68b0 ["CALL", null, ["callee:00c595b0:8"]]
- 00bb662c bytes 3d8b0294
+ 00bb68b0 bytes 408b0294
- 00bb6598 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:8e8:8"]]
- 00bb6598 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb681c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b78:8"]]
+ 00bb681c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb6598 bytes 297544f9
+ 00bb681c bytes 29bd45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-126438678d1b07d2753f2640fd3fa0ac"></a>

### [`00bb6804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6804.md) → [`00bb6a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6a88.md) FUN_00bb6a88

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md) [`00c5e250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e250.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md) [`00c5e4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6ab4",
      "incomplete_value": true,
      "site": "00bb6ab4",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb6830",
      "incomplete_value": true,
      "site": "00bb6830",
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
            "const:18:8"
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
      "definition_site": "00bb6ab8",
      "incomplete_value": true,
      "site": "00bb6ab8",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb6834",
      "incomplete_value": true,
      "site": "00bb6834",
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
            "const:40:8"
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
      "00bb6aa0",
      "READ",
      [
        "storage",
        "00c9c0d0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6ab4",
      "DATA",
      [
        "storage",
        "00c91f60",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6ab8",
      "DATA",
      [
        "storage",
        "00c91f88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb6aa0",
      "READ",
      [
        "storage",
        "00c9c360",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6ab4",
      "DATA",
      [
        "storage",
        "00c921f0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6ab8",
      "DATA",
      [
        "storage",
        "00c92218",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb681c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6804.md#insn-00bb681c) · [`00bb6838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6804.md#insn-00bb6838)
- 新版 [`00bb6aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6a88.md#insn-00bb6aa0) · [`00bb6abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6a88.md#insn-00bb6abc)

~~~diff
- 00bb681c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d0:8"]]
- 00bb681c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb6aa0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:360:8"]]
+ 00bb6aa0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb681c bytes 296940f9
+ 00bb6aa0 bytes 29b141f9
- 00bb6838 ["INT_ADD", "register:40f0:8", ["const:bb6838:8", "const:4:8"]]
- 00bb6838 ["CALL", null, ["callee:00c5e4e0:8"]]
+ 00bb6abc ["INT_ADD", "register:40f0:8", ["const:bb6abc:8", "const:4:8"]]
+ 00bb6abc ["CALL", null, ["callee:00c5e4e0:8"]]
- 00bb6838 bytes 869e0294
+ 00bb6abc bytes 899e0294
~~~


<a id="compare-a00ab8e8c6bf2818da937bb1c0fed997"></a>

### [`00bb684c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb684c.md) → [`00bb6ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6ad0.md) FUN_00bb6ad0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md) [`00c5e250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e250.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md) [`00c5e4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 76.19% / 新版 76.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6b00",
      "incomplete_value": true,
      "site": "00bb6b00",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb687c",
      "incomplete_value": true,
      "site": "00bb687c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6b04",
      "incomplete_value": true,
      "site": "00bb6b04",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb6880",
      "incomplete_value": true,
      "site": "00bb6880",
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
            "const:40:8"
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
      "00bb6ae8",
      "READ",
      [
        "storage",
        "00c9c0d0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b00",
      "DATA",
      [
        "storage",
        "00c91f60",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b04",
      "DATA",
      [
        "storage",
        "00c91f88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb6ae8",
      "READ",
      [
        "storage",
        "00c9c360",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b00",
      "DATA",
      [
        "storage",
        "00c921f0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b04",
      "DATA",
      [
        "storage",
        "00c92218",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb6864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb684c.md#insn-00bb6864) · [`00bb6884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb684c.md#insn-00bb6884) · [`00bb688c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb684c.md#insn-00bb688c)
- 新版 [`00bb6ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6ad0.md#insn-00bb6ae8) · [`00bb6b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6ad0.md#insn-00bb6b08) · [`00bb6b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6ad0.md#insn-00bb6b10)

~~~diff
- 00bb6864 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d0:8"]]
- 00bb6864 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb6ae8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:360:8"]]
+ 00bb6ae8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb6864 bytes 296940f9
+ 00bb6ae8 bytes 29b141f9
- 00bb6884 ["INT_ADD", "register:40f0:8", ["const:bb6884:8", "const:4:8"]]
- 00bb6884 ["CALL", null, ["callee:00c5e4e0:8"]]
+ 00bb6b08 ["INT_ADD", "register:40f0:8", ["const:bb6b08:8", "const:4:8"]]
+ 00bb6b08 ["CALL", null, ["callee:00c5e4e0:8"]]
- 00bb6884 bytes 739e0294
+ 00bb6b08 bytes 769e0294
- 00bb688c ["INT_ADD", "register:40f0:8", ["const:bb688c:8", "const:4:8"]]
- 00bb688c ["CALL", null, ["callee:00c5e410:8"]]
+ 00bb6b10 ["INT_ADD", "register:40f0:8", ["const:bb6b10:8", "const:4:8"]]
+ 00bb6b10 ["CALL", null, ["callee:00c5e410:8"]]
- 00bb688c bytes 3d9e0294
+ 00bb6b10 bytes 409e0294
~~~


<a id="compare-899aed3eb22aa5c058a4c2dd9c051978"></a>

### [`00bb68a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb68a0.md) → [`00bb6b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6b24.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e250.md) · 呼出先 5件 [`00bb6a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5e230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e230.md)
- 新版 呼出元 1件 [`00c5e4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4e0.md) · 呼出先 5件 [`00bb6cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6b40",
      "incomplete_value": true,
      "site": "00bb6b44",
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
      "definition_site": "00bb68bc",
      "incomplete_value": true,
      "site": "00bb68c0",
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb6bac",
      "incomplete_value": true,
      "site": "00bb6bac",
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
      "definition_site": "00bb6928",
      "incomplete_value": true,
      "site": "00bb6928",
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
      "00bb6b38",
      "READ",
      [
        "storage",
        "00c9c990",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b44",
      "DATA",
      [
        "storage",
        "00c92010",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00bb6b6c",
      "READ",
      [
        "storage",
        "00c92028",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00bb6b38",
      "READ",
      [
        "storage",
        "00c9cc20",
        null,
        "pointer"
      ]
    ],
    [
      "00bb6b44",
      "DATA",
      [
        "storage",
        "00c922a0",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00bb6b6c",
      "READ",
      [
        "storage",
        "00c922b8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb68b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb68a0.md#insn-00bb68b4) · [`00bb68cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb68a0.md#insn-00bb68cc) · [`00bb68d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb68a0.md#insn-00bb68d4)
- 新版 [`00bb6b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6b24.md#insn-00bb6b38) · [`00bb6b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6b24.md#insn-00bb6b50) · [`00bb6b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6b24.md#insn-00bb6b58)

~~~diff
- 00bb68b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:990:8"]]
- 00bb68b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb6b38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c20:8"]]
+ 00bb6b38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb68b4 bytes 08c944f9
+ 00bb6b38 bytes 081146f9
- 00bb68cc ["INT_ADD", "register:40f0:8", ["const:bb68cc:8", "const:4:8"]]
- 00bb68cc ["CALL", null, ["callee:00c5e4c0:8"]]
+ 00bb6b50 ["INT_ADD", "register:40f0:8", ["const:bb6b50:8", "const:4:8"]]
+ 00bb6b50 ["CALL", null, ["callee:00c5e4c0:8"]]
- 00bb68cc bytes 599e0294
+ 00bb6b50 bytes 5c9e0294
- 00bb68d4 ["INT_ADD", "register:40f0:8", ["const:bb68d4:8", "const:4:8"]]
- 00bb68d4 ["CALL", null, ["callee:00c5b330:8"]]
+ 00bb6b58 ["INT_ADD", "register:40f0:8", ["const:bb6b58:8", "const:4:8"]]
+ 00bb6b58 ["CALL", null, ["callee:00c5b330:8"]]
- 00bb68d4 bytes f3910294
+ 00bb6b58 bytes f6910294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c47eb546dee3baa6651dd69cc2747078"></a>

### [`00bb7470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7470.md) → [`00bb76f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb76f4.md) FUN_00bb76f4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.42% / 新版 77.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb7714",
      "incomplete_value": true,
      "site": "00bb7720",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7490",
      "incomplete_value": true,
      "site": "00bb749c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb7724",
      "incomplete_value": true,
      "site": "00bb7724",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb74a0",
      "incomplete_value": true,
      "site": "00bb74a0",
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
            "const:40:8"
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
      "definition_site": "00bb7754",
      "incomplete_value": true,
      "site": "00bb7758",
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
      "definition_site": "00bb74d0",
      "incomplete_value": true,
      "site": "00bb74d4",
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
      "00bb770c",
      "READ",
      [
        "storage",
        "00c9bd28",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7720",
      "DATA",
      [
        "storage",
        "00c920b0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7724",
      "DATA",
      [
        "storage",
        "00c920d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb770c",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7720",
      "DATA",
      [
        "storage",
        "00c92340",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7724",
      "DATA",
      [
        "storage",
        "00c92368",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7470.md#insn-00bb7488) · [`00bb74a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7470.md#insn-00bb74a4) · [`00bb74ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7470.md#insn-00bb74ac)
- 新版 [`00bb770c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb76f4.md#insn-00bb770c) · [`00bb7730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb76f4.md#insn-00bb7730)

~~~diff
- 00bb7488 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d28:8"]]
- 00bb7488 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb770c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:fb8:8"]]
+ 00bb770c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7488 bytes 299546f9
+ 00bb770c bytes 29dd47f9
- 00bb74a4 ["COPY", "register:4048:8", ["const:c9b000:8"]]
- 00bb74a4 bytes 29070090
- 00bb74ac ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00bb74ac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb7730 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00bb7730 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb74ac bytes 293146f9
+ 00bb7730 bytes 297947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-235ba6af526e8ee8a8c4149bc628d884"></a>

### [`00bb74ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb74ec.md) → [`00bb7770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7770.md) FUN_00bb7770

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.73% / 新版 72.73%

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
      "definition_site": "00bb7790",
      "incomplete_value": true,
      "site": "00bb779c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb750c",
      "incomplete_value": true,
      "site": "00bb7518",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00bb77a0",
      "incomplete_value": true,
      "site": "00bb77a0",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb751c",
      "incomplete_value": true,
      "site": "00bb751c",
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
            "const:40:8"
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
      "definition_site": "00bb77b0",
      "incomplete_value": true,
      "site": "00bb77b4",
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
      "definition_site": "00bb752c",
      "incomplete_value": true,
      "site": "00bb7530",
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
      "00bb7788",
      "READ",
      [
        "storage",
        "00c9bd28",
        null,
        "pointer"
      ]
    ],
    [
      "00bb779c",
      "DATA",
      [
        "storage",
        "00c920b0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb77a0",
      "DATA",
      [
        "storage",
        "00c920d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bb7788",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00bb779c",
      "DATA",
      [
        "storage",
        "00c92340",
        null,
        "pointer"
      ]
    ],
    [
      "00bb77a0",
      "DATA",
      [
        "storage",
        "00c92368",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb74ec.md#insn-00bb7504) · [`00bb7520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb74ec.md#insn-00bb7520) · [`00bb7528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb74ec.md#insn-00bb7528)
- 新版 [`00bb7788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7770.md#insn-00bb7788) · [`00bb77ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7770.md#insn-00bb77ac)

~~~diff
- 00bb7504 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d28:8"]]
- 00bb7504 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb7788 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:fb8:8"]]
+ 00bb7788 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7504 bytes 299546f9
+ 00bb7788 bytes 29dd47f9
- 00bb7520 ["COPY", "register:4048:8", ["const:c9b000:8"]]
- 00bb7520 bytes 29070090
- 00bb7528 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:c60:8"]]
- 00bb7528 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb77ac ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
+ 00bb77ac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7528 bytes 293146f9
+ 00bb77ac bytes 297947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e928615e8f811737243e002f5369afab"></a>

### [`00bb76f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb76f0.md) → [`00bb7974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7974.md) _INIT_284

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bb4e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4e44.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bb50c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb50c8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb79a8",
      "incomplete_value": true,
      "site": "00bb79a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7724",
      "incomplete_value": true,
      "site": "00bb7724",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8d0:8"
              ]
            ]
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
      "definition_site": "00bb7980",
      "incomplete_value": false,
      "site": "00bb798c",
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
            "const:16c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb76fc",
      "incomplete_value": false,
      "site": "00bb7708",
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
            "const:28b:8"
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
      "00bb7980",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ],
    [
      "00bb7998",
      "READ",
      [
        "storage",
        "00c9c8d0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7998",
      "PARAM",
      [
        "storage",
        "011272a0",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb7980",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00bb7998",
      "READ",
      [
        "storage",
        "00c9cb60",
        null,
        "pointer"
      ]
    ],
    [
      "00bb7998",
      "PARAM",
      [
        "storage",
        "01127520",
        "_ZN11flatbuffers13ClassicLocale9instance_E",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb76f0.md#insn-00bb7708) · [`00bb76fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb76f0.md#insn-00bb76fc) · [`00bb7714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb76f0.md#insn-00bb7714)
- 新版 [`00bb798c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7974.md#insn-00bb798c) · [`00bb7980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7974.md#insn-00bb7980) · [`00bb7998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7974.md#insn-00bb7998)

~~~diff
- 00bb7708 ["INT_ADD", "register:40f0:8", ["const:bb7708:8", "const:4:8"]]
- 00bb7708 ["CALL", null, ["callee:00c5e550:8"]]
+ 00bb798c ["INT_ADD", "register:40f0:8", ["const:bb798c:8", "const:4:8"]]
+ 00bb798c ["CALL", null, ["callee:00c5e550:8"]]
- 00bb7708 bytes ee9a0294
+ 00bb798c bytes f19a0294
- 00bb76fc ["COPY", "tmp:0:8", ["const:28b:8"]]
- 00bb76fc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00bb76fc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00bb76fc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00bb7980 ["COPY", "tmp:0:8", ["const:16c:8"]]
+ 00bb7980 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00bb7980 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00bb7980 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00bb76fc bytes 212c0a91
+ 00bb7980 bytes 21b00591
- 00bb7714 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:8d0:8"]]
- 00bb7714 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb7998 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:b60:8"]]
+ 00bb7998 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7714 bytes 216844f9
+ 00bb7998 bytes 21b045f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99f9369707fd0568230075f232ef228a"></a>

### [`00bb7828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7828.md) → [`00bb7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7aac.md) _ZN8firebase9messaging11SetListenerEPNS0_8ListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e350.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e390.md)
- 新版 呼出元 1件 [`00c5e5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e620.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.47% / 新版 75.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 5件, `call_argument_candidate` 2件, `store_condition` 7件, `store_destination` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb7b00",
      "incomplete_value": true,
      "site": "00bb7b00",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb787c",
      "incomplete_value": true,
      "site": "00bb787c",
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
            "const:2f8:8"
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
      "definition_site": "00bb7b2c",
      "incomplete_value": true,
      "site": "00bb7b2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:580:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb78a8",
      "incomplete_value": true,
      "site": "00bb78a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb7b30",
      "incomplete_value": true,
      "site": "00bb7b30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d0:8"
          ],
          [
            "leaf",
            "const:570:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb78ac",
      "incomplete_value": true,
      "site": "00bb78ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40d0:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bb7acc",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7adc",
      "READ",
      [
        "storage",
        "011272f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7ae0",
      "READ",
      [
        "storage",
        "011272f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb7acc",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7adc",
      "READ",
      [
        "storage",
        "01127570",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7ae0",
      "READ",
      [
        "storage",
        "01127578",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb784c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7828.md#insn-00bb784c) · [`00bb787c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7828.md#insn-00bb787c) · [`00bb78a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7828.md#insn-00bb78a8)
- 新版 [`00bb7ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7aac.md#insn-00bb7ad0) · [`00bb7b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7aac.md#insn-00bb7b00) · [`00bb7b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7aac.md#insn-00bb7b2c)

~~~diff
- 00bb784c ["INT_ADD", "register:40f0:8", ["const:bb784c:8", "const:4:8"]]
- 00bb784c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7ad0 ["INT_ADD", "register:40f0:8", ["const:bb7ad0:8", "const:4:8"]]
+ 00bb7ad0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb784c bytes 95900294
+ 00bb7ad0 bytes 98900294
- 00bb787c ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:2f8:8"]]
- 00bb787c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb7b00 ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:578:8"]]
+ 00bb7b00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb787c bytes e07e01f9
+ 00bb7b00 bytes e0be02f9
- 00bb78a8 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:300:8"]]
- 00bb78a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb7b2c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:580:8"]]
+ 00bb7b2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb78a8 bytes 008301f9
+ 00bb7b2c bytes 00c302f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92dc1b444596b259e809aea078f84ff4"></a>

### [`00bb79f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb79f0.md) → [`00bb7c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7c74.md) _ZN8firebase9messaging11HasListenerEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e340.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5e5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5d0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb7c88",
      "incomplete_value": false,
      "site": "00bb7c8c",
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
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7a04",
      "incomplete_value": false,
      "site": "00bb7a08",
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
            "const:2c8:8"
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
      "00bb7c88",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7c94",
      "READ",
      [
        "storage",
        "011272f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7c98",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb7c88",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7c94",
      "READ",
      [
        "storage",
        "01127570",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7c98",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb79f0.md#insn-00bb7a08) · [`00bb7a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb79f0.md#insn-00bb7a00) · [`00bb7a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb79f0.md#insn-00bb7a10)
- 新版 [`00bb7c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7c74.md#insn-00bb7c8c) · [`00bb7c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7c74.md#insn-00bb7c84) · [`00bb7c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7c74.md#insn-00bb7c94)

~~~diff
- 00bb7a08 ["INT_ADD", "register:40f0:8", ["const:bb7a08:8", "const:4:8"]]
- 00bb7a08 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7c8c ["INT_ADD", "register:40f0:8", ["const:bb7c8c:8", "const:4:8"]]
+ 00bb7c8c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7a08 bytes 26900294
+ 00bb7c8c bytes 29900294
- 00bb7a00 ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 00bb7a00 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00bb7a00 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00bb7a00 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00bb7c84 ["COPY", "tmp:0:8", ["const:548:8"]]
+ 00bb7c84 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00bb7c84 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00bb7c84 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00bb7a00 bytes 73220b91
+ 00bb7c84 bytes 73221591
- 00bb7a10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2f0:8"]]
- 00bb7a10 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb7c94 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:570:8"]]
+ 00bb7c94 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7a10 bytes 147941f9
+ 00bb7c94 bytes 14b942f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c60bb54e524c75c0c60aac3a7bfc627"></a>

### [`00bb7a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7a48.md) → [`00bb7ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7ccc.md) _ZN8firebase9messaging23NotifyListenerOnMessageERKNS0_7MessageE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e440.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5e6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6d0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bb7cf0",
      "incomplete_value": true,
      "site": "00bb7cf0",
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
      "definition_site": "00bb7a6c",
      "incomplete_value": true,
      "site": "00bb7a6c",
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
      "definition_site": "00bb7ce0",
      "incomplete_value": false,
      "site": "00bb7ce4",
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
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7a5c",
      "incomplete_value": false,
      "site": "00bb7a60",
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
            "const:2c8:8"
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
      "definition_site": "00bb7d08",
      "incomplete_value": false,
      "site": "00bb7d0c",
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
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7a84",
      "incomplete_value": false,
      "site": "00bb7a88",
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
            "const:2c8:8"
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
      "00bb7ce0",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7cec",
      "READ",
      [
        "storage",
        "011272f0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7d08",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bb7ce0",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7cec",
      "READ",
      [
        "storage",
        "01127570",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7d08",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7a48.md#insn-00bb7a60) · [`00bb7a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7a48.md#insn-00bb7a88) · [`00bb7a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7a48.md#insn-00bb7a5c)
- 新版 [`00bb7ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7ccc.md#insn-00bb7ce4) · [`00bb7d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7ccc.md#insn-00bb7d0c) · [`00bb7ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7ccc.md#insn-00bb7ce0)

~~~diff
- 00bb7a60 ["INT_ADD", "register:40f0:8", ["const:bb7a60:8", "const:4:8"]]
- 00bb7a60 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7ce4 ["INT_ADD", "register:40f0:8", ["const:bb7ce4:8", "const:4:8"]]
+ 00bb7ce4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7a60 bytes 10900294
+ 00bb7ce4 bytes 13900294
- 00bb7a88 ["INT_ADD", "register:40f0:8", ["const:bb7a88:8", "const:4:8"]]
- 00bb7a88 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bb7d0c ["INT_ADD", "register:40f0:8", ["const:bb7d0c:8", "const:4:8"]]
+ 00bb7d0c ["CALL", null, ["callee:00c5bd40:8"]]
- 00bb7a88 bytes 0a900294
+ 00bb7d0c bytes 0d900294
- 00bb7a5c ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 00bb7a5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bb7a5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bb7a5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bb7ce0 ["COPY", "tmp:0:8", ["const:548:8"]]
+ 00bb7ce0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bb7ce0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bb7ce0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bb7a5c bytes 00200b91
+ 00bb7ce0 bytes 00201591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccdf4850f462d02c3d552d7cc064681e"></a>

### [`00bb7ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ab8.md) → [`00bb7d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7d3c.md) _ZN8firebase9messaging29NotifyListenerOnTokenReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e450.md) · 呼出先 8件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 1件 [`00c5e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6e0.md) · 呼出先 8件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件, `store_condition` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb7dcc",
      "incomplete_value": true,
      "site": "00bb7dcc",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7b48",
      "incomplete_value": true,
      "site": "00bb7b48",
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
            "const:2f8:8"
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
      "definition_site": "00bb7e10",
      "incomplete_value": false,
      "site": "00bb7e10",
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
            "const:588:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7b8c",
      "incomplete_value": false,
      "site": "00bb7b8c",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bb7d64",
      "incomplete_value": true,
      "site": "00bb7d64",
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
      "definition_site": "00bb7ae0",
      "incomplete_value": true,
      "site": "00bb7ae0",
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
      "00bb7d54",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7d60",
      "READ",
      [
        "storage",
        "011272f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7dcc",
      "WRITE",
      [
        "storage",
        "011272f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb7d54",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7d60",
      "READ",
      [
        "storage",
        "01127578",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7dcc",
      "WRITE",
      [
        "storage",
        "01127578",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ab8.md#insn-00bb7ad4) · [`00bb7b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ab8.md#insn-00bb7b48) · [`00bb7b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ab8.md#insn-00bb7b8c)
- 新版 [`00bb7d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7d3c.md#insn-00bb7d58) · [`00bb7dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7d3c.md#insn-00bb7dcc) · [`00bb7e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7d3c.md#insn-00bb7e10)

~~~diff
- 00bb7ad4 ["INT_ADD", "register:40f0:8", ["const:bb7ad4:8", "const:4:8"]]
- 00bb7ad4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7d58 ["INT_ADD", "register:40f0:8", ["const:bb7d58:8", "const:4:8"]]
+ 00bb7d58 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7ad4 bytes f38f0294
+ 00bb7d58 bytes f68f0294
- 00bb7b48 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:2f8:8"]]
- 00bb7b48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb7dcc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:578:8"]]
+ 00bb7dcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb7b48 bytes a07e01f9
+ 00bb7dcc bytes a0be02f9
- 00bb7b8c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bb7b8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:308:8"]]
- 00bb7b8c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bb7e10 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bb7e10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:588:8"]]
+ 00bb7e10 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bb7b8c bytes 09210c39
+ 00bb7e10 bytes 09211639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e348db63548a881121b68796c9163ee"></a>

### [`00bb7bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7bd8.md) → [`00bb7e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7e5c.md) _ZN8firebase9messaging36NotifyListenerOnRegistrationReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e460.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6f0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件, `store_condition` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb7ea8",
      "incomplete_value": true,
      "site": "00bb7ea8",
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
            "const:580:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7c24",
      "incomplete_value": true,
      "site": "00bb7c24",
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
            "const:300:8"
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
      "definition_site": "00bb7eec",
      "incomplete_value": false,
      "site": "00bb7eec",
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
            "const:589:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7c68",
      "incomplete_value": false,
      "site": "00bb7c68",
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
            "const:309:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bb7e90",
      "incomplete_value": true,
      "site": "00bb7e90",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7c0c",
      "incomplete_value": true,
      "site": "00bb7c0c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bb7e80",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7e8c",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7ea8",
      "WRITE",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb7e80",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7e8c",
      "READ",
      [
        "storage",
        "01127580",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7ea8",
      "WRITE",
      [
        "storage",
        "01127580",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7bd8.md#insn-00bb7c00) · [`00bb7c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7bd8.md#insn-00bb7c24) · [`00bb7c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7bd8.md#insn-00bb7c68)
- 新版 [`00bb7e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7e5c.md#insn-00bb7e84) · [`00bb7ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7e5c.md#insn-00bb7ea8) · [`00bb7eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7e5c.md#insn-00bb7eec)

~~~diff
- 00bb7c00 ["INT_ADD", "register:40f0:8", ["const:bb7c00:8", "const:4:8"]]
- 00bb7c00 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7e84 ["INT_ADD", "register:40f0:8", ["const:bb7e84:8", "const:4:8"]]
+ 00bb7e84 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7c00 bytes a88f0294
+ 00bb7e84 bytes ab8f0294
- 00bb7c24 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:300:8"]]
- 00bb7c24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb7ea8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:580:8"]]
+ 00bb7ea8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb7c24 bytes a08201f9
+ 00bb7ea8 bytes a0c202f9
- 00bb7c68 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bb7c68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:309:8"]]
- 00bb7c68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bb7eec ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bb7eec ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:589:8"]]
+ 00bb7eec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bb7c68 bytes 09250c39
+ 00bb7eec bytes 09251639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3fb12b6083afab10856c87901acfba7"></a>

### [`00bb7ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ca8.md) → [`00bb7f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7f2c.md) _ZN8firebase9messaging38NotifyListenerOnUnregistrationReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e470.md) · 呼出先 7件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 1件 [`00c5e700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e700.md) · 呼出先 7件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb7fc8",
      "incomplete_value": true,
      "site": "00bb7fc8",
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
            "const:580:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7d44",
      "incomplete_value": true,
      "site": "00bb7d44",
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
            "const:300:8"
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
      "definition_site": "00bb7fcc",
      "incomplete_value": false,
      "site": "00bb7fcc",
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
            "const:589:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb7d48",
      "incomplete_value": false,
      "site": "00bb7d48",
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
            "const:309:8"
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
      "definition_site": "00bb7f60",
      "incomplete_value": true,
      "site": "00bb7f60",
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
      "definition_site": "00bb7cdc",
      "incomplete_value": true,
      "site": "00bb7cdc",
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
      "00bb7f50",
      "PARAM",
      [
        "storage",
        "011272c8",
        null,
        null
      ]
    ],
    [
      "00bb7f5c",
      "READ",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7fc8",
      "WRITE",
      [
        "storage",
        "01127300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb7f50",
      "PARAM",
      [
        "storage",
        "01127548",
        null,
        null
      ]
    ],
    [
      "00bb7f5c",
      "READ",
      [
        "storage",
        "01127580",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb7fc8",
      "WRITE",
      [
        "storage",
        "01127580",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ca8.md#insn-00bb7cd0) · [`00bb7d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ca8.md#insn-00bb7d44) · [`00bb7d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7ca8.md#insn-00bb7d48)
- 新版 [`00bb7f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7f2c.md#insn-00bb7f54) · [`00bb7fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7f2c.md#insn-00bb7fc8) · [`00bb7fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7f2c.md#insn-00bb7fcc)

~~~diff
- 00bb7cd0 ["INT_ADD", "register:40f0:8", ["const:bb7cd0:8", "const:4:8"]]
- 00bb7cd0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb7f54 ["INT_ADD", "register:40f0:8", ["const:bb7f54:8", "const:4:8"]]
+ 00bb7f54 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7cd0 bytes 748f0294
+ 00bb7f54 bytes 778f0294
- 00bb7d44 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:300:8"]]
- 00bb7d44 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bb7d44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bb7fc8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:580:8"]]
+ 00bb7fc8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bb7fc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bb7d44 bytes bf8201f9
+ 00bb7fc8 bytes bfc202f9
- 00bb7d48 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bb7d48 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bb7d48 ["INT_ADD", "tmp:2:8", ["register:4040:8", "const:309:8"]]
- 00bb7d48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bb7fcc ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bb7fcc ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bb7fcc ["INT_ADD", "tmp:2:8", ["register:4040:8", "const:589:8"]]
+ 00bb7fcc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bb7d48 bytes 1f250c39
+ 00bb7fcc bytes 1f251639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57d34dd95e72219bd84f99233cae3c9c"></a>

### [`00bb7e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e44.md) → [`00bb80c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb80c8.md) _ZN8firebase9messaging16PollableListenerD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb60.md) [`00c5e420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e420.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdf0.md) [`00c5e6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6b0.md)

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
      "definition_site": "00bb80e4",
      "incomplete_value": true,
      "site": "00bb80e8",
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
      "definition_site": "00bb7e60",
      "incomplete_value": true,
      "site": "00bb7e64",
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
      "00bb80dc",
      "READ",
      [
        "storage",
        "00c9c9a0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb80e8",
      "DATA",
      [
        "storage",
        "00c922c8",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00bb80dc",
      "READ",
      [
        "storage",
        "00c9cc30",
        null,
        "pointer"
      ]
    ],
    [
      "00bb80e8",
      "DATA",
      [
        "storage",
        "00c92558",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e44.md#insn-00bb7e58) · [`00bb7e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e44.md#insn-00bb7e70) · [`00bb7e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e44.md#insn-00bb7e78)
- 新版 [`00bb80dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb80c8.md#insn-00bb80dc) · [`00bb80f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb80c8.md#insn-00bb80f4) · [`00bb80fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb80c8.md#insn-00bb80fc)

~~~diff
- 00bb7e58 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9a0:8"]]
- 00bb7e58 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb80dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c30:8"]]
+ 00bb80dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7e58 bytes 08d144f9
+ 00bb80dc bytes 081946f9
- 00bb7e70 ["INT_ADD", "register:40f0:8", ["const:bb7e70:8", "const:4:8"]]
- 00bb7e70 ["CALL", null, ["callee:00c5e6b0:8"]]
+ 00bb80f4 ["INT_ADD", "register:40f0:8", ["const:bb80f4:8", "const:4:8"]]
+ 00bb80f4 ["CALL", null, ["callee:00c5e6b0:8"]]
- 00bb7e70 bytes 6c990294
+ 00bb80f4 bytes 6f990294
- 00bb7e78 ["INT_ADD", "register:40f0:8", ["const:bb7e78:8", "const:4:8"]]
- 00bb7e78 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb80fc ["INT_ADD", "register:40f0:8", ["const:bb80fc:8", "const:4:8"]]
+ 00bb80fc ["CALL", null, ["callee:00c591e0:8"]]
- 00bb7e78 bytes 36840294
+ 00bb80fc bytes 39840294
~~~


<a id="compare-6326d0fa9b8f13bc5845fc23b823a6da"></a>

### [`00bb7f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7f4c.md) → [`00bb81d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb81d0.md) _ZN8firebase9messaging16PollableListenerD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb60.md) [`00c5e420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e420.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdf0.md) [`00c5e6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6b0.md)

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
      "definition_site": "00bb81ec",
      "incomplete_value": true,
      "site": "00bb81f0",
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
      "definition_site": "00bb7f68",
      "incomplete_value": true,
      "site": "00bb7f6c",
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
      "00bb81e4",
      "READ",
      [
        "storage",
        "00c9c9a0",
        null,
        "pointer"
      ]
    ],
    [
      "00bb81f0",
      "DATA",
      [
        "storage",
        "00c922c8",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00bb81e4",
      "READ",
      [
        "storage",
        "00c9cc30",
        null,
        "pointer"
      ]
    ],
    [
      "00bb81f0",
      "DATA",
      [
        "storage",
        "00c92558",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb7f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7f4c.md#insn-00bb7f60) · [`00bb7f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7f4c.md#insn-00bb7f78) · [`00bb7f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7f4c.md#insn-00bb7f80)
- 新版 [`00bb81e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb81d0.md#insn-00bb81e4) · [`00bb81fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb81d0.md#insn-00bb81fc) · [`00bb8204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb81d0.md#insn-00bb8204)

~~~diff
- 00bb7f60 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9a0:8"]]
- 00bb7f60 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb81e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c30:8"]]
+ 00bb81e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb7f60 bytes 08d144f9
+ 00bb81e4 bytes 081946f9
- 00bb7f78 ["INT_ADD", "register:40f0:8", ["const:bb7f78:8", "const:4:8"]]
- 00bb7f78 ["CALL", null, ["callee:00c5e6b0:8"]]
+ 00bb81fc ["INT_ADD", "register:40f0:8", ["const:bb81fc:8", "const:4:8"]]
+ 00bb81fc ["CALL", null, ["callee:00c5e6b0:8"]]
- 00bb7f78 bytes 2a990294
+ 00bb81fc bytes 2d990294
- 00bb7f80 ["INT_ADD", "register:40f0:8", ["const:bb7f80:8", "const:4:8"]]
- 00bb7f80 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8204 ["INT_ADD", "register:40f0:8", ["const:bb8204:8", "const:4:8"]]
+ 00bb8204 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb7f80 bytes f4830294
+ 00bb8204 bytes f7830294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2da6a1e81f17bc5d5e3b16a61c47d2b8"></a>

### [`00bb9418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9418.md) → [`00bb969c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md) _ZNSt6__ndk15dequeIN8firebase9messaging7MessageENS_9allocatorIS3_EEE19__add_back_capacityEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e550.md) · 呼出先 9件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00bb962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb962c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5e7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7e0.md) · 呼出先 9件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00bb98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.09% / 新版 99.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb984c",
      "incomplete_value": false,
      "site": "00bb9850",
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
      "definition_site": "00bb95c8",
      "incomplete_value": false,
      "site": "00bb95cc",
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
      "00bb984c",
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
      "00bb984c",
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

- 旧版 [`00bb95cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9418.md#insn-00bb95cc) · [`00bb9464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9418.md#insn-00bb9464) · [`00bb94b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9418.md#insn-00bb94b8)
- 新版 [`00bb9850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md#insn-00bb9850) · [`00bb96e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md#insn-00bb96e8) · [`00bb973c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md#insn-00bb973c)

~~~diff
- 00bb95cc ["INT_ADD", "register:40f0:8", ["const:bb95cc:8", "const:4:8"]]
- 00bb95cc ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb9850 ["INT_ADD", "register:40f0:8", ["const:bb9850:8", "const:4:8"]]
+ 00bb9850 ["CALL", null, ["callee:00b415d4:8"]]
- 00bb95cc bytes 611ffe97
+ 00bb9850 bytes 611ffe97
- 00bb9464 ["INT_ADD", "register:40f0:8", ["const:bb9464:8", "const:4:8"]]
- 00bb9464 ["CALL", null, ["callee:00bb98b0:8"]]
+ 00bb96e8 ["INT_ADD", "register:40f0:8", ["const:bb96e8:8", "const:4:8"]]
+ 00bb96e8 ["CALL", null, ["callee:00bb98b0:8"]]
- 00bb9464 bytes 72000094
+ 00bb96e8 bytes 72000094
- 00bb94b8 ["INT_ADD", "register:40f0:8", ["const:bb94b8:8", "const:4:8"]]
- 00bb94b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb973c ["INT_ADD", "register:40f0:8", ["const:bb973c:8", "const:4:8"]]
+ 00bb973c ["CALL", null, ["callee:00c591c0:8"]]
- 00bb94b8 bytes 9e7e0294
+ 00bb973c bytes a17e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b736ed2abd40381ad9f223030f4235c"></a>

### [`00bb962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb962c.md) → [`00bb98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md) FUN_00bb98b0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bb9418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9418.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00bb969c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb969c.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.75% / 新版 98.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb99e8",
      "incomplete_value": false,
      "site": "00bb99ec",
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
      "definition_site": "00bb9764",
      "incomplete_value": false,
      "site": "00bb9768",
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
      "00bb99e8",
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
      "00bb99e8",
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

- 旧版 [`00bb9768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb962c.md#insn-00bb9768) · [`00bb9698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb962c.md#insn-00bb9698) · [`00bb96d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb962c.md#insn-00bb96d0)
- 新版 [`00bb99ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md#insn-00bb99ec) · [`00bb991c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md#insn-00bb991c) · [`00bb9954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb98b0.md#insn-00bb9954)

~~~diff
- 00bb9768 ["INT_ADD", "register:40f0:8", ["const:bb9768:8", "const:4:8"]]
- 00bb9768 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb99ec ["INT_ADD", "register:40f0:8", ["const:bb99ec:8", "const:4:8"]]
+ 00bb99ec ["CALL", null, ["callee:00b415d4:8"]]
- 00bb9768 bytes fa1efe97
+ 00bb99ec bytes fa1efe97
- 00bb9698 ["INT_ADD", "register:40f0:8", ["const:bb9698:8", "const:4:8"]]
- 00bb9698 ["CALL", null, ["callee:00c59270:8"]]
+ 00bb991c ["INT_ADD", "register:40f0:8", ["const:bb991c:8", "const:4:8"]]
+ 00bb991c ["CALL", null, ["callee:00c59270:8"]]
- 00bb9698 bytes 527e0294
+ 00bb991c bytes 557e0294
- 00bb96d0 ["INT_ADD", "register:40f0:8", ["const:bb96d0:8", "const:4:8"]]
- 00bb96d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb9954 ["INT_ADD", "register:40f0:8", ["const:bb9954:8", "const:4:8"]]
+ 00bb9954 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb96d0 bytes 187e0294
+ 00bb9954 bytes 1b7e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cc533496bab0c06afb90b560aa0be33"></a>

### [`00bb976c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb976c.md) → [`00bb99f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb99f0.md) _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageENS_9allocatorIS4_EEE9push_backEOS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e520.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5e7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7b0.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.75% / 新版 98.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb9b28",
      "incomplete_value": false,
      "site": "00bb9b2c",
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
      "definition_site": "00bb98a4",
      "incomplete_value": false,
      "site": "00bb98a8",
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
      "00bb9b28",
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
      "00bb9b28",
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

- 旧版 [`00bb98a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb976c.md#insn-00bb98a8) · [`00bb97d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb976c.md#insn-00bb97d8) · [`00bb9810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb976c.md#insn-00bb9810)
- 新版 [`00bb9b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb99f0.md#insn-00bb9b2c) · [`00bb9a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb99f0.md#insn-00bb9a5c) · [`00bb9a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb99f0.md#insn-00bb9a94)

~~~diff
- 00bb98a8 ["INT_ADD", "register:40f0:8", ["const:bb98a8:8", "const:4:8"]]
- 00bb98a8 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb9b2c ["INT_ADD", "register:40f0:8", ["const:bb9b2c:8", "const:4:8"]]
+ 00bb9b2c ["CALL", null, ["callee:00b415d4:8"]]
- 00bb98a8 bytes aa1efe97
+ 00bb9b2c bytes aa1efe97
- 00bb97d8 ["INT_ADD", "register:40f0:8", ["const:bb97d8:8", "const:4:8"]]
- 00bb97d8 ["CALL", null, ["callee:00c59270:8"]]
+ 00bb9a5c ["INT_ADD", "register:40f0:8", ["const:bb9a5c:8", "const:4:8"]]
+ 00bb9a5c ["CALL", null, ["callee:00c59270:8"]]
- 00bb97d8 bytes 027e0294
+ 00bb9a5c bytes 057e0294
- 00bb9810 ["INT_ADD", "register:40f0:8", ["const:bb9810:8", "const:4:8"]]
- 00bb9810 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb9a94 ["INT_ADD", "register:40f0:8", ["const:bb9a94:8", "const:4:8"]]
+ 00bb9a94 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb9810 bytes c87d0294
+ 00bb9a94 bytes cb7d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6913428dfb8bf6debb8e0914bebedb4e"></a>

### [`00bb98ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb98ac.md) → [`00bb9b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9b30.md) _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageENS_9allocatorIS4_EEE10push_frontEOS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e510.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5e7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7a0.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.75% / 新版 98.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb9c68",
      "incomplete_value": false,
      "site": "00bb9c6c",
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
      "definition_site": "00bb99e4",
      "incomplete_value": false,
      "site": "00bb99e8",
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
      "00bb9c68",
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
      "00bb9c68",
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

- 旧版 [`00bb99e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb98ac.md#insn-00bb99e8) · [`00bb991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb98ac.md#insn-00bb991c) · [`00bb9954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb98ac.md#insn-00bb9954)
- 新版 [`00bb9c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9b30.md#insn-00bb9c6c) · [`00bb9ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9b30.md#insn-00bb9ba0) · [`00bb9bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9b30.md#insn-00bb9bd8)

~~~diff
- 00bb99e8 ["INT_ADD", "register:40f0:8", ["const:bb99e8:8", "const:4:8"]]
- 00bb99e8 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb9c6c ["INT_ADD", "register:40f0:8", ["const:bb9c6c:8", "const:4:8"]]
+ 00bb9c6c ["CALL", null, ["callee:00b415d4:8"]]
- 00bb99e8 bytes 5a1efe97
+ 00bb9c6c bytes 5a1efe97
- 00bb991c ["INT_ADD", "register:40f0:8", ["const:bb991c:8", "const:4:8"]]
- 00bb991c ["CALL", null, ["callee:00c59270:8"]]
+ 00bb9ba0 ["INT_ADD", "register:40f0:8", ["const:bb9ba0:8", "const:4:8"]]
+ 00bb9ba0 ["CALL", null, ["callee:00c59270:8"]]
- 00bb991c bytes b17d0294
+ 00bb9ba0 bytes b47d0294
- 00bb9954 ["INT_ADD", "register:40f0:8", ["const:bb9954:8", "const:4:8"]]
- 00bb9954 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb9bd8 ["INT_ADD", "register:40f0:8", ["const:bb9bd8:8", "const:4:8"]]
+ 00bb9bd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb9954 bytes 777d0294
+ 00bb9bd8 bytes 7a7d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ab740813cec4d82daddbca7125fc920"></a>

### [`00bb99ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb99ec.md) → [`00bb9c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9c70.md) _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE9push_backEOS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e540.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5e7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7d0.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.75% / 新版 98.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb9da8",
      "incomplete_value": false,
      "site": "00bb9dac",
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
      "definition_site": "00bb9b24",
      "incomplete_value": false,
      "site": "00bb9b28",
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
      "00bb9da8",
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
      "00bb9da8",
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

- 旧版 [`00bb9b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb99ec.md#insn-00bb9b28) · [`00bb9a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb99ec.md#insn-00bb9a58) · [`00bb9a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb99ec.md#insn-00bb9a90)
- 新版 [`00bb9dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9c70.md#insn-00bb9dac) · [`00bb9cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9c70.md#insn-00bb9cdc) · [`00bb9d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9c70.md#insn-00bb9d14)

~~~diff
- 00bb9b28 ["INT_ADD", "register:40f0:8", ["const:bb9b28:8", "const:4:8"]]
- 00bb9b28 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb9dac ["INT_ADD", "register:40f0:8", ["const:bb9dac:8", "const:4:8"]]
+ 00bb9dac ["CALL", null, ["callee:00b415d4:8"]]
- 00bb9b28 bytes 0a1efe97
+ 00bb9dac bytes 0a1efe97
- 00bb9a58 ["INT_ADD", "register:40f0:8", ["const:bb9a58:8", "const:4:8"]]
- 00bb9a58 ["CALL", null, ["callee:00c59270:8"]]
+ 00bb9cdc ["INT_ADD", "register:40f0:8", ["const:bb9cdc:8", "const:4:8"]]
+ 00bb9cdc ["CALL", null, ["callee:00c59270:8"]]
- 00bb9a58 bytes 627d0294
+ 00bb9cdc bytes 657d0294
- 00bb9a90 ["INT_ADD", "register:40f0:8", ["const:bb9a90:8", "const:4:8"]]
- 00bb9a90 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb9d14 ["INT_ADD", "register:40f0:8", ["const:bb9d14:8", "const:4:8"]]
+ 00bb9d14 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb9a90 bytes 287d0294
+ 00bb9d14 bytes 2b7d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd0cc66066afae54a1713b9fabd88ab9"></a>

### [`00bb9b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9b2c.md) → [`00bb9db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9db0.md) _ZNSt6__ndk114__split_bufferIPN8firebase9messaging7MessageERNS_9allocatorIS4_EEE10push_frontERKS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e530.md) · 呼出先 4件 [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7c0.md) · 呼出先 4件 [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.75% / 新版 98.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bb9ee8",
      "incomplete_value": false,
      "site": "00bb9eec",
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
      "definition_site": "00bb9c64",
      "incomplete_value": false,
      "site": "00bb9c68",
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
      "00bb9ee8",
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
      "00bb9ee8",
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

- 旧版 [`00bb9c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9b2c.md#insn-00bb9c68) · [`00bb9b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9b2c.md#insn-00bb9b9c) · [`00bb9bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9b2c.md#insn-00bb9bd4)
- 新版 [`00bb9eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9db0.md#insn-00bb9eec) · [`00bb9e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9db0.md#insn-00bb9e20) · [`00bb9e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9db0.md#insn-00bb9e58)

~~~diff
- 00bb9c68 ["INT_ADD", "register:40f0:8", ["const:bb9c68:8", "const:4:8"]]
- 00bb9c68 ["CALL", null, ["callee:00b415d4:8"]]
+ 00bb9eec ["INT_ADD", "register:40f0:8", ["const:bb9eec:8", "const:4:8"]]
+ 00bb9eec ["CALL", null, ["callee:00b415d4:8"]]
- 00bb9c68 bytes ba1dfe97
+ 00bb9eec bytes ba1dfe97
- 00bb9b9c ["INT_ADD", "register:40f0:8", ["const:bb9b9c:8", "const:4:8"]]
- 00bb9b9c ["CALL", null, ["callee:00c59270:8"]]
+ 00bb9e20 ["INT_ADD", "register:40f0:8", ["const:bb9e20:8", "const:4:8"]]
+ 00bb9e20 ["CALL", null, ["callee:00c59270:8"]]
- 00bb9b9c bytes 117d0294
+ 00bb9e20 bytes 147d0294
- 00bb9bd4 ["INT_ADD", "register:40f0:8", ["const:bb9bd4:8", "const:4:8"]]
- 00bb9bd4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb9e58 ["INT_ADD", "register:40f0:8", ["const:bb9e58:8", "const:4:8"]]
+ 00bb9e58 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb9bd4 bytes d77c0294
+ 00bb9e58 bytes da7c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4be4a44d98e820fa4d8d3492e1a0d3a"></a>

### [`00bb9c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md) → [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md) _INIT_285

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00b665a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b665a0.md) [`00bb7734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7734.md) [`00bb7774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7774.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c5bc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc60.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00bb79b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md) [`00bb79f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79f8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 4件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bb9f1c",
      "incomplete_value": false,
      "site": "00bb9f1c",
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
            "const:528:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9c98",
      "incomplete_value": false,
      "site": "00bb9c98",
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
            "const:2a8:8"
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
      "definition_site": "00bb9f1c",
      "incomplete_value": false,
      "site": "00bb9f1c",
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
                "const:528:8"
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
      "definition_site": "00bb9c98",
      "incomplete_value": false,
      "site": "00bb9c98",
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
                "const:2a8:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00bb9f1c",
      "incomplete_value": false,
      "site": "00bb9f1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:bb7000:8"
          ],
          [
            "leaf",
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9c98",
      "incomplete_value": false,
      "site": "00bb9c98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:bb7000:8"
          ],
          [
            "leaf",
            "const:734:8"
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
      "00bb9f0c",
      "PARAM",
      [
        "storage",
        "011272a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f1c",
      "WRITE",
      [
        "storage",
        "011272a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f1c",
      "WRITE",
      [
        "storage",
        "011272b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb9f0c",
      "PARAM",
      [
        "storage",
        "01127528",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f1c",
      "WRITE",
      [
        "storage",
        "01127528",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f1c",
      "WRITE",
      [
        "storage",
        "01127530",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md#insn-00bb9ca4) · [`00bb9cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md#insn-00bb9cb8) · [`00bb9c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md#insn-00bb9c88)
- 新版 [`00bb9f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9f28) · [`00bb9f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9f3c) · [`00bb9f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md#insn-00bb9f0c)

~~~diff
- 00bb9ca4 ["INT_ADD", "register:40f0:8", ["const:bb9ca4:8", "const:4:8"]]
- 00bb9ca4 ["CALL", null, ["callee:00c5bef0:8"]]
+ 00bb9f28 ["INT_ADD", "register:40f0:8", ["const:bb9f28:8", "const:4:8"]]
+ 00bb9f28 ["CALL", null, ["callee:00c5bef0:8"]]
- 00bb9ca4 bytes ef870294
+ 00bb9f28 bytes f2870294
- 00bb9cb8 ["INT_ADD", "register:40f0:8", ["const:bb9cb8:8", "const:4:8"]]
- 00bb9cb8 ["CALL", null, ["callee:00c5bfb0:8"]]
+ 00bb9f3c ["INT_ADD", "register:40f0:8", ["const:bb9f3c:8", "const:4:8"]]
+ 00bb9f3c ["CALL", null, ["callee:00c5bfb0:8"]]
- 00bb9cb8 bytes 1a880294
+ 00bb9f3c bytes 1d880294
- 00bb9c88 ["COPY", "tmp:0:8", ["const:2a8:8"]]
- 00bb9c88 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bb9c88 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bb9c88 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bb9f0c ["COPY", "tmp:0:8", ["const:528:8"]]
+ 00bb9f0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bb9f0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bb9f0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bb9c88 bytes 00a00a91
+ 00bb9f0c bytes 00a01491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8670a54f730c2ba90e52e516697ff50f"></a>

### [`00bb9cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9cf0.md) → [`00bb9f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9f74.md) _ZN8firebase9messaging18firebase_messaging19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bb9fa0",
      "incomplete_value": true,
      "site": "00bb9fa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d1c",
      "incomplete_value": true,
      "site": "00bb9d1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:368:8"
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
      "definition_site": "00bb9f88",
      "incomplete_value": true,
      "site": "00bb9f88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d04",
      "incomplete_value": true,
      "site": "00bb9d04",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bb9f94",
      "incomplete_value": false,
      "site": "00bb9f98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d10",
      "incomplete_value": false,
      "site": "00bb9d14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bb9f84",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f94",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bb9fa0",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb9f84",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9f94",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bb9fa0",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9cf0.md#insn-00bb9d14) · [`00bb9d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9cf0.md#insn-00bb9d1c) · [`00bb9d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9cf0.md#insn-00bb9d00)
- 新版 [`00bb9f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9f74.md#insn-00bb9f98) · [`00bb9fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9f74.md#insn-00bb9fa0) · [`00bb9f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9f74.md#insn-00bb9f84)

~~~diff
- 00bb9d14 ["INT_ADD", "register:40f0:8", ["const:bb9d14:8", "const:4:8"]]
- 00bb9d14 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bb9f98 ["INT_ADD", "register:40f0:8", ["const:bb9f98:8", "const:4:8"]]
+ 00bb9f98 ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9d14 bytes a7880294
+ 00bb9f98 bytes aa880294
- 00bb9d1c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9d1c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb9fa0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bb9fa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9d1c bytes 60b601f9
+ 00bb9fa0 bytes 60f602f9
- 00bb9d00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9d00 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb9f84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bb9f84 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9d00 bytes 68b641f9
+ 00bb9f84 bytes 68f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c95145d8596291ac43961d5574967521"></a>

### [`00bb9d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d30.md) → [`00bb9fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9fb4.md) _ZN8firebase9messaging18firebase_messaging19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloc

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
      "definition_site": "00bb9fe0",
      "incomplete_value": true,
      "site": "00bb9fe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d5c",
      "incomplete_value": true,
      "site": "00bb9d5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:368:8"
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
      "definition_site": "00bb9fc8",
      "incomplete_value": true,
      "site": "00bb9fc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d44",
      "incomplete_value": true,
      "site": "00bb9d44",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bb9fd0",
      "incomplete_value": false,
      "site": "00bb9fd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d4c",
      "incomplete_value": false,
      "site": "00bb9d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bb9fc4",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9fd0",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bb9fe0",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bb9fc4",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bb9fd0",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bb9fe0",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d30.md#insn-00bb9d54) · [`00bb9d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d30.md#insn-00bb9d5c) · [`00bb9d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d30.md#insn-00bb9d40)
- 新版 [`00bb9fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9fb4.md#insn-00bb9fd8) · [`00bb9fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9fb4.md#insn-00bb9fe0) · [`00bb9fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9fb4.md#insn-00bb9fc4)

~~~diff
- 00bb9d54 ["INT_ADD", "register:40f0:8", ["const:bb9d54:8", "const:4:8"]]
- 00bb9d54 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bb9fd8 ["INT_ADD", "register:40f0:8", ["const:bb9fd8:8", "const:4:8"]]
+ 00bb9fd8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9d54 bytes 97880294
+ 00bb9fd8 bytes 9a880294
- 00bb9d5c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9d5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bb9fe0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bb9fe0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9d5c bytes 60b601f9
+ 00bb9fe0 bytes 60f602f9
- 00bb9d40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9d40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bb9fc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bb9fc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9d40 bytes 68b641f9
+ 00bb9fc4 bytes 68f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-456ee1b85707e535ec5986014c21f60c"></a>

### [`00bb9d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d70.md) → [`00bb9ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ff4.md) _ZN8firebase9messaging18firebase_messaging10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bba024",
      "incomplete_value": true,
      "site": "00bba024",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9da0",
      "incomplete_value": true,
      "site": "00bb9da0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:368:8"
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
      "definition_site": "00bba008",
      "incomplete_value": true,
      "site": "00bba008",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d84",
      "incomplete_value": true,
      "site": "00bb9d84",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba014",
      "incomplete_value": false,
      "site": "00bba01c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9d90",
      "incomplete_value": false,
      "site": "00bb9d98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bba004",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba014",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bba024",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba004",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba014",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bba024",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d70.md#insn-00bb9d98) · [`00bb9da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d70.md#insn-00bb9da0) · [`00bb9d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9d70.md#insn-00bb9d80)
- 新版 [`00bba01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ff4.md#insn-00bba01c) · [`00bba024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ff4.md#insn-00bba024) · [`00bba004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ff4.md#insn-00bba004)

~~~diff
- 00bb9d98 ["INT_ADD", "register:40f0:8", ["const:bb9d98:8", "const:4:8"]]
- 00bb9d98 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba01c ["INT_ADD", "register:40f0:8", ["const:bba01c:8", "const:4:8"]]
+ 00bba01c ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9d98 bytes 86880294
+ 00bba01c bytes 89880294
- 00bb9da0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9da0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba024 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bba024 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9da0 bytes 60b601f9
+ 00bba024 bytes 60f602f9
- 00bb9d80 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9d80 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba004 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bba004 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9d80 bytes 68b641f9
+ 00bba004 bytes 68f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb25c3a59ea2fb95f34b6103b649c97e"></a>

### [`00bb9db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9db4.md) → [`00bba038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba038.md) _ZN8firebase9messaging18firebase_messaging10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba068",
      "incomplete_value": true,
      "site": "00bba068",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9de4",
      "incomplete_value": true,
      "site": "00bb9de4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:368:8"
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
      "definition_site": "00bba04c",
      "incomplete_value": true,
      "site": "00bba04c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9dc8",
      "incomplete_value": true,
      "site": "00bb9dc8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba054",
      "incomplete_value": false,
      "site": "00bba060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9dd0",
      "incomplete_value": false,
      "site": "00bb9ddc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bba048",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba054",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bba068",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba048",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba054",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bba068",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9db4.md#insn-00bb9ddc) · [`00bb9de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9db4.md#insn-00bb9de4) · [`00bb9dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9db4.md#insn-00bb9dc4)
- 新版 [`00bba060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba038.md#insn-00bba060) · [`00bba068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba038.md#insn-00bba068) · [`00bba048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba038.md#insn-00bba048)

~~~diff
- 00bb9ddc ["INT_ADD", "register:40f0:8", ["const:bb9ddc:8", "const:4:8"]]
- 00bb9ddc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba060 ["INT_ADD", "register:40f0:8", ["const:bba060:8", "const:4:8"]]
+ 00bba060 ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9ddc bytes 75880294
+ 00bba060 bytes 78880294
- 00bb9de4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9de4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba068 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bba068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9de4 bytes 60b601f9
+ 00bba068 bytes 60f602f9
- 00bb9dc4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:368:8"]]
- 00bb9dc4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba048 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e8:8"]]
+ 00bba048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9dc4 bytes 68b641f9
+ 00bba048 bytes 68f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0459194bd520c28fe622e8ba24921ee"></a>

### [`00bb9e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e04.md) → [`00bba088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md) _ZN8firebase9messaging18firebase_messaging15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bba0e0",
      "incomplete_value": true,
      "site": "00bba0e0",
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
            "const:5f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9e5c",
      "incomplete_value": true,
      "site": "00bb9e5c",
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
            "const:370:8"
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
      "definition_site": "00bba0bc",
      "incomplete_value": true,
      "site": "00bba0c8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:5e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9e38",
      "incomplete_value": true,
      "site": "00bb9e44",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:368:8"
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
      "00bba09c",
      "READ",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba0bc",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba0e0",
      "WRITE",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba09c",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba0bc",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba0e0",
      "WRITE",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e04.md#insn-00bb9e44) · [`00bb9e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e04.md#insn-00bb9e5c) · [`00bb9e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e04.md#insn-00bb9e18)
- 新版 [`00bba0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md#insn-00bba0c8) · [`00bba0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md#insn-00bba0e0) · [`00bba09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba088.md#insn-00bba09c)

~~~diff
- 00bb9e44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb9e44 ["INT_ADD", "register:40f0:8", ["const:bb9e44:8", "const:4:8"]]
- 00bb9e44 ["CALLIND", null, ["register:0:8"]]
+ 00bba0c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bba0c8 ["INT_ADD", "register:40f0:8", ["const:bba0c8:8", "const:4:8"]]
+ 00bba0c8 ["CALLIND", null, ["register:0:8"]]
- 00bb9e44 bytes 00013fd6
+ 00bba0c8 bytes 00013fd6
- 00bb9e5c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bb9e5c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:370:8"]]
- 00bb9e5c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bba0e0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bba0e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:5f0:8"]]
+ 00bba0e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bb9e5c bytes a0c20d39
+ 00bba0e0 bytes a0c21739
- 00bb9e18 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:370:8"]]
- 00bb9e18 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bb9e18 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bba09c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:5f0:8"]]
+ 00bba09c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bba09c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bb9e18 bytes a8c24d39
+ 00bba09c bytes a8c25739
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-595c545f4bf144c5b1b498b090e1eedd"></a>

### [`00bb9e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e70.md) → [`00bba0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba0f4.md) _ZN8firebase9messaging18firebase_messaging12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bba130",
      "incomplete_value": true,
      "site": "00bba130",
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
            "const:5f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9eac",
      "incomplete_value": true,
      "site": "00bb9eac",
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
            "const:370:8"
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
      "definition_site": "00bba150",
      "incomplete_value": true,
      "site": "00bba150",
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
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9ecc",
      "incomplete_value": true,
      "site": "00bb9ecc",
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
            "const:368:8"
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
      "definition_site": "00bba10c",
      "incomplete_value": true,
      "site": "00bba10c",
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
      "definition_site": "00bb9e88",
      "incomplete_value": true,
      "site": "00bb9e88",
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
      "00bba108",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba114",
      "READ",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba130",
      "WRITE",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba108",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba114",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba130",
      "WRITE",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e70.md#insn-00bb9eac) · [`00bb9ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e70.md#insn-00bb9ecc) · [`00bb9e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9e70.md#insn-00bb9e84)
- 新版 [`00bba130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba0f4.md#insn-00bba130) · [`00bba150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba0f4.md#insn-00bba150) · [`00bba108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba0f4.md#insn-00bba108)

~~~diff
- 00bb9eac ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bb9eac ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bb9eac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:370:8"]]
- 00bb9eac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bba130 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bba130 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bba130 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:5f0:8"]]
+ 00bba130 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bb9eac bytes bfc20d39
+ 00bba130 bytes bfc21739
- 00bb9ecc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9ecc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bb9ecc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bba150 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba150 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bba150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bb9ecc bytes 9fb601f9
+ 00bba150 bytes 9ff602f9
- 00bb9e84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9e84 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba108 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba108 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9e84 bytes 81b641f9
+ 00bba108 bytes 81f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd48c1c86931e952a3e83635be589782"></a>

### [`00bb9ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ee0.md) → [`00bba164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba164.md) _ZN8firebase9messaging18firebase_messaging14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba1a4",
      "incomplete_value": true,
      "site": "00bba1a4",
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
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9f20",
      "incomplete_value": true,
      "site": "00bb9f20",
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
            "const:368:8"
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
      "definition_site": "00bba180",
      "incomplete_value": true,
      "site": "00bba180",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9efc",
      "incomplete_value": true,
      "site": "00bb9efc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba188",
      "incomplete_value": false,
      "site": "00bba19c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9f04",
      "incomplete_value": false,
      "site": "00bb9f18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bba178",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba188",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bba1a4",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba178",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba188",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bba1a4",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ee0.md#insn-00bb9f18) · [`00bb9f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ee0.md#insn-00bb9f20) · [`00bb9ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ee0.md#insn-00bb9ef4)
- 新版 [`00bba19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba164.md#insn-00bba19c) · [`00bba1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba164.md#insn-00bba1a4) · [`00bba178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba164.md#insn-00bba178)

~~~diff
- 00bb9f18 ["INT_ADD", "register:40f0:8", ["const:bb9f18:8", "const:4:8"]]
- 00bb9f18 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba19c ["INT_ADD", "register:40f0:8", ["const:bba19c:8", "const:4:8"]]
+ 00bba19c ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9f18 bytes 26880294
+ 00bba19c bytes 29880294
- 00bb9f20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9f20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba1a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba1a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9f20 bytes 80b601f9
+ 00bba1a4 bytes 80f602f9
- 00bb9ef4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9ef4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba178 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba178 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9ef4 bytes 81b641f9
+ 00bba178 bytes 81f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-924943a2c8e2063dbe7db17c08e798c1"></a>

### [`00bb9f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f50.md) → [`00bba1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba1d4.md) _ZN8firebase9messaging18firebase_messaging11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bba1f0",
      "incomplete_value": false,
      "site": "00bba1f4",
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
      "definition_site": "00bb9f6c",
      "incomplete_value": false,
      "site": "00bb9f70",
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
      "definition_site": "00bba200",
      "incomplete_value": true,
      "site": "00bba20c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bb9f7c",
      "incomplete_value": true,
      "site": "00bb9f88",
      "value": [
        "LOAD",
        "8",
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
      "00bba1f0",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bba200",
      "DATA",
      [
        "storage",
        "01127378",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba1f0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bba200",
      "DATA",
      [
        "storage",
        "011275f8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f50.md#insn-00bb9f70) · [`00bb9f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f50.md#insn-00bb9f6c) · [`00bb9f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f50.md#insn-00bb9f78)
- 新版 [`00bba1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba1d4.md#insn-00bba1f4) · [`00bba1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba1d4.md#insn-00bba1f0) · [`00bba1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba1d4.md#insn-00bba1fc)

~~~diff
- 00bb9f70 ["INT_ADD", "register:40f0:8", ["const:bb9f70:8", "const:4:8"]]
- 00bb9f70 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba1f4 ["INT_ADD", "register:40f0:8", ["const:bba1f4:8", "const:4:8"]]
+ 00bba1f4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bb9f70 bytes 4c880294
+ 00bba1f4 bytes 4f880294
- 00bb9f6c ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bb9f6c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bb9f6c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bb9f6c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba1f0 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bba1f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba1f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba1f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bb9f6c bytes 008c1191
+ 00bba1f0 bytes 00600f91
- 00bb9f78 ["COPY", "tmp:0:8", ["const:378:8"]]
- 00bb9f78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bb9f78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bb9f78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba1fc ["COPY", "tmp:0:8", ["const:5f8:8"]]
+ 00bba1fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba1fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba1fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bb9f78 bytes 08e10d91
+ 00bba1fc bytes 08e11791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34b81e1a1293a9f2471ec6d53aa37283"></a>

### [`00bb9f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f8c.md) → [`00bba210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba210.md) _ZN8firebase9messaging18firebase_messaging13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba250",
      "incomplete_value": true,
      "site": "00bba250",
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
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9fcc",
      "incomplete_value": true,
      "site": "00bb9fcc",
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
            "const:368:8"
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
      "definition_site": "00bba22c",
      "incomplete_value": true,
      "site": "00bba22c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9fa8",
      "incomplete_value": true,
      "site": "00bb9fa8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba234",
      "incomplete_value": false,
      "site": "00bba248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:e85:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bb9fb0",
      "incomplete_value": false,
      "site": "00bb9fc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:f28:8"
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
      "00bba224",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba234",
      "PARAM",
      [
        "storage",
        "002baf28",
        null,
        "string"
      ]
    ],
    [
      "00bba250",
      "WRITE",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba224",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba234",
      "PARAM",
      [
        "storage",
        "002bae85",
        null,
        "string"
      ]
    ],
    [
      "00bba250",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bb9fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f8c.md#insn-00bb9fc4) · [`00bb9fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f8c.md#insn-00bb9fcc) · [`00bb9fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9f8c.md#insn-00bb9fa0)
- 新版 [`00bba248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba210.md#insn-00bba248) · [`00bba250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba210.md#insn-00bba250) · [`00bba224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba210.md#insn-00bba224)

~~~diff
- 00bb9fc4 ["INT_ADD", "register:40f0:8", ["const:bb9fc4:8", "const:4:8"]]
- 00bb9fc4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba248 ["INT_ADD", "register:40f0:8", ["const:bba248:8", "const:4:8"]]
+ 00bba248 ["CALL", null, ["callee:00c5c240:8"]]
- 00bb9fc4 bytes fb870294
+ 00bba248 bytes fe870294
- 00bb9fcc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba250 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba250 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bb9fcc bytes 80b601f9
+ 00bba250 bytes 80f602f9
- 00bb9fa0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bb9fa0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba224 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bba224 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bb9fa0 bytes 81b641f9
+ 00bba224 bytes 81f642f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ff5571f8ee29fa2537c7b4a79ea0aea"></a>

### [`00bb9ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ffc.md) → [`00bba280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md) _ZN8firebase9messaging18firebase_messaging10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bba29c",
      "incomplete_value": false,
      "site": "00bba2a0",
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
      "definition_site": "00bba018",
      "incomplete_value": false,
      "site": "00bba01c",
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
      "definition_site": "00bba2ac",
      "incomplete_value": true,
      "site": "00bba2b8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bba028",
      "incomplete_value": true,
      "site": "00bba034",
      "value": [
        "LOAD",
        "8",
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
      "00bba29c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bba2ac",
      "DATA",
      [
        "storage",
        "011273d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba29c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bba2ac",
      "DATA",
      [
        "storage",
        "01127650",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ffc.md#insn-00bba01c) · [`00bba018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ffc.md#insn-00bba018) · [`00bba024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9ffc.md#insn-00bba024)
- 新版 [`00bba2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md#insn-00bba2a0) · [`00bba29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md#insn-00bba29c) · [`00bba2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba280.md#insn-00bba2a8)

~~~diff
- 00bba01c ["INT_ADD", "register:40f0:8", ["const:bba01c:8", "const:4:8"]]
- 00bba01c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba2a0 ["INT_ADD", "register:40f0:8", ["const:bba2a0:8", "const:4:8"]]
+ 00bba2a0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bba01c bytes 21880294
+ 00bba2a0 bytes 24880294
- 00bba018 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bba018 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba018 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba018 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba29c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bba29c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba29c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba29c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba018 bytes 00681891
+ 00bba29c bytes 003c1691
- 00bba024 ["COPY", "tmp:0:8", ["const:3d0:8"]]
- 00bba024 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bba024 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bba024 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba2a8 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 00bba2a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba2a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba2a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bba024 bytes 08410f91
+ 00bba2a8 bytes 08411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1743b07202abfd714ff5135f15df7fa5"></a>

### [`00bba038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba038.md) → [`00bba2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2bc.md) _ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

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
      "definition_site": "00bba2e8",
      "incomplete_value": true,
      "site": "00bba2e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba064",
      "incomplete_value": true,
      "site": "00bba064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3d8:8"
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
      "definition_site": "00bba2d0",
      "incomplete_value": true,
      "site": "00bba2d0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba04c",
      "incomplete_value": true,
      "site": "00bba04c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba2dc",
      "incomplete_value": false,
      "site": "00bba2e0",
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
            "const:b5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba058",
      "incomplete_value": false,
      "site": "00bba05c",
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
            "const:c01:8"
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
      "00bba2cc",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba2dc",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba2e8",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba2cc",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba2dc",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba2e8",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba038.md#insn-00bba05c) · [`00bba064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba038.md#insn-00bba064) · [`00bba048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba038.md#insn-00bba048)
- 新版 [`00bba2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2bc.md#insn-00bba2e0) · [`00bba2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2bc.md#insn-00bba2e8) · [`00bba2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2bc.md#insn-00bba2cc)

~~~diff
- 00bba05c ["INT_ADD", "register:40f0:8", ["const:bba05c:8", "const:4:8"]]
- 00bba05c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba2e0 ["INT_ADD", "register:40f0:8", ["const:bba2e0:8", "const:4:8"]]
+ 00bba2e0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba05c bytes d5870294
+ 00bba2e0 bytes d8870294
- 00bba064 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba064 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba2e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba2e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba064 bytes 60ee01f9
+ 00bba2e8 bytes 602e03f9
- 00bba048 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba2cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba2cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba048 bytes 68ee41f9
+ 00bba2cc bytes 682e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf15788c6d8b99be78beabe9952acc1e"></a>

### [`00bba078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba078.md) → [`00bba2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md) _ZN8firebase9messaging27registration_intent_service19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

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
      "definition_site": "00bba328",
      "incomplete_value": true,
      "site": "00bba328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba0a4",
      "incomplete_value": true,
      "site": "00bba0a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3d8:8"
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
      "definition_site": "00bba310",
      "incomplete_value": true,
      "site": "00bba310",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba08c",
      "incomplete_value": true,
      "site": "00bba08c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba318",
      "incomplete_value": false,
      "site": "00bba320",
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
            "const:b5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba094",
      "incomplete_value": false,
      "site": "00bba09c",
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
            "const:c01:8"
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
      "00bba30c",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba318",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba328",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba30c",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba318",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba328",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba09c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba078.md#insn-00bba09c) · [`00bba0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba078.md#insn-00bba0a4) · [`00bba088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba078.md#insn-00bba088)
- 新版 [`00bba320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba320) · [`00bba328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba328) · [`00bba30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba2fc.md#insn-00bba30c)

~~~diff
- 00bba09c ["INT_ADD", "register:40f0:8", ["const:bba09c:8", "const:4:8"]]
- 00bba09c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba320 ["INT_ADD", "register:40f0:8", ["const:bba320:8", "const:4:8"]]
+ 00bba320 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba09c bytes c5870294
+ 00bba320 bytes c8870294
- 00bba0a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba0a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba328 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba328 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba0a4 bytes 60ee01f9
+ 00bba328 bytes 602e03f9
- 00bba088 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba088 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba30c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba30c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba088 bytes 68ee41f9
+ 00bba30c bytes 682e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d63d2f41f374a0e712c95fa45a77916b"></a>

### [`00bba0b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0b8.md) → [`00bba33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md) _ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bba36c",
      "incomplete_value": true,
      "site": "00bba36c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba0e8",
      "incomplete_value": true,
      "site": "00bba0e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3d8:8"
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
      "definition_site": "00bba350",
      "incomplete_value": true,
      "site": "00bba350",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba0cc",
      "incomplete_value": true,
      "site": "00bba0cc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
        "00bba0cc"
      ],
      [
        "FALL_THROUGH",
        "00bba350"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bba350",
      "incomplete_value": true,
      "site": "00bba36c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba0cc",
      "incomplete_value": true,
      "site": "00bba0e8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bba34c",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba35c",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba36c",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba34c",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba35c",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba36c",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0b8.md#insn-00bba0e8) · [`00bba0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0b8.md#insn-00bba0c8) · [`00bba0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0b8.md#insn-00bba0d8)
- 新版 [`00bba36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba36c) · [`00bba34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba34c) · [`00bba35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba33c.md#insn-00bba35c)

~~~diff
- 00bba0e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba0e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba36c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba36c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba0e8 bytes 60ee01f9
+ 00bba36c bytes 602e03f9
- 00bba0c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba0c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba34c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba34c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba0c8 bytes 68ee41f9
+ 00bba34c bytes 682e43f9
- 00bba0d8 ["COPY", "tmp:0:8", ["const:c01:8"]]
- 00bba0d8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bba0d8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bba0d8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bba35c ["COPY", "tmp:0:8", ["const:b5e:8"]]
+ 00bba35c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bba35c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bba35c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bba0d8 bytes 63043091
+ 00bba35c bytes 63782d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb112693171f305337898ebbbdf5b326"></a>

### [`00bba0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0fc.md) → [`00bba380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md) _ZN8firebase9messaging27registration_intent_service10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba3b0",
      "incomplete_value": true,
      "site": "00bba3b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba12c",
      "incomplete_value": true,
      "site": "00bba12c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3d8:8"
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
      "definition_site": "00bba394",
      "incomplete_value": true,
      "site": "00bba394",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba110",
      "incomplete_value": true,
      "site": "00bba110",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
        "00bba110"
      ],
      [
        "FALL_THROUGH",
        "00bba394"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bba394",
      "incomplete_value": true,
      "site": "00bba3b0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba110",
      "incomplete_value": true,
      "site": "00bba12c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00bba390",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba39c",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba3b0",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba390",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba39c",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba3b0",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0fc.md#insn-00bba12c) · [`00bba10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0fc.md#insn-00bba10c) · [`00bba118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba0fc.md#insn-00bba118)
- 新版 [`00bba3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba3b0) · [`00bba390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba390) · [`00bba39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba380.md#insn-00bba39c)

~~~diff
- 00bba12c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba12c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba3b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba3b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba12c bytes 60ee01f9
+ 00bba3b0 bytes 602e03f9
- 00bba10c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3d8:8"]]
- 00bba10c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba390 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
+ 00bba390 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba10c bytes 68ee41f9
+ 00bba390 bytes 682e43f9
- 00bba118 ["COPY", "tmp:0:8", ["const:c01:8"]]
- 00bba118 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bba118 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bba118 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bba39c ["COPY", "tmp:0:8", ["const:b5e:8"]]
+ 00bba39c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bba39c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bba39c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bba118 bytes 63043091
+ 00bba39c bytes 63782d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b50627386e9a2eb0ce03b4352da9458"></a>

### [`00bba14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba14c.md) → [`00bba3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md) _ZN8firebase9messaging27registration_intent_service15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bba428",
      "incomplete_value": true,
      "site": "00bba428",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba1a4",
      "incomplete_value": true,
      "site": "00bba1a4",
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
            "const:3e0:8"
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
      "definition_site": "00bba404",
      "incomplete_value": true,
      "site": "00bba410",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:658:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba180",
      "incomplete_value": true,
      "site": "00bba18c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3d8:8"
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
      "00bba3e4",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba404",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba428",
      "WRITE",
      [
        "storage",
        "011273e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba3e4",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba404",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba428",
      "WRITE",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba14c.md#insn-00bba18c) · [`00bba1a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba14c.md#insn-00bba1a4) · [`00bba160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba14c.md#insn-00bba160)
- 新版 [`00bba410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md#insn-00bba410) · [`00bba428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md#insn-00bba428) · [`00bba3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba3d0.md#insn-00bba3e4)

~~~diff
- 00bba18c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba18c ["INT_ADD", "register:40f0:8", ["const:bba18c:8", "const:4:8"]]
- 00bba18c ["CALLIND", null, ["register:0:8"]]
+ 00bba410 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bba410 ["INT_ADD", "register:40f0:8", ["const:bba410:8", "const:4:8"]]
+ 00bba410 ["CALLIND", null, ["register:0:8"]]
- 00bba18c bytes 00013fd6
+ 00bba410 bytes 00013fd6
- 00bba1a4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bba1a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:3e0:8"]]
- 00bba1a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bba428 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bba428 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:660:8"]]
+ 00bba428 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bba1a4 bytes a0820f39
+ 00bba428 bytes a0821939
- 00bba160 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:3e0:8"]]
- 00bba160 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bba160 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bba3e4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:660:8"]]
+ 00bba3e4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bba3e4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bba160 bytes a8824f39
+ 00bba3e4 bytes a8825939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8bd51e541e784f64be5ab7a1b772aab"></a>

### [`00bba1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba1b8.md) → [`00bba43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md) _ZN8firebase9messaging27registration_intent_service12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bba478",
      "incomplete_value": true,
      "site": "00bba478",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba1f4",
      "incomplete_value": true,
      "site": "00bba1f4",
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
            "const:3e0:8"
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
      "definition_site": "00bba498",
      "incomplete_value": true,
      "site": "00bba498",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba214",
      "incomplete_value": true,
      "site": "00bba214",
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
            "const:3d8:8"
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
      "definition_site": "00bba454",
      "incomplete_value": true,
      "site": "00bba454",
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
      "definition_site": "00bba1d0",
      "incomplete_value": true,
      "site": "00bba1d0",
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
      "00bba450",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba45c",
      "READ",
      [
        "storage",
        "011273e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba478",
      "WRITE",
      [
        "storage",
        "011273e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba450",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba45c",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba478",
      "WRITE",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba1b8.md#insn-00bba1f4) · [`00bba210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba1b8.md#insn-00bba210) · [`00bba214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba1b8.md#insn-00bba214)
- 新版 [`00bba478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba478) · [`00bba494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba494) · [`00bba498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba43c.md#insn-00bba498)

~~~diff
- 00bba1f4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bba1f4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bba1f4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:3e0:8"]]
- 00bba1f4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bba478 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bba478 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bba478 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:660:8"]]
+ 00bba478 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bba1f4 bytes bf820f39
+ 00bba478 bytes bf821939
- 00bba210 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba210 ["INT_ADD", "register:40f0:8", ["const:bba210:8", "const:4:8"]]
- 00bba210 ["CALLIND", null, ["register:0:8"]]
+ 00bba494 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bba494 ["INT_ADD", "register:40f0:8", ["const:bba494:8", "const:4:8"]]
+ 00bba494 ["CALLIND", null, ["register:0:8"]]
- 00bba210 bytes 00013fd6
+ 00bba494 bytes 00013fd6
- 00bba214 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
- 00bba214 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bba214 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bba498 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
+ 00bba498 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bba498 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bba214 bytes 9fee01f9
+ 00bba498 bytes 9f2e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b84693c6f230fe1c0f430abc1355be1"></a>

### [`00bba228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba228.md) → [`00bba4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md) _ZN8firebase9messaging27registration_intent_service14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba4ec",
      "incomplete_value": true,
      "site": "00bba4ec",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba268",
      "incomplete_value": true,
      "site": "00bba268",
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
            "const:3d8:8"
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
      "definition_site": "00bba4c8",
      "incomplete_value": true,
      "site": "00bba4c8",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba244",
      "incomplete_value": true,
      "site": "00bba244",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba4d0",
      "incomplete_value": false,
      "site": "00bba4e4",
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
            "const:b5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba24c",
      "incomplete_value": false,
      "site": "00bba260",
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
            "const:c01:8"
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
      "00bba4c0",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba4d0",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba4ec",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba4c0",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba4d0",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba4ec",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba228.md#insn-00bba260) · [`00bba268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba228.md#insn-00bba268) · [`00bba23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba228.md#insn-00bba23c)
- 新版 [`00bba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4e4) · [`00bba4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4ec) · [`00bba4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba4ac.md#insn-00bba4c0)

~~~diff
- 00bba260 ["INT_ADD", "register:40f0:8", ["const:bba260:8", "const:4:8"]]
- 00bba260 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba4e4 ["INT_ADD", "register:40f0:8", ["const:bba4e4:8", "const:4:8"]]
+ 00bba4e4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba260 bytes 54870294
+ 00bba4e4 bytes 57870294
- 00bba268 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
- 00bba268 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba4ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
+ 00bba4ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba268 bytes 80ee01f9
+ 00bba4ec bytes 802e03f9
- 00bba23c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
- 00bba23c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba4c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
+ 00bba4c0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba23c bytes 81ee41f9
+ 00bba4c0 bytes 812e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8becceb7f923675e33fb9181bca10b1e"></a>

### [`00bba298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba298.md) → [`00bba51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md) _ZN8firebase9messaging27registration_intent_service11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bba548",
      "incomplete_value": true,
      "site": "00bba554",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bba2c4",
      "incomplete_value": true,
      "site": "00bba2d0",
      "value": [
        "LOAD",
        "8",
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
      "00bba538",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bba548",
      "DATA",
      [
        "storage",
        "011273e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba538",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bba548",
      "DATA",
      [
        "storage",
        "01127668",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba298.md#insn-00bba2b4) · [`00bba2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba298.md#insn-00bba2b8) · [`00bba2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba298.md#insn-00bba2c0)
- 新版 [`00bba538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md#insn-00bba538) · [`00bba53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md#insn-00bba53c) · [`00bba544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba51c.md#insn-00bba544)

~~~diff
- 00bba2b4 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bba2b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba2b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba2b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba538 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bba538 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba538 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba538 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba2b4 bytes 008c1191
+ 00bba538 bytes 00600f91
- 00bba2b8 ["INT_ADD", "register:40f0:8", ["const:bba2b8:8", "const:4:8"]]
- 00bba2b8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba53c ["INT_ADD", "register:40f0:8", ["const:bba53c:8", "const:4:8"]]
+ 00bba53c ["CALL", null, ["callee:00c5c330:8"]]
- 00bba2b8 bytes 7a870294
+ 00bba53c bytes 7d870294
- 00bba2c0 ["COPY", "tmp:0:8", ["const:3e8:8"]]
- 00bba2c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bba2c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bba2c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba544 ["COPY", "tmp:0:8", ["const:668:8"]]
+ 00bba544 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba544 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba544 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bba2c0 bytes 08a10f91
+ 00bba544 bytes 08a11991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa824c548ad4441c76101ebe3a81763e"></a>

### [`00bba2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba2d4.md) → [`00bba558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md) _ZN8firebase9messaging27registration_intent_service13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba598",
      "incomplete_value": true,
      "site": "00bba598",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba314",
      "incomplete_value": true,
      "site": "00bba314",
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
            "const:3d8:8"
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
      "definition_site": "00bba574",
      "incomplete_value": true,
      "site": "00bba574",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba2f0",
      "incomplete_value": true,
      "site": "00bba2f0",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba57c",
      "incomplete_value": false,
      "site": "00bba590",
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
            "const:b5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba2f8",
      "incomplete_value": false,
      "site": "00bba30c",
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
            "const:c01:8"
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
      "00bba56c",
      "READ",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba57c",
      "PARAM",
      [
        "storage",
        "002b9c01",
        null,
        "string"
      ]
    ],
    [
      "00bba598",
      "WRITE",
      [
        "storage",
        "011273d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba56c",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba57c",
      "PARAM",
      [
        "storage",
        "002b9b5e",
        null,
        "string"
      ]
    ],
    [
      "00bba598",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba2d4.md#insn-00bba30c) · [`00bba314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba2d4.md#insn-00bba314) · [`00bba2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba2d4.md#insn-00bba2e8)
- 新版 [`00bba590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba590) · [`00bba598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba598) · [`00bba56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba558.md#insn-00bba56c)

~~~diff
- 00bba30c ["INT_ADD", "register:40f0:8", ["const:bba30c:8", "const:4:8"]]
- 00bba30c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba590 ["INT_ADD", "register:40f0:8", ["const:bba590:8", "const:4:8"]]
+ 00bba590 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba30c bytes 29870294
+ 00bba590 bytes 2c870294
- 00bba314 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
- 00bba314 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba598 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
+ 00bba598 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba314 bytes 80ee01f9
+ 00bba598 bytes 802e03f9
- 00bba2e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3d8:8"]]
- 00bba2e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba56c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
+ 00bba56c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba2e8 bytes 81ee41f9
+ 00bba56c bytes 812e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e356981ba9312ec667224d1276401e8"></a>

### [`00bba344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba344.md) → [`00bba5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md) _ZN8firebase9messaging27registration_intent_service10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bba5e4",
      "incomplete_value": false,
      "site": "00bba5e8",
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
      "definition_site": "00bba360",
      "incomplete_value": false,
      "site": "00bba364",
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
      "definition_site": "00bba5f4",
      "incomplete_value": true,
      "site": "00bba600",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bba370",
      "incomplete_value": true,
      "site": "00bba37c",
      "value": [
        "LOAD",
        "8",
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
      "00bba5e4",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bba5f4",
      "DATA",
      [
        "storage",
        "011273f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba5e4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bba5f4",
      "DATA",
      [
        "storage",
        "01127670",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba344.md#insn-00bba364) · [`00bba360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba344.md#insn-00bba360) · [`00bba36c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba344.md#insn-00bba36c)
- 新版 [`00bba5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5e8) · [`00bba5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5e4) · [`00bba5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba5c8.md#insn-00bba5f0)

~~~diff
- 00bba364 ["INT_ADD", "register:40f0:8", ["const:bba364:8", "const:4:8"]]
- 00bba364 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba5e8 ["INT_ADD", "register:40f0:8", ["const:bba5e8:8", "const:4:8"]]
+ 00bba5e8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bba364 bytes 4f870294
+ 00bba5e8 bytes 52870294
- 00bba360 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bba360 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba360 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba360 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba5e4 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bba5e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba5e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba5e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba360 bytes 00681891
+ 00bba5e4 bytes 003c1691
- 00bba36c ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 00bba36c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bba36c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bba36c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba5f0 ["COPY", "tmp:0:8", ["const:670:8"]]
+ 00bba5f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba5f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba5f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bba36c bytes 08c10f91
+ 00bba5f0 bytes 08c11991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d294b84f119b778570cff846436ebb9f"></a>

### [`00bba380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba380.md) → [`00bba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md) _ZN8firebase9messaging26illegal_argument_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bba630",
      "incomplete_value": true,
      "site": "00bba630",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba3ac",
      "incomplete_value": true,
      "site": "00bba3ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3f8:8"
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
      "definition_site": "00bba618",
      "incomplete_value": true,
      "site": "00bba618",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba394",
      "incomplete_value": true,
      "site": "00bba394",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba624",
      "incomplete_value": false,
      "site": "00bba628",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba3a0",
      "incomplete_value": false,
      "site": "00bba3a4",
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
            "const:f83:8"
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
      "00bba614",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba624",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba630",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba614",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba624",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba630",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba380.md#insn-00bba3a4) · [`00bba3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba380.md#insn-00bba3ac) · [`00bba390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba380.md#insn-00bba390)
- 新版 [`00bba628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba628) · [`00bba630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba630) · [`00bba614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba604.md#insn-00bba614)

~~~diff
- 00bba3a4 ["INT_ADD", "register:40f0:8", ["const:bba3a4:8", "const:4:8"]]
- 00bba3a4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba628 ["INT_ADD", "register:40f0:8", ["const:bba628:8", "const:4:8"]]
+ 00bba628 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba3a4 bytes 03870294
+ 00bba628 bytes 06870294
- 00bba3ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba3ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba630 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba630 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba3ac bytes 60fe01f9
+ 00bba630 bytes 603e03f9
- 00bba390 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba390 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba614 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba614 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba390 bytes 68fe41f9
+ 00bba614 bytes 683e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f5df2051cbf4dc6f3aa8a48f0f314b7"></a>

### [`00bba3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba3c0.md) → [`00bba644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md) _ZN8firebase9messaging26illegal_argument_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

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
      "definition_site": "00bba670",
      "incomplete_value": true,
      "site": "00bba670",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba3ec",
      "incomplete_value": true,
      "site": "00bba3ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3f8:8"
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
      "definition_site": "00bba658",
      "incomplete_value": true,
      "site": "00bba658",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba3d4",
      "incomplete_value": true,
      "site": "00bba3d4",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba660",
      "incomplete_value": false,
      "site": "00bba668",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba3dc",
      "incomplete_value": false,
      "site": "00bba3e4",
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
            "const:f83:8"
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
      "00bba654",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba660",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba670",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba654",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba660",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba670",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba3c0.md#insn-00bba3e4) · [`00bba3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba3c0.md#insn-00bba3ec) · [`00bba3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba3c0.md#insn-00bba3d0)
- 新版 [`00bba668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba668) · [`00bba670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba670) · [`00bba654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba644.md#insn-00bba654)

~~~diff
- 00bba3e4 ["INT_ADD", "register:40f0:8", ["const:bba3e4:8", "const:4:8"]]
- 00bba3e4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba668 ["INT_ADD", "register:40f0:8", ["const:bba668:8", "const:4:8"]]
+ 00bba668 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba3e4 bytes f3860294
+ 00bba668 bytes f6860294
- 00bba3ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba3ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba670 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba670 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba3ec bytes 60fe01f9
+ 00bba670 bytes 603e03f9
- 00bba3d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba3d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba654 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba654 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba3d0 bytes 68fe41f9
+ 00bba654 bytes 683e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ed537159999c0a69ef2d54becc74870"></a>

### [`00bba400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba400.md) → [`00bba684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md) _ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bba6b4",
      "incomplete_value": true,
      "site": "00bba6b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba430",
      "incomplete_value": true,
      "site": "00bba430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3f8:8"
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
      "definition_site": "00bba698",
      "incomplete_value": true,
      "site": "00bba698",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba414",
      "incomplete_value": true,
      "site": "00bba414",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba6a4",
      "incomplete_value": false,
      "site": "00bba6ac",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba420",
      "incomplete_value": false,
      "site": "00bba428",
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
            "const:f83:8"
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
      "00bba694",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba6a4",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba6b4",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba694",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba6a4",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba6b4",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba400.md#insn-00bba428) · [`00bba430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba400.md#insn-00bba430) · [`00bba410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba400.md#insn-00bba410)
- 新版 [`00bba6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba6ac) · [`00bba6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba6b4) · [`00bba694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba684.md#insn-00bba694)

~~~diff
- 00bba428 ["INT_ADD", "register:40f0:8", ["const:bba428:8", "const:4:8"]]
- 00bba428 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba6ac ["INT_ADD", "register:40f0:8", ["const:bba6ac:8", "const:4:8"]]
+ 00bba6ac ["CALL", null, ["callee:00c5c240:8"]]
- 00bba428 bytes e2860294
+ 00bba6ac bytes e5860294
- 00bba430 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba430 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba6b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba6b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba430 bytes 60fe01f9
+ 00bba6b4 bytes 603e03f9
- 00bba410 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba410 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba694 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba694 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba410 bytes 68fe41f9
+ 00bba694 bytes 683e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-143fda2540b826b2910011fe602ff3e9"></a>

### [`00bba444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba444.md) → [`00bba6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md) _ZN8firebase9messaging26illegal_argument_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba6f8",
      "incomplete_value": true,
      "site": "00bba6f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba474",
      "incomplete_value": true,
      "site": "00bba474",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:3f8:8"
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
      "definition_site": "00bba6dc",
      "incomplete_value": true,
      "site": "00bba6dc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba458",
      "incomplete_value": true,
      "site": "00bba458",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba6e4",
      "incomplete_value": false,
      "site": "00bba6f0",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba460",
      "incomplete_value": false,
      "site": "00bba46c",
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
            "const:f83:8"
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
      "00bba6d8",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba6e4",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba6f8",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba6d8",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba6e4",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba6f8",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba444.md#insn-00bba46c) · [`00bba474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba444.md#insn-00bba474) · [`00bba454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba444.md#insn-00bba454)
- 新版 [`00bba6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba6f0) · [`00bba6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba6f8) · [`00bba6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba6c8.md#insn-00bba6d8)

~~~diff
- 00bba46c ["INT_ADD", "register:40f0:8", ["const:bba46c:8", "const:4:8"]]
- 00bba46c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba6f0 ["INT_ADD", "register:40f0:8", ["const:bba6f0:8", "const:4:8"]]
+ 00bba6f0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba46c bytes d1860294
+ 00bba6f0 bytes d4860294
- 00bba474 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba474 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba6f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba6f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba474 bytes 60fe01f9
+ 00bba6f8 bytes 603e03f9
- 00bba454 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:3f8:8"]]
- 00bba454 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba6d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:678:8"]]
+ 00bba6d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba454 bytes 68fe41f9
+ 00bba6d8 bytes 683e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ca62bafbf2286d27d5ab61c4cd8743a"></a>

### [`00bba494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba494.md) → [`00bba718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md) _ZN8firebase9messaging26illegal_argument_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bba770",
      "incomplete_value": true,
      "site": "00bba770",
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
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba4ec",
      "incomplete_value": true,
      "site": "00bba4ec",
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
            "const:400:8"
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
      "definition_site": "00bba74c",
      "incomplete_value": true,
      "site": "00bba758",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:678:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba4c8",
      "incomplete_value": true,
      "site": "00bba4d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f8:8"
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
      "00bba72c",
      "READ",
      [
        "storage",
        "01127400",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba74c",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba770",
      "WRITE",
      [
        "storage",
        "01127400",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba72c",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba74c",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba770",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba494.md#insn-00bba4d4) · [`00bba4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba494.md#insn-00bba4ec) · [`00bba4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba494.md#insn-00bba4a8)
- 新版 [`00bba758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba758) · [`00bba770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba770) · [`00bba72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba718.md#insn-00bba72c)

~~~diff
- 00bba4d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba4d4 ["INT_ADD", "register:40f0:8", ["const:bba4d4:8", "const:4:8"]]
- 00bba4d4 ["CALLIND", null, ["register:0:8"]]
+ 00bba758 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bba758 ["INT_ADD", "register:40f0:8", ["const:bba758:8", "const:4:8"]]
+ 00bba758 ["CALLIND", null, ["register:0:8"]]
- 00bba4d4 bytes 00013fd6
+ 00bba758 bytes 00013fd6
- 00bba4ec ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bba4ec ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:400:8"]]
- 00bba4ec ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bba770 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bba770 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:680:8"]]
+ 00bba770 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bba4ec bytes a0021039
+ 00bba770 bytes a0021a39
- 00bba4a8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:400:8"]]
- 00bba4a8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bba4a8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bba72c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:680:8"]]
+ 00bba72c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bba72c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bba4a8 bytes a8025039
+ 00bba72c bytes a8025a39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11573180974a20d6692f6ca79ec47e5d"></a>

### [`00bba500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba500.md) → [`00bba784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md) _ZN8firebase9messaging26illegal_argument_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bba7c0",
      "incomplete_value": true,
      "site": "00bba7c0",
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
            "const:680:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba53c",
      "incomplete_value": true,
      "site": "00bba53c",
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
            "const:400:8"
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
      "definition_site": "00bba7e0",
      "incomplete_value": true,
      "site": "00bba7e0",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba55c",
      "incomplete_value": true,
      "site": "00bba55c",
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
            "const:3f8:8"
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
      "definition_site": "00bba79c",
      "incomplete_value": true,
      "site": "00bba79c",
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
      "definition_site": "00bba518",
      "incomplete_value": true,
      "site": "00bba518",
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
      "00bba798",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba7a4",
      "READ",
      [
        "storage",
        "01127400",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba7c0",
      "WRITE",
      [
        "storage",
        "01127400",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bba798",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba7a4",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ],
    [
      "00bba7c0",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba500.md#insn-00bba53c) · [`00bba558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba500.md#insn-00bba558) · [`00bba55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba500.md#insn-00bba55c)
- 新版 [`00bba7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba7c0) · [`00bba7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba7dc) · [`00bba7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba784.md#insn-00bba7e0)

~~~diff
- 00bba53c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bba53c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bba53c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:400:8"]]
- 00bba53c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bba7c0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bba7c0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bba7c0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:680:8"]]
+ 00bba7c0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bba53c bytes bf021039
+ 00bba7c0 bytes bf021a39
- 00bba558 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bba558 ["INT_ADD", "register:40f0:8", ["const:bba558:8", "const:4:8"]]
- 00bba558 ["CALLIND", null, ["register:0:8"]]
+ 00bba7dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bba7dc ["INT_ADD", "register:40f0:8", ["const:bba7dc:8", "const:4:8"]]
+ 00bba7dc ["CALLIND", null, ["register:0:8"]]
- 00bba558 bytes 00013fd6
+ 00bba7dc bytes 00013fd6
- 00bba55c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f8:8"]]
- 00bba55c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bba55c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bba7e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
+ 00bba7e0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bba7e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bba55c bytes 9ffe01f9
+ 00bba7e0 bytes 9f3e03f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2e2d103c0a2217d61cfa2e7f01a3602"></a>

### [`00bba570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba570.md) → [`00bba7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md) _ZN8firebase9messaging26illegal_argument_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba834",
      "incomplete_value": true,
      "site": "00bba834",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba5b0",
      "incomplete_value": true,
      "site": "00bba5b0",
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
            "const:3f8:8"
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
      "definition_site": "00bba810",
      "incomplete_value": true,
      "site": "00bba810",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba58c",
      "incomplete_value": true,
      "site": "00bba58c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba818",
      "incomplete_value": false,
      "site": "00bba82c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba594",
      "incomplete_value": false,
      "site": "00bba5a8",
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
            "const:f83:8"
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
      "00bba808",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba818",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba834",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba808",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba818",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba834",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba570.md#insn-00bba5a8) · [`00bba5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba570.md#insn-00bba5b0) · [`00bba584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba570.md#insn-00bba584)
- 新版 [`00bba82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba82c) · [`00bba834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba834) · [`00bba808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba7f4.md#insn-00bba808)

~~~diff
- 00bba5a8 ["INT_ADD", "register:40f0:8", ["const:bba5a8:8", "const:4:8"]]
- 00bba5a8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba82c ["INT_ADD", "register:40f0:8", ["const:bba82c:8", "const:4:8"]]
+ 00bba82c ["CALL", null, ["callee:00c5c240:8"]]
- 00bba5a8 bytes 82860294
+ 00bba82c bytes 85860294
- 00bba5b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f8:8"]]
- 00bba5b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba834 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
+ 00bba834 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba5b0 bytes 80fe01f9
+ 00bba834 bytes 803e03f9
- 00bba584 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f8:8"]]
- 00bba584 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba808 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
+ 00bba808 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba584 bytes 81fe41f9
+ 00bba808 bytes 813e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4303d878c319a79c9b7e39ec9c331469"></a>

### [`00bba5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba5e0.md) → [`00bba864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md) _ZN8firebase9messaging26illegal_argument_exception11GetMethodIdENS1_6MethodE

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
      "definition_site": "00bba880",
      "incomplete_value": false,
      "site": "00bba884",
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
      "definition_site": "00bba5fc",
      "incomplete_value": false,
      "site": "00bba600",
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
      "definition_site": "00bba890",
      "incomplete_value": true,
      "site": "00bba89c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bba60c",
      "incomplete_value": true,
      "site": "00bba618",
      "value": [
        "LOAD",
        "8",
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
      "00bba880",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bba890",
      "DATA",
      [
        "storage",
        "01127408",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba880",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bba890",
      "DATA",
      [
        "storage",
        "01127688",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba5e0.md#insn-00bba600) · [`00bba5fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba5e0.md#insn-00bba5fc) · [`00bba608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba5e0.md#insn-00bba608)
- 新版 [`00bba884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba884) · [`00bba880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba880) · [`00bba88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba864.md#insn-00bba88c)

~~~diff
- 00bba600 ["INT_ADD", "register:40f0:8", ["const:bba600:8", "const:4:8"]]
- 00bba600 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba884 ["INT_ADD", "register:40f0:8", ["const:bba884:8", "const:4:8"]]
+ 00bba884 ["CALL", null, ["callee:00c5c330:8"]]
- 00bba600 bytes a8860294
+ 00bba884 bytes ab860294
- 00bba5fc ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bba5fc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba5fc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba5fc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba880 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bba880 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba880 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba880 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba5fc bytes 008c1191
+ 00bba880 bytes 00600f91
- 00bba608 ["COPY", "tmp:0:8", ["const:408:8"]]
- 00bba608 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bba608 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bba608 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba88c ["COPY", "tmp:0:8", ["const:688:8"]]
+ 00bba88c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba88c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba88c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bba608 bytes 08211091
+ 00bba88c bytes 08211a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b75ac4ae4d1c69d4b863006257c8b61"></a>

### [`00bba61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba61c.md) → [`00bba8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md) _ZN8firebase9messaging26illegal_argument_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bba8e0",
      "incomplete_value": true,
      "site": "00bba8e0",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba65c",
      "incomplete_value": true,
      "site": "00bba65c",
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
            "const:3f8:8"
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
      "definition_site": "00bba8bc",
      "incomplete_value": true,
      "site": "00bba8bc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba638",
      "incomplete_value": true,
      "site": "00bba638",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bba8c4",
      "incomplete_value": false,
      "site": "00bba8d8",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba640",
      "incomplete_value": false,
      "site": "00bba654",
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
            "const:f83:8"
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
      "00bba8b4",
      "READ",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba8c4",
      "PARAM",
      [
        "storage",
        "002a4f83",
        null,
        "string"
      ]
    ],
    [
      "00bba8e0",
      "WRITE",
      [
        "storage",
        "011273f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bba8b4",
      "READ",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ],
    [
      "00bba8c4",
      "PARAM",
      [
        "storage",
        "002a4ef8",
        null,
        "string"
      ]
    ],
    [
      "00bba8e0",
      "WRITE",
      [
        "storage",
        "01127678",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba61c.md#insn-00bba654) · [`00bba65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba61c.md#insn-00bba65c) · [`00bba630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba61c.md#insn-00bba630)
- 新版 [`00bba8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8d8) · [`00bba8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8e0) · [`00bba8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba8a0.md#insn-00bba8b4)

~~~diff
- 00bba654 ["INT_ADD", "register:40f0:8", ["const:bba654:8", "const:4:8"]]
- 00bba654 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bba8d8 ["INT_ADD", "register:40f0:8", ["const:bba8d8:8", "const:4:8"]]
+ 00bba8d8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bba654 bytes 57860294
+ 00bba8d8 bytes 5a860294
- 00bba65c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f8:8"]]
- 00bba65c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bba8e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
+ 00bba8e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bba65c bytes 80fe01f9
+ 00bba8e0 bytes 803e03f9
- 00bba630 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3f8:8"]]
- 00bba630 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bba8b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:678:8"]]
+ 00bba8b4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba630 bytes 81fe41f9
+ 00bba8b4 bytes 813e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02bf7da51ab72ab4deb7780464613fdc"></a>

### [`00bba68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba68c.md) → [`00bba910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md) _ZN8firebase9messaging26illegal_argument_exception10GetFieldIdENS1_5FieldE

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
      "definition_site": "00bba92c",
      "incomplete_value": false,
      "site": "00bba930",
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
      "definition_site": "00bba6a8",
      "incomplete_value": false,
      "site": "00bba6ac",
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
      "definition_site": "00bba93c",
      "incomplete_value": true,
      "site": "00bba948",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bba6b8",
      "incomplete_value": true,
      "site": "00bba6c4",
      "value": [
        "LOAD",
        "8",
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
      "00bba92c",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bba93c",
      "DATA",
      [
        "storage",
        "01127410",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bba92c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bba93c",
      "DATA",
      [
        "storage",
        "01127690",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba68c.md#insn-00bba6ac) · [`00bba6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba68c.md#insn-00bba6a8) · [`00bba6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba68c.md#insn-00bba6b4)
- 新版 [`00bba930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba930) · [`00bba92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba92c) · [`00bba938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba910.md#insn-00bba938)

~~~diff
- 00bba6ac ["INT_ADD", "register:40f0:8", ["const:bba6ac:8", "const:4:8"]]
- 00bba6ac ["CALL", null, ["callee:00c5c330:8"]]
+ 00bba930 ["INT_ADD", "register:40f0:8", ["const:bba930:8", "const:4:8"]]
+ 00bba930 ["CALL", null, ["callee:00c5c330:8"]]
- 00bba6ac bytes 7d860294
+ 00bba930 bytes 80860294
- 00bba6a8 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bba6a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bba6a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bba6a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bba92c ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bba92c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba92c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bba92c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bba6a8 bytes 00681891
+ 00bba92c bytes 003c1691
- 00bba6b4 ["COPY", "tmp:0:8", ["const:410:8"]]
- 00bba6b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bba6b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bba6b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bba938 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00bba938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bba938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bba6b4 bytes 08411091
+ 00bba938 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ee5a95af14f3816b9b0f95c74973b1a"></a>

### [`00bba7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba7bc.md) → [`00bbaa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md) _ZN8firebase9messaging17NotifyListenerSetEPNS0_8ListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e390.md) · 呼出先 6件 [`00c5a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a870.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md) [`00c5b300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b300.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5e620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e620.md) · 呼出先 6件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md) [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbaa58",
      "incomplete_value": true,
      "site": "00bbaa58",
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
      "definition_site": "00bba7d4",
      "incomplete_value": true,
      "site": "00bba7d4",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbaad0",
      "incomplete_value": true,
      "site": "00bbaad0",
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
      "definition_site": "00bba84c",
      "incomplete_value": true,
      "site": "00bba84c",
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbaaa4",
      "incomplete_value": false,
      "site": "00bbaaa8",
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
            "const:12a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba820",
      "incomplete_value": false,
      "site": "00bba824",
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
            "const:1b5:8"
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
      "00bbaa54",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbaa60",
      "READ",
      [
        "storage",
        "01127450",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbaa84",
      "READ",
      [
        "storage",
        "01127428",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbaa54",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbaa60",
      "READ",
      [
        "storage",
        "011276d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbaa84",
      "READ",
      [
        "storage",
        "011276a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba7bc.md#insn-00bba824) · [`00bba7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba7bc.md#insn-00bba7d0) · [`00bba7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba7bc.md#insn-00bba7dc)
- 新版 [`00bbaaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaaa8) · [`00bbaa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaa54) · [`00bbaa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbaa40.md#insn-00bbaa60)

~~~diff
- 00bba824 ["INT_ADD", "register:40f0:8", ["const:bba824:8", "const:4:8"]]
- 00bba824 ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00bbaaa8 ["INT_ADD", "register:40f0:8", ["const:bbaaa8:8", "const:4:8"]]
+ 00bbaaa8 ["CALL", null, ["callee:00c5b3c0:8"]]
- 00bba824 bytes 43820294
+ 00bbaaa8 bytes 46820294
- 00bba7d0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:420:8"]]
- 00bba7d0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbaa54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6a0:8"]]
+ 00bbaa54 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba7d0 bytes 081142f9
+ 00bbaa54 bytes 085143f9
- 00bba7dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:450:8"]]
- 00bba7dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbaa60 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6d0:8"]]
+ 00bbaa60 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba7dc bytes 082942f9
+ 00bbaa60 bytes 086943f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81e5326d19c4867892b87460c768248d"></a>

### [`00bba8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba8a8.md) → [`00bbab2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md) _ZN8firebase9messaging17RequestPermissionEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5be40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be40.md) [`00c5be70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be70.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c100.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbab58",
      "incomplete_value": true,
      "site": "00bbab58",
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
      "definition_site": "00bba8d4",
      "incomplete_value": true,
      "site": "00bba8d4",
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
      "definition_site": "00bbabd8",
      "incomplete_value": false,
      "site": "00bbabdc",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bba954",
      "incomplete_value": false,
      "site": "00bba958",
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
            "const:993:8"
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
      "00bbab54",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbabd8",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbab54",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbabd8",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bba958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba8a8.md#insn-00bba958) · [`00bba8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba8a8.md#insn-00bba8d0) · [`00bba8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba8a8.md#insn-00bba8d8)
- 新版 [`00bbabdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md#insn-00bbabdc) · [`00bbab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md#insn-00bbab54) · [`00bbab5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbab2c.md#insn-00bbab5c)

~~~diff
- 00bba958 ["INT_ADD", "register:40f0:8", ["const:bba958:8", "const:4:8"]]
- 00bba958 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbabdc ["INT_ADD", "register:40f0:8", ["const:bbabdc:8", "const:4:8"]]
+ 00bbabdc ["CALL", null, ["callee:00c5c330:8"]]
- 00bba958 bytes d2850294
+ 00bbabdc bytes d5850294
- 00bba8d0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bba8d0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbab54 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbab54 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba8d0 bytes 291142f9
+ 00bbab54 bytes 295143f9
- 00bba8d8 ["INT_ADD", "register:40f0:8", ["const:bba8d8:8", "const:4:8"]]
- 00bba8d8 ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbab5c ["INT_ADD", "register:40f0:8", ["const:bbab5c:8", "const:4:8"]]
+ 00bbab5c ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bba8d8 bytes 8e8e0294
+ 00bbab5c bytes 918e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13eb4f4a5134bbd39b045bfc88c2268b"></a>

### [`00bba9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba9d0.md) → [`00bbac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md) _ZN8firebase9messaging27RequestPermissionLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5e650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e650.md) · 呼出先 8件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 1件 [`00c5e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8e0.md) · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbac70",
      "incomplete_value": true,
      "site": "00bbac70",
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
      "definition_site": "00bba9ec",
      "incomplete_value": true,
      "site": "00bba9ec",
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
      "definition_site": "00bbacc4",
      "incomplete_value": false,
      "site": "00bbacc8",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbaa40",
      "incomplete_value": false,
      "site": "00bbaa44",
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
            "const:993:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bba9ec"
      ],
      [
        "FALL_THROUGH",
        "00bbac70"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbac70",
      "incomplete_value": true,
      "site": "00bbaca4",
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
      "definition_site": "00bba9ec",
      "incomplete_value": true,
      "site": "00bbaa20",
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
      "00bbac68",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbacc4",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbac68",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbacc4",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbaa44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba9d0.md#insn-00bbaa44) · [`00bba9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba9d0.md#insn-00bba9e4) · [`00bba9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba9d0.md#insn-00bba9f0)
- 新版 [`00bbacc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbacc8) · [`00bbac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbac68) · [`00bbac74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbac54.md#insn-00bbac74)

~~~diff
- 00bbaa44 ["INT_ADD", "register:40f0:8", ["const:bbaa44:8", "const:4:8"]]
- 00bbaa44 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbacc8 ["INT_ADD", "register:40f0:8", ["const:bbacc8:8", "const:4:8"]]
+ 00bbacc8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbaa44 bytes 97850294
+ 00bbacc8 bytes 9a850294
- 00bba9e4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bba9e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbac68 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbac68 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bba9e4 bytes 291142f9
+ 00bbac68 bytes 295143f9
- 00bba9f0 ["INT_ADD", "register:40f0:8", ["const:bba9f0:8", "const:4:8"]]
- 00bba9f0 ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbac74 ["INT_ADD", "register:40f0:8", ["const:bbac74:8", "const:4:8"]]
+ 00bbac74 ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bba9f0 bytes 488e0294
+ 00bbac74 bytes 4b8e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-580d639965727ebf0d1b8a4b2f4ffbc9"></a>

### [`00bbaaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md) → [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) _ZN8firebase9messaging15ProcessMessagesEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e640.md) · 呼出先 41件 [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00bbe1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e4.md) [`00bbe1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md)
- 新版 呼出元 1件 [`00c5e8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8d0.md) · 呼出先 41件 [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00bbe468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe468.md) [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 97.71% / 新版 97.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 5件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbadb4",
      "incomplete_value": true,
      "site": "00bbadb4",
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
            "const:6c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbab30",
      "incomplete_value": true,
      "site": "00bbab30",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbad68",
      "incomplete_value": true,
      "site": "00bbad68",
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
      "definition_site": "00bbaae4",
      "incomplete_value": true,
      "site": "00bbaae4",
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
      "definition_site": "00bbadc0",
      "incomplete_value": true,
      "site": "00bbadc0",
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
      "definition_site": "00bbab3c",
      "incomplete_value": true,
      "site": "00bbab3c",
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
      "00bbad54",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ],
    [
      "00bbad64",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbad80",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbad54",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ],
    [
      "00bbad64",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbad80",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbaad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md#insn-00bbaad8) · [`00bbab00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md#insn-00bbab00) · [`00bbab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md#insn-00bbab30)
- 新版 [`00bbad5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbad5c) · [`00bbad84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbad84) · [`00bbadb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md#insn-00bbadb4)

~~~diff
- 00bbaad8 ["INT_ADD", "register:40f0:8", ["const:bbaad8:8", "const:4:8"]]
- 00bbaad8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbad5c ["INT_ADD", "register:40f0:8", ["const:bbad5c:8", "const:4:8"]]
+ 00bbad5c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbaad8 bytes f2830294
+ 00bbad5c bytes f5830294
- 00bbab00 ["INT_ADD", "register:40f0:8", ["const:bbab00:8", "const:4:8"]]
- 00bbab00 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bbad84 ["INT_ADD", "register:40f0:8", ["const:bbad84:8", "const:4:8"]]
+ 00bbad84 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bbab00 bytes ec830294
+ 00bbad84 bytes ef830294
- 00bbab30 ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00bbab30 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:448:8"]]
- 00bbab30 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbadb4 ["COPY", "tmp:0:4", ["register:4040:4"]]
+ 00bbadb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:6c8:8"]]
+ 00bbadb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbab30 bytes a8221139
+ 00bbadb4 bytes a8221b39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f043e8d0ae982a61404e97072d96fa8"></a>

### [`00bbb6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md) → [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) _ZN8firebase9messaging10InitializeERKNS_3AppEPNS0_8ListenerERKNS0_16MessagingOptionsE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5e630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e630.md) · 呼出先 33件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00bbbbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md) [`00bbbc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbc9c.md)
- 新版 呼出元 1件 [`00c5e8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8c0.md) · 呼出先 33件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) [`00bbbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 84.39% / 新版 84.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 23件, `store_destination` 16件

アドレスに依存する影響 `branch_value` 3件, `call_argument_candidate` 2件, `store_condition` 2件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbba10",
      "incomplete_value": true,
      "site": "00bbba10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbb78c",
      "incomplete_value": true,
      "site": "00bbb78c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:368:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbba68",
      "incomplete_value": true,
      "site": "00bbba68",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbb7e4",
      "incomplete_value": true,
      "site": "00bbb7e4",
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
            "const:3d8:8"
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
      "definition_site": "00bbbaa4",
      "incomplete_value": true,
      "site": "00bbbaa4",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbb820",
      "incomplete_value": true,
      "site": "00bbb820",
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
            "const:420:8"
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
      "00bbb98c",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbb998",
      "PARAM",
      [
        "storage",
        "002a3c27",
        null,
        "string"
      ]
    ],
    [
      "00bbb9e8",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbb98c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbb998",
      "PARAM",
      [
        "storage",
        "002a3b9c",
        null,
        "string"
      ]
    ],
    [
      "00bbb9e8",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbb718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md#insn-00bbb718) · [`00bbb784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md#insn-00bbb784) · [`00bbb78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md#insn-00bbb78c)
- 新版 [`00bbb99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbb99c) · [`00bbba08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbba08) · [`00bbba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md#insn-00bbba10)

~~~diff
- 00bbb718 ["INT_ADD", "register:40f0:8", ["const:bbb718:8", "const:4:8"]]
- 00bbb718 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbb99c ["INT_ADD", "register:40f0:8", ["const:bbb99c:8", "const:4:8"]]
+ 00bbb99c ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbb718 bytes 8a810294
+ 00bbb99c bytes 8d810294
- 00bbb784 ["INT_ADD", "register:40f0:8", ["const:bbb784:8", "const:4:8"]]
- 00bbb784 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bbba08 ["INT_ADD", "register:40f0:8", ["const:bbba08:8", "const:4:8"]]
+ 00bbba08 ["CALL", null, ["callee:00c5c240:8"]]
- 00bbb784 bytes 0b820294
+ 00bbba08 bytes 0e820294
- 00bbb78c ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:368:8"]]
- 00bbb78c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bbba10 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:5e8:8"]]
+ 00bbba10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bbb78c bytes 00b701f9
+ 00bbba10 bytes 00f702f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a692847e6be7e0c26318c3927632463"></a>

### [`00bbbbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md) → [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) FUN_00bbbe64

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bbb6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md) [`00bbc0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc0e8.md) · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 2件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) [`00bbc36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md) · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.23% / 新版 87.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 4件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbbea0",
      "incomplete_value": true,
      "site": "00bbbea0",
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
            "const:5f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbc1c",
      "incomplete_value": true,
      "site": "00bbbc1c",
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
            "const:370:8"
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
      "definition_site": "00bbbec0",
      "incomplete_value": true,
      "site": "00bbbec0",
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
            "const:5e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbc3c",
      "incomplete_value": true,
      "site": "00bbbc3c",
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
            "const:368:8"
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
      "definition_site": "00bbbeec",
      "incomplete_value": true,
      "site": "00bbbeec",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbc68",
      "incomplete_value": true,
      "site": "00bbbc68",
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
            "const:3e0:8"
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
      "00bbbe78",
      "READ",
      [
        "storage",
        "01127368",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbbe88",
      "READ",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbbea0",
      "WRITE",
      [
        "storage",
        "01127370",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbbe78",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbbe88",
      "READ",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbbea0",
      "WRITE",
      [
        "storage",
        "011275f0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md#insn-00bbbc1c) · [`00bbbc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md#insn-00bbbc38) · [`00bbbc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md#insn-00bbbc3c)
- 新版 [`00bbbea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbea0) · [`00bbbebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbebc) · [`00bbbec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md#insn-00bbbec0)

~~~diff
- 00bbbc1c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bbbc1c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bbbc1c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:370:8"]]
- 00bbbc1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bbbea0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bbbea0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bbbea0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:5f0:8"]]
+ 00bbbea0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bbbc1c bytes bfc20d39
+ 00bbbea0 bytes bfc21739
- 00bbbc38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bbbc38 ["INT_ADD", "register:40f0:8", ["const:bbbc38:8", "const:4:8"]]
- 00bbbc38 ["CALLIND", null, ["register:0:8"]]
+ 00bbbebc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bbbebc ["INT_ADD", "register:40f0:8", ["const:bbbebc:8", "const:4:8"]]
+ 00bbbebc ["CALLIND", null, ["register:0:8"]]
- 00bbbc38 bytes 00013fd6
+ 00bbbebc bytes 00013fd6
- 00bbbc3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:368:8"]]
- 00bbbc3c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bbbc3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bbbec0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e8:8"]]
+ 00bbbec0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bbbec0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bbbc3c bytes 9fb601f9
+ 00bbbec0 bytes 9ff602f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-764a891f41ebce35c578905308409707"></a>

### [`00bbbc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbc9c.md) → [`00bbbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md) FUN_00bbbf20

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bbb6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md) · 呼出先 11件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) · 呼出先 11件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbbf60",
      "incomplete_value": true,
      "site": "00bbbf60",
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
      "definition_site": "00bbbcdc",
      "incomplete_value": true,
      "site": "00bbbcdc",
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
      "definition_site": "00bbbf4c",
      "incomplete_value": false,
      "site": "00bbbf54",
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
            "const:598:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbcc8",
      "incomplete_value": false,
      "site": "00bbbcd0",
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
            "const:318:8"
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
      "definition_site": "00bbbf78",
      "incomplete_value": false,
      "site": "00bbbf7c",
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
            "const:598:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbcf4",
      "incomplete_value": false,
      "site": "00bbbcf8",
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
            "const:318:8"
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
      "00bbbf4c",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ],
    [
      "00bbbf5c",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbbf78",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbbf4c",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ],
    [
      "00bbbf5c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbbf78",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbc9c.md#insn-00bbbcd0) · [`00bbbcf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbc9c.md#insn-00bbbcf8) · [`00bbbcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbc9c.md#insn-00bbbcc8)
- 新版 [`00bbbf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbbf54) · [`00bbbf7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbbf7c) · [`00bbbf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbf20.md#insn-00bbbf4c)

~~~diff
- 00bbbcd0 ["INT_ADD", "register:40f0:8", ["const:bbbcd0:8", "const:4:8"]]
- 00bbbcd0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbbf54 ["INT_ADD", "register:40f0:8", ["const:bbbf54:8", "const:4:8"]]
+ 00bbbf54 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbbcd0 bytes 747f0294
+ 00bbbf54 bytes 777f0294
- 00bbbcf8 ["INT_ADD", "register:40f0:8", ["const:bbbcf8:8", "const:4:8"]]
- 00bbbcf8 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bbbf7c ["INT_ADD", "register:40f0:8", ["const:bbbf7c:8", "const:4:8"]]
+ 00bbbf7c ["CALL", null, ["callee:00c5bd40:8"]]
- 00bbbcf8 bytes 6e7f0294
+ 00bbbf7c bytes 717f0294
- 00bbbcc8 ["COPY", "tmp:0:8", ["const:318:8"]]
- 00bbbcc8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bbbcc8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bbbcc8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bbbf4c ["COPY", "tmp:0:8", ["const:598:8"]]
+ 00bbbf4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbbf4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bbbf4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bbbcc8 bytes 00600c91
+ 00bbbf4c bytes 00601691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e40934d1f1b6c969cede0b264eb7d7cd"></a>

### [`00bbbe34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbe34.md) → [`00bbc0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md) _ZN8firebase9messaging33SetTokenRegistrationOnInitEnabledEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5bb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb80.md) · 呼出先 6件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00bbbfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md)
- 新版 呼出元 1件 [`00c5be10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be10.md) · 呼出先 6件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 4件, `call_argument_candidate` 9件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbc1b4",
      "incomplete_value": false,
      "site": "00bbc1b4",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbf30",
      "incomplete_value": false,
      "site": "00bbbf30",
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
            "const:4c0:8"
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
      "definition_site": "00bbc0d8",
      "incomplete_value": true,
      "site": "00bbc0d8",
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
      "definition_site": "00bbbe54",
      "incomplete_value": true,
      "site": "00bbbe54",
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
      "definition_site": "00bbc0ec",
      "incomplete_value": true,
      "site": "00bbc0ec",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbe68",
      "incomplete_value": true,
      "site": "00bbbe68",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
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
      "00bbc0d0",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc0e4",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc0f4",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbc0d0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc0e4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc0f4",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbe74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbe34.md#insn-00bbbe74) · [`00bbbe80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbe34.md#insn-00bbbe80) · [`00bbbea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbe34.md#insn-00bbbea8)
- 新版 [`00bbc0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc0f8) · [`00bbc104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc104) · [`00bbc12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md#insn-00bbc12c)

~~~diff
- 00bbbe74 ["INT_ADD", "register:40f0:8", ["const:bbbe74:8", "const:4:8"]]
- 00bbbe74 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbc0f8 ["INT_ADD", "register:40f0:8", ["const:bbc0f8:8", "const:4:8"]]
+ 00bbc0f8 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbbe74 bytes b37f0294
+ 00bbc0f8 bytes b67f0294
- 00bbbe80 ["INT_ADD", "register:40f0:8", ["const:bbbe80:8", "const:4:8"]]
- 00bbbe80 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbc104 ["INT_ADD", "register:40f0:8", ["const:bbc104:8", "const:4:8"]]
+ 00bbc104 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbbe80 bytes 88800294
+ 00bbc104 bytes 8b800294
- 00bbbea8 ["INT_ADD", "register:40f0:8", ["const:bbbea8:8", "const:4:8"]]
- 00bbbea8 ["CALL", null, ["callee:00497db8:8"]]
+ 00bbc12c ["INT_ADD", "register:40f0:8", ["const:bbc12c:8", "const:4:8"]]
+ 00bbc12c ["CALL", null, ["callee:00497db8:8"]]
- 00bbbea8 bytes c06fe397
+ 00bbc12c bytes 236fe397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaeda7561fb63dd20323840fb0ade450"></a>

### [`00bbbf74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbf74.md) → [`00bbc1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md) _ZN8firebase9messaging32IsTokenRegistrationOnInitEnabledEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 74.07% / 新版 74.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbc20c",
      "incomplete_value": true,
      "site": "00bbc20c",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbf88",
      "incomplete_value": true,
      "site": "00bbbf88",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bbc22c",
      "incomplete_value": true,
      "site": "00bbc22c",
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
      "definition_site": "00bbbfa8",
      "incomplete_value": true,
      "site": "00bbbfa8",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbc214",
      "incomplete_value": false,
      "site": "00bbc218",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbbf90",
      "incomplete_value": false,
      "site": "00bbbf94",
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
            "const:993:8"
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
      "00bbc208",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc214",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ],
    [
      "00bbc220",
      "PARAM",
      [
        "storage",
        "002b07f2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbc208",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc214",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ],
    [
      "00bbc220",
      "PARAM",
      [
        "storage",
        "002b0767",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbbf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbf74.md#insn-00bbbf94) · [`00bbbfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbf74.md#insn-00bbbfa0) · [`00bbbfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbf74.md#insn-00bbbfc0)
- 新版 [`00bbc218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc218) · [`00bbc224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc224) · [`00bbc244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc1f8.md#insn-00bbc244)

~~~diff
- 00bbbf94 ["INT_ADD", "register:40f0:8", ["const:bbbf94:8", "const:4:8"]]
- 00bbbf94 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbc218 ["INT_ADD", "register:40f0:8", ["const:bbc218:8", "const:4:8"]]
+ 00bbc218 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbbf94 bytes 6b7f0294
+ 00bbc218 bytes 6e7f0294
- 00bbbfa0 ["INT_ADD", "register:40f0:8", ["const:bbbfa0:8", "const:4:8"]]
- 00bbbfa0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbc224 ["INT_ADD", "register:40f0:8", ["const:bbc224:8", "const:4:8"]]
+ 00bbc224 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbbfa0 bytes 40800294
+ 00bbc224 bytes 43800294
- 00bbbfc0 ["INT_ADD", "register:40f0:8", ["const:bbbfc0:8", "const:4:8"]]
- 00bbbfc0 ["CALL", null, ["callee:00497db8:8"]]
+ 00bbc244 ["INT_ADD", "register:40f0:8", ["const:bbc244:8", "const:4:8"]]
+ 00bbc244 ["CALL", null, ["callee:00497db8:8"]]
- 00bbbfc0 bytes 7a6fe397
+ 00bbc244 bytes dd6ee397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02b4140a6ec81ff6f3fb13540cc9dcfa"></a>

### [`00bbbfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md) → [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) FUN_00bbc264

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00bbb6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbb6b8.md) [`00bbbe34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbe34.md) · 呼出先 11件 [`0087c3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087c/0087c3c0.md) [`00bbe404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe404.md) [`00bbe41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe41c.md) [`00bbe428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00bbb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbb93c.md) [`00bbc0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc0b8.md) · 呼出先 11件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00bbe688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe688.md) [`00bbe6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6a0.md) [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.74% / 新版 90.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00bbc2b4",
      "incomplete_value": false,
      "site": "00bbc2b4",
      "value": [
        "leaf",
        "const:bbe6ac:8"
      ]
    },
    "old": {
      "definition_site": "00bbc030",
      "incomplete_value": false,
      "site": "00bbc030",
      "value": [
        "leaf",
        "const:bbe428:8"
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbc288",
      "incomplete_value": true,
      "site": "00bbc288",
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
      "definition_site": "00bbc004",
      "incomplete_value": true,
      "site": "00bbc004",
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
      "definition_site": "00bbc2d4",
      "incomplete_value": true,
      "site": "00bbc2e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc050",
      "incomplete_value": true,
      "site": "00bbc064",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9b0:8"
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
      "00bbc284",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc2b4",
      "DATA",
      [
        "storage",
        "00bbe428",
        null,
        null
      ]
    ],
    [
      "00bbc2d4",
      "READ",
      [
        "storage",
        "00c9c9b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bbc284",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc2b4",
      "DATA",
      [
        "storage",
        "00bbe6ac",
        null,
        null
      ]
    ],
    [
      "00bbc2d4",
      "READ",
      [
        "storage",
        "00c9cc40",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md#insn-00bbc064) · [`00bbc084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md#insn-00bbc084) · [`00bbc090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md#insn-00bbc090)
- 新版 [`00bbc2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc2e8) · [`00bbc308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc308) · [`00bbc314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md#insn-00bbc314)

~~~diff
- 00bbc064 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bbc064 ["INT_ADD", "register:40f0:8", ["const:bbc064:8", "const:4:8"]]
- 00bbc064 ["CALLIND", null, ["register:0:8"]]
+ 00bbc2e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bbc2e8 ["INT_ADD", "register:40f0:8", ["const:bbc2e8:8", "const:4:8"]]
+ 00bbc2e8 ["CALLIND", null, ["register:0:8"]]
- 00bbc064 bytes 20013fd6
+ 00bbc2e8 bytes 20013fd6
- 00bbc084 ["INT_ADD", "register:40f0:8", ["const:bbc084:8", "const:4:8"]]
- 00bbc084 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbc308 ["INT_ADD", "register:40f0:8", ["const:bbc308:8", "const:4:8"]]
+ 00bbc308 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbc084 bytes 2f7f0294
+ 00bbc308 bytes 327f0294
- 00bbc090 ["INT_ADD", "register:40f0:8", ["const:bbc090:8", "const:4:8"]]
- 00bbc090 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbc314 ["INT_ADD", "register:40f0:8", ["const:bbc314:8", "const:4:8"]]
+ 00bbc314 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbc090 bytes 04800294
+ 00bbc314 bytes 07800294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebaf7dfb4b72e88891ca22fd00dc6c13"></a>

### [`00bbc0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc0e8.md) → [`00bbc36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md) _ZN8firebase9messaging9TerminateEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5e4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4e0.md) · 呼出先 23件 [`00bbbbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbbe0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a870.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md)
- 新版 呼出元 1件 [`00c5e770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e770.md) · 呼出先 23件 [`00bbbe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbb/00bbbe64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 5件, `call_argument_candidate` 7件, `store_destination` 9件

アドレスに依存する影響 `branch_value` 3件, `call_argument_candidate` 2件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbc3bc",
      "incomplete_value": true,
      "site": "00bbc3bc",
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
            "const:6a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc138",
      "incomplete_value": true,
      "site": "00bbc138",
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
            "const:420:8"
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
      "definition_site": "00bbc4d8",
      "incomplete_value": true,
      "site": "00bbc4d8",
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
            "const:6b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc254",
      "incomplete_value": true,
      "site": "00bbc254",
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
            "const:430:8"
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
      "definition_site": "00bbc4f8",
      "incomplete_value": true,
      "site": "00bbc4f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc274",
      "incomplete_value": true,
      "site": "00bbc274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40c0:8"
          ],
          [
            "leaf",
            "const:418:8"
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
      "00bbc388",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc394",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc3b4",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbc388",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc394",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc3b4",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc0e8.md#insn-00bbc114) · [`00bbc134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc0e8.md#insn-00bbc134) · [`00bbc138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc0e8.md#insn-00bbc138)
- 新版 [`00bbc398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc398) · [`00bbc3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc3b8) · [`00bbc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc36c.md#insn-00bbc3bc)

~~~diff
- 00bbc114 ["INT_ADD", "register:40f0:8", ["const:bbc114:8", "const:4:8"]]
- 00bbc114 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbc398 ["INT_ADD", "register:40f0:8", ["const:bbc398:8", "const:4:8"]]
+ 00bbc398 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbc114 bytes 03800294
+ 00bbc398 bytes 06800294
- 00bbc134 ["INT_ADD", "register:40f0:8", ["const:bbc134:8", "const:4:8"]]
- 00bbc134 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbc3b8 ["INT_ADD", "register:40f0:8", ["const:bbc3b8:8", "const:4:8"]]
+ 00bbc3b8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbc134 bytes 5b7e0294
+ 00bbc3b8 bytes 5e7e0294
- 00bbc138 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:420:8"]]
- 00bbc138 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bbc138 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bbc3bc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:6a0:8"]]
+ 00bbc3bc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bbc3bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bbc138 bytes bf1202f9
+ 00bbc3bc bytes bf5203f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67fca65fd5bc89e29ccdef10c67c743a"></a>

### [`00bbc45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc45c.md) → [`00bbc6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md) _ZN8firebase9messaging9SubscribeEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 18件 [`00bbc72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbc714",
      "incomplete_value": true,
      "site": "00bbc714",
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
      "definition_site": "00bbc490",
      "incomplete_value": true,
      "site": "00bbc490",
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
      "definition_site": "00bbc800",
      "incomplete_value": true,
      "site": "00bbc800",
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
      "definition_site": "00bbc57c",
      "incomplete_value": true,
      "site": "00bbc57c",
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbc724",
      "incomplete_value": true,
      "site": "00bbc728",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc4a0",
      "incomplete_value": true,
      "site": "00bbc4a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:430:8"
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
      "00bbc710",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc71c",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc760",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbc710",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc71c",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbc760",
      "READ",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc45c.md#insn-00bbc4a4) · [`00bbc500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc45c.md#insn-00bbc500) · [`00bbc50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc45c.md#insn-00bbc50c)
- 新版 [`00bbc728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc728) · [`00bbc784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc784) · [`00bbc790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md#insn-00bbc790)

~~~diff
- 00bbc4a4 ["INT_ADD", "register:40f0:8", ["const:bbc4a4:8", "const:4:8"]]
- 00bbc4a4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbc728 ["INT_ADD", "register:40f0:8", ["const:bbc728:8", "const:4:8"]]
+ 00bbc728 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbc4a4 bytes 7f7d0294
+ 00bbc728 bytes 827d0294
- 00bbc500 ["INT_ADD", "register:40f0:8", ["const:bbc500:8", "const:4:8"]]
- 00bbc500 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbc784 ["INT_ADD", "register:40f0:8", ["const:bbc784:8", "const:4:8"]]
+ 00bbc784 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbc500 bytes 107e0294
+ 00bbc784 bytes 137e0294
- 00bbc50c ["INT_ADD", "register:40f0:8", ["const:bbc50c:8", "const:4:8"]]
- 00bbc50c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbc790 ["INT_ADD", "register:40f0:8", ["const:bbc790:8", "const:4:8"]]
+ 00bbc790 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbc50c bytes e57e0294
+ 00bbc790 bytes e87e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19bad4658997a49002dcdd87e746789f"></a>

### [`00bbc72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md) → [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) FUN_00bbc9b0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bbc45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc45c.md) [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bbe4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00bbc6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc6e0.md) [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.40% / 新版 96.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbc9dc",
      "incomplete_value": true,
      "site": "00bbc9e8",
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
            "const:3b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc758",
      "incomplete_value": true,
      "site": "00bbc764",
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
            "const:442:8"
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
      "definition_site": "00bbc9f0",
      "incomplete_value": true,
      "site": "00bbc9f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00bbc76c",
      "incomplete_value": true,
      "site": "00bbc770",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:420:8"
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
      "definition_site": "00bbca14",
      "incomplete_value": true,
      "site": "00bbca28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc790",
      "incomplete_value": true,
      "site": "00bbc7a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:458:8"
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
      "00bbc9dc",
      "PARAM",
      [
        "storage",
        "002ae442",
        null,
        "string"
      ]
    ],
    [
      "00bbc9f0",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbca14",
      "READ",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbc9dc",
      "PARAM",
      [
        "storage",
        "002ae3b7",
        null,
        "string"
      ]
    ],
    [
      "00bbc9f0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbca14",
      "READ",
      [
        "storage",
        "011276d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md#insn-00bbc764) · [`00bbc770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md#insn-00bbc770) · [`00bbc7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md#insn-00bbc7a4)
- 新版 [`00bbc9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbc9e8) · [`00bbc9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbc9f4) · [`00bbca28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md#insn-00bbca28)

~~~diff
- 00bbc764 ["INT_ADD", "register:40f0:8", ["const:bbc764:8", "const:4:8"]]
- 00bbc764 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bbc9e8 ["INT_ADD", "register:40f0:8", ["const:bbc9e8:8", "const:4:8"]]
+ 00bbc9e8 ["CALL", null, ["callee:00c5c460:8"]]
- 00bbc764 bytes 9b7e0294
+ 00bbc9e8 bytes 9e7e0294
- 00bbc770 ["INT_ADD", "register:40f0:8", ["const:bbc770:8", "const:4:8"]]
- 00bbc770 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbc9f4 ["INT_ADD", "register:40f0:8", ["const:bbc9f4:8", "const:4:8"]]
+ 00bbc9f4 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbc770 bytes 6c7e0294
+ 00bbc9f4 bytes 6f7e0294
- 00bbc7a4 ["INT_ADD", "register:40f0:8", ["const:bbc7a4:8", "const:4:8"]]
- 00bbc7a4 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bbca28 ["INT_ADD", "register:40f0:8", ["const:bbca28:8", "const:4:8"]]
+ 00bbca28 ["CALL", null, ["callee:00497ba4:8"]]
- 00bbc7a4 bytes fc6ce397
+ 00bbca28 bytes 5f6ce397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3689bfe54cd933fb3c7213ab63cedb6"></a>

### [`00bbc928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc928.md) → [`00bbcbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md) _ZN8firebase9messaging19SubscribeLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbcbc8",
      "incomplete_value": true,
      "site": "00bbcbc8",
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
      "definition_site": "00bbc944",
      "incomplete_value": true,
      "site": "00bbc944",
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
      "definition_site": "00bbcc1c",
      "incomplete_value": false,
      "site": "00bbcc20",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbc998",
      "incomplete_value": false,
      "site": "00bbc99c",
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
            "const:993:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bbc944"
      ],
      [
        "FALL_THROUGH",
        "00bbcbc8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbcbc8",
      "incomplete_value": true,
      "site": "00bbcbfc",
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
      "definition_site": "00bbc944",
      "incomplete_value": true,
      "site": "00bbc978",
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
      "00bbcbc0",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcc1c",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbcbc0",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcc1c",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbc99c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc928.md#insn-00bbc99c) · [`00bbc93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc928.md#insn-00bbc93c) · [`00bbc948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc928.md#insn-00bbc948)
- 新版 [`00bbcc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcc20) · [`00bbcbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcbc0) · [`00bbcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcbac.md#insn-00bbcbcc)

~~~diff
- 00bbc99c ["INT_ADD", "register:40f0:8", ["const:bbc99c:8", "const:4:8"]]
- 00bbc99c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbcc20 ["INT_ADD", "register:40f0:8", ["const:bbcc20:8", "const:4:8"]]
+ 00bbcc20 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbc99c bytes c17d0294
+ 00bbcc20 bytes c47d0294
- 00bbc93c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bbc93c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbcbc0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbcbc0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbc93c bytes 291142f9
+ 00bbcbc0 bytes 295143f9
- 00bbc948 ["INT_ADD", "register:40f0:8", ["const:bbc948:8", "const:4:8"]]
- 00bbc948 ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbcbcc ["INT_ADD", "register:40f0:8", ["const:bbcbcc:8", "const:4:8"]]
+ 00bbcbcc ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bbc948 bytes 72860294
+ 00bbcbcc bytes 75860294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb92f13c92e4bf02fadcf76d75e530ec"></a>

### [`00bbca00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbca00.md) → [`00bbcc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md) _ZN8firebase9messaging11UnsubscribeEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 18件 [`00bbccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbccb8",
      "incomplete_value": true,
      "site": "00bbccb8",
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
      "definition_site": "00bbca34",
      "incomplete_value": true,
      "site": "00bbca34",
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
      "definition_site": "00bbcda4",
      "incomplete_value": true,
      "site": "00bbcda4",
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
      "definition_site": "00bbcb20",
      "incomplete_value": true,
      "site": "00bbcb20",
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbccc8",
      "incomplete_value": true,
      "site": "00bbcccc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbca44",
      "incomplete_value": true,
      "site": "00bbca48",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:430:8"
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
      "00bbccb4",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbccc0",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcd04",
      "READ",
      [
        "storage",
        "011274c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbccb4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbccc0",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcd04",
      "READ",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbca48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbca00.md#insn-00bbca48) · [`00bbcaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbca00.md#insn-00bbcaa4) · [`00bbcab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbca00.md#insn-00bbcab0)
- 新版 [`00bbcccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbcccc) · [`00bbcd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbcd28) · [`00bbcd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md#insn-00bbcd34)

~~~diff
- 00bbca48 ["INT_ADD", "register:40f0:8", ["const:bbca48:8", "const:4:8"]]
- 00bbca48 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbcccc ["INT_ADD", "register:40f0:8", ["const:bbcccc:8", "const:4:8"]]
+ 00bbcccc ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbca48 bytes 167c0294
+ 00bbcccc bytes 197c0294
- 00bbcaa4 ["INT_ADD", "register:40f0:8", ["const:bbcaa4:8", "const:4:8"]]
- 00bbcaa4 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbcd28 ["INT_ADD", "register:40f0:8", ["const:bbcd28:8", "const:4:8"]]
+ 00bbcd28 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbcaa4 bytes a77c0294
+ 00bbcd28 bytes aa7c0294
- 00bbcab0 ["INT_ADD", "register:40f0:8", ["const:bbcab0:8", "const:4:8"]]
- 00bbcab0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbcd34 ["INT_ADD", "register:40f0:8", ["const:bbcd34:8", "const:4:8"]]
+ 00bbcd34 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbcab0 bytes 7c7d0294
+ 00bbcd34 bytes 7f7d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50b00fb28344ca2062a4efee2be8073f"></a>

### [`00bbccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md) → [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) FUN_00bbcf54

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bbca00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbca00.md) [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) · 呼出先 14件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bbe4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00bbcc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcc84.md) [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) · 呼出先 14件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.30% / 新版 97.30%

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
      "definition_site": "00bbcf94",
      "incomplete_value": true,
      "site": "00bbcf98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00bbcd10",
      "incomplete_value": true,
      "site": "00bbcd14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:420:8"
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
      "definition_site": "00bbd09c",
      "incomplete_value": false,
      "site": "00bbd0b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:bbe000:8"
          ],
          [
            "leaf",
            "const:774:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbce18",
      "incomplete_value": false,
      "site": "00bbce2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:bbe000:8"
          ],
          [
            "leaf",
            "const:4f0:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbcf94",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcfb8",
      "READ",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcfbc",
      "READ",
      [
        "storage",
        "01127390",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbcf94",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcfb8",
      "READ",
      [
        "storage",
        "011276d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbcfbc",
      "READ",
      [
        "storage",
        "01127610",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcd14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md#insn-00bbcd14) · [`00bbce2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md#insn-00bbce2c) · [`00bbcd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md#insn-00bbcd08)
- 新版 [`00bbcf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbcf98) · [`00bbd0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbd0b0) · [`00bbcf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md#insn-00bbcf8c)

~~~diff
- 00bbcd14 ["INT_ADD", "register:40f0:8", ["const:bbcd14:8", "const:4:8"]]
- 00bbcd14 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbcf98 ["INT_ADD", "register:40f0:8", ["const:bbcf98:8", "const:4:8"]]
+ 00bbcf98 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbcd14 bytes 037d0294
+ 00bbcf98 bytes 067d0294
- 00bbce2c ["INT_ADD", "register:40f0:8", ["const:bbce2c:8", "const:4:8"]]
- 00bbce2c ["CALL", null, ["callee:00c5c270:8"]]
+ 00bbd0b0 ["INT_ADD", "register:40f0:8", ["const:bbd0b0:8", "const:4:8"]]
+ 00bbd0b0 ["CALL", null, ["callee:00c5c270:8"]]
- 00bbce2c bytes 6d7c0294
+ 00bbd0b0 bytes 707c0294
- 00bbcd08 ["INT_ADD", "register:40f0:8", ["const:bbcd08:8", "const:4:8"]]
- 00bbcd08 ["CALL", null, ["callee:00c5c460:8"]]
+ 00bbcf8c ["INT_ADD", "register:40f0:8", ["const:bbcf8c:8", "const:4:8"]]
+ 00bbcf8c ["CALL", null, ["callee:00c5c460:8"]]
- 00bbcd08 bytes 327d0294
+ 00bbcf8c bytes 357d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eb7a4005eb2deb2dcaa3efbd0497ad6"></a>

### [`00bbcecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcecc.md) → [`00bbd150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md) _ZN8firebase9messaging21UnsubscribeLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd16c",
      "incomplete_value": true,
      "site": "00bbd16c",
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
      "definition_site": "00bbcee8",
      "incomplete_value": true,
      "site": "00bbcee8",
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
      "definition_site": "00bbd1c0",
      "incomplete_value": false,
      "site": "00bbd1c4",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcf3c",
      "incomplete_value": false,
      "site": "00bbcf40",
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
            "const:993:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bbcee8"
      ],
      [
        "FALL_THROUGH",
        "00bbd16c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbd16c",
      "incomplete_value": true,
      "site": "00bbd1a0",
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
      "definition_site": "00bbcee8",
      "incomplete_value": true,
      "site": "00bbcf1c",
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
      "00bbd164",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd1c0",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbd164",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd1c0",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcecc.md#insn-00bbcf40) · [`00bbcee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcecc.md#insn-00bbcee0) · [`00bbceec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcecc.md#insn-00bbceec)
- 新版 [`00bbd1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd1c4) · [`00bbd164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd164) · [`00bbd170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd150.md#insn-00bbd170)

~~~diff
- 00bbcf40 ["INT_ADD", "register:40f0:8", ["const:bbcf40:8", "const:4:8"]]
- 00bbcf40 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbd1c4 ["INT_ADD", "register:40f0:8", ["const:bbd1c4:8", "const:4:8"]]
+ 00bbd1c4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbcf40 bytes 587c0294
+ 00bbd1c4 bytes 5b7c0294
- 00bbcee0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bbcee0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbd164 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbd164 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbcee0 bytes 291142f9
+ 00bbd164 bytes 295143f9
- 00bbceec ["INT_ADD", "register:40f0:8", ["const:bbceec:8", "const:4:8"]]
- 00bbceec ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbd170 ["INT_ADD", "register:40f0:8", ["const:bbd170:8", "const:4:8"]]
+ 00bbd170 ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bbceec bytes 09850294
+ 00bbd170 bytes 0c850294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c06a25d58cc42500cc6419194959ea3a"></a>

### [`00bbcfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcfa4.md) → [`00bbd228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md) _ZN8firebase9messaging38DeliveryMetricsExportToBigQueryEnabledEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd238",
      "incomplete_value": true,
      "site": "00bbd238",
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
      "definition_site": "00bbcfb4",
      "incomplete_value": true,
      "site": "00bbcfb4",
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
      "definition_site": "00bbd248",
      "incomplete_value": true,
      "site": "00bbd250",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:6d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcfc4",
      "incomplete_value": true,
      "site": "00bbcfcc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:458:8"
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
      "definition_site": "00bbd24c",
      "incomplete_value": true,
      "site": "00bbd250",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:620:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbcfc8",
      "incomplete_value": true,
      "site": "00bbcfcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3a0:8"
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
      "00bbd234",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd248",
      "READ",
      [
        "storage",
        "01127458",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd24c",
      "READ",
      [
        "storage",
        "011273a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbd234",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd248",
      "READ",
      [
        "storage",
        "011276d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd24c",
      "READ",
      [
        "storage",
        "01127620",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbcfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcfa4.md#insn-00bbcfcc) · [`00bbcfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcfa4.md#insn-00bbcfb0) · [`00bbcfb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbcfa4.md#insn-00bbcfb8)
- 新版 [`00bbd250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd250) · [`00bbd234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd234) · [`00bbd23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd228.md#insn-00bbd23c)

~~~diff
- 00bbcfcc ["INT_ADD", "register:40f0:8", ["const:bbcfcc:8", "const:4:8"]]
- 00bbcfcc ["CALL", null, ["callee:00497db8:8"]]
+ 00bbd250 ["INT_ADD", "register:40f0:8", ["const:bbd250:8", "const:4:8"]]
+ 00bbd250 ["CALL", null, ["callee:00497db8:8"]]
- 00bbcfcc bytes 776be397
+ 00bbd250 bytes da6ae397
- 00bbcfb0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:420:8"]]
- 00bbcfb0 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbd234 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6a0:8"]]
+ 00bbd234 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbcfb0 bytes 001142f9
+ 00bbd234 bytes 005143f9
- 00bbcfb8 ["INT_ADD", "register:40f0:8", ["const:bbcfb8:8", "const:4:8"]]
- 00bbcfb8 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbd23c ["INT_ADD", "register:40f0:8", ["const:bbd23c:8", "const:4:8"]]
+ 00bbd23c ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbcfb8 bytes 5a7c0294
+ 00bbd23c bytes 5d7c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a65b935e3d904695b5e8e6e179fd905"></a>

### [`00bbd064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd064.md) → [`00bbd2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md) _ZN8firebase9messaging27IsRegistrationOnInitEnabledEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd2fc",
      "incomplete_value": true,
      "site": "00bbd2fc",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd078",
      "incomplete_value": true,
      "site": "00bbd078",
      "value": [
        "INT_NOTEQUAL",
        "1",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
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
      "definition_site": "00bbd31c",
      "incomplete_value": true,
      "site": "00bbd31c",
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
      "definition_site": "00bbd098",
      "incomplete_value": true,
      "site": "00bbd098",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbd310",
      "incomplete_value": false,
      "site": "00bbd314",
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
            "const:767:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd08c",
      "incomplete_value": false,
      "site": "00bbd090",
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
            "const:7f2:8"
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
      "00bbd2f8",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd304",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ],
    [
      "00bbd310",
      "PARAM",
      [
        "storage",
        "002b07f2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbd2f8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd304",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ],
    [
      "00bbd310",
      "PARAM",
      [
        "storage",
        "002b0767",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd064.md#insn-00bbd090) · [`00bbd0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd064.md#insn-00bbd0b0) · [`00bbd074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd064.md#insn-00bbd074)
- 新版 [`00bbd314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd314) · [`00bbd334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd334) · [`00bbd2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd2e8.md#insn-00bbd2f8)

~~~diff
- 00bbd090 ["INT_ADD", "register:40f0:8", ["const:bbd090:8", "const:4:8"]]
- 00bbd090 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbd314 ["INT_ADD", "register:40f0:8", ["const:bbd314:8", "const:4:8"]]
+ 00bbd314 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbd090 bytes 047c0294
+ 00bbd314 bytes 077c0294
- 00bbd0b0 ["INT_ADD", "register:40f0:8", ["const:bbd0b0:8", "const:4:8"]]
- 00bbd0b0 ["CALL", null, ["callee:00497db8:8"]]
+ 00bbd334 ["INT_ADD", "register:40f0:8", ["const:bbd334:8", "const:4:8"]]
+ 00bbd334 ["CALL", null, ["callee:00497db8:8"]]
- 00bbd0b0 bytes 3e6be397
+ 00bbd334 bytes a16ae397
- 00bbd074 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:420:8"]]
- 00bbd074 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbd2f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6a0:8"]]
+ 00bbd2f8 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbd074 bytes 601242f9
+ 00bbd2f8 bytes 605243f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b595e5ff70b461bcd9693a74c5c0e9f9"></a>

### [`00bbd0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd0d0.md) → [`00bbd354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md) _ZN8firebase9messaging8RegisterEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bbd338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 6件, `store_condition` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd384",
      "incomplete_value": true,
      "site": "00bbd384",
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
      "definition_site": "00bbd100",
      "incomplete_value": true,
      "site": "00bbd100",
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
      "definition_site": "00bbd390",
      "incomplete_value": true,
      "site": "00bbd394",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd10c",
      "incomplete_value": true,
      "site": "00bbd110",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:430:8"
              ]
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
      "definition_site": "00bbd3c8",
      "incomplete_value": true,
      "site": "00bbd3cc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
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
    "old": {
      "definition_site": "00bbd144",
      "incomplete_value": true,
      "site": "00bbd148",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:420:8"
              ]
            ]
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
      "00bbd380",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd38c",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd3c8",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbd380",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd38c",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd3c8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd0d0.md#insn-00bbd110) · [`00bbd148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd0d0.md#insn-00bbd148) · [`00bbd160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd0d0.md#insn-00bbd160)
- 新版 [`00bbd394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd394) · [`00bbd3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd3cc) · [`00bbd3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md#insn-00bbd3e4)

~~~diff
- 00bbd110 ["INT_ADD", "register:40f0:8", ["const:bbd110:8", "const:4:8"]]
- 00bbd110 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbd394 ["INT_ADD", "register:40f0:8", ["const:bbd394:8", "const:4:8"]]
+ 00bbd394 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbd110 bytes 647a0294
+ 00bbd394 bytes 677a0294
- 00bbd148 ["INT_ADD", "register:40f0:8", ["const:bbd148:8", "const:4:8"]]
- 00bbd148 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbd3cc ["INT_ADD", "register:40f0:8", ["const:bbd3cc:8", "const:4:8"]]
+ 00bbd3cc ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbd148 bytes f67b0294
+ 00bbd3cc bytes f97b0294
- 00bbd160 ["INT_ADD", "register:40f0:8", ["const:bbd160:8", "const:4:8"]]
- 00bbd160 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bbd3e4 ["INT_ADD", "register:40f0:8", ["const:bbd3e4:8", "const:4:8"]]
+ 00bbd3e4 ["CALL", null, ["callee:00497ba4:8"]]
- 00bbd160 bytes 8d6ae397
+ 00bbd3e4 bytes f069e397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06e70003629a04fab5277a2e838dcedc"></a>

### [`00bbd338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md) → [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) FUN_00bbd5bc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00bbd0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd0d0.md) [`00bbd528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md) [`00bbdea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdea4.md) · 呼出先 8件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md)
- 新版 呼出元 3件 [`00bbd354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd354.md) [`00bbd7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md) [`00bbe128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md) · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbd608",
      "incomplete_value": false,
      "site": "00bbd60c",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd384",
      "incomplete_value": false,
      "site": "00bbd388",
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
            "const:340:8"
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
      "definition_site": "00bbd640",
      "incomplete_value": false,
      "site": "00bbd644",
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
            "const:17b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd3bc",
      "incomplete_value": false,
      "site": "00bbd3c0",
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
            "const:206:8"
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
      "definition_site": "00bbd664",
      "incomplete_value": false,
      "site": "00bbd668",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd3e0",
      "incomplete_value": false,
      "site": "00bbd3e4",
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
            "const:340:8"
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
      "00bbd608",
      "PARAM",
      [
        "storage",
        "01127340",
        null,
        null
      ]
    ],
    [
      "00bbd640",
      "PARAM",
      [
        "storage",
        "002ac206",
        null,
        "string"
      ]
    ],
    [
      "00bbd664",
      "PARAM",
      [
        "storage",
        "01127340",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbd608",
      "PARAM",
      [
        "storage",
        "011275c0",
        null,
        null
      ]
    ],
    [
      "00bbd640",
      "PARAM",
      [
        "storage",
        "002ac17b",
        null,
        "string"
      ]
    ],
    [
      "00bbd664",
      "PARAM",
      [
        "storage",
        "011275c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md#insn-00bbd388) · [`00bbd3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md#insn-00bbd3c0) · [`00bbd3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md#insn-00bbd3e4)
- 新版 [`00bbd60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd60c) · [`00bbd644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd644) · [`00bbd668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md#insn-00bbd668)

~~~diff
- 00bbd388 ["INT_ADD", "register:40f0:8", ["const:bbd388:8", "const:4:8"]]
- 00bbd388 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbd60c ["INT_ADD", "register:40f0:8", ["const:bbd60c:8", "const:4:8"]]
+ 00bbd60c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbd388 bytes c6790294
+ 00bbd60c bytes c9790294
- 00bbd3c0 ["INT_ADD", "register:40f0:8", ["const:bbd3c0:8", "const:4:8"]]
- 00bbd3c0 ["CALL", null, ["callee:00c5c110:8"]]
+ 00bbd644 ["INT_ADD", "register:40f0:8", ["const:bbd644:8", "const:4:8"]]
+ 00bbd644 ["CALL", null, ["callee:00c5c110:8"]]
- 00bbd3c0 bytes b07a0294
+ 00bbd644 bytes b37a0294
- 00bbd3e4 ["INT_ADD", "register:40f0:8", ["const:bbd3e4:8", "const:4:8"]]
- 00bbd3e4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bbd668 ["INT_ADD", "register:40f0:8", ["const:bbd668:8", "const:4:8"]]
+ 00bbd668 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bbd3e4 bytes b3790294
+ 00bbd668 bytes b6790294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f5a09ca80b8ec1d15841cfe0df8f022"></a>

### [`00bbd450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd450.md) → [`00bbd6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md) _ZN8firebase9messaging18RegisterLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd6f0",
      "incomplete_value": true,
      "site": "00bbd6f0",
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
      "definition_site": "00bbd46c",
      "incomplete_value": true,
      "site": "00bbd46c",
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
      "definition_site": "00bbd744",
      "incomplete_value": false,
      "site": "00bbd748",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd4c0",
      "incomplete_value": false,
      "site": "00bbd4c4",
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
            "const:993:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bbd46c"
      ],
      [
        "FALL_THROUGH",
        "00bbd6f0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbd6f0",
      "incomplete_value": true,
      "site": "00bbd724",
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
      "definition_site": "00bbd46c",
      "incomplete_value": true,
      "site": "00bbd4a0",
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
      "00bbd6e8",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd744",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbd6e8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd744",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd450.md#insn-00bbd4c4) · [`00bbd464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd450.md#insn-00bbd464) · [`00bbd470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd450.md#insn-00bbd470)
- 新版 [`00bbd748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd748) · [`00bbd6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd6e8) · [`00bbd6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd6d4.md#insn-00bbd6f4)

~~~diff
- 00bbd4c4 ["INT_ADD", "register:40f0:8", ["const:bbd4c4:8", "const:4:8"]]
- 00bbd4c4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbd748 ["INT_ADD", "register:40f0:8", ["const:bbd748:8", "const:4:8"]]
+ 00bbd748 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbd4c4 bytes f77a0294
+ 00bbd748 bytes fa7a0294
- 00bbd464 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bbd464 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbd6e8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbd6e8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbd464 bytes 291142f9
+ 00bbd6e8 bytes 295143f9
- 00bbd470 ["INT_ADD", "register:40f0:8", ["const:bbd470:8", "const:4:8"]]
- 00bbd470 ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbd6f4 ["INT_ADD", "register:40f0:8", ["const:bbd6f4:8", "const:4:8"]]
+ 00bbd6f4 ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bbd470 bytes a8830294
+ 00bbd6f4 bytes ab830294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb20c006e8b8a780e169f4838be1024a"></a>

### [`00bbd528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md) → [`00bbd7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md) _ZN8firebase9messaging10UnregisterEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bbd338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbd7dc",
      "incomplete_value": true,
      "site": "00bbd7dc",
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
      "definition_site": "00bbd558",
      "incomplete_value": true,
      "site": "00bbd558",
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
      "definition_site": "00bbd820",
      "incomplete_value": true,
      "site": "00bbd824",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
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
    "old": {
      "definition_site": "00bbd59c",
      "incomplete_value": true,
      "site": "00bbd5a0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:420:8"
              ]
            ]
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
      "definition_site": "00bbd8b0",
      "incomplete_value": false,
      "site": "00bbd8b4",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd62c",
      "incomplete_value": false,
      "site": "00bbd630",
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
            "const:993:8"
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
      "00bbd7d8",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd7e4",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd820",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbd7d8",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd7e4",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbd820",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md#insn-00bbd5a0) · [`00bbd630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md#insn-00bbd630) · [`00bbd63c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd528.md#insn-00bbd63c)
- 新版 [`00bbd824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd824) · [`00bbd8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd8b4) · [`00bbd8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd7ac.md#insn-00bbd8c0)

~~~diff
- 00bbd5a0 ["INT_ADD", "register:40f0:8", ["const:bbd5a0:8", "const:4:8"]]
- 00bbd5a0 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbd824 ["INT_ADD", "register:40f0:8", ["const:bbd824:8", "const:4:8"]]
+ 00bbd824 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbd5a0 bytes e07a0294
+ 00bbd824 bytes e37a0294
- 00bbd630 ["INT_ADD", "register:40f0:8", ["const:bbd630:8", "const:4:8"]]
- 00bbd630 ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbd8b4 ["INT_ADD", "register:40f0:8", ["const:bbd8b4:8", "const:4:8"]]
+ 00bbd8b4 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbd630 bytes c4790294
+ 00bbd8b4 bytes c7790294
- 00bbd63c ["INT_ADD", "register:40f0:8", ["const:bbd63c:8", "const:4:8"]]
- 00bbd63c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbd8c0 ["INT_ADD", "register:40f0:8", ["const:bbd8c0:8", "const:4:8"]]
+ 00bbd8c0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbd63c bytes 997a0294
+ 00bbd8c0 bytes 9c7a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ca8bd5193c487a00c864a6f543dd8ce"></a>

### [`00bbd868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md) → [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) _ZN8firebase9messaging8GetTokenEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5e660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e660.md) · 呼出先 22件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00b45048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45048.md) [`00bbdb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5e8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8f0.md) · 呼出先 22件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00b452cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md) [`00bbddc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_condition

命令の説明率　旧版 93.38% / 新版 93.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 5件, `store_condition` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbdb20",
      "incomplete_value": true,
      "site": "00bbdb20",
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
      "definition_site": "00bbd89c",
      "incomplete_value": true,
      "site": "00bbd89c",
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
      "definition_site": "00bbdb2c",
      "incomplete_value": true,
      "site": "00bbdb30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd8a8",
      "incomplete_value": true,
      "site": "00bbd8ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:430:8"
              ]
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
      "definition_site": "00bbdb54",
      "incomplete_value": true,
      "site": "00bbdb64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9e8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbd8d0",
      "incomplete_value": true,
      "site": "00bbd8e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:758:8"
              ]
            ]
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
      "00bbdb1c",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdb28",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdb54",
      "READ",
      [
        "storage",
        "00c9c758",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bbdb1c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdb28",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbdb54",
      "READ",
      [
        "storage",
        "00c9c9e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbd8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md#insn-00bbd8ac) · [`00bbd8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md#insn-00bbd8e0) · [`00bbd8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md#insn-00bbd8fc)
- 新版 [`00bbdb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb30) · [`00bbdb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb64) · [`00bbdb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md#insn-00bbdb80)

~~~diff
- 00bbd8ac ["INT_ADD", "register:40f0:8", ["const:bbd8ac:8", "const:4:8"]]
- 00bbd8ac ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbdb30 ["INT_ADD", "register:40f0:8", ["const:bbdb30:8", "const:4:8"]]
+ 00bbdb30 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbd8ac bytes 7d780294
+ 00bbdb30 bytes 80780294
- 00bbd8e0 ["INT_ADD", "register:40f0:8", ["const:bbd8e0:8", "const:4:8"]]
- 00bbd8e0 ["CALL", null, ["callee:00c5c170:8"]]
+ 00bbdb64 ["INT_ADD", "register:40f0:8", ["const:bbdb64:8", "const:4:8"]]
+ 00bbdb64 ["CALL", null, ["callee:00c5c170:8"]]
- 00bbd8e0 bytes 80790294
+ 00bbdb64 bytes 83790294
- 00bbd8fc ["INT_ADD", "register:40f0:8", ["const:bbd8fc:8", "const:4:8"]]
- 00bbd8fc ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbdb80 ["INT_ADD", "register:40f0:8", ["const:bbdb80:8", "const:4:8"]]
+ 00bbdb80 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbd8fc bytes 097a0294
+ 00bbdb80 bytes 0c7a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76a6f8d9deff7f0ad02636697a6d293a"></a>

### [`00bbdb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md) → [`00bbddc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md) FUN_00bbddc8

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bbd868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md) · 呼出先 15件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) · 呼出先 15件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.62% / 新版 96.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbddfc",
      "incomplete_value": false,
      "site": "00bbde14",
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
      "definition_site": "00bbdb78",
      "incomplete_value": false,
      "site": "00bbdb90",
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
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbde7c",
      "incomplete_value": false,
      "site": "00bbde80",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbdbf8",
      "incomplete_value": false,
      "site": "00bbdbfc",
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
            "const:340:8"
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
      "definition_site": "00bbded0",
      "incomplete_value": false,
      "site": "00bbded4",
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
            "const:17b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbdc4c",
      "incomplete_value": false,
      "site": "00bbdc50",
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
            "const:206:8"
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
      "00bbddfc",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbde7c",
      "PARAM",
      [
        "storage",
        "01127340",
        null,
        null
      ]
    ],
    [
      "00bbded0",
      "PARAM",
      [
        "storage",
        "002ac206",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbddfc",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00bbde7c",
      "PARAM",
      [
        "storage",
        "011275c0",
        null,
        null
      ]
    ],
    [
      "00bbded0",
      "PARAM",
      [
        "storage",
        "002ac17b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbdb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md#insn-00bbdb90) · [`00bbdbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md#insn-00bbdbfc) · [`00bbdc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdb44.md#insn-00bbdc50)
- 新版 [`00bbde14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbde14) · [`00bbde80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbde80) · [`00bbded4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbddc8.md#insn-00bbded4)

~~~diff
- 00bbdb90 ["INT_ADD", "register:40f0:8", ["const:bbdb90:8", "const:4:8"]]
- 00bbdb90 ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00bbde14 ["INT_ADD", "register:40f0:8", ["const:bbde14:8", "const:4:8"]]
+ 00bbde14 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00bbdb90 bytes b47a0294
+ 00bbde14 bytes b77a0294
- 00bbdbfc ["INT_ADD", "register:40f0:8", ["const:bbdbfc:8", "const:4:8"]]
- 00bbdbfc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbde80 ["INT_ADD", "register:40f0:8", ["const:bbde80:8", "const:4:8"]]
+ 00bbde80 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbdbfc bytes a9770294
+ 00bbde80 bytes ac770294
- 00bbdc50 ["INT_ADD", "register:40f0:8", ["const:bbdc50:8", "const:4:8"]]
- 00bbdc50 ["CALL", null, ["callee:00c5c110:8"]]
+ 00bbded4 ["INT_ADD", "register:40f0:8", ["const:bbded4:8", "const:4:8"]]
+ 00bbded4 ["CALL", null, ["callee:00c5c110:8"]]
- 00bbdc50 bytes 8c780294
+ 00bbded4 bytes 8f780294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5f22092d4e89702766689ede6a9a18f"></a>

### [`00bbdea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdea4.md) → [`00bbe128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md) _ZN8firebase9messaging11DeleteTokenEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 20件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`00bbd338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd338.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md)
- 新版 呼出元 0件  · 呼出先 20件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`00bbd5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbd5bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbe19c",
      "incomplete_value": true,
      "site": "00bbe1a0",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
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
    "old": {
      "definition_site": "00bbdf18",
      "incomplete_value": true,
      "site": "00bbdf1c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:420:8"
              ]
            ]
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
      "definition_site": "00bbe1ac",
      "incomplete_value": true,
      "site": "00bbe1b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6d8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbdf28",
      "incomplete_value": true,
      "site": "00bbdf34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:458:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bbe1b0",
      "incomplete_value": true,
      "site": "00bbe1b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00bbdf2c",
      "incomplete_value": true,
      "site": "00bbdf34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3b8:8"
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
      "00bbe154",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe160",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe19c",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe154",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe160",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe19c",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbdf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdea4.md#insn-00bbdf1c) · [`00bbdf34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdea4.md#insn-00bbdf34) · [`00bbdfac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbdea4.md#insn-00bbdfac)
- 新版 [`00bbe1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe1a0) · [`00bbe1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe1b8) · [`00bbe230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe128.md#insn-00bbe230)

~~~diff
- 00bbdf1c ["INT_ADD", "register:40f0:8", ["const:bbdf1c:8", "const:4:8"]]
- 00bbdf1c ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bbe1a0 ["INT_ADD", "register:40f0:8", ["const:bbe1a0:8", "const:4:8"]]
+ 00bbe1a0 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bbdf1c bytes 81780294
+ 00bbe1a0 bytes 84780294
- 00bbdf34 ["INT_ADD", "register:40f0:8", ["const:bbdf34:8", "const:4:8"]]
- 00bbdf34 ["CALL", null, ["callee:00497ba4:8"]]
+ 00bbe1b8 ["INT_ADD", "register:40f0:8", ["const:bbe1b8:8", "const:4:8"]]
+ 00bbe1b8 ["CALL", null, ["callee:00497ba4:8"]]
- 00bbdf34 bytes 1867e397
+ 00bbe1b8 bytes 7b66e397
- 00bbdfac ["INT_ADD", "register:40f0:8", ["const:bbdfac:8", "const:4:8"]]
- 00bbdfac ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bbe230 ["INT_ADD", "register:40f0:8", ["const:bbe230:8", "const:4:8"]]
+ 00bbe230 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bbdfac bytes 65770294
+ 00bbe230 bytes 68770294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4ce65b5930a484d4a8581b2c0e8010d"></a>

### [`00bbe10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe10c.md) → [`00bbe390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md) _ZN8firebase9messaging21DeleteTokenLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc80.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf10.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.62% / 新版 97.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe3ac",
      "incomplete_value": true,
      "site": "00bbe3ac",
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
      "definition_site": "00bbe128",
      "incomplete_value": true,
      "site": "00bbe128",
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
      "definition_site": "00bbe400",
      "incomplete_value": false,
      "site": "00bbe404",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe17c",
      "incomplete_value": false,
      "site": "00bbe180",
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
            "const:993:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00bbe128"
      ],
      [
        "FALL_THROUGH",
        "00bbe3ac"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbe3ac",
      "incomplete_value": true,
      "site": "00bbe3e0",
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
      "definition_site": "00bbe128",
      "incomplete_value": true,
      "site": "00bbe15c",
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
      "00bbe3a4",
      "READ",
      [
        "storage",
        "01127420",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe400",
      "PARAM",
      [
        "storage",
        "002a2993",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bbe3a4",
      "READ",
      [
        "storage",
        "011276a0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe400",
      "PARAM",
      [
        "storage",
        "002a2908",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe10c.md#insn-00bbe180) · [`00bbe120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe10c.md#insn-00bbe120) · [`00bbe12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe10c.md#insn-00bbe12c)
- 新版 [`00bbe404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe404) · [`00bbe3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe3a4) · [`00bbe3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe390.md#insn-00bbe3b0)

~~~diff
- 00bbe180 ["INT_ADD", "register:40f0:8", ["const:bbe180:8", "const:4:8"]]
- 00bbe180 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bbe404 ["INT_ADD", "register:40f0:8", ["const:bbe404:8", "const:4:8"]]
+ 00bbe404 ["CALL", null, ["callee:00c5c330:8"]]
- 00bbe180 bytes c8770294
+ 00bbe404 bytes cb770294
- 00bbe120 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:420:8"]]
- 00bbe120 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe3a4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6a0:8"]]
+ 00bbe3a4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe120 bytes 291142f9
+ 00bbe3a4 bytes 295143f9
- 00bbe12c ["INT_ADD", "register:40f0:8", ["const:bbe12c:8", "const:4:8"]]
- 00bbe12c ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbe3b0 ["INT_ADD", "register:40f0:8", ["const:bbe3b0:8", "const:4:8"]]
+ 00bbe3b0 ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bbe12c bytes 79800294
+ 00bbe3b0 bytes 7c800294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad35c7f7fe761abff852c034c6f0afcd"></a>

### [`00bbe1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md) → [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md) FUN_00bbe46c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00bbaaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md) · 呼出先 4件 [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e450.md)
- 新版 呼出元 1件 [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6e0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbe498",
      "incomplete_value": false,
      "site": "00bbe498",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe214",
      "incomplete_value": false,
      "site": "00bbe214",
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
            "const:4c8:8"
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
      "definition_site": "00bbe484",
      "incomplete_value": true,
      "site": "00bbe484",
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
      "definition_site": "00bbe200",
      "incomplete_value": true,
      "site": "00bbe200",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00bbe200"
      ],
      [
        "FALL_THROUGH",
        "00bbe484"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbe484",
      "incomplete_value": true,
      "site": "00bbe498",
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
      "definition_site": "00bbe200",
      "incomplete_value": true,
      "site": "00bbe214",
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
      "00bbe47c",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe498",
      "WRITE",
      [
        "storage",
        "011274c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbe47c",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe498",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md#insn-00bbe214) · [`00bbe1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md#insn-00bbe1f8) · [`00bbe208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md#insn-00bbe208)
- 新版 [`00bbe498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md#insn-00bbe498) · [`00bbe47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md#insn-00bbe47c) · [`00bbe48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md#insn-00bbe48c)

~~~diff
- 00bbe214 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe214 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:4c8:8"]]
- 00bbe214 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbe498 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bbe498 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
+ 00bbe498 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe214 bytes 09211339
+ 00bbe498 bytes 09211d39
- 00bbe1f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:430:8"]]
- 00bbe1f8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe47c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6b0:8"]]
+ 00bbe47c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe1f8 bytes 141942f9
+ 00bbe47c bytes 145943f9
- 00bbe208 ["INT_ADD", "register:40f0:8", ["const:bbe208:8", "const:4:8"]]
- 00bbe208 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbe48c ["INT_ADD", "register:40f0:8", ["const:bbe48c:8", "const:4:8"]]
+ 00bbe48c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbe208 bytes 26760294
+ 00bbe48c bytes 29760294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ec231d013c4bb5b272f24fcb40cf100"></a>

### [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) → [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) FUN_00bbe4d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00bbe1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe1e8.md) [`00bbe398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe398.md) [`00bbe428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md) · 呼出先 4件 [`00bbc72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md) [`00bbccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md)
- 新版 呼出元 3件 [`00bbe46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe46c.md) [`00bbe61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md) [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) · 呼出先 4件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 91.46% / 新版 91.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe4ec",
      "incomplete_value": true,
      "site": "00bbe4ec",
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
      "definition_site": "00bbe268",
      "incomplete_value": true,
      "site": "00bbe268",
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
      "definition_site": "00bbe580",
      "incomplete_value": true,
      "site": "00bbe580",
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
      "definition_site": "00bbe2fc",
      "incomplete_value": true,
      "site": "00bbe2fc",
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bbe5b0",
      "incomplete_value": true,
      "site": "00bbe5b4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
      "definition_site": "00bbe32c",
      "incomplete_value": true,
      "site": "00bbe330",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "INT_ADD",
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
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bbe4e8",
      "READ",
      [
        "storage",
        "01127438",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe510",
      "READ",
      [
        "storage",
        "01127438",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe57c",
      "READ",
      [
        "storage",
        "01127440",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bbe4e8",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe510",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe57c",
      "READ",
      [
        "storage",
        "011276c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md#insn-00bbe264) · [`00bbe288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md#insn-00bbe288) · [`00bbe28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md#insn-00bbe28c)
- 新版 [`00bbe4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe4e8) · [`00bbe50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe50c) · [`00bbe510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md#insn-00bbe510)

~~~diff
- 00bbe264 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:438:8"]]
- 00bbe264 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe4e8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:6b8:8"]]
+ 00bbe4e8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe264 bytes b41e42f9
+ 00bbe4e8 bytes b45e43f9
- 00bbe288 ["INT_ADD", "register:40f0:8", ["const:bbe288:8", "const:4:8"]]
- 00bbe288 ["CALL", null, ["callee:00bbc9b0:8"]]
+ 00bbe50c ["INT_ADD", "register:40f0:8", ["const:bbe50c:8", "const:4:8"]]
+ 00bbe50c ["CALL", null, ["callee:00bbc9b0:8"]]
- 00bbe288 bytes 29f9ff97
+ 00bbe50c bytes 29f9ff97
- 00bbe28c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:438:8"]]
- 00bbe28c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe510 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:6b8:8"]]
+ 00bbe510 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe28c bytes b41e42f9
+ 00bbe510 bytes b45e43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5db43afb2b44b4cc0253b08d953da7a"></a>

### [`00bbe398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe398.md) → [`00bbe61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md) FUN_00bbe61c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00bbaaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bbaaa4.md) · 呼出先 4件 [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e460.md)
- 新版 呼出元 1件 [`00bbad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bbad28.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6f0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbe648",
      "incomplete_value": false,
      "site": "00bbe648",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe3c4",
      "incomplete_value": false,
      "site": "00bbe3c4",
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
            "const:4c8:8"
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
      "definition_site": "00bbe634",
      "incomplete_value": true,
      "site": "00bbe634",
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
      "definition_site": "00bbe3b0",
      "incomplete_value": true,
      "site": "00bbe3b0",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00bbe3b0"
      ],
      [
        "FALL_THROUGH",
        "00bbe634"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbe634",
      "incomplete_value": true,
      "site": "00bbe648",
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
      "definition_site": "00bbe3b0",
      "incomplete_value": true,
      "site": "00bbe3c4",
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
      "00bbe62c",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe648",
      "WRITE",
      [
        "storage",
        "011274c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbe62c",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe648",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe3c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe398.md#insn-00bbe3c4) · [`00bbe3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe398.md#insn-00bbe3a8) · [`00bbe3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe398.md#insn-00bbe3b8)
- 新版 [`00bbe648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md#insn-00bbe648) · [`00bbe62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md#insn-00bbe62c) · [`00bbe63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe61c.md#insn-00bbe63c)

~~~diff
- 00bbe3c4 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe3c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:4c8:8"]]
- 00bbe3c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbe648 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bbe648 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
+ 00bbe648 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe3c4 bytes 09211339
+ 00bbe648 bytes 09211d39
- 00bbe3a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:430:8"]]
- 00bbe3a8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe62c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6b0:8"]]
+ 00bbe62c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe3a8 bytes 141942f9
+ 00bbe62c bytes 145943f9
- 00bbe3b8 ["INT_ADD", "register:40f0:8", ["const:bbe3b8:8", "const:4:8"]]
- 00bbe3b8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbe63c ["INT_ADD", "register:40f0:8", ["const:bbe63c:8", "const:4:8"]]
+ 00bbe63c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbe3b8 bytes ba750294
+ 00bbe63c bytes bd750294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0792d46e24dd2f298af5e71fde917c1a"></a>

### [`00bbe428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md) → [`00bbe6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md) FUN_00bbe6ac

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bbbfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbb/00bbbfe0.md) · 呼出先 4件 [`00bbe250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe250.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e450.md)
- 新版 呼出元 1件 [`00bbc264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc264.md) · 呼出先 4件 [`00bbe4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe4d4.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6e0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bbe6d8",
      "incomplete_value": false,
      "site": "00bbe6d8",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe454",
      "incomplete_value": false,
      "site": "00bbe454",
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
            "const:4c8:8"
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
      "definition_site": "00bbe6c4",
      "incomplete_value": true,
      "site": "00bbe6c4",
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
      "definition_site": "00bbe440",
      "incomplete_value": true,
      "site": "00bbe440",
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
    "guard": [
      [
        "FALL_THROUGH",
        "00bbe440"
      ],
      [
        "FALL_THROUGH",
        "00bbe6c4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bbe6c4",
      "incomplete_value": true,
      "site": "00bbe6d8",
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
      "definition_site": "00bbe440",
      "incomplete_value": true,
      "site": "00bbe454",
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
      "00bbe6bc",
      "READ",
      [
        "storage",
        "01127430",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe6d8",
      "WRITE",
      [
        "storage",
        "011274c8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bbe6bc",
      "READ",
      [
        "storage",
        "011276b0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bbe6d8",
      "WRITE",
      [
        "storage",
        "01127748",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md#insn-00bbe454) · [`00bbe438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md#insn-00bbe438) · [`00bbe448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe428.md#insn-00bbe448)
- 新版 [`00bbe6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md#insn-00bbe6d8) · [`00bbe6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md#insn-00bbe6bc) · [`00bbe6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe6ac.md#insn-00bbe6cc)

~~~diff
- 00bbe454 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00bbe454 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:4c8:8"]]
- 00bbe454 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bbe6d8 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00bbe6d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:748:8"]]
+ 00bbe6d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bbe454 bytes 09211339
+ 00bbe6d8 bytes 09211d39
- 00bbe438 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:430:8"]]
- 00bbe438 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bbe6bc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:6b0:8"]]
+ 00bbe6bc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00bbe438 bytes 141942f9
+ 00bbe6bc bytes 145943f9
- 00bbe448 ["INT_ADD", "register:40f0:8", ["const:bbe448:8", "const:4:8"]]
- 00bbe448 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bbe6cc ["INT_ADD", "register:40f0:8", ["const:bbe6cc:8", "const:4:8"]]
+ 00bbe6cc ["CALL", null, ["callee:00c5bd30:8"]]
- 00bbe448 bytes 96750294
+ 00bbe6cc bytes 99750294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3cb628fb8df2d81a31a90de0dfb9dcf"></a>

### [`00bbe750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe750.md) → [`00bbe9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md) _INIT_286

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b665a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b665a0.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 79.31% / 新版 79.31%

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
      "definition_site": "00bbe9f0",
      "incomplete_value": false,
      "site": "00bbe9f4",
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
            "const:598:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe76c",
      "incomplete_value": false,
      "site": "00bbe770",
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
            "const:318:8"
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
      "definition_site": "00bbea0c",
      "incomplete_value": true,
      "site": "00bbea14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bbe788",
      "incomplete_value": true,
      "site": "00bbe790",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:718:8"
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
      "definition_site": "00bbea10",
      "incomplete_value": false,
      "site": "00bbea14",
      "value": [
        "leaf",
        "const:c642c0:8"
      ]
    },
    "old": {
      "definition_site": "00bbe78c",
      "incomplete_value": false,
      "site": "00bbe790",
      "value": [
        "leaf",
        "const:c64030:8"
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
      "00bbe9f0",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ],
    [
      "00bbe9fc",
      "READ",
      [
        "storage",
        "00c9c718",
        null,
        "pointer"
      ]
    ],
    [
      "00bbea08",
      "PARAM",
      [
        "storage",
        "01127318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bbe9f0",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ],
    [
      "00bbe9fc",
      "READ",
      [
        "storage",
        "00c9c9a8",
        null,
        "pointer"
      ]
    ],
    [
      "00bbea08",
      "PARAM",
      [
        "storage",
        "01127598",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bbe770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe750.md#insn-00bbe770) · [`00bbe790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe750.md#insn-00bbe790) · [`00bbe764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe750.md#insn-00bbe764)
- 新版 [`00bbe9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbe9f4) · [`00bbea14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbea14) · [`00bbe9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe9d4.md#insn-00bbe9e8)

~~~diff
- 00bbe770 ["INT_ADD", "register:40f0:8", ["const:bbe770:8", "const:4:8"]]
- 00bbe770 ["CALL", null, ["callee:00c5bfb0:8"]]
+ 00bbe9f4 ["INT_ADD", "register:40f0:8", ["const:bbe9f4:8", "const:4:8"]]
+ 00bbe9f4 ["CALL", null, ["callee:00c5bfb0:8"]]
- 00bbe770 bytes 6c750294
+ 00bbe9f4 bytes 6f750294
- 00bbe790 ["INT_ADD", "register:40f0:8", ["const:bbe790:8", "const:4:8"]]
- 00bbe790 ["CALL", null, ["callee:00c59160:8"]]
+ 00bbea14 ["INT_ADD", "register:40f0:8", ["const:bbea14:8", "const:4:8"]]
+ 00bbea14 ["CALL", null, ["callee:00c59160:8"]]
- 00bbe790 bytes d0690294
+ 00bbea14 bytes d3690294
- 00bbe764 ["COPY", "tmp:0:8", ["const:318:8"]]
- 00bbe764 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00bbe764 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00bbe764 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00bbe9e8 ["COPY", "tmp:0:8", ["const:598:8"]]
+ 00bbe9e8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00bbe9e8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00bbe9e8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00bbe764 bytes 73620c91
+ 00bbe9e8 bytes 73621691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7de9f662733b71340de85bc7aab41525"></a>

### [`00bc23a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23a4.md) → [`00bc2628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md) _INIT_287

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bc22fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc22fc.md) [`00bc2304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2304.md) [`00c5bc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc60.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bc2580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2580.md) [`00bc2588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2588.md) [`00c5bef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bef0.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 41.67% / 新版 41.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 4件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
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
            "const:750:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc23c4",
      "incomplete_value": false,
      "site": "00bc23c4",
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
            "const:4d0:8"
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
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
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
            "const:886:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc23c4",
      "incomplete_value": false,
      "site": "00bc23c4",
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
            "const:911:8"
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
      "definition_site": "00bc2648",
      "incomplete_value": false,
      "site": "00bc2648",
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
                "const:750:8"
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
      "definition_site": "00bc23c4",
      "incomplete_value": false,
      "site": "00bc23c4",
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
                "const:4d0:8"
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
      "00bc2638",
      "PARAM",
      [
        "storage",
        "011274d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2648",
      "WRITE",
      [
        "storage",
        "011274d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2648",
      "DATA",
      [
        "storage",
        "002a9911",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc2638",
      "PARAM",
      [
        "storage",
        "01127750",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2648",
      "WRITE",
      [
        "storage",
        "01127750",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2648",
      "DATA",
      [
        "storage",
        "002a9886",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc23b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23a4.md#insn-00bc23b4) · [`00bc23b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23a4.md#insn-00bc23b8) · [`00bc23bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23a4.md#insn-00bc23bc)
- 新版 [`00bc2638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc2638) · [`00bc263c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc263c) · [`00bc2640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2628.md#insn-00bc2640)

~~~diff
- 00bc23b4 ["COPY", "tmp:0:8", ["const:4d0:8"]]
- 00bc23b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc23b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc23b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc2638 ["COPY", "tmp:0:8", ["const:750:8"]]
+ 00bc2638 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2638 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2638 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc23b4 bytes 00401391
+ 00bc2638 bytes 00401d91
- 00bc23b8 ["COPY", "tmp:0:8", ["const:911:8"]]
- 00bc23b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc23b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc23b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc263c ["COPY", "tmp:0:8", ["const:886:8"]]
+ 00bc263c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc263c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc263c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc23b8 bytes 08452491
+ 00bc263c bytes 08192291
- 00bc23bc ["COPY", "tmp:0:8", ["const:2fc:8"]]
- 00bc23bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00bc23bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00bc23bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00bc2640 ["COPY", "tmp:0:8", ["const:580:8"]]
+ 00bc2640 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00bc2640 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00bc2640 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00bc23bc bytes 29f10b91
+ 00bc2640 bytes 29011691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c0c8dc10b16ebf0ec7ec57fa322098c"></a>

### [`00bc23dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23dc.md) → [`00bc2660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md) _ZN8firebase13remote_config12RemoteConfig11GetInstanceEPNS_3AppE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5bbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bbd0.md) · 呼出先 11件 [`00bc2af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2af4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc90.md)
- 新版 呼出元 1件 [`00c5be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be60.md) · 呼出先 11件 [`00bc2d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.45% / 新版 98.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc269c",
      "incomplete_value": true,
      "site": "00bc269c",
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
      "definition_site": "00bc2418",
      "incomplete_value": true,
      "site": "00bc2418",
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
      "definition_site": "00bc2680",
      "incomplete_value": true,
      "site": "00bc2684",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc23fc",
      "incomplete_value": true,
      "site": "00bc2400",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9d0:8"
              ]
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
      "definition_site": "00bc26dc",
      "incomplete_value": true,
      "site": "00bc26e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2458",
      "incomplete_value": true,
      "site": "00bc245c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9d0:8"
              ]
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
      "00bc2678",
      "READ",
      [
        "storage",
        "00c9c9d0",
        null,
        "pointer"
      ]
    ],
    [
      "00bc2680",
      "PARAM",
      [
        "storage",
        "01127510",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc2688",
      "PARAM",
      [
        "storage",
        "01127510",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00bc2678",
      "READ",
      [
        "storage",
        "00c9cc60",
        null,
        "pointer"
      ]
    ],
    [
      "00bc2680",
      "PARAM",
      [
        "storage",
        "01127790",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ],
    [
      "00bc2688",
      "PARAM",
      [
        "storage",
        "01127790",
        "_ZN8firebase13remote_config10g_rc_mutexE",
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23dc.md#insn-00bc2400) · [`00bc245c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23dc.md#insn-00bc245c) · [`00bc247c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23dc.md#insn-00bc247c)
- 新版 [`00bc2684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc2684) · [`00bc26e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc26e0) · [`00bc2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md#insn-00bc2700)

~~~diff
- 00bc2400 ["INT_ADD", "register:40f0:8", ["const:bc2400:8", "const:4:8"]]
- 00bc2400 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc2684 ["INT_ADD", "register:40f0:8", ["const:bc2684:8", "const:4:8"]]
+ 00bc2684 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc2400 bytes a8650294
+ 00bc2684 bytes ab650294
- 00bc245c ["INT_ADD", "register:40f0:8", ["const:bc245c:8", "const:4:8"]]
- 00bc245c ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc26e0 ["INT_ADD", "register:40f0:8", ["const:bc26e0:8", "const:4:8"]]
+ 00bc26e0 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc245c bytes 95650294
+ 00bc26e0 bytes 98650294
- 00bc247c ["INT_ADD", "register:40f0:8", ["const:bc247c:8", "const:4:8"]]
- 00bc247c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc2700 ["INT_ADD", "register:40f0:8", ["const:bc2700:8", "const:4:8"]]
+ 00bc2700 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc247c bytes 09670294
+ 00bc2700 bytes 0c670294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

