# v16.0.3 → v16.0.4 · 最優先の変更候補 (22)

[一覧の目次](README.md)

<a id="compare-7e0d8265b6868652d380647ff809054e"></a>

### [`005ac444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac444.md) → [`005ac454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md) FUN_005ac454

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ac48c",
      "incomplete_value": false,
      "site": "005ac498",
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
      "definition_site": "005ac47c",
      "incomplete_value": false,
      "site": "005ac488",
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
      "definition_site": "005ac51c",
      "incomplete_value": false,
      "site": "005ac524",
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
      "definition_site": "005ac50c",
      "incomplete_value": false,
      "site": "005ac514",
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
      "005ac48c",
      "PARAM",
      [
        "storage",
        "002b0e01",
        null,
        "string"
      ]
    ],
    [
      "005ac4b8",
      "PARAM",
      [
        "storage",
        "002a581e",
        null,
        "string"
      ]
    ],
    [
      "005ac51c",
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
      "005ac48c",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005ac4b8",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ],
    [
      "005ac51c",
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

- 旧版 [`005ac488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac444.md#insn-005ac488) · [`005ac514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac444.md#insn-005ac514) · [`005ac474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac444.md#insn-005ac474)
- 新版 [`005ac498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac498) · [`005ac524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac524) · [`005ac484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac484)

~~~diff
- 005ac488 ["INT_ADD", "register:40f0:8", ["const:5ac488:8", "const:4:8"]]
- 005ac488 ["CALL", null, ["callee:00c59290:8"]]
+ 005ac498 ["INT_ADD", "register:40f0:8", ["const:5ac498:8", "const:4:8"]]
+ 005ac498 ["CALL", null, ["callee:00c59290:8"]]
- 005ac488 bytes deb21a94
+ 005ac498 bytes 7eb31a94
- 005ac514 ["INT_ADD", "register:40f0:8", ["const:5ac514:8", "const:4:8"]]
- 005ac514 ["CALL", null, ["callee:00c592a0:8"]]
+ 005ac524 ["INT_ADD", "register:40f0:8", ["const:5ac524:8", "const:4:8"]]
+ 005ac524 ["CALL", null, ["callee:00c592a0:8"]]
- 005ac514 bytes bfb21a94
+ 005ac524 bytes 5fb31a94
- 005ac474 ["INT_ADD", "register:40f0:8", ["const:5ac474:8", "const:4:8"]]
- 005ac474 ["CALL", null, ["callee:00c59280:8"]]
+ 005ac484 ["INT_ADD", "register:40f0:8", ["const:5ac484:8", "const:4:8"]]
+ 005ac484 ["CALL", null, ["callee:00c59280:8"]]
- 005ac474 bytes dfb21a94
+ 005ac484 bytes 7fb31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-036e853770c28384009e0602365151d7"></a>

### [`005ac78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac78c.md) → [`005ac79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md) FUN_005ac79c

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
      "definition_site": "005ac7b8",
      "incomplete_value": false,
      "site": "005ac7c0",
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
            "const:7f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac7a8",
      "incomplete_value": false,
      "site": "005ac7b0",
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
            "const:568:8"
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
      "definition_site": "005ac7d0",
      "incomplete_value": false,
      "site": "005ac7d0",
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
            "const:748:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac7c0",
      "incomplete_value": false,
      "site": "005ac7c0",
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
      "005ac7c0",
      "DATA",
      [
        "storage",
        "00c70568",
        null,
        "undefined *"
      ]
    ],
    [
      "005ac7d0",
      "DATA",
      [
        "storage",
        "00c704b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005ac7c0",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ],
    [
      "005ac7d0",
      "DATA",
      [
        "storage",
        "00c70748",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac78c.md#insn-005ac7a0) · [`005ac7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac78c.md#insn-005ac7a8) · [`005ac7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac78c.md#insn-005ac7b4)
- 新版 [`005ac7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md#insn-005ac7b0) · [`005ac7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md#insn-005ac7b8)

~~~diff
- 005ac7a0 ["INT_ADD", "register:40f0:8", ["const:5ac7a0:8", "const:4:8"]]
- 005ac7a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005ac7b0 ["INT_ADD", "register:40f0:8", ["const:5ac7b0:8", "const:4:8"]]
+ 005ac7b0 ["CALL", null, ["callee:00c591c0:8"]]
- 005ac7a0 bytes e4b11a94
+ 005ac7b0 bytes 84b21a94
- 005ac7a8 ["COPY", "tmp:0:8", ["const:568:8"]]
- 005ac7a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac7a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac7a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac7b8 ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 005ac7b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac7b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac7b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac7a8 bytes 08a11591
+ 005ac7b8 bytes 08e11f91
- 005ac7b4 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 005ac7b4 bytes 28360090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa0435c9757186721a10dded815ade0f"></a>

### [`005ac898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac898.md) → [`005ac8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md) FUN_005ac8a8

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
      "definition_site": "005ac8f0",
      "incomplete_value": false,
      "site": "005ac8f4",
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
      "definition_site": "005ac8e0",
      "incomplete_value": false,
      "site": "005ac8e4",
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
      "005ac8f4",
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
      "005ac8f4",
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

- 旧版 [`005ac8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac898.md#insn-005ac8d4) · [`005ac8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac898.md#insn-005ac8b4) · [`005ac8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac898.md#insn-005ac8c4)
- 新版 [`005ac8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8e4) · [`005ac8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8c4) · [`005ac8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8d4)

~~~diff
- 005ac8d4 ["INT_ADD", "register:40f0:8", ["const:5ac8d4:8", "const:4:8"]]
- 005ac8d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac8e4 ["INT_ADD", "register:40f0:8", ["const:5ac8e4:8", "const:4:8"]]
+ 005ac8e4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac8d4 bytes 9fb11a94
+ 005ac8e4 bytes 3fb21a94
- 005ac8b4 ["INT_ADD", "register:40f0:8", ["const:5ac8b4:8", "const:4:8"]]
- 005ac8b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac8c4 ["INT_ADD", "register:40f0:8", ["const:5ac8c4:8", "const:4:8"]]
+ 005ac8c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac8b4 bytes a7b11a94
+ 005ac8c4 bytes 47b21a94
- 005ac8c4 ["INT_ADD", "register:40f0:8", ["const:5ac8c4:8", "const:4:8"]]
- 005ac8c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac8d4 ["INT_ADD", "register:40f0:8", ["const:5ac8d4:8", "const:4:8"]]
+ 005ac8d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac8c4 bytes a3b11a94
+ 005ac8d4 bytes 43b21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b131eb995238fd98f9eca9fbaa4c216"></a>

### [`005ac908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac908.md) → [`005ac918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md) FUN_005ac918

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
      "definition_site": "005ac960",
      "incomplete_value": false,
      "site": "005ac964",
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
      "definition_site": "005ac950",
      "incomplete_value": false,
      "site": "005ac954",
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
      "005ac964",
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
      "005ac964",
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

- 旧版 [`005ac944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac908.md#insn-005ac944) · [`005ac924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac908.md#insn-005ac924) · [`005ac934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac908.md#insn-005ac934)
- 新版 [`005ac954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac954) · [`005ac934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac934) · [`005ac944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac944)

~~~diff
- 005ac944 ["INT_ADD", "register:40f0:8", ["const:5ac944:8", "const:4:8"]]
- 005ac944 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac954 ["INT_ADD", "register:40f0:8", ["const:5ac954:8", "const:4:8"]]
+ 005ac954 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac944 bytes 83b11a94
+ 005ac954 bytes 23b21a94
- 005ac924 ["INT_ADD", "register:40f0:8", ["const:5ac924:8", "const:4:8"]]
- 005ac924 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac934 ["INT_ADD", "register:40f0:8", ["const:5ac934:8", "const:4:8"]]
+ 005ac934 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac924 bytes 8bb11a94
+ 005ac934 bytes 2bb21a94
- 005ac934 ["INT_ADD", "register:40f0:8", ["const:5ac934:8", "const:4:8"]]
- 005ac934 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac944 ["INT_ADD", "register:40f0:8", ["const:5ac944:8", "const:4:8"]]
+ 005ac944 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac934 bytes 87b11a94
+ 005ac944 bytes 27b21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-403ef5368a54f5f505c2e0db52b404d4"></a>

### [`005ac974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac974.md) → [`005ac984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac984.md) FUN_005ac984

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
      "definition_site": "005ac988",
      "incomplete_value": false,
      "site": "005ac98c",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac978",
      "incomplete_value": false,
      "site": "005ac97c",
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
            "const:518:8"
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
      "005ac98c",
      "DATA",
      [
        "storage",
        "00c70518",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac98c",
      "DATA",
      [
        "storage",
        "00c707a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac974.md#insn-005ac978)
- 新版 [`005ac988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac984.md#insn-005ac988)

~~~diff
- 005ac978 ["COPY", "tmp:0:8", ["const:518:8"]]
- 005ac978 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac978 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac978 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac988 ["COPY", "tmp:0:8", ["const:7a8:8"]]
+ 005ac988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac978 bytes 08611491
+ 005ac988 bytes 08a11e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7672ce811d1a7f08a4f94fa3f14a9ca"></a>

### [`005ac984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac984.md) → [`005ac994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md) FUN_005ac994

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
      "definition_site": "005ac9a4",
      "incomplete_value": false,
      "site": "005ac9ac",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac994",
      "incomplete_value": false,
      "site": "005ac99c",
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
            "const:518:8"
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
      "005ac9ac",
      "DATA",
      [
        "storage",
        "00c70518",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac9ac",
      "DATA",
      [
        "storage",
        "00c707a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac984.md#insn-005ac994) · [`005ac9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac984.md#insn-005ac9a0)
- 新版 [`005ac9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md#insn-005ac9a4) · [`005ac9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md#insn-005ac9b0)

~~~diff
- 005ac994 ["COPY", "tmp:0:8", ["const:518:8"]]
- 005ac994 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac994 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac994 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac9a4 ["COPY", "tmp:0:8", ["const:7a8:8"]]
+ 005ac9a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac9a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac9a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac994 bytes 08611491
+ 005ac9a4 bytes 08a11e91
- 005ac9a0 ["INT_ADD", "register:40f0:8", ["const:5ac9a0:8", "const:4:8"]]
- 005ac9a0 ["CALL", null, ["callee:00c591d0:8"]]
+ 005ac9b0 ["INT_ADD", "register:40f0:8", ["const:5ac9b0:8", "const:4:8"]]
+ 005ac9b0 ["CALL", null, ["callee:00c591d0:8"]]
- 005ac9a0 bytes 68b11a94
+ 005ac9b0 bytes 08b21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f042ef85bfcc24feacfdb87dcb40b643"></a>

### [`005ac9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac9b4.md) → [`005ac9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md) FUN_005ac9c4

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
      "definition_site": "005aca0c",
      "incomplete_value": false,
      "site": "005aca10",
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
      "definition_site": "005ac9fc",
      "incomplete_value": false,
      "site": "005aca00",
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
      "005aca10",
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
      "005aca10",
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

- 旧版 [`005ac9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac9b4.md#insn-005ac9f0) · [`005ac9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac9b4.md#insn-005ac9d0) · [`005ac9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac9b4.md#insn-005ac9e0)
- 新版 [`005aca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005aca00) · [`005ac9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005ac9e0) · [`005ac9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005ac9f0)

~~~diff
- 005ac9f0 ["INT_ADD", "register:40f0:8", ["const:5ac9f0:8", "const:4:8"]]
- 005ac9f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005aca00 ["INT_ADD", "register:40f0:8", ["const:5aca00:8", "const:4:8"]]
+ 005aca00 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac9f0 bytes 58b11a94
+ 005aca00 bytes f8b11a94
- 005ac9d0 ["INT_ADD", "register:40f0:8", ["const:5ac9d0:8", "const:4:8"]]
- 005ac9d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac9e0 ["INT_ADD", "register:40f0:8", ["const:5ac9e0:8", "const:4:8"]]
+ 005ac9e0 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac9d0 bytes 60b11a94
+ 005ac9e0 bytes 00b21a94
- 005ac9e0 ["INT_ADD", "register:40f0:8", ["const:5ac9e0:8", "const:4:8"]]
- 005ac9e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005ac9f0 ["INT_ADD", "register:40f0:8", ["const:5ac9f0:8", "const:4:8"]]
+ 005ac9f0 ["CALL", null, ["callee:00c591e0:8"]]
- 005ac9e0 bytes 5cb11a94
+ 005ac9f0 bytes fcb11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ae55bdb44e8aac5462917941618525"></a>

### [`005aca28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca28.md) → [`005aca38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca38.md) FUN_005aca38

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
      "definition_site": "005aca3c",
      "incomplete_value": false,
      "site": "005aca40",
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
            "const:7f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aca2c",
      "incomplete_value": false,
      "site": "005aca30",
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
            "const:568:8"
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
      "005aca40",
      "DATA",
      [
        "storage",
        "00c70568",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aca40",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aca2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca28.md#insn-005aca2c)
- 新版 [`005aca3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca38.md#insn-005aca3c)

~~~diff
- 005aca2c ["COPY", "tmp:0:8", ["const:568:8"]]
- 005aca2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aca2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aca2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aca3c ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 005aca3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aca3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aca3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aca2c bytes 08a11591
+ 005aca3c bytes 08e11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ece98cc243c34fcfbfcbcfd515b9b5ea"></a>

### [`005aca38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca38.md) → [`005aca48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md) FUN_005aca48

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
      "definition_site": "005aca58",
      "incomplete_value": true,
      "site": "005aca60",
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
            "const:7f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aca48",
      "incomplete_value": true,
      "site": "005aca50",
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
            "const:568:8"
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
      "005aca60",
      "DATA",
      [
        "storage",
        "00c70568",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aca60",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aca48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca38.md#insn-005aca48) · [`005aca54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca38.md#insn-005aca54)
- 新版 [`005aca58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md#insn-005aca58) · [`005aca64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md#insn-005aca64)

~~~diff
- 005aca48 ["COPY", "tmp:0:8", ["const:568:8"]]
- 005aca48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aca48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aca48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aca58 ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 005aca58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aca58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aca58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aca48 bytes 08a11591
+ 005aca58 bytes 08e11f91
- 005aca54 ["INT_ADD", "register:40f0:8", ["const:5aca54:8", "const:4:8"]]
- 005aca54 ["CALL", null, ["callee:00c591d0:8"]]
+ 005aca64 ["INT_ADD", "register:40f0:8", ["const:5aca64:8", "const:4:8"]]
+ 005aca64 ["CALL", null, ["callee:00c591d0:8"]]
- 005aca54 bytes 3bb11a94
+ 005aca64 bytes dbb11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dacd68ef1e7c10a2d0b6a5958098ec59"></a>

### [`005aca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca70.md) → [`005aca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md) _INIT_57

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
      "definition_site": "005acb3c",
      "incomplete_value": true,
      "site": "005acb58",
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
      "definition_site": "005acb2c",
      "incomplete_value": true,
      "site": "005acb48",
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
    "kind": "store_value",
    "new": {
      "definition_site": "005acb7c",
      "incomplete_value": true,
      "site": "005acbc0",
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
                "const:efc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005acb6c",
      "incomplete_value": true,
      "site": "005acbb0",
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
                "const:f87:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005acca0",
      "incomplete_value": false,
      "site": "005accb4",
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
      "definition_site": "005acc90",
      "incomplete_value": false,
      "site": "005acca4",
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
      "005acabc",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005acae0",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005acb00",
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
      "005acabc",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005acae0",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005acb00",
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

- 旧版 [`005acca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca70.md#insn-005acca4) · [`005aca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca70.md#insn-005aca9c) · [`005acaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005aca70.md#insn-005acaa4)
- 新版 [`005accb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md#insn-005accb4) · [`005acaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md#insn-005acaac)

~~~diff
- 005acca4 ["INT_ADD", "register:40f0:8", ["const:5acca4:8", "const:4:8"]]
- 005acca4 ["CALL", null, ["callee:00c59160:8"]]
+ 005accb4 ["INT_ADD", "register:40f0:8", ["const:5accb4:8", "const:4:8"]]
+ 005accb4 ["CALL", null, ["callee:00c59160:8"]]
- 005acca4 bytes 8bb01a94
+ 005accb4 bytes 2bb11a94
- 005aca9c ["COPY", "tmp:0:8", ["const:8a0:8"]]
- 005aca9c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005aca9c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005aca9c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005acaac ["COPY", "tmp:0:8", ["const:b20:8"]]
+ 005acaac ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005acaac ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005acaac ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005aca9c bytes 73822291
+ 005acaac bytes 73822c91
- 005acaa4 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005acaa4 bytes 69e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99896582b774d0ee9959d8793ba0ec9e"></a>

### [`005ace34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md) → [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) FUN_005ace44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0059825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059825c.md) [`0059a7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a7f8.md) [`005ad270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad270.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`0059a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md) [`005ad280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.10% / 新版 99.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad050",
      "incomplete_value": false,
      "site": "005ad058",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad040",
      "incomplete_value": false,
      "site": "005ad048",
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
            "const:600:8"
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
      "005ad058",
      "DATA",
      [
        "storage",
        "00c70600",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad0e0",
      "READ",
      [
        "storage",
        "00c70628",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad058",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad0e0",
      "READ",
      [
        "storage",
        "00c708b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md#insn-005ad038) · [`005ace60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md#insn-005ace60) · [`005ace80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ace34.md#insn-005ace80)
- 新版 [`005ad048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005ad048) · [`005ace70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005ace70) · [`005ace90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005ace90)

~~~diff
- 005ad038 ["INT_ADD", "register:40f0:8", ["const:5ad038:8", "const:4:8"]]
- 005ad038 ["CALL", null, ["callee:00c591c0:8"]]
+ 005ad048 ["INT_ADD", "register:40f0:8", ["const:5ad048:8", "const:4:8"]]
+ 005ad048 ["CALL", null, ["callee:00c591c0:8"]]
- 005ad038 bytes beaf1a94
+ 005ad048 bytes 5eb01a94
- 005ace60 ["INT_ADD", "register:40f0:8", ["const:5ace60:8", "const:4:8"]]
- 005ace60 ["CALL", null, ["callee:0059826c:8"]]
+ 005ace70 ["INT_ADD", "register:40f0:8", ["const:5ace70:8", "const:4:8"]]
+ 005ace70 ["CALL", null, ["callee:0059826c:8"]]
- 005ace60 bytes ffacff97
+ 005ace70 bytes ffacff97
- 005ace80 ["INT_ADD", "register:40f0:8", ["const:5ace80:8", "const:4:8"]]
- 005ace80 ["CALL", null, ["callee:00c55020:8"]]
+ 005ace90 ["INT_ADD", "register:40f0:8", ["const:5ace90:8", "const:4:8"]]
+ 005ace90 ["CALL", null, ["callee:00c55020:8"]]
- 005ace80 bytes c49f1a94
+ 005ace90 bytes 64a01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57bb075f1461da4842ac5d41224a39bd"></a>

### [`005ad2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad2b0.md) → [`005ad2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md) FUN_005ad2c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0059825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/0059825c.md) [`005aec74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aec74.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`005aec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad484",
      "incomplete_value": false,
      "site": "005ad48c",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad474",
      "incomplete_value": false,
      "site": "005ad47c",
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
      "005ad48c",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad50c",
      "READ",
      [
        "storage",
        "00c706a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad48c",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad50c",
      "READ",
      [
        "storage",
        "00c70938",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad2b0.md#insn-005ad46c) · [`005ad2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad2b0.md#insn-005ad2e0) · [`005ad300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad2b0.md#insn-005ad300)
- 新版 [`005ad47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad47c) · [`005ad2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad2f0) · [`005ad310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad310)

~~~diff
- 005ad46c ["INT_ADD", "register:40f0:8", ["const:5ad46c:8", "const:4:8"]]
- 005ad46c ["CALL", null, ["callee:00c591c0:8"]]
+ 005ad47c ["INT_ADD", "register:40f0:8", ["const:5ad47c:8", "const:4:8"]]
+ 005ad47c ["CALL", null, ["callee:00c591c0:8"]]
- 005ad46c bytes b1ae1a94
+ 005ad47c bytes 51af1a94
- 005ad2e0 ["INT_ADD", "register:40f0:8", ["const:5ad2e0:8", "const:4:8"]]
- 005ad2e0 ["CALL", null, ["callee:0059826c:8"]]
+ 005ad2f0 ["INT_ADD", "register:40f0:8", ["const:5ad2f0:8", "const:4:8"]]
+ 005ad2f0 ["CALL", null, ["callee:0059826c:8"]]
- 005ad2e0 bytes dfabff97
+ 005ad2f0 bytes dfabff97
- 005ad300 ["INT_ADD", "register:40f0:8", ["const:5ad300:8", "const:4:8"]]
- 005ad300 ["CALL", null, ["callee:00c55020:8"]]
+ 005ad310 ["INT_ADD", "register:40f0:8", ["const:5ad310:8", "const:4:8"]]
+ 005ad310 ["CALL", null, ["callee:00c55020:8"]]
- 005ad300 bytes a49e1a94
+ 005ad310 bytes 449f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da0cced3c563d5ca584815ea36b9f510"></a>

### [`005ad874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad874.md) → [`005ad884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md) FUN_005ad884

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0059a1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a1b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md)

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
      "definition_site": "005ad89c",
      "incomplete_value": false,
      "site": "005ad8a8",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad88c",
      "incomplete_value": false,
      "site": "005ad898",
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
            "const:5b8:8"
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
      "005ad8a8",
      "DATA",
      [
        "storage",
        "00c705b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad8a8",
      "DATA",
      [
        "storage",
        "00c70848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad874.md#insn-005ad88c) · [`005ad8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad874.md#insn-005ad8bc) · [`005ad8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad874.md#insn-005ad8ec)
- 新版 [`005ad89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad89c) · [`005ad8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad8cc) · [`005ad8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad8fc)

~~~diff
- 005ad88c ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 005ad88c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ad88c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ad88c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad89c ["COPY", "tmp:0:8", ["const:848:8"]]
+ 005ad89c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad89c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad89c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ad88c bytes 08e11691
+ 005ad89c bytes 08212191
- 005ad8bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad8bc ["INT_ADD", "register:40f0:8", ["const:5ad8bc:8", "const:4:8"]]
- 005ad8bc ["CALLIND", null, ["register:0:8"]]
+ 005ad8cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad8cc ["INT_ADD", "register:40f0:8", ["const:5ad8cc:8", "const:4:8"]]
+ 005ad8cc ["CALLIND", null, ["register:0:8"]]
- 005ad8bc bytes 00013fd6
+ 005ad8cc bytes 00013fd6
- 005ad8ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad8ec ["INT_ADD", "register:40f0:8", ["const:5ad8ec:8", "const:4:8"]]
- 005ad8ec ["CALLIND", null, ["register:0:8"]]
+ 005ad8fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad8fc ["INT_ADD", "register:40f0:8", ["const:5ad8fc:8", "const:4:8"]]
+ 005ad8fc ["CALLIND", null, ["register:0:8"]]
- 005ad8ec bytes 00013fd6
+ 005ad8fc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b773c456a77c42972a5d4bbd35e6375"></a>

### [`005ad900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad900.md) → [`005ad910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md) FUN_005ad910

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0059a1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059a/0059a1b4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005ad928",
      "incomplete_value": false,
      "site": "005ad934",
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
            "const:848:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad918",
      "incomplete_value": false,
      "site": "005ad924",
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
            "const:5b8:8"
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
      "005ad934",
      "DATA",
      [
        "storage",
        "00c705b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad934",
      "DATA",
      [
        "storage",
        "00c70848",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad900.md#insn-005ad918) · [`005ad948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad900.md#insn-005ad948) · [`005ad978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad900.md#insn-005ad978)
- 新版 [`005ad928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad928) · [`005ad958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad958) · [`005ad988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad988)

~~~diff
- 005ad918 ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 005ad918 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ad918 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ad918 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad928 ["COPY", "tmp:0:8", ["const:848:8"]]
+ 005ad928 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad928 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad928 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ad918 bytes 08e11691
+ 005ad928 bytes 08212191
- 005ad948 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad948 ["INT_ADD", "register:40f0:8", ["const:5ad948:8", "const:4:8"]]
- 005ad948 ["CALLIND", null, ["register:0:8"]]
+ 005ad958 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad958 ["INT_ADD", "register:40f0:8", ["const:5ad958:8", "const:4:8"]]
+ 005ad958 ["CALLIND", null, ["register:0:8"]]
- 005ad948 bytes 00013fd6
+ 005ad958 bytes 00013fd6
- 005ad978 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad978 ["INT_ADD", "register:40f0:8", ["const:5ad978:8", "const:4:8"]]
- 005ad978 ["CALLIND", null, ["register:0:8"]]
+ 005ad988 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ad988 ["INT_ADD", "register:40f0:8", ["const:5ad988:8", "const:4:8"]]
+ 005ad988 ["CALLIND", null, ["register:0:8"]]
- 005ad978 bytes 00013fd6
+ 005ad988 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e071f668aa20d1df93d2444884caa81"></a>

### [`005ad994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad994.md) → [`005ad9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md) FUN_005ad9a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005ad9bc",
      "incomplete_value": false,
      "site": "005ad9c0",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad9ac",
      "incomplete_value": false,
      "site": "005ad9b0",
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
            "const:600:8"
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
      "005ad9c0",
      "DATA",
      [
        "storage",
        "00c70600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad9c0",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad994.md#insn-005ad9ac) · [`005ad9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad994.md#insn-005ad9bc)
- 新版 [`005ad9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md#insn-005ad9bc) · [`005ad9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md#insn-005ad9cc)

~~~diff
- 005ad9ac ["COPY", "tmp:0:8", ["const:600:8"]]
- 005ad9ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005ad9ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005ad9ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005ad9bc ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005ad9bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005ad9bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005ad9bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005ad9ac bytes 29011891
+ 005ad9bc bytes 29412291
- 005ad9bc ["INT_ADD", "register:40f0:8", ["const:5ad9bc:8", "const:4:8"]]
- 005ad9bc ["CALL", null, ["callee:00c591e0:8"]]
+ 005ad9cc ["INT_ADD", "register:40f0:8", ["const:5ad9cc:8", "const:4:8"]]
+ 005ad9cc ["CALL", null, ["callee:00c591e0:8"]]
- 005ad9bc bytes 65ad1a94
+ 005ad9cc bytes 05ae1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25bffd4bdfbec069b16c8be70a0c6a30"></a>

### [`005ada28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ada28.md) → [`005ada38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md) FUN_005ada38

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ada60",
      "incomplete_value": false,
      "site": "005ada60",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ada50",
      "incomplete_value": false,
      "site": "005ada50",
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
            "const:600:8"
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
      "005ada60",
      "DATA",
      [
        "storage",
        "00c70600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ada60",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ada3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ada28.md#insn-005ada3c) · [`005ada4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ada28.md#insn-005ada4c) · [`005ada64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ada28.md#insn-005ada64)
- 新版 [`005ada4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada4c) · [`005ada5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada5c) · [`005ada74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada74)

~~~diff
- 005ada3c ["INT_ADD", "register:40f0:8", ["const:5ada3c:8", "const:4:8"]]
- 005ada3c ["CALL", null, ["callee:00c591c0:8"]]
+ 005ada4c ["INT_ADD", "register:40f0:8", ["const:5ada4c:8", "const:4:8"]]
+ 005ada4c ["CALL", null, ["callee:00c591c0:8"]]
- 005ada3c bytes 3dad1a94
+ 005ada4c bytes ddad1a94
- 005ada4c ["COPY", "tmp:0:8", ["const:600:8"]]
- 005ada4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005ada4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005ada4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005ada5c ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005ada5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005ada5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005ada5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005ada4c bytes 29011891
+ 005ada5c bytes 29412291
- 005ada64 ["INT_ADD", "register:40f0:8", ["const:5ada64:8", "const:4:8"]]
- 005ada64 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005ada74 ["INT_ADD", "register:40f0:8", ["const:5ada74:8", "const:4:8"]]
+ 005ada74 ["CALL", null, ["callee:00c54ff0:8"]]
- 005ada64 bytes bf9c1a94
+ 005ada74 bytes 5f9d1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a15bd291e408995f4a3e0dcd98289c0d"></a>

### [`005adac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adac8.md) → [`005adad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md) FUN_005adad8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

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
      "definition_site": "005adaf8",
      "incomplete_value": false,
      "site": "005adaf8",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005adae8",
      "incomplete_value": false,
      "site": "005adae8",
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
            "const:600:8"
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
      "005adaf8",
      "DATA",
      [
        "storage",
        "00c70600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005adaf8",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005adae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adac8.md#insn-005adae4) · [`005adafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adac8.md#insn-005adafc) · [`005adb28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adac8.md#insn-005adb28)
- 新版 [`005adaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adaf4) · [`005adb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adb0c) · [`005adb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adb38)

~~~diff
- 005adae4 ["COPY", "tmp:0:8", ["const:600:8"]]
- 005adae4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005adae4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005adae4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005adaf4 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 005adaf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005adaf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005adaf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005adae4 bytes 29011891
+ 005adaf4 bytes 29412291
- 005adafc ["INT_ADD", "register:40f0:8", ["const:5adafc:8", "const:4:8"]]
- 005adafc ["CALL", null, ["callee:00c54ff0:8"]]
+ 005adb0c ["INT_ADD", "register:40f0:8", ["const:5adb0c:8", "const:4:8"]]
+ 005adb0c ["CALL", null, ["callee:00c54ff0:8"]]
- 005adafc bytes 999c1a94
+ 005adb0c bytes 399d1a94
- 005adb28 ["INT_ADD", "register:40f0:8", ["const:5adb28:8", "const:4:8"]]
- 005adb28 ["CALL", null, ["callee:0043be90:8"]]
+ 005adb38 ["INT_ADD", "register:40f0:8", ["const:5adb38:8", "const:4:8"]]
+ 005adb38 ["CALL", null, ["callee:0043be90:8"]]
- 005adb28 bytes d638fa97
+ 005adb38 bytes d638fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c990e1f17297bfcb5b7e8d2b20a0b6a"></a>

### [`005adbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md) → [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) FUN_005adbe0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 27件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0045001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/0045001c.md) [`004504e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004504e0.md) [`00450ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 27件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ae0e0",
      "incomplete_value": false,
      "site": "005ae0e8",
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
            "const:b4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ae0d0",
      "incomplete_value": false,
      "site": "005ae0d8",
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
            "const:bd5:8"
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ae254",
      "incomplete_value": false,
      "site": "005ae260",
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
            "const:b4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ae244",
      "incomplete_value": false,
      "site": "005ae250",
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
            "const:bd5:8"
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
      "005adcd0",
      "READ",
      [
        "storage",
        "002b3989",
        null,
        "string"
      ]
    ],
    [
      "005add98",
      "READ",
      [
        "storage",
        "002b1a0e",
        null,
        "string"
      ]
    ],
    [
      "005ae0e0",
      "PARAM",
      [
        "storage",
        "002a8bd5",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005adcd0",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ],
    [
      "005add98",
      "READ",
      [
        "storage",
        "002b1983",
        null,
        "string"
      ]
    ],
    [
      "005ae0e0",
      "PARAM",
      [
        "storage",
        "002a8b4a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ae0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md#insn-005ae0c8) · [`005ae0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md#insn-005ae0d8) · [`005ae250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005adbd0.md#insn-005ae250)
- 新版 [`005ae0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005ae0d8) · [`005ae0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005ae0e8) · [`005ae260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005ae260)

~~~diff
- 005ae0c8 ["INT_ADD", "register:40f0:8", ["const:5ae0c8:8", "const:4:8"]]
- 005ae0c8 ["CALL", null, ["callee:005607c8:8"]]
+ 005ae0d8 ["INT_ADD", "register:40f0:8", ["const:5ae0d8:8", "const:4:8"]]
+ 005ae0d8 ["CALL", null, ["callee:005607c8:8"]]
- 005ae0c8 bytes bcc9fe97
+ 005ae0d8 bytes bcc9fe97
- 005ae0d8 ["INT_ADD", "register:40f0:8", ["const:5ae0d8:8", "const:4:8"]]
- 005ae0d8 ["CALL", null, ["callee:00c592a0:8"]]
+ 005ae0e8 ["INT_ADD", "register:40f0:8", ["const:5ae0e8:8", "const:4:8"]]
+ 005ae0e8 ["CALL", null, ["callee:00c592a0:8"]]
- 005ae0d8 bytes ceab1a94
+ 005ae0e8 bytes 6eac1a94
- 005ae250 ["INT_ADD", "register:40f0:8", ["const:5ae250:8", "const:4:8"]]
- 005ae250 ["CALL", null, ["callee:004821f0:8"]]
+ 005ae260 ["INT_ADD", "register:40f0:8", ["const:5ae260:8", "const:4:8"]]
+ 005ae260 ["CALL", null, ["callee:004821f0:8"]]
- 005ae250 bytes e44ffb97
+ 005ae260 bytes e44ffb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d12b3f5aec72ef309b57bac755ddea43"></a>

### [`005ae9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005ae9f4.md) → [`005aea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md) FUN_005aea04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aea1c",
      "incomplete_value": true,
      "site": "005aea20",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aea0c",
      "incomplete_value": true,
      "site": "005aea10",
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
            "const:680:8"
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
      "005aea20",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aea20",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aea0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005ae9f4.md#insn-005aea0c) · [`005aea1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005ae9f4.md#insn-005aea1c) · [`005aea30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005ae9f4.md#insn-005aea30)
- 新版 [`005aea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea1c) · [`005aea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea2c) · [`005aea40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea40)

~~~diff
- 005aea0c ["COPY", "tmp:0:8", ["const:680:8"]]
- 005aea0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aea0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aea0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005aea1c ["COPY", "tmp:0:8", ["const:910:8"]]
+ 005aea1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005aea1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005aea1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aea0c bytes 29011a91
+ 005aea1c bytes 29412491
- 005aea1c ["INT_ADD", "register:40f0:8", ["const:5aea1c:8", "const:4:8"]]
- 005aea1c ["CALL", null, ["callee:00c591e0:8"]]
+ 005aea2c ["INT_ADD", "register:40f0:8", ["const:5aea2c:8", "const:4:8"]]
+ 005aea2c ["CALL", null, ["callee:00c591e0:8"]]
- 005aea1c bytes 4da91a94
+ 005aea2c bytes eda91a94
- 005aea30 ["INT_ADD", "register:40f0:8", ["const:5aea30:8", "const:4:8"]]
- 005aea30 ["CALL", null, ["callee:00c55020:8"]]
+ 005aea40 ["INT_ADD", "register:40f0:8", ["const:5aea40:8", "const:4:8"]]
+ 005aea40 ["CALL", null, ["callee:00c55020:8"]]
- 005aea30 bytes d8981a94
+ 005aea40 bytes 78991a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44e843a4b26d38da0cfb049c9a4bb960"></a>

### [`005aea64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aea64.md) → [`005aea74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md) FUN_005aea74

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "005aea8c",
      "incomplete_value": false,
      "site": "005aea90",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aea7c",
      "incomplete_value": false,
      "site": "005aea80",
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
      "005aea90",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aea90",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aea7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aea64.md#insn-005aea7c) · [`005aea8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aea64.md#insn-005aea8c) · [`005aeaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aea64.md#insn-005aeaa0)
- 新版 [`005aea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aea8c) · [`005aea9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aea9c) · [`005aeab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aeab0)

~~~diff
- 005aea7c ["COPY", "tmp:0:8", ["const:680:8"]]
- 005aea7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aea7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aea7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005aea8c ["COPY", "tmp:0:8", ["const:910:8"]]
+ 005aea8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005aea8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005aea8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aea7c bytes 29011a91
+ 005aea8c bytes 29412491
- 005aea8c ["INT_ADD", "register:40f0:8", ["const:5aea8c:8", "const:4:8"]]
- 005aea8c ["CALL", null, ["callee:00c591e0:8"]]
+ 005aea9c ["INT_ADD", "register:40f0:8", ["const:5aea9c:8", "const:4:8"]]
+ 005aea9c ["CALL", null, ["callee:00c591e0:8"]]
- 005aea8c bytes 31a91a94
+ 005aea9c bytes d1a91a94
- 005aeaa0 ["INT_ADD", "register:40f0:8", ["const:5aeaa0:8", "const:4:8"]]
- 005aeaa0 ["CALL", null, ["callee:00c55020:8"]]
+ 005aeab0 ["INT_ADD", "register:40f0:8", ["const:5aeab0:8", "const:4:8"]]
+ 005aeab0 ["CALL", null, ["callee:00c55020:8"]]
- 005aeaa0 bytes bc981a94
+ 005aeab0 bytes 5c991a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b86a91d6ab471ba3106ad7dbcd92a40"></a>

### [`005aeb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aeb78.md) → [`005aeb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md) FUN_005aeb88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aeb9c",
      "incomplete_value": false,
      "site": "005aeba4",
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
            "const:910:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aeb8c",
      "incomplete_value": false,
      "site": "005aeb94",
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
      "005aeba4",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aeba4",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aeb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aeb78.md#insn-005aeb8c) · [`005aebbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aeb78.md#insn-005aebbc) · [`005aebe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aeb78.md#insn-005aebe8)
- 新版 [`005aeb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aeb9c) · [`005aebcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aebcc) · [`005aebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aebf8)

~~~diff
- 005aeb8c ["COPY", "tmp:0:8", ["const:680:8"]]
- 005aeb8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aeb8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aeb8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aeb9c ["COPY", "tmp:0:8", ["const:910:8"]]
+ 005aeb9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aeb9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aeb9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aeb8c bytes 08011a91
+ 005aeb9c bytes 08412491
- 005aebbc ["INT_ADD", "register:40f0:8", ["const:5aebbc:8", "const:4:8"]]
- 005aebbc ["CALL", null, ["callee:00c54ff0:8"]]
+ 005aebcc ["INT_ADD", "register:40f0:8", ["const:5aebcc:8", "const:4:8"]]
+ 005aebcc ["CALL", null, ["callee:00c54ff0:8"]]
- 005aebbc bytes 69981a94
+ 005aebcc bytes 09991a94
- 005aebe8 ["INT_ADD", "register:40f0:8", ["const:5aebe8:8", "const:4:8"]]
- 005aebe8 ["CALL", null, ["callee:0043be90:8"]]
+ 005aebf8 ["INT_ADD", "register:40f0:8", ["const:5aebf8:8", "const:4:8"]]
+ 005aebf8 ["CALL", null, ["callee:0043be90:8"]]
- 005aebe8 bytes a634fa97
+ 005aebf8 bytes a634fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5be84ad050371b8fb4a1f36b6466587"></a>

### [`005aecd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md) → [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) FUN_005aece4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 23件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`004504e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/004504e0.md) [`00450ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00450/00450ab0.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0045b970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045b/0045b970.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.55% / 新版 98.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aee98",
      "incomplete_value": true,
      "site": "005aee98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:983:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aee88",
      "incomplete_value": true,
      "site": "005aee88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a0e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005af494",
      "incomplete_value": true,
      "site": "005af4a4",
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
                "const:950:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005af484",
      "incomplete_value": true,
      "site": "005af494",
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
                "const:9db:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 68,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005af1e8",
      "incomplete_value": false,
      "site": "005af1f0",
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
            "const:b4a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005af1d8",
      "incomplete_value": false,
      "site": "005af1e0",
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
            "const:bd5:8"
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
      "005aedb0",
      "READ",
      [
        "storage",
        "002b3989",
        null,
        "string"
      ]
    ],
    [
      "005aee80",
      "READ",
      [
        "storage",
        "002b1a0e",
        null,
        "string"
      ]
    ],
    [
      "005af1e8",
      "PARAM",
      [
        "storage",
        "002a8bd5",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005aedb0",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ],
    [
      "005aee80",
      "READ",
      [
        "storage",
        "002b1983",
        null,
        "string"
      ]
    ],
    [
      "005af1e8",
      "PARAM",
      [
        "storage",
        "002a8b4a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005af1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md#insn-005af1d0) · [`005af1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md#insn-005af1e0) · [`005af418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ae/005aecd4.md#insn-005af418)
- 新版 [`005af1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005af1e0) · [`005af1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005af1f0) · [`005af428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005af428)

~~~diff
- 005af1d0 ["INT_ADD", "register:40f0:8", ["const:5af1d0:8", "const:4:8"]]
- 005af1d0 ["CALL", null, ["callee:005607c8:8"]]
+ 005af1e0 ["INT_ADD", "register:40f0:8", ["const:5af1e0:8", "const:4:8"]]
+ 005af1e0 ["CALL", null, ["callee:005607c8:8"]]
- 005af1d0 bytes 7ac5fe97
+ 005af1e0 bytes 7ac5fe97
- 005af1e0 ["INT_ADD", "register:40f0:8", ["const:5af1e0:8", "const:4:8"]]
- 005af1e0 ["CALL", null, ["callee:00c592a0:8"]]
+ 005af1f0 ["INT_ADD", "register:40f0:8", ["const:5af1f0:8", "const:4:8"]]
+ 005af1f0 ["CALL", null, ["callee:00c592a0:8"]]
- 005af1e0 bytes 8ca71a94
+ 005af1f0 bytes 2ca81a94
- 005af418 ["INT_ADD", "register:40f0:8", ["const:5af418:8", "const:4:8"]]
- 005af418 ["CALL", null, ["callee:00c592a0:8"]]
+ 005af428 ["INT_ADD", "register:40f0:8", ["const:5af428:8", "const:4:8"]]
+ 005af428 ["CALL", null, ["callee:00c592a0:8"]]
- 005af418 bytes fea61a94
+ 005af428 bytes 9ea71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5230b812f1c63e3e1a7ecb2f7f250c9"></a>

### [`005afcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afcd8.md) → [`005afce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md) _INIT_58

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.57% / 新版 87.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005afd24",
      "incomplete_value": true,
      "site": "005afd40",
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
      "definition_site": "005afd14",
      "incomplete_value": true,
      "site": "005afd30",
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
      "definition_site": "005afd48",
      "incomplete_value": true,
      "site": "005afd64",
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
      "definition_site": "005afd38",
      "incomplete_value": true,
      "site": "005afd54",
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
      "definition_site": "005afd68",
      "incomplete_value": true,
      "site": "005afd84",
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
      "definition_site": "005afd58",
      "incomplete_value": true,
      "site": "005afd74",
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
      "005afd24",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005afd48",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005afd68",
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
      "005afd24",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005afd48",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005afd68",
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

- 旧版 [`005aff0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afcd8.md#insn-005aff0c) · [`005afd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afcd8.md#insn-005afd04) · [`005afd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005af/005afcd8.md#insn-005afd0c)
- 新版 [`005aff1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md#insn-005aff1c) · [`005afd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md#insn-005afd14)

~~~diff
- 005aff0c ["INT_ADD", "register:40f0:8", ["const:5aff0c:8", "const:4:8"]]
- 005aff0c ["CALL", null, ["callee:00c59160:8"]]
+ 005aff1c ["INT_ADD", "register:40f0:8", ["const:5aff1c:8", "const:4:8"]]
+ 005aff1c ["CALL", null, ["callee:00c59160:8"]]
- 005aff0c bytes f1a31a94
+ 005aff1c bytes 91a41a94
- 005afd04 ["COPY", "tmp:0:8", ["const:8b8:8"]]
- 005afd04 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005afd04 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005afd04 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005afd14 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 005afd14 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005afd14 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005afd14 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005afd04 bytes 73e22291
+ 005afd14 bytes 73e22c91
- 005afd0c ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005afd0c bytes 49e8ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5e15268458990a3b5fcf28a99157cc6"></a>

### [`005b0c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0c3c.md) → [`005b0c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md) _INIT_59

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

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
      "definition_site": "005b0cec",
      "incomplete_value": true,
      "site": "005b0d04",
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
      "definition_site": "005b0cdc",
      "incomplete_value": true,
      "site": "005b0cf4",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005b0e6c",
      "incomplete_value": false,
      "site": "005b0e80",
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
      "definition_site": "005b0e5c",
      "incomplete_value": false,
      "site": "005b0e70",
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
      "definition_site": "005b0e74",
      "incomplete_value": false,
      "site": "005b0e80",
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
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b0e64",
      "incomplete_value": false,
      "site": "005b0e70",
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
            "const:8d0:8"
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
      "005b0c88",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005b0cac",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005b0ccc",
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
      "005b0c88",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005b0cac",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005b0ccc",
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

- 旧版 [`005b0e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0c3c.md#insn-005b0e70) · [`005b0c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0c3c.md#insn-005b0c68) · [`005b0c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0c3c.md#insn-005b0c70)
- 新版 [`005b0e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0e80) · [`005b0c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0c78) · [`005b0c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0c80)

~~~diff
- 005b0e70 ["INT_ADD", "register:40f0:8", ["const:5b0e70:8", "const:4:8"]]
- 005b0e70 ["CALL", null, ["callee:00c59160:8"]]
+ 005b0e80 ["INT_ADD", "register:40f0:8", ["const:5b0e80:8", "const:4:8"]]
+ 005b0e80 ["CALL", null, ["callee:00c59160:8"]]
- 005b0e70 bytes 18a01a94
+ 005b0e80 bytes b8a01a94
- 005b0c68 ["COPY", "tmp:0:8", ["const:8d0:8"]]
- 005b0c68 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005b0c68 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005b0c68 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005b0c78 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 005b0c78 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005b0c78 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005b0c78 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005b0c68 bytes 73422391
+ 005b0c78 bytes 73422d91
- 005b0c70 ["COPY", "register:4048:8", ["const:2b8000:8"]]
+ 005b0c80 ["COPY", "register:4048:8", ["const:2b7000:8"]]
- 005b0c70 bytes 49e8ff90
+ 005b0c80 bytes 29e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d198aa528dd9cf108824ca44fee4511a"></a>

### [`005b1038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1038.md) → [`005b1048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md) FUN_005b1048

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005b0fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0fcc.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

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
      "definition_site": "005b107c",
      "incomplete_value": false,
      "site": "005b1088",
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
            "const:e04:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b106c",
      "incomplete_value": false,
      "site": "005b1078",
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
            "const:e8f:8"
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
      "005b107c",
      "PARAM",
      [
        "storage",
        "002b1e8f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005b107c",
      "PARAM",
      [
        "storage",
        "002b1e04",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1038.md#insn-005b1078) · [`005b1064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1038.md#insn-005b1064) · [`005b106c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1038.md#insn-005b106c)
- 新版 [`005b1088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b1088) · [`005b1074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b1074) · [`005b107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b107c)

~~~diff
- 005b1078 ["INT_ADD", "register:40f0:8", ["const:5b1078:8", "const:4:8"]]
- 005b1078 ["CALL", null, ["callee:00c59290:8"]]
+ 005b1088 ["INT_ADD", "register:40f0:8", ["const:5b1088:8", "const:4:8"]]
+ 005b1088 ["CALL", null, ["callee:00c59290:8"]]
- 005b1078 bytes e29f1a94
+ 005b1088 bytes 82a01a94
- 005b1064 ["INT_ADD", "register:40f0:8", ["const:5b1064:8", "const:4:8"]]
- 005b1064 ["CALL", null, ["callee:00c59280:8"]]
+ 005b1074 ["INT_ADD", "register:40f0:8", ["const:5b1074:8", "const:4:8"]]
+ 005b1074 ["CALL", null, ["callee:00c59280:8"]]
- 005b1064 bytes e39f1a94
+ 005b1074 bytes 83a01a94
- 005b106c ["COPY", "tmp:0:8", ["const:e8f:8"]]
- 005b106c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 005b106c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 005b106c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 005b107c ["COPY", "tmp:0:8", ["const:e04:8"]]
+ 005b107c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 005b107c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 005b107c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 005b106c bytes 423c3a91
+ 005b107c bytes 42103891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e4fd1685015bb77ca0d57068dedc5cd"></a>

### [`005b1398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1398.md) → [`005b13a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md) _INIT_60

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
      "definition_site": "005b13e4",
      "incomplete_value": true,
      "site": "005b1400",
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
      "definition_site": "005b13d4",
      "incomplete_value": true,
      "site": "005b13f0",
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
      "definition_site": "005b1408",
      "incomplete_value": true,
      "site": "005b1424",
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
      "definition_site": "005b13f8",
      "incomplete_value": true,
      "site": "005b1414",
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
      "definition_site": "005b15c8",
      "incomplete_value": false,
      "site": "005b15dc",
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
      "definition_site": "005b15b8",
      "incomplete_value": false,
      "site": "005b15cc",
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
      "005b13e4",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "005b1408",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "005b1428",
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
      "005b13e4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005b1408",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005b1428",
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

- 旧版 [`005b15cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1398.md#insn-005b15cc) · [`005b13c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1398.md#insn-005b13c4) · [`005b13cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1398.md#insn-005b13cc)
- 新版 [`005b15dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md#insn-005b15dc) · [`005b13d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md#insn-005b13d4)

~~~diff
- 005b15cc ["INT_ADD", "register:40f0:8", ["const:5b15cc:8", "const:4:8"]]
- 005b15cc ["CALL", null, ["callee:00c59160:8"]]
+ 005b15dc ["INT_ADD", "register:40f0:8", ["const:5b15dc:8", "const:4:8"]]
+ 005b15dc ["CALL", null, ["callee:00c59160:8"]]
- 005b15cc bytes 419e1a94
+ 005b15dc bytes e19e1a94
- 005b13c4 ["COPY", "tmp:0:8", ["const:8e8:8"]]
- 005b13c4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005b13c4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005b13c4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005b13d4 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 005b13d4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005b13d4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005b13d4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005b13c4 bytes 73a22391
+ 005b13d4 bytes 73a22d91
- 005b13cc ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 005b13cc bytes 29e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2dc451e36a3e7eba297af304e3c514e"></a>

### [`005b1904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1904.md) → [`005b1914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md) FUN_005b1914

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`005b18d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b18d4.md) [`005b2ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md) · 呼出先 8件 [`005b573c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b573c.md) [`005b5740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5740.md) [`005b57c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b57c0.md) [`005b57c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b57c4.md) [`00b37964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b37/00b37964.md)
- 新版 呼出元 2件 [`005b18e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b18e4.md) [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) · 呼出先 8件 [`005b574c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b574c.md) [`005b5750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5750.md) [`005b57d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57d0.md) [`005b57d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57d4.md) [`00b37be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37be8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b1944",
      "incomplete_value": false,
      "site": "005b1944",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b1934",
      "incomplete_value": false,
      "site": "005b1934",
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
            "const:750:8"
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
      "definition_site": "005b1988",
      "incomplete_value": false,
      "site": "005b1988",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b1978",
      "incomplete_value": false,
      "site": "005b1978",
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
            "const:7e0:8"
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
      "005b1944",
      "DATA",
      [
        "storage",
        "00c70750",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1978",
      "READ",
      [
        "storage",
        "00c70770",
        null,
        "pointer"
      ]
    ],
    [
      "005b1978",
      "READ",
      [
        "storage",
        "00c70778",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b1944",
      "DATA",
      [
        "storage",
        "00c709e0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1978",
      "READ",
      [
        "storage",
        "00c70a00",
        null,
        "pointer"
      ]
    ],
    [
      "005b1978",
      "READ",
      [
        "storage",
        "00c70a08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1904.md#insn-005b1988) · [`005b1930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1904.md#insn-005b1930) · [`005b1940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1904.md#insn-005b1940)
- 新版 [`005b1998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md#insn-005b1998) · [`005b1940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md#insn-005b1940) · [`005b1950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md#insn-005b1950)

~~~diff
- 005b1988 ["INT_ADD", "register:40f0:8", ["const:5b1988:8", "const:4:8"]]
- 005b1988 ["CALL", null, ["callee:00b37dd0:8"]]
+ 005b1998 ["INT_ADD", "register:40f0:8", ["const:5b1998:8", "const:4:8"]]
+ 005b1998 ["CALL", null, ["callee:00b37dd0:8"]]
- 005b1988 bytes 71181694
+ 005b1998 bytes 0e191694
- 005b1930 ["COPY", "tmp:0:8", ["const:750:8"]]
- 005b1930 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b1930 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b1930 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b1940 ["COPY", "tmp:0:8", ["const:9e0:8"]]
+ 005b1940 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b1940 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b1940 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b1930 bytes 08411d91
+ 005b1940 bytes 08812791
- 005b1940 ["INT_ADD", "register:40f0:8", ["const:5b1940:8", "const:4:8"]]
- 005b1940 ["CALL", null, ["callee:00b37d08:8"]]
+ 005b1950 ["INT_ADD", "register:40f0:8", ["const:5b1950:8", "const:4:8"]]
+ 005b1950 ["CALL", null, ["callee:00b37d08:8"]]
- 005b1940 bytes 51181694
+ 005b1950 bytes ee181694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-748b445be9cb18205be29b3293c76b52"></a>

### [`005b1a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1a40.md) → [`005b1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md) FUN_005b1a50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005b18d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b18d4.md) [`005b2ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md) · 呼出先 11件 [`005b5ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ac4.md) [`005b5ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ac8.md) [`005b5b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5b48.md) [`005b5b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5b4c.md) [`0087ad84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ad84.md)
- 新版 呼出元 2件 [`005b18e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b18e4.md) [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) · 呼出先 11件 [`005b5ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ad4.md) [`005b5ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ad8.md) [`005b5b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b58.md) [`005b5b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b5c.md) [`0087b0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0ec.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.03% / 新版 94.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b1aa8",
      "incomplete_value": true,
      "site": "005b1aa8",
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
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b1a98",
      "incomplete_value": true,
      "site": "005b1a98",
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
            "const:980:8"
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
      "definition_site": "005b1a70",
      "incomplete_value": false,
      "site": "005b1a80",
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
      "definition_site": "005b1a60",
      "incomplete_value": false,
      "site": "005b1a70",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b1a70",
      "PARAM",
      [
        "storage",
        "002a64e6",
        null,
        "undefined1"
      ]
    ],
    [
      "005b1aa8",
      "DATA",
      [
        "storage",
        "00c70980",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1adc",
      "READ",
      [
        "storage",
        "00c709a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b1a70",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "005b1aa8",
      "DATA",
      [
        "storage",
        "00c70c10",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1adc",
      "READ",
      [
        "storage",
        "00c70c30",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1a40.md#insn-005b1a60) · [`005b1a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1a40.md#insn-005b1a70) · [`005b1a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1a40.md#insn-005b1a80)
- 新版 [`005b1a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a70) · [`005b1a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a80) · [`005b1a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a90)

~~~diff
- 005b1a60 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 005b1a60 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005b1a60 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005b1a60 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005b1a70 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 005b1a70 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005b1a70 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005b1a70 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005b1a60 bytes 21981391
+ 005b1a70 bytes 21380f91
- 005b1a70 ["INT_ADD", "register:40f0:8", ["const:5b1a70:8", "const:4:8"]]
- 005b1a70 ["CALL", null, ["callee:00c594c0:8"]]
+ 005b1a80 ["INT_ADD", "register:40f0:8", ["const:5b1a80:8", "const:4:8"]]
+ 005b1a80 ["CALL", null, ["callee:00c594c0:8"]]
- 005b1a70 bytes f09d1a94
+ 005b1a80 bytes 909e1a94
- 005b1a80 ["INT_ADD", "register:40f0:8", ["const:5b1a80:8", "const:4:8"]]
- 005b1a80 ["CALL", null, ["callee:0087b0ec:8"]]
+ 005b1a90 ["INT_ADD", "register:40f0:8", ["const:5b1a90:8", "const:4:8"]]
+ 005b1a90 ["CALL", null, ["callee:0087b0ec:8"]]
- 005b1a80 bytes c1240b94
+ 005b1a90 bytes 97250b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e23ca01e5b5c49192f404d272b038bb"></a>

### [`005b1ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md) → [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) FUN_005b1bb8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b5744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5744.md) · 呼出先 6件 [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`004939f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md) [`005b1cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b5754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5754.md) · 呼出先 6件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md) [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "site": "005b1be8",
      "value": [
        "leaf",
        "ram:48d068:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b1bd8",
      "value": [
        "leaf",
        "ram:48d058:8"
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
      "005b1be8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d058"
      ]
    ]
  ],
  "added": [
    [
      "005b1be8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md#insn-005b1bd8) · [`005b1c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md#insn-005b1c0c) · [`005b1c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md#insn-005b1c18)
- 新版 [`005b1be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1be8) · [`005b1c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1c1c) · [`005b1c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1c28)

~~~diff
- 005b1bd8 ["INT_ADD", "register:40f0:8", ["const:5b1bd8:8", "const:4:8"]]
- 005b1bd8 ["CALL", null, ["ram:48d058:8"]]
+ 005b1be8 ["INT_ADD", "register:40f0:8", ["const:5b1be8:8", "const:4:8"]]
+ 005b1be8 ["CALL", null, ["ram:48d068:8"]]
- 005b1bd8 bytes 206dfb97
+ 005b1be8 bytes 206dfb97
- 005b1c0c ["INT_ADD", "register:40f0:8", ["const:5b1c0c:8", "const:4:8"]]
- 005b1c0c ["CALL", null, ["callee:0048d1c4:8"]]
+ 005b1c1c ["INT_ADD", "register:40f0:8", ["const:5b1c1c:8", "const:4:8"]]
+ 005b1c1c ["CALL", null, ["callee:0048d1c4:8"]]
- 005b1c0c bytes 6a6dfb97
+ 005b1c1c bytes 6a6dfb97
- 005b1c18 ["INT_ADD", "register:40f0:8", ["const:5b1c18:8", "const:4:8"]]
- 005b1c18 ["CALL", null, ["callee:00493a00:8"]]
+ 005b1c28 ["INT_ADD", "register:40f0:8", ["const:5b1c28:8", "const:4:8"]]
+ 005b1c28 ["CALL", null, ["callee:00493a00:8"]]
- 005b1c18 bytes 7687fb97
+ 005b1c28 bytes 7687fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4c107ca601805b66f5ef33bae9aaecd"></a>

### [`005b1cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md) → [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) FUN_005b1cd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b1ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md) · 呼出先 8件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005b5954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5954.md) [`005b5a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5a0c.md) [`005b5a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5a10.md) [`0087ad8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087a/0087ad8c.md)
- 新版 呼出元 1件 [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005b5964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md) [`005b5a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a1c.md) [`005b5a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a20.md) [`0087b0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0f4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.52% / 新版 96.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b1d94",
      "incomplete_value": false,
      "site": "005b1d94",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b1d84",
      "incomplete_value": false,
      "site": "005b1d84",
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
            "const:870:8"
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
      "definition_site": "005b1dc8",
      "incomplete_value": false,
      "site": "005b1dc8",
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
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b1db8",
      "incomplete_value": false,
      "site": "005b1db8",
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
            "const:900:8"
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
      "005b1d94",
      "DATA",
      [
        "storage",
        "00c70870",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1dc8",
      "DATA",
      [
        "storage",
        "00c70900",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1e14",
      "READ",
      [
        "storage",
        "00c70920",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b1d94",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1dc8",
      "DATA",
      [
        "storage",
        "00c70b90",
        null,
        "undefined *"
      ]
    ],
    [
      "005b1e14",
      "READ",
      [
        "storage",
        "00c70bb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md#insn-005b1da8) · [`005b1d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md#insn-005b1d24) · [`005b1d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1cc0.md#insn-005b1d60)
- 新版 [`005b1db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1db8) · [`005b1d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1d34) · [`005b1d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1d70)

~~~diff
- 005b1da8 ["INT_ADD", "register:40f0:8", ["const:5b1da8:8", "const:4:8"]]
- 005b1da8 ["CALL", null, ["callee:0043be90:8"]]
+ 005b1db8 ["INT_ADD", "register:40f0:8", ["const:5b1db8:8", "const:4:8"]]
+ 005b1db8 ["CALL", null, ["callee:0043be90:8"]]
- 005b1da8 bytes 3628fa97
+ 005b1db8 bytes 3628fa97
- 005b1d24 ["INT_ADD", "register:40f0:8", ["const:5b1d24:8", "const:4:8"]]
- 005b1d24 ["CALL", null, ["callee:0043be90:8"]]
+ 005b1d34 ["INT_ADD", "register:40f0:8", ["const:5b1d34:8", "const:4:8"]]
+ 005b1d34 ["CALL", null, ["callee:0043be90:8"]]
- 005b1d24 bytes 5728fa97
+ 005b1d34 bytes 5728fa97
- 005b1d60 ["INT_ADD", "register:40f0:8", ["const:5b1d60:8", "const:4:8"]]
- 005b1d60 ["CALL", null, ["callee:0043be90:8"]]
+ 005b1d70 ["INT_ADD", "register:40f0:8", ["const:5b1d70:8", "const:4:8"]]
+ 005b1d70 ["CALL", null, ["callee:0043be90:8"]]
- 005b1d60 bytes 4828fa97
+ 005b1d70 bytes 4828fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02ab1a4f0973e3b17ccaa1c7ce38a790"></a>

### [`005b1f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md) → [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) FUN_005b1f84

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b5acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5acc.md) · 呼出先 7件 [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`004939f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md) [`005b20c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005b5adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5adc.md) · 呼出先 7件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md) [`005b20d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.36% / 新版 98.36%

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
      "site": "005b1fb4",
      "value": [
        "leaf",
        "ram:48d068:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b1fa4",
      "value": [
        "leaf",
        "ram:48d058:8"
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
      "005b1fb4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d058"
      ]
    ]
  ],
  "added": [
    [
      "005b1fb4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md#insn-005b1fa4) · [`005b1fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md#insn-005b1fd8) · [`005b1fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md#insn-005b1fe4)
- 新版 [`005b1fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md#insn-005b1fb4) · [`005b1fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md#insn-005b1fe8) · [`005b1ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md#insn-005b1ff4)

~~~diff
- 005b1fa4 ["INT_ADD", "register:40f0:8", ["const:5b1fa4:8", "const:4:8"]]
- 005b1fa4 ["CALL", null, ["ram:48d058:8"]]
+ 005b1fb4 ["INT_ADD", "register:40f0:8", ["const:5b1fb4:8", "const:4:8"]]
+ 005b1fb4 ["CALL", null, ["ram:48d068:8"]]
- 005b1fa4 bytes 2d6cfb97
+ 005b1fb4 bytes 2d6cfb97
- 005b1fd8 ["INT_ADD", "register:40f0:8", ["const:5b1fd8:8", "const:4:8"]]
- 005b1fd8 ["CALL", null, ["callee:0048d1c4:8"]]
+ 005b1fe8 ["INT_ADD", "register:40f0:8", ["const:5b1fe8:8", "const:4:8"]]
+ 005b1fe8 ["CALL", null, ["callee:0048d1c4:8"]]
- 005b1fd8 bytes 776cfb97
+ 005b1fe8 bytes 776cfb97
- 005b1fe4 ["INT_ADD", "register:40f0:8", ["const:5b1fe4:8", "const:4:8"]]
- 005b1fe4 ["CALL", null, ["callee:00493a00:8"]]
+ 005b1ff4 ["INT_ADD", "register:40f0:8", ["const:5b1ff4:8", "const:4:8"]]
+ 005b1ff4 ["CALL", null, ["callee:00493a00:8"]]
- 005b1fe4 bytes 8386fb97
+ 005b1ff4 bytes 8386fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c149c71177a81d247cc26e3e96049c2"></a>

### [`005b20c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md) → [`005b20d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md) FUN_005b20d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`005b1f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md) [`005b5988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5988.md) · 呼出先 6件 [`005b2214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md) [`005b5bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5bfc.md) [`005b5c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c00.md) [`005b5ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ec8.md) [`005b5ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ecc.md)
- 新版 呼出元 2件 [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`005b5998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5998.md) · 呼出先 6件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) [`005b5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c0c.md) [`005b5c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c10.md) [`005b5ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ed8.md) [`005b5edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5edc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b2114",
      "incomplete_value": false,
      "site": "005b2114",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2104",
      "incomplete_value": false,
      "site": "005b2104",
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
            "const:b50:8"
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
      "005b20fc",
      "DATA",
      [
        "storage",
        "00c70a80",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2114",
      "DATA",
      [
        "storage",
        "00c70b50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b214c",
      "READ",
      [
        "storage",
        "00c70b70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b20fc",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2114",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b214c",
      "READ",
      [
        "storage",
        "00c70e00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md#insn-005b2114) · [`005b20e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md#insn-005b20e8) · [`005b2100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md#insn-005b2100)
- 新版 [`005b2124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b2124) · [`005b20f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b20f8) · [`005b2110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b2110)

~~~diff
- 005b2114 ["INT_ADD", "register:40f0:8", ["const:5b2114:8", "const:4:8"]]
- 005b2114 ["CALL", null, ["callee:005b2224:8"]]
+ 005b2124 ["INT_ADD", "register:40f0:8", ["const:5b2124:8", "const:4:8"]]
+ 005b2124 ["CALL", null, ["callee:005b2224:8"]]
- 005b2114 bytes 40000094
+ 005b2124 bytes 40000094
- 005b20e8 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 005b20e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b20e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b20e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b20f8 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 005b20f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b20f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b20f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b20e8 bytes 08012a91
+ 005b20f8 bytes 08413491
- 005b2100 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b2100 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b2100 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b2100 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b2110 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 005b2110 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2110 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2110 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b2100 bytes 08412d91
+ 005b2110 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a00af4102ece2dac073a09f888f7657"></a>

### [`005b2214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md) → [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) FUN_005b2224

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b20c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b20c0.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005b5244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5244.md) [`005b7b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7b24.md) [`005b7b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7b9c.md)
- 新版 呼出元 1件 [`005b20d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005b5254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md) [`005b7b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md) [`005b7bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.58% / 新版 98.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b22ec",
      "incomplete_value": false,
      "site": "005b22ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b22dc",
      "incomplete_value": false,
      "site": "005b22dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "005b22ec",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2360",
      "READ",
      [
        "storage",
        "00c71768",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b22ec",
      "DATA",
      [
        "storage",
        "00c719d0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2360",
      "READ",
      [
        "storage",
        "00c719f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md#insn-005b2250) · [`005b2260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md#insn-005b2260) · [`005b2274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2214.md#insn-005b2274)
- 新版 [`005b2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b2260) · [`005b2270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b2270) · [`005b2284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b2284)

~~~diff
- 005b2250 ["INT_ADD", "register:40f0:8", ["const:5b2250:8", "const:4:8"]]
- 005b2250 ["CALL", null, ["callee:005b5254:8"]]
+ 005b2260 ["INT_ADD", "register:40f0:8", ["const:5b2260:8", "const:4:8"]]
+ 005b2260 ["CALL", null, ["callee:005b5254:8"]]
- 005b2250 bytes fd0b0094
+ 005b2260 bytes fd0b0094
- 005b2260 ["INT_ADD", "register:40f0:8", ["const:5b2260:8", "const:4:8"]]
- 005b2260 ["CALL", null, ["callee:005b7bac:8"]]
+ 005b2270 ["INT_ADD", "register:40f0:8", ["const:5b2270:8", "const:4:8"]]
+ 005b2270 ["CALL", null, ["callee:005b7bac:8"]]
- 005b2260 bytes 4f160094
+ 005b2270 bytes 4f160094
- 005b2274 ["INT_ADD", "register:40f0:8", ["const:5b2274:8", "const:4:8"]]
- 005b2274 ["CALL", null, ["callee:005b7b34:8"]]
+ 005b2284 ["INT_ADD", "register:40f0:8", ["const:5b2284:8", "const:4:8"]]
+ 005b2284 ["CALL", null, ["callee:005b7b34:8"]]
- 005b2274 bytes 2c160094
+ 005b2284 bytes 2c160094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-192fc5328aabba1bb0b33cba6ee5fa6a"></a>

### [`005b26e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b26e0.md) → [`005b26f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md) FUN_005b26f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`005b5ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ed0.md) [`005b61f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61f8.md) [`005b67c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b67c0.md) [`005b6b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6b50.md) [`005b6c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6c70.md) · 呼出先 6件 [`005b251c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b251c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ff0.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md)
- 新版 呼出元 6件 [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) [`005b6208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6208.md) [`005b67d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67d0.md) [`005b6b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b60.md) [`005b6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c80.md) · 呼出先 6件 [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005b2740",
      "incomplete_value": false,
      "site": "005b2748",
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
            "const:712:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2730",
      "incomplete_value": false,
      "site": "005b2738",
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
            "const:82a:8"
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
      "definition_site": "005b278c",
      "incomplete_value": false,
      "site": "005b2798",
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
            "const:e0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b277c",
      "incomplete_value": false,
      "site": "005b2788",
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
            "const:e98:8"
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
      "definition_site": "005b2800",
      "incomplete_value": false,
      "site": "005b2808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:697:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b27f0",
      "incomplete_value": false,
      "site": "005b27f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:722:8"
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
      "005b2740",
      "PARAM",
      [
        "storage",
        "002a582a",
        null,
        null
      ]
    ],
    [
      "005b278c",
      "PARAM",
      [
        "storage",
        "002a8e98",
        null,
        null
      ]
    ],
    [
      "005b2800",
      "PARAM",
      [
        "storage",
        "002ab722",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b2740",
      "PARAM",
      [
        "storage",
        "002a5712",
        null,
        null
      ]
    ],
    [
      "005b278c",
      "PARAM",
      [
        "storage",
        "002a8e0d",
        null,
        null
      ]
    ],
    [
      "005b2800",
      "PARAM",
      [
        "storage",
        "002ab697",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b26e0.md#insn-005b2738) · [`005b2788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b26e0.md#insn-005b2788) · [`005b27f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b26e0.md#insn-005b27f8)
- 新版 [`005b2748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2748) · [`005b2798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2798) · [`005b2808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2808)

~~~diff
- 005b2738 ["INT_ADD", "register:40f0:8", ["const:5b2738:8", "const:4:8"]]
- 005b2738 ["CALL", null, ["callee:00c594c0:8"]]
+ 005b2748 ["INT_ADD", "register:40f0:8", ["const:5b2748:8", "const:4:8"]]
+ 005b2748 ["CALL", null, ["callee:00c594c0:8"]]
- 005b2738 bytes be9a1a94
+ 005b2748 bytes 5e9b1a94
- 005b2788 ["INT_ADD", "register:40f0:8", ["const:5b2788:8", "const:4:8"]]
- 005b2788 ["CALL", null, ["callee:00c59290:8"]]
+ 005b2798 ["INT_ADD", "register:40f0:8", ["const:5b2798:8", "const:4:8"]]
+ 005b2798 ["CALL", null, ["callee:00c59290:8"]]
- 005b2788 bytes 1e9a1a94
+ 005b2798 bytes be9a1a94
- 005b27f8 ["INT_ADD", "register:40f0:8", ["const:5b27f8:8", "const:4:8"]]
- 005b27f8 ["CALL", null, ["callee:00c594c0:8"]]
+ 005b2808 ["INT_ADD", "register:40f0:8", ["const:5b2808:8", "const:4:8"]]
+ 005b2808 ["CALL", null, ["callee:00c594c0:8"]]
- 005b27f8 bytes 8e9a1a94
+ 005b2808 bytes 2e9b1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f13f0d9ad5705993ec5644893c15ee0e"></a>

### [`005b28a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b28a4.md) → [`005b28b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b28b4.md) FUN_005b28b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005b289c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b289c.md) [`005b42bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42bc.md) · 呼出先 6件 [`005b5f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f94.md) [`005b5f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f98.md) [`005b6034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6034.md) [`005b6038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6038.md) [`0087b5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087b/0087b5e8.md)
- 新版 呼出元 2件 [`005b28ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b28ac.md) [`005b42cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42cc.md) · 呼出先 6件 [`005b5fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5fa4.md) [`005b5fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5fa8.md) [`005b6044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6044.md) [`005b6048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6048.md) [`0087b950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b950.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.64% / 新版 94.64%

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
      "site": "005b2910",
      "value": [
        "leaf",
        "ram:87b950:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b2900",
      "value": [
        "leaf",
        "ram:87b5e8:8"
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
      "005b28e0",
      "DATA",
      [
        "storage",
        "00c70be0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b28f4",
      "DATA",
      [
        "storage",
        "00c70c60",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2910",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0087b5e8"
      ]
    ]
  ],
  "added": [
    [
      "005b28e0",
      "DATA",
      [
        "storage",
        "00c70e70",
        null,
        "undefined *"
      ]
    ],
    [
      "005b28f4",
      "DATA",
      [
        "storage",
        "00c70ef0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2910",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0087b950"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b28a4.md#insn-005b2900) · [`005b28bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b28a4.md#insn-005b28bc) · [`005b28e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b28a4.md#insn-005b28e0)
- 新版 [`005b2910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b28b4.md#insn-005b2910) · [`005b28cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b28b4.md#insn-005b28cc) · [`005b28f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b28b4.md#insn-005b28f0)

~~~diff
- 005b2900 ["INT_ADD", "register:40f0:8", ["const:5b2900:8", "const:4:8"]]
- 005b2900 ["CALL", null, ["ram:87b5e8:8"]]
+ 005b2910 ["INT_ADD", "register:40f0:8", ["const:5b2910:8", "const:4:8"]]
+ 005b2910 ["CALL", null, ["ram:87b950:8"]]
- 005b2900 bytes 3a230b94
+ 005b2910 bytes 10240b94
- 005b28bc ["COPY", "tmp:0:8", ["const:be0:8"]]
- 005b28bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b28bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b28bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b28cc ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 005b28cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b28cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b28cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b28bc bytes 29812f91
+ 005b28cc bytes 29c13991
- 005b28e0 ["COPY", "tmp:0:8", ["const:c60:8"]]
- 005b28e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b28e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b28e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b28f0 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 005b28f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b28f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b28f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b28e0 bytes 08813191
+ 005b28f0 bytes 08c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9979764858fffd109ff5105c30d8c34"></a>

### [`005b2a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2a00.md) → [`005b2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md) FUN_005b2a10

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b5f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f9c.md) · 呼出先 6件 [`005b2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md) [`005b60c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60c8.md) [`005b60cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60cc.md) [`005b61f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61f0.md) [`005b61f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61f4.md)
- 新版 呼出元 1件 [`005b5fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5fac.md) · 呼出先 6件 [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) [`005b60d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60d8.md) [`005b60dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60dc.md) [`005b6200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6200.md) [`005b6204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6204.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b2a38",
      "incomplete_value": false,
      "site": "005b2a38",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2a28",
      "incomplete_value": false,
      "site": "005b2a28",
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
            "const:ce0:8"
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
      "definition_site": "005b2a4c",
      "incomplete_value": false,
      "site": "005b2a4c",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2a3c",
      "incomplete_value": false,
      "site": "005b2a3c",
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
            "const:d60:8"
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
      "005b2a38",
      "DATA",
      [
        "storage",
        "00c70ce0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2a4c",
      "DATA",
      [
        "storage",
        "00c70d60",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2a84",
      "READ",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b2a38",
      "DATA",
      [
        "storage",
        "00c70f70",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2a4c",
      "DATA",
      [
        "storage",
        "00c70ff0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2a84",
      "READ",
      [
        "storage",
        "00c71010",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2a00.md#insn-005b2a38) · [`005b2a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2a00.md#insn-005b2a4c) · [`005b2a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2a00.md#insn-005b2a24)
- 新版 [`005b2a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md#insn-005b2a48) · [`005b2a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md#insn-005b2a5c) · [`005b2a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md#insn-005b2a34)

~~~diff
- 005b2a38 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005b2a38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b2a38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b2a38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b2a48 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 005b2a48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2a48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2a48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b2a38 bytes 08813591
+ 005b2a48 bytes 08c13f91
- 005b2a4c ["INT_ADD", "register:40f0:8", ["const:5b2a4c:8", "const:4:8"]]
- 005b2a4c ["CALL", null, ["callee:005b2b5c:8"]]
+ 005b2a5c ["INT_ADD", "register:40f0:8", ["const:5b2a5c:8", "const:4:8"]]
+ 005b2a5c ["CALL", null, ["callee:005b2b5c:8"]]
- 005b2a4c bytes 40000094
+ 005b2a5c bytes 40000094
- 005b2a24 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 005b2a24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b2a24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b2a24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b2a34 ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 005b2a34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2a34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2a34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b2a24 bytes 08813391
+ 005b2a34 bytes 08c13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a2d66458e2b4d024e849f227032abe7"></a>

### [`005b2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md) → [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) FUN_005b2b5c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b2a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2a00.md) · 呼出先 14件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`0059f860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059f/0059f860.md) [`005b84cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b84cc.md)
- 新版 呼出元 1件 [`005b2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md) [`005b84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b2c18",
      "incomplete_value": false,
      "site": "005b2c1c",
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
      "definition_site": "005b2c08",
      "incomplete_value": false,
      "site": "005b2c0c",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b2ca8",
      "incomplete_value": false,
      "site": "005b2ca8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2c98",
      "incomplete_value": false,
      "site": "005b2c98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:840:8"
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
      "005b2c1c",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2ca8",
      "DATA",
      [
        "storage",
        "00c71840",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2d1c",
      "READ",
      [
        "storage",
        "00c71868",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b2c1c",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2ca8",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2d1c",
      "READ",
      [
        "storage",
        "00c71af8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md#insn-005b2b80) · [`005b2bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md#insn-005b2bac) · [`005b2bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2b4c.md#insn-005b2bb8)
- 新版 [`005b2b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2b90) · [`005b2bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2bbc) · [`005b2bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2bc8)

~~~diff
- 005b2b80 ["INT_ADD", "register:40f0:8", ["const:5b2b80:8", "const:4:8"]]
- 005b2b80 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b2b90 ["INT_ADD", "register:40f0:8", ["const:5b2b90:8", "const:4:8"]]
+ 005b2b90 ["CALL", null, ["callee:00c591c0:8"]]
- 005b2b80 bytes ec981a94
+ 005b2b90 bytes 8c991a94
- 005b2bac ["INT_ADD", "register:40f0:8", ["const:5b2bac:8", "const:4:8"]]
- 005b2bac ["CALL", null, ["callee:0043be90:8"]]
+ 005b2bbc ["INT_ADD", "register:40f0:8", ["const:5b2bbc:8", "const:4:8"]]
+ 005b2bbc ["CALL", null, ["callee:0043be90:8"]]
- 005b2bac bytes b524fa97
+ 005b2bbc bytes b524fa97
- 005b2bb8 ["INT_ADD", "register:40f0:8", ["const:5b2bb8:8", "const:4:8"]]
- 005b2bb8 ["CALL", null, ["callee:0059f870:8"]]
+ 005b2bc8 ["INT_ADD", "register:40f0:8", ["const:5b2bc8:8", "const:4:8"]]
+ 005b2bc8 ["CALL", null, ["callee:0059f870:8"]]
- 005b2bb8 bytes 2ab3ff97
+ 005b2bc8 bytes 2ab3ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69008450b249ffd3d2896849a4dc00d3"></a>

### [`005b2ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md) → [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) FUN_005b2f08

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) · 呼出先 9件 [`005b1904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1904.md) [`005b1a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1a40.md) [`005b3080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3080.md) [`005b32d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md) [`005b6290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6290.md)
- 新版 呼出元 1件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 9件 [`005b1914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md) [`005b1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md) [`005b3090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md) [`005b32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md) [`005b62a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b2f44",
      "incomplete_value": false,
      "site": "005b2f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2f34",
      "incomplete_value": false,
      "site": "005b2f34",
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
            "const:de0:8"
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
      "definition_site": "005b2f94",
      "incomplete_value": false,
      "site": "005b2f94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2f84",
      "incomplete_value": false,
      "site": "005b2f84",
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
            "const:e70:8"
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
      "005b2f44",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2f80",
      "READ",
      [
        "storage",
        "00c70e00",
        null,
        "pointer"
      ]
    ],
    [
      "005b2f80",
      "READ",
      [
        "storage",
        "00c70e08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b2f44",
      "DATA",
      [
        "storage",
        "00c71070",
        null,
        "undefined *"
      ]
    ],
    [
      "005b2f80",
      "READ",
      [
        "storage",
        "00c71090",
        null,
        "pointer"
      ]
    ],
    [
      "005b2f80",
      "READ",
      [
        "storage",
        "00c71098",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md#insn-005b2f74) · [`005b2f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md#insn-005b2f2c) · [`005b2f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b2ef8.md#insn-005b2f30)
- 新版 [`005b2f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f84) · [`005b2f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f3c) · [`005b2f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f40)

~~~diff
- 005b2f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b2f74 ["INT_ADD", "register:40f0:8", ["const:5b2f74:8", "const:4:8"]]
- 005b2f74 ["CALLIND", null, ["register:0:8"]]
+ 005b2f84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b2f84 ["INT_ADD", "register:40f0:8", ["const:5b2f84:8", "const:4:8"]]
+ 005b2f84 ["CALLIND", null, ["register:0:8"]]
- 005b2f74 bytes 00013fd6
+ 005b2f84 bytes 00013fd6
- 005b2f2c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b2f3c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b2f2c bytes e83500d0
+ 005b2f3c bytes e83500f0
- 005b2f30 ["COPY", "tmp:0:8", ["const:de0:8"]]
- 005b2f30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b2f30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b2f30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b2f40 ["COPY", "tmp:0:8", ["const:70:8"]]
+ 005b2f40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2f40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b2f40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b2f30 bytes 08813791
+ 005b2f40 bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50e6a1d255306d25dbe414f7ff1d3983"></a>

### [`005b3530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md) → [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) FUN_005b3540

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005b6298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6298.md) · 呼出先 9件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`005b0fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0fcc.md) [`005b3738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md) [`005b5604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5604.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`005b62a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a8.md) · 呼出先 9件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) [`005b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md) [`005b5614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5614.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.52% / 新版 93.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b35fc",
      "incomplete_value": true,
      "site": "005b360c",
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
                "const:a91:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b35ec",
      "incomplete_value": true,
      "site": "005b35fc",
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
                "const:b1c:8"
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
      "definition_site": "005b35fc",
      "incomplete_value": true,
      "site": "005b360c",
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
      "definition_site": "005b35ec",
      "incomplete_value": true,
      "site": "005b35fc",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3630",
      "incomplete_value": false,
      "site": "005b3640",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3620",
      "incomplete_value": false,
      "site": "005b3630",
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
            "const:700:8"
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
      "005b35fc",
      "READ",
      [
        "storage",
        "002a7b1c",
        null,
        null
      ]
    ],
    [
      "005b35fc",
      "READ",
      [
        "storage",
        "002a7b2c",
        null,
        null
      ]
    ],
    [
      "005b3610",
      "READ",
      [
        "storage",
        "002a7b3c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b35fc",
      "READ",
      [
        "storage",
        "002a7a91",
        null,
        null
      ]
    ],
    [
      "005b35fc",
      "READ",
      [
        "storage",
        "002a7aa1",
        null,
        null
      ]
    ],
    [
      "005b3610",
      "READ",
      [
        "storage",
        "002a7ab1",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md#insn-005b3620) · [`005b35dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md#insn-005b35dc) · [`005b35e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md#insn-005b35e4)
- 新版 [`005b3630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md#insn-005b3630) · [`005b35ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md#insn-005b35ec) · [`005b35f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md#insn-005b35f4)

~~~diff
- 005b3620 ["COPY", "tmp:0:8", ["const:700:8"]]
- 005b3620 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b3620 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b3620 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b3630 ["COPY", "tmp:0:8", ["const:990:8"]]
+ 005b3630 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3630 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3630 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b3620 bytes 08011c91
+ 005b3630 bytes 08412691
- 005b35dc ["INT_ADD", "register:40f0:8", ["const:5b35dc:8", "const:4:8"]]
- 005b35dc ["CALL", null, ["callee:00c591c0:8"]]
+ 005b35ec ["INT_ADD", "register:40f0:8", ["const:5b35ec:8", "const:4:8"]]
+ 005b35ec ["CALL", null, ["callee:00c591c0:8"]]
- 005b35dc bytes 55961a94
+ 005b35ec bytes f5961a94
- 005b35e4 ["COPY", "tmp:0:8", ["const:b1c:8"]]
- 005b35e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b35e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b35e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b35f4 ["COPY", "tmp:0:8", ["const:a91:8"]]
+ 005b35f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b35f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b35f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b35e4 bytes 08712c91
+ 005b35f4 bytes 08452a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-092e0adfc97c4469b8b0634f49a92de0"></a>

### [`005b3738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md) → [`005b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md) FUN_005b3748

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`005b3530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3530.md) [`005b3734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3734.md) [`005b63ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63ec.md) · 呼出先 6件 [`005b654c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b654c.md) [`005b6550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6550.md) [`005b65dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b65dc.md) [`005b65e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b65e0.md) [`0087bc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087b/0087bc5c.md)
- 新版 呼出元 3件 [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) [`005b3744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3744.md) [`005b63fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md) · 呼出先 6件 [`005b655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b655c.md) [`005b6560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6560.md) [`005b65ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65ec.md) [`005b65f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65f0.md) [`0087bfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087bfc4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3774",
      "incomplete_value": false,
      "site": "005b3774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3764",
      "incomplete_value": false,
      "site": "005b3764",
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
            "const:f00:8"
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
      "definition_site": "005b3788",
      "incomplete_value": false,
      "site": "005b3788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3778",
      "incomplete_value": false,
      "site": "005b3778",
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
            "const:f80:8"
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
      "005b3774",
      "DATA",
      [
        "storage",
        "00c70f00",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3788",
      "DATA",
      [
        "storage",
        "00c70f80",
        null,
        "undefined *"
      ]
    ],
    [
      "005b37cc",
      "READ",
      [
        "storage",
        "00c70fa0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b3774",
      "DATA",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3788",
      "DATA",
      [
        "storage",
        "00c71210",
        null,
        "undefined *"
      ]
    ],
    [
      "005b37cc",
      "READ",
      [
        "storage",
        "00c71230",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md#insn-005b3774) · [`005b375c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md#insn-005b375c) · [`005b3760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3738.md#insn-005b3760)
- 新版 [`005b3784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b3784) · [`005b376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b376c) · [`005b3770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b3770)

~~~diff
- 005b3774 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 005b3774 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b3774 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b3774 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b3784 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005b3784 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3784 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3784 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b3774 bytes 08013e91
+ 005b3784 bytes 08410891
- 005b375c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b376c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b375c bytes e83500b0
+ 005b376c bytes e83500d0
- 005b3760 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 005b3760 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b3760 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b3760 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b3770 ["COPY", "tmp:0:8", ["const:190:8"]]
+ 005b3770 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3770 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3770 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b3760 bytes 08013c91
+ 005b3770 bytes 08410691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4690b455bb3e5339f3c5c74c3c67a7b"></a>

### [`005b3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3894.md) → [`005b38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md) FUN_005b38a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b6554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6554.md) · 呼出先 6件 [`005b39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md) [`005b6690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6690.md) [`005b6694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6694.md) [`005b67b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b67b8.md) [`005b67bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b67bc.md)
- 新版 呼出元 1件 [`005b6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6564.md) · 呼出先 6件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) [`005b66a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a0.md) [`005b66a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a4.md) [`005b67c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67c8.md) [`005b67cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b38cc",
      "incomplete_value": false,
      "site": "005b38cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b38bc",
      "incomplete_value": false,
      "site": "005b38bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:0:8"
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
      "definition_site": "005b38e4",
      "incomplete_value": false,
      "site": "005b38e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b38d4",
      "incomplete_value": false,
      "site": "005b38d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:80:8"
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
      "005b38cc",
      "DATA",
      [
        "storage",
        "00c71000",
        null,
        "undefined *"
      ]
    ],
    [
      "005b38e4",
      "DATA",
      [
        "storage",
        "00c71080",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3920",
      "READ",
      [
        "storage",
        "00c710a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b38cc",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ],
    [
      "005b38e4",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3920",
      "READ",
      [
        "storage",
        "00c71330",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b38cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3894.md#insn-005b38cc) · [`005b38b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3894.md#insn-005b38b8) · [`005b38e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3894.md#insn-005b38e8)
- 新版 [`005b38dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md#insn-005b38dc) · [`005b38c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md#insn-005b38c8) · [`005b38f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md#insn-005b38f8)

~~~diff
- 005b38cc ["COPY", "tmp:0:8", ["const:80:8"]]
- 005b38cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b38cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b38cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b38dc ["COPY", "tmp:0:8", ["const:310:8"]]
+ 005b38dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b38dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b38dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b38cc bytes 08010291
+ 005b38dc bytes 08410c91
- 005b38b8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 005b38b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b38b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b38b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b38c8 ["COPY", "tmp:0:8", ["const:290:8"]]
+ 005b38c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b38c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b38c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b38b8 bytes 08010091
+ 005b38c8 bytes 08410a91
- 005b38e8 ["INT_ADD", "register:40f0:8", ["const:5b38e8:8", "const:4:8"]]
- 005b38e8 ["CALL", null, ["callee:005b39f8:8"]]
+ 005b38f8 ["INT_ADD", "register:40f0:8", ["const:5b38f8:8", "const:4:8"]]
+ 005b38f8 ["CALL", null, ["callee:005b39f8:8"]]
- 005b38e8 bytes 40000094
+ 005b38f8 bytes 40000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ae84fe5f4cf93afa12ed0f66685862e"></a>

### [`005b39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md) → [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) FUN_005b39f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3894.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`0059d6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059d/0059d6b4.md) [`005b80e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b80e8.md) [`005b8434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b8434.md)
- 新版 呼出元 1件 [`005b38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md) [`005b80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md) [`005b8444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.60% / 新版 97.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3b34",
      "incomplete_value": false,
      "site": "005b3b38",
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
      "definition_site": "005b3b24",
      "incomplete_value": false,
      "site": "005b3b28",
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
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3bc8",
      "incomplete_value": false,
      "site": "005b3bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3bb8",
      "incomplete_value": false,
      "site": "005b3bb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "005b3b38",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3bc8",
      "DATA",
      [
        "storage",
        "00c717c0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3c3c",
      "READ",
      [
        "storage",
        "00c717e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b3b38",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3bc8",
      "DATA",
      [
        "storage",
        "00c71a50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3c3c",
      "READ",
      [
        "storage",
        "00c71a78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md#insn-005b3a98) · [`005b3ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md#insn-005b3ad4) · [`005b3ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b39e8.md#insn-005b3ae8)
- 新版 [`005b3aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3aa8) · [`005b3ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3ae4) · [`005b3af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3af8)

~~~diff
- 005b3a98 ["INT_ADD", "register:40f0:8", ["const:5b3a98:8", "const:4:8"]]
- 005b3a98 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b3aa8 ["INT_ADD", "register:40f0:8", ["const:5b3aa8:8", "const:4:8"]]
+ 005b3aa8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b3a98 bytes 26951a94
+ 005b3aa8 bytes c6951a94
- 005b3ad4 ["INT_ADD", "register:40f0:8", ["const:5b3ad4:8", "const:4:8"]]
- 005b3ad4 ["CALL", null, ["callee:0059d6c4:8"]]
+ 005b3ae4 ["INT_ADD", "register:40f0:8", ["const:5b3ae4:8", "const:4:8"]]
+ 005b3ae4 ["CALL", null, ["callee:0059d6c4:8"]]
- 005b3ad4 bytes f8a6ff97
+ 005b3ae4 bytes f8a6ff97
- 005b3ae8 ["INT_ADD", "register:40f0:8", ["const:5b3ae8:8", "const:4:8"]]
- 005b3ae8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b3af8 ["INT_ADD", "register:40f0:8", ["const:5b3af8:8", "const:4:8"]]
+ 005b3af8 ["CALL", null, ["callee:00c591e0:8"]]
- 005b3ae8 bytes 1a951a94
+ 005b3af8 bytes ba951a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da0357969f9b4f732282a1ee0d4f79dd"></a>

### [`005b3e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3e18.md) → [`005b3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md) FUN_005b3e28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) · 呼出先 6件 [`005b3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md) [`005b6850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6850.md) [`005b6854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6854.md) [`005b6b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6b48.md) [`005b6b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6b4c.md)
- 新版 呼出元 1件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 6件 [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) [`005b6860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6860.md) [`005b6864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6864.md) [`005b6b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b58.md) [`005b6b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b5c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3e50",
      "incomplete_value": false,
      "site": "005b3e50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3e40",
      "incomplete_value": false,
      "site": "005b3e40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3e64",
      "incomplete_value": false,
      "site": "005b3e64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3e54",
      "incomplete_value": false,
      "site": "005b3e54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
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
      "005b3e50",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3e64",
      "DATA",
      [
        "storage",
        "00c711e0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3e9c",
      "READ",
      [
        "storage",
        "00c71200",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b3e50",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3e64",
      "DATA",
      [
        "storage",
        "00c71470",
        null,
        "undefined *"
      ]
    ],
    [
      "005b3e9c",
      "READ",
      [
        "storage",
        "00c71490",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3e18.md#insn-005b3e50) · [`005b3e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3e18.md#insn-005b3e64) · [`005b3e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3e18.md#insn-005b3e3c)
- 新版 [`005b3e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md#insn-005b3e60) · [`005b3e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md#insn-005b3e74) · [`005b3e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md#insn-005b3e4c)

~~~diff
- 005b3e50 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 005b3e50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b3e50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b3e50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b3e60 ["COPY", "tmp:0:8", ["const:470:8"]]
+ 005b3e60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3e60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3e60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b3e50 bytes 08810791
+ 005b3e60 bytes 08c11191
- 005b3e64 ["INT_ADD", "register:40f0:8", ["const:5b3e64:8", "const:4:8"]]
- 005b3e64 ["CALL", null, ["callee:005b3f74:8"]]
+ 005b3e74 ["INT_ADD", "register:40f0:8", ["const:5b3e74:8", "const:4:8"]]
+ 005b3e74 ["CALL", null, ["callee:005b3f74:8"]]
- 005b3e64 bytes 40000094
+ 005b3e74 bytes 40000094
- 005b3e3c ["COPY", "tmp:0:8", ["const:100:8"]]
- 005b3e3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b3e3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b3e3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b3e4c ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005b3e4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3e4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b3e4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b3e3c bytes 08010491
+ 005b3e4c bytes 08410e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbc7cff803444debcb1dbf5de1d858c6"></a>

### [`005b3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md) → [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) FUN_005b3f74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b3e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3e18.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md) [`005b7574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7574.md) [`005b7910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7910.md)
- 新版 呼出元 1件 [`005b3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`005b7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md) [`005b7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.62% / 新版 95.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3fc8",
      "incomplete_value": true,
      "site": "005b3fcc",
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
                "const:108:8"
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
      "definition_site": "005b3fb8",
      "incomplete_value": true,
      "site": "005b3fbc",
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
                "const:e78:8"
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b41a0",
      "incomplete_value": false,
      "site": "005b41a4",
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
      "definition_site": "005b4190",
      "incomplete_value": false,
      "site": "005b4194",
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
      "005b3fcc",
      "DATA",
      [
        "storage",
        "00c6ee88",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4044",
      "DATA",
      [
        "storage",
        "00c716b0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b40b8",
      "READ",
      [
        "storage",
        "00c716d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b3fcc",
      "DATA",
      [
        "storage",
        "00c6f118",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4044",
      "DATA",
      [
        "storage",
        "00c71940",
        null,
        "undefined *"
      ]
    ],
    [
      "005b40b8",
      "READ",
      [
        "storage",
        "00c71968",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md#insn-005b3fac) · [`005b3fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md#insn-005b3fcc) · [`005b3f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b3f64.md#insn-005b3f90)
- 新版 [`005b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b3fbc) · [`005b3fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b3fdc) · [`005b3fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b3fa0)

~~~diff
- 005b3fac ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b3fbc ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005b3fac bytes c83500f0
+ 005b3fbc bytes e8350090
- 005b3fcc ["INT_ADD", "register:40f0:8", ["const:5b3fcc:8", "const:4:8"]]
- 005b3fcc ["CALL", null, ["callee:005b7584:8"]]
+ 005b3fdc ["INT_ADD", "register:40f0:8", ["const:5b3fdc:8", "const:4:8"]]
+ 005b3fdc ["CALL", null, ["callee:005b7584:8"]]
- 005b3fcc bytes 6a0d0094
+ 005b3fdc bytes 6a0d0094
- 005b3f90 ["INT_ADD", "register:40f0:8", ["const:5b3f90:8", "const:4:8"]]
- 005b3f90 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b3fa0 ["INT_ADD", "register:40f0:8", ["const:5b3fa0:8", "const:4:8"]]
+ 005b3fa0 ["CALL", null, ["callee:00c591c0:8"]]
- 005b3f90 bytes e8931a94
+ 005b3fa0 bytes 88941a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5917da9dc33481d7dd1ba49055f622c5"></a>

### [`005b42c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42c4.md) → [`005b42d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md) FUN_005b42d4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005b5f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f9c.md) · 呼出先 6件 [`005b4410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md) [`005b6be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6be0.md) [`005b6be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6be4.md) [`005b6c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6c68.md) [`005b6c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6c6c.md)
- 新版 呼出元 1件 [`005b5fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5fac.md) · 呼出先 6件 [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) [`005b6bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6bf0.md) [`005b6bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6bf4.md) [`005b6c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c78.md) [`005b6c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c7c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b42fc",
      "incomplete_value": true,
      "site": "005b42fc",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b42ec",
      "incomplete_value": true,
      "site": "005b42ec",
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
            "const:260:8"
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
      "definition_site": "005b4310",
      "incomplete_value": false,
      "site": "005b4310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:580:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4300",
      "incomplete_value": false,
      "site": "005b4300",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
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
      "005b42fc",
      "DATA",
      [
        "storage",
        "00c71260",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4310",
      "DATA",
      [
        "storage",
        "00c712f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4348",
      "READ",
      [
        "storage",
        "00c71310",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b42fc",
      "DATA",
      [
        "storage",
        "00c714f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4310",
      "DATA",
      [
        "storage",
        "00c71580",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4348",
      "READ",
      [
        "storage",
        "00c715a0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b42fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42c4.md#insn-005b42fc) · [`005b4310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42c4.md#insn-005b4310) · [`005b42e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42c4.md#insn-005b42e8)
- 新版 [`005b430c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md#insn-005b430c) · [`005b4320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md#insn-005b4320) · [`005b42f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md#insn-005b42f8)

~~~diff
- 005b42fc ["COPY", "tmp:0:8", ["const:2f0:8"]]
- 005b42fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b42fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b42fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b430c ["COPY", "tmp:0:8", ["const:580:8"]]
+ 005b430c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b430c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b430c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b42fc bytes 08c10b91
+ 005b430c bytes 08011691
- 005b4310 ["INT_ADD", "register:40f0:8", ["const:5b4310:8", "const:4:8"]]
- 005b4310 ["CALL", null, ["callee:005b4420:8"]]
+ 005b4320 ["INT_ADD", "register:40f0:8", ["const:5b4320:8", "const:4:8"]]
+ 005b4320 ["CALL", null, ["callee:005b4420:8"]]
- 005b4310 bytes 40000094
+ 005b4320 bytes 40000094
- 005b42e8 ["COPY", "tmp:0:8", ["const:260:8"]]
- 005b42e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b42e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b42e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b42f8 ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 005b42f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b42f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b42f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b42e8 bytes 08810991
+ 005b42f8 bytes 08c11391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1947f2400db0b2d084582041b87a25ad"></a>

### [`005b4410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md) → [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) FUN_005b4420

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b42c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b42c4.md) · 呼出先 14件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`0059eec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059e/0059eec0.md) [`005b88b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b8/005b88b0.md)
- 新版 呼出元 1件 [`005b42d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md) [`005b88c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b44dc",
      "incomplete_value": true,
      "site": "005b44e0",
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
      "definition_site": "005b44cc",
      "incomplete_value": true,
      "site": "005b44d0",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b456c",
      "incomplete_value": false,
      "site": "005b456c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b455c",
      "incomplete_value": false,
      "site": "005b455c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:8c0:8"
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
      "005b44e0",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b456c",
      "DATA",
      [
        "storage",
        "00c718c0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b45e0",
      "READ",
      [
        "storage",
        "00c718e8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b44e0",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b456c",
      "DATA",
      [
        "storage",
        "00c71b50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b45e0",
      "READ",
      [
        "storage",
        "00c71b78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b4444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md#insn-005b4444) · [`005b4470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md#insn-005b4470) · [`005b447c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4410.md#insn-005b447c)
- 新版 [`005b4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b4454) · [`005b4480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b4480) · [`005b448c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b448c)

~~~diff
- 005b4444 ["INT_ADD", "register:40f0:8", ["const:5b4444:8", "const:4:8"]]
- 005b4444 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b4454 ["INT_ADD", "register:40f0:8", ["const:5b4454:8", "const:4:8"]]
+ 005b4454 ["CALL", null, ["callee:00c591c0:8"]]
- 005b4444 bytes bb921a94
+ 005b4454 bytes 5b931a94
- 005b4470 ["INT_ADD", "register:40f0:8", ["const:5b4470:8", "const:4:8"]]
- 005b4470 ["CALL", null, ["callee:0043be90:8"]]
+ 005b4480 ["INT_ADD", "register:40f0:8", ["const:5b4480:8", "const:4:8"]]
+ 005b4480 ["CALL", null, ["callee:0043be90:8"]]
- 005b4470 bytes 841efa97
+ 005b4480 bytes 841efa97
- 005b447c ["INT_ADD", "register:40f0:8", ["const:5b447c:8", "const:4:8"]]
- 005b447c ["CALL", null, ["callee:0059eed0:8"]]
+ 005b448c ["INT_ADD", "register:40f0:8", ["const:5b448c:8", "const:4:8"]]
+ 005b448c ["CALL", null, ["callee:0059eed0:8"]]
- 005b447c bytes 91aaff97
+ 005b448c bytes 91aaff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8914fbc68cc35aab9b7e87fccf7bd83"></a>

### [`005b47bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b47bc.md) → [`005b47cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md) FUN_005b47cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b6be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6be8.md) · 呼出先 8件 [`005b4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md) [`005b6d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6d00.md) [`005b6d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6d04.md) [`005b6f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6f20.md) [`005b6f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6f24.md)
- 新版 呼出元 1件 [`005b6bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6bf8.md) · 呼出先 8件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) [`005b6d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d10.md) [`005b6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d14.md) [`005b6f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f30.md) [`005b6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f34.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b47f4",
      "incomplete_value": false,
      "site": "005b47f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:600:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b47e4",
      "incomplete_value": false,
      "site": "005b47e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:370:8"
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
      "definition_site": "005b4808",
      "incomplete_value": false,
      "site": "005b4808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b47f8",
      "incomplete_value": false,
      "site": "005b47f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:400:8"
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
      "definition_site": "005b481c",
      "incomplete_value": false,
      "site": "005b481c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b480c",
      "incomplete_value": false,
      "site": "005b480c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:4e0:8"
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
      "005b47f4",
      "DATA",
      [
        "storage",
        "00c71370",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4808",
      "DATA",
      [
        "storage",
        "00c71400",
        null,
        "undefined *"
      ]
    ],
    [
      "005b481c",
      "DATA",
      [
        "storage",
        "00c714e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b47f4",
      "DATA",
      [
        "storage",
        "00c71600",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4808",
      "DATA",
      [
        "storage",
        "00c71690",
        null,
        "undefined *"
      ]
    ],
    [
      "005b481c",
      "DATA",
      [
        "storage",
        "00c71770",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b47f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b47bc.md#insn-005b47f4) · [`005b4808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b47bc.md#insn-005b4808) · [`005b47e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b47bc.md#insn-005b47e0)
- 新版 [`005b4804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b4804) · [`005b4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b4818) · [`005b47f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b47f0)

~~~diff
- 005b47f4 ["COPY", "tmp:0:8", ["const:400:8"]]
- 005b47f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b47f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b47f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b4804 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 005b4804 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4804 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4804 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b47f4 bytes 08011091
+ 005b4804 bytes 08411a91
- 005b4808 ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 005b4808 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b4808 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b4808 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b4818 ["COPY", "tmp:0:8", ["const:770:8"]]
+ 005b4818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b4808 bytes 08811391
+ 005b4818 bytes 08c11d91
- 005b47e0 ["COPY", "tmp:0:8", ["const:370:8"]]
- 005b47e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b47e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b47e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b47f0 ["COPY", "tmp:0:8", ["const:600:8"]]
+ 005b47f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b47f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b47f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b47e0 bytes 08c10d91
+ 005b47f0 bytes 08011891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ded9a6384b9f08fded5e4c8a15e98fe7"></a>

### [`005b4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md) → [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) FUN_005b4990

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b47bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b47bc.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`005a09c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a0/005a09c8.md) [`005ad6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad6dc.md) [`005ad7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ad/005ad7a8.md)
- 新版 呼出元 1件 [`005b47cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`005a09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md) [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.21% / 新版 97.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4a50",
      "incomplete_value": false,
      "site": "005b4a54",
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
      "definition_site": "005b4a40",
      "incomplete_value": false,
      "site": "005b4a44",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4ae0",
      "incomplete_value": false,
      "site": "005b4ae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4ad0",
      "incomplete_value": false,
      "site": "005b4ad0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:990:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b4a54",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4ae0",
      "DATA",
      [
        "storage",
        "00c71990",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4b54",
      "READ",
      [
        "storage",
        "00c719b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b4a54",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4ae0",
      "DATA",
      [
        "storage",
        "00c71c20",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4b54",
      "READ",
      [
        "storage",
        "00c71c48",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b49b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md#insn-005b49b8) · [`005b49e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md#insn-005b49e4) · [`005b49f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4980.md#insn-005b49f0)
- 新版 [`005b49c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b49c8) · [`005b49f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b49f4) · [`005b4a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b4a00)

~~~diff
- 005b49b8 ["INT_ADD", "register:40f0:8", ["const:5b49b8:8", "const:4:8"]]
- 005b49b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b49c8 ["INT_ADD", "register:40f0:8", ["const:5b49c8:8", "const:4:8"]]
+ 005b49c8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b49b8 bytes 5e911a94
+ 005b49c8 bytes fe911a94
- 005b49e4 ["INT_ADD", "register:40f0:8", ["const:5b49e4:8", "const:4:8"]]
- 005b49e4 ["CALL", null, ["callee:0043be90:8"]]
+ 005b49f4 ["INT_ADD", "register:40f0:8", ["const:5b49f4:8", "const:4:8"]]
+ 005b49f4 ["CALL", null, ["callee:0043be90:8"]]
- 005b49e4 bytes 271dfa97
+ 005b49f4 bytes 271dfa97
- 005b49f0 ["INT_ADD", "register:40f0:8", ["const:5b49f0:8", "const:4:8"]]
- 005b49f0 ["CALL", null, ["callee:005a09d8:8"]]
+ 005b4a00 ["INT_ADD", "register:40f0:8", ["const:5b4a00:8", "const:4:8"]]
+ 005b4a00 ["CALL", null, ["callee:005a09d8:8"]]
- 005b49f0 bytes f6afff97
+ 005b4a00 bytes f6afff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fa4f5128203b4448876e06db72f6c09"></a>

### [`005b4d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4d3c.md) → [`005b4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md) FUN_005b4d4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`008a82ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008a8/008a82ac.md) · 呼出先 6件 [`005b4e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md) [`005b7400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7400.md) [`005b7404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7404.md) [`005b752c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b752c.md) [`005b7530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b7530.md)
- 新版 呼出元 1件 [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) · 呼出先 6件 [`005b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md) [`005b7410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7410.md) [`005b7414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7414.md) [`005b753c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b753c.md) [`005b7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7540.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4d74",
      "incomplete_value": false,
      "site": "005b4d74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:7f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4d64",
      "incomplete_value": false,
      "site": "005b4d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "definition_site": "005b4d88",
      "incomplete_value": false,
      "site": "005b4d88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4d78",
      "incomplete_value": false,
      "site": "005b4d78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:5e0:8"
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
      "005b4d74",
      "DATA",
      [
        "storage",
        "00c71560",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4d88",
      "DATA",
      [
        "storage",
        "00c715e0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4dc0",
      "READ",
      [
        "storage",
        "00c71600",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b4d74",
      "DATA",
      [
        "storage",
        "00c717f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4d88",
      "DATA",
      [
        "storage",
        "00c71870",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4dc0",
      "READ",
      [
        "storage",
        "00c71890",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b4d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4d3c.md#insn-005b4d74) · [`005b4d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4d3c.md#insn-005b4d88) · [`005b4d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4d3c.md#insn-005b4d60)
- 新版 [`005b4d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md#insn-005b4d84) · [`005b4d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md#insn-005b4d98) · [`005b4d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md#insn-005b4d70)

~~~diff
- 005b4d74 ["COPY", "tmp:0:8", ["const:5e0:8"]]
- 005b4d74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b4d74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b4d74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b4d84 ["COPY", "tmp:0:8", ["const:870:8"]]
+ 005b4d84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4d84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4d84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b4d74 bytes 08811791
+ 005b4d84 bytes 08c12191
- 005b4d88 ["INT_ADD", "register:40f0:8", ["const:5b4d88:8", "const:4:8"]]
- 005b4d88 ["CALL", null, ["callee:005b4e98:8"]]
+ 005b4d98 ["INT_ADD", "register:40f0:8", ["const:5b4d98:8", "const:4:8"]]
+ 005b4d98 ["CALL", null, ["callee:005b4e98:8"]]
- 005b4d88 bytes 40000094
+ 005b4d98 bytes 40000094
- 005b4d60 ["COPY", "tmp:0:8", ["const:560:8"]]
- 005b4d60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b4d60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b4d60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b4d70 ["COPY", "tmp:0:8", ["const:7f0:8"]]
+ 005b4d70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4d70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4d70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b4d60 bytes 08811591
+ 005b4d70 bytes 08c11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d12293895aefe49038d7c6aadab289f"></a>

### [`005b4e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md) → [`005b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md) FUN_005b4e98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4d3c.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`0059bc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0059b/0059bc68.md) [`005b93a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b93a4.md) [`005b96f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b96f0.md)
- 新版 呼出元 1件 [`005b4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`005b93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md) [`005b9700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9700.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.25% / 新版 96.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4f1c",
      "incomplete_value": false,
      "site": "005b4f20",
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
      "definition_site": "005b4f0c",
      "incomplete_value": false,
      "site": "005b4f10",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4fac",
      "incomplete_value": false,
      "site": "005b4fac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4f9c",
      "incomplete_value": false,
      "site": "005b4f9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:a10:8"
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
      "005b4ef0",
      "DATA",
      [
        "storage",
        "00c6f308",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4f20",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4fac",
      "DATA",
      [
        "storage",
        "00c71a10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b4ef0",
      "DATA",
      [
        "storage",
        "00c6f598",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4f20",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4fac",
      "DATA",
      [
        "storage",
        "00c71ca0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b4eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md#insn-005b4eb4) · [`005b4ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md#insn-005b4ecc) · [`005b4ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b4/005b4e88.md#insn-005b4ed4)
- 新版 [`005b4ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4ec4) · [`005b4edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4edc) · [`005b4ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4ee4)

~~~diff
- 005b4eb4 ["INT_ADD", "register:40f0:8", ["const:5b4eb4:8", "const:4:8"]]
- 005b4eb4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b4ec4 ["INT_ADD", "register:40f0:8", ["const:5b4ec4:8", "const:4:8"]]
+ 005b4ec4 ["CALL", null, ["callee:00c591c0:8"]]
- 005b4eb4 bytes 1f901a94
+ 005b4ec4 bytes bf901a94
- 005b4ecc ["INT_ADD", "register:40f0:8", ["const:5b4ecc:8", "const:4:8"]]
- 005b4ecc ["CALL", null, ["callee:0059bc78:8"]]
+ 005b4edc ["INT_ADD", "register:40f0:8", ["const:5b4edc:8", "const:4:8"]]
+ 005b4edc ["CALL", null, ["callee:0059bc78:8"]]
- 005b4ecc bytes 679bff97
+ 005b4edc bytes 679bff97
- 005b4ed4 ["COPY", "tmp:0:8", ["const:2f8:8"]]
- 005b4ed4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b4ed4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b4ed4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b4ee4 ["COPY", "tmp:0:8", ["const:588:8"]]
+ 005b4ee4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4ee4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b4ee4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b4ed4 bytes 08e10b91
+ 005b4ee4 bytes 08211691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f90d6b406a55a2c3622ece508dbbc85"></a>

### [`005b51e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b51e0.md) → [`005b51f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md) FUN_005b51f0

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
      "definition_site": "005b5214",
      "incomplete_value": false,
      "site": "005b5218",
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
      "definition_site": "005b5204",
      "incomplete_value": false,
      "site": "005b5208",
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
      "005b5218",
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
      "005b5218",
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

- 旧版 [`005b51fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b51e0.md#insn-005b51fc) · [`005b5214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b51e0.md#insn-005b5214) · [`005b5224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b51e0.md#insn-005b5224)
- 新版 [`005b520c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b520c) · [`005b5224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b5224) · [`005b5234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b5234)

~~~diff
- 005b51fc ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b51fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b51fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b51fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b520c ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b520c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b520c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b520c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b51fc bytes 08c12a91
+ 005b520c bytes 08013591
- 005b5214 ["INT_ADD", "register:40f0:8", ["const:5b5214:8", "const:4:8"]]
- 005b5214 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5224 ["INT_ADD", "register:40f0:8", ["const:5b5224:8", "const:4:8"]]
+ 005b5224 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5214 bytes 4f8f1a94
+ 005b5224 bytes ef8f1a94
- 005b5224 ["INT_ADD", "register:40f0:8", ["const:5b5224:8", "const:4:8"]]
- 005b5224 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5234 ["INT_ADD", "register:40f0:8", ["const:5b5234:8", "const:4:8"]]
+ 005b5234 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5224 bytes 4b8f1a94
+ 005b5234 bytes eb8f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d78f664961d1180c728ce477c3ecc3a5"></a>

### [`005b5390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5390.md) → [`005b53a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md) FUN_005b53a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b53d4",
      "incomplete_value": false,
      "site": "005b53d8",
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
      "definition_site": "005b53c4",
      "incomplete_value": false,
      "site": "005b53c8",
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
      "005b53d8",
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
      "005b53d8",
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

- 旧版 [`005b53b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5390.md#insn-005b53b4) · [`005b53bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5390.md#insn-005b53bc) · [`005b53d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5390.md#insn-005b53d4)
- 新版 [`005b53c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53c4) · [`005b53cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53cc) · [`005b53e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53e4)

~~~diff
- 005b53b4 ["INT_ADD", "register:40f0:8", ["const:5b53b4:8", "const:4:8"]]
- 005b53b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b53c4 ["INT_ADD", "register:40f0:8", ["const:5b53c4:8", "const:4:8"]]
+ 005b53c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b53b4 bytes e78e1a94
+ 005b53c4 bytes 878f1a94
- 005b53bc ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b53bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b53bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b53bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b53cc ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b53cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b53cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b53cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b53bc bytes 08c12a91
+ 005b53cc bytes 08013591
- 005b53d4 ["INT_ADD", "register:40f0:8", ["const:5b53d4:8", "const:4:8"]]
- 005b53d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b53e4 ["INT_ADD", "register:40f0:8", ["const:5b53e4:8", "const:4:8"]]
+ 005b53e4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b53d4 bytes df8e1a94
+ 005b53e4 bytes 7f8f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ef8382e85b159778187173a0f70e6b9"></a>

### [`005b5404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5404.md) → [`005b5414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md) FUN_005b5414

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5448",
      "incomplete_value": false,
      "site": "005b544c",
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
      "definition_site": "005b5438",
      "incomplete_value": false,
      "site": "005b543c",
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
      "005b544c",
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
      "005b544c",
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

- 旧版 [`005b5428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5404.md#insn-005b5428) · [`005b5430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5404.md#insn-005b5430) · [`005b5448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5404.md#insn-005b5448)
- 新版 [`005b5438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b5438) · [`005b5440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b5440) · [`005b5458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b5458)

~~~diff
- 005b5428 ["INT_ADD", "register:40f0:8", ["const:5b5428:8", "const:4:8"]]
- 005b5428 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5438 ["INT_ADD", "register:40f0:8", ["const:5b5438:8", "const:4:8"]]
+ 005b5438 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5428 bytes ca8e1a94
+ 005b5438 bytes 6a8f1a94
- 005b5430 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b5430 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5430 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5430 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5440 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b5440 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5440 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5440 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5430 bytes 08c12a91
+ 005b5440 bytes 08013591
- 005b5448 ["INT_ADD", "register:40f0:8", ["const:5b5448:8", "const:4:8"]]
- 005b5448 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5458 ["INT_ADD", "register:40f0:8", ["const:5b5458:8", "const:4:8"]]
+ 005b5458 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5448 bytes c28e1a94
+ 005b5458 bytes 628f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6696581966b4538a16914a30cac3e9ad"></a>

### [`005b5478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5478.md) → [`005b5488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md) FUN_005b5488

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b54bc",
      "incomplete_value": false,
      "site": "005b54c0",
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
      "definition_site": "005b54ac",
      "incomplete_value": false,
      "site": "005b54b0",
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
      "005b54c0",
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
      "005b54c0",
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

- 旧版 [`005b549c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5478.md#insn-005b549c) · [`005b54a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5478.md#insn-005b54a4) · [`005b54bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5478.md#insn-005b54bc)
- 新版 [`005b54ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54ac) · [`005b54b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54b4) · [`005b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54cc)

~~~diff
- 005b549c ["INT_ADD", "register:40f0:8", ["const:5b549c:8", "const:4:8"]]
- 005b549c ["CALL", null, ["callee:00c591e0:8"]]
+ 005b54ac ["INT_ADD", "register:40f0:8", ["const:5b54ac:8", "const:4:8"]]
+ 005b54ac ["CALL", null, ["callee:00c591e0:8"]]
- 005b549c bytes ad8e1a94
+ 005b54ac bytes 4d8f1a94
- 005b54a4 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b54a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b54a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b54a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b54b4 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b54b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b54b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b54b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b54a4 bytes 08c12a91
+ 005b54b4 bytes 08013591
- 005b54bc ["INT_ADD", "register:40f0:8", ["const:5b54bc:8", "const:4:8"]]
- 005b54bc ["CALL", null, ["callee:00c591e0:8"]]
+ 005b54cc ["INT_ADD", "register:40f0:8", ["const:5b54cc:8", "const:4:8"]]
+ 005b54cc ["CALL", null, ["callee:00c591e0:8"]]
- 005b54bc bytes a58e1a94
+ 005b54cc bytes 458f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-021e1eb4ada92b7b9b7753b8fba4ba81"></a>

### [`005b54ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b54ec.md) → [`005b54fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md) FUN_005b54fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5530",
      "incomplete_value": false,
      "site": "005b5534",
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
      "definition_site": "005b5520",
      "incomplete_value": false,
      "site": "005b5524",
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
      "005b5534",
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
      "005b5534",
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

- 旧版 [`005b5510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b54ec.md#insn-005b5510) · [`005b5518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b54ec.md#insn-005b5518) · [`005b5530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b54ec.md#insn-005b5530)
- 新版 [`005b5520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5520) · [`005b5528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5528) · [`005b5540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5540)

~~~diff
- 005b5510 ["INT_ADD", "register:40f0:8", ["const:5b5510:8", "const:4:8"]]
- 005b5510 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5520 ["INT_ADD", "register:40f0:8", ["const:5b5520:8", "const:4:8"]]
+ 005b5520 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5510 bytes 908e1a94
+ 005b5520 bytes 308f1a94
- 005b5518 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b5518 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5518 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5518 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5528 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b5528 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5528 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5528 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5518 bytes 08c12a91
+ 005b5528 bytes 08013591
- 005b5530 ["INT_ADD", "register:40f0:8", ["const:5b5530:8", "const:4:8"]]
- 005b5530 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5540 ["INT_ADD", "register:40f0:8", ["const:5b5540:8", "const:4:8"]]
+ 005b5540 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5530 bytes 888e1a94
+ 005b5540 bytes 288f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08f5297d64b02501e66499e3832f18f9"></a>

### [`005b5560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5560.md) → [`005b5570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md) FUN_005b5570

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
      "definition_site": "005b5594",
      "incomplete_value": false,
      "site": "005b5598",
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
      "definition_site": "005b5584",
      "incomplete_value": false,
      "site": "005b5588",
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
      "005b5598",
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
      "005b5598",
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

- 旧版 [`005b557c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5560.md#insn-005b557c) · [`005b5594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5560.md#insn-005b5594) · [`005b55a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5560.md#insn-005b55a4)
- 新版 [`005b558c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b558c) · [`005b55a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b55a4) · [`005b55b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b55b4)

~~~diff
- 005b557c ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 005b557c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b557c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b557c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b558c ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 005b558c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b558c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b558c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b557c bytes 08c12a91
+ 005b558c bytes 08013591
- 005b5594 ["INT_ADD", "register:40f0:8", ["const:5b5594:8", "const:4:8"]]
- 005b5594 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b55a4 ["INT_ADD", "register:40f0:8", ["const:5b55a4:8", "const:4:8"]]
+ 005b55a4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5594 bytes 6f8e1a94
+ 005b55a4 bytes 0f8f1a94
- 005b55a4 ["INT_ADD", "register:40f0:8", ["const:5b55a4:8", "const:4:8"]]
- 005b55a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b55b4 ["INT_ADD", "register:40f0:8", ["const:5b55b4:8", "const:4:8"]]
+ 005b55b4 ["CALL", null, ["callee:00c591e0:8"]]
- 005b55a4 bytes 6b8e1a94
+ 005b55b4 bytes 0b8f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee3113a940aa3f1469ad9e8e9462b878"></a>

### [`005b55c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b55c4.md) → [`005b55d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55d4.md) FUN_005b55d4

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
      "definition_site": "005b55d8",
      "incomplete_value": false,
      "site": "005b55dc",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b55c8",
      "incomplete_value": false,
      "site": "005b55cc",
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
            "const:700:8"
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
      "005b55dc",
      "DATA",
      [
        "storage",
        "00c70700",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b55dc",
      "DATA",
      [
        "storage",
        "00c70990",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b55c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b55c4.md#insn-005b55c8)
- 新版 [`005b55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55d4.md#insn-005b55d8)

~~~diff
- 005b55c8 ["COPY", "tmp:0:8", ["const:700:8"]]
- 005b55c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b55c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b55c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b55d8 ["COPY", "tmp:0:8", ["const:990:8"]]
+ 005b55d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b55d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b55d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b55c8 bytes 08011c91
+ 005b55d8 bytes 08412691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-920388cdd1903178134009a75463fb91"></a>

### [`005b55d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b55d4.md) → [`005b55e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md) FUN_005b55e4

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
      "definition_site": "005b55f4",
      "incomplete_value": false,
      "site": "005b55fc",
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
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b55e4",
      "incomplete_value": false,
      "site": "005b55ec",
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
            "const:700:8"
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
      "005b55fc",
      "DATA",
      [
        "storage",
        "00c70700",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b55fc",
      "DATA",
      [
        "storage",
        "00c70990",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b55e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b55d4.md#insn-005b55e4) · [`005b55f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b55d4.md#insn-005b55f0)
- 新版 [`005b55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md#insn-005b55f4) · [`005b5600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md#insn-005b5600)

~~~diff
- 005b55e4 ["COPY", "tmp:0:8", ["const:700:8"]]
- 005b55e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b55e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b55e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b55f4 ["COPY", "tmp:0:8", ["const:990:8"]]
+ 005b55f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b55f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b55f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b55e4 bytes 08011c91
+ 005b55f4 bytes 08412691
- 005b55f0 ["INT_ADD", "register:40f0:8", ["const:5b55f0:8", "const:4:8"]]
- 005b55f0 ["CALL", null, ["callee:00c591d0:8"]]
+ 005b5600 ["INT_ADD", "register:40f0:8", ["const:5b5600:8", "const:4:8"]]
+ 005b5600 ["CALL", null, ["callee:00c591d0:8"]]
- 005b55f0 bytes 548e1a94
+ 005b5600 bytes f48e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f12f6ec86c34d2ab77cead7cda4f6011"></a>

### [`005b56f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b56f4.md) → [`005b5704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md) FUN_005b5704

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
      "definition_site": "005b5728",
      "incomplete_value": false,
      "site": "005b5728",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5718",
      "incomplete_value": false,
      "site": "005b5718",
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
            "const:750:8"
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
      "005b5728",
      "DATA",
      [
        "storage",
        "00c70750",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5728",
      "DATA",
      [
        "storage",
        "00c709e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b56f4.md#insn-005b5708) · [`005b5714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b56f4.md#insn-005b5714)
- 新版 [`005b5718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md#insn-005b5718) · [`005b5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md#insn-005b5724)

~~~diff
- 005b5708 ["INT_ADD", "register:40f0:8", ["const:5b5708:8", "const:4:8"]]
- 005b5708 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5718 ["INT_ADD", "register:40f0:8", ["const:5b5718:8", "const:4:8"]]
+ 005b5718 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5708 bytes 0a8e1a94
+ 005b5718 bytes aa8e1a94
- 005b5714 ["COPY", "tmp:0:8", ["const:750:8"]]
- 005b5714 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5714 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5714 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5724 ["COPY", "tmp:0:8", ["const:9e0:8"]]
+ 005b5724 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5724 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5724 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5714 bytes 08411d91
+ 005b5724 bytes 08812791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aad76ae1ac7870833afca1a75bd5bc51"></a>

### [`005b5728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5728.md) → [`005b5738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5738.md) FUN_005b5738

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
      "definition_site": "005b5744",
      "incomplete_value": false,
      "site": "005b5744",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5734",
      "incomplete_value": false,
      "site": "005b5734",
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
            "const:750:8"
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
      "005b5744",
      "DATA",
      [
        "storage",
        "00c70750",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5744",
      "DATA",
      [
        "storage",
        "00c709e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5728.md#insn-005b5730)
- 新版 [`005b5740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5738.md#insn-005b5740)

~~~diff
- 005b5730 ["COPY", "tmp:0:8", ["const:750:8"]]
- 005b5730 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5730 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5730 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5740 ["COPY", "tmp:0:8", ["const:9e0:8"]]
+ 005b5740 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5740 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5740 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5730 bytes 29411d91
+ 005b5740 bytes 29812791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38d3ba596c85a2cdb4ee5ac2c1a84157"></a>

### [`005b5778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5778.md) → [`005b5788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5788.md) FUN_005b5788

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
      "definition_site": "005b57ac",
      "incomplete_value": false,
      "site": "005b57ac",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b579c",
      "incomplete_value": false,
      "site": "005b579c",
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
            "const:7e0:8"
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
      "005b57ac",
      "DATA",
      [
        "storage",
        "00c707e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b57ac",
      "DATA",
      [
        "storage",
        "00c70a70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b578c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5778.md#insn-005b578c) · [`005b5798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5778.md#insn-005b5798)
- 新版 [`005b579c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5788.md#insn-005b579c) · [`005b57a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5788.md#insn-005b57a8)

~~~diff
- 005b578c ["INT_ADD", "register:40f0:8", ["const:5b578c:8", "const:4:8"]]
- 005b578c ["CALL", null, ["callee:00c591c0:8"]]
+ 005b579c ["INT_ADD", "register:40f0:8", ["const:5b579c:8", "const:4:8"]]
+ 005b579c ["CALL", null, ["callee:00c591c0:8"]]
- 005b578c bytes e98d1a94
+ 005b579c bytes 898e1a94
- 005b5798 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 005b5798 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5798 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5798 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b57a8 ["COPY", "tmp:0:8", ["const:a70:8"]]
+ 005b57a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b57a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b57a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5798 bytes 08811f91
+ 005b57a8 bytes 08c12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0954346b109e307621cc74452108822"></a>

### [`005b57ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b57ac.md) → [`005b57bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57bc.md) FUN_005b57bc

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
      "definition_site": "005b57c8",
      "incomplete_value": false,
      "site": "005b57c8",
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
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b57b8",
      "incomplete_value": false,
      "site": "005b57b8",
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
            "const:7e0:8"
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
      "005b57c8",
      "DATA",
      [
        "storage",
        "00c707e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b57c8",
      "DATA",
      [
        "storage",
        "00c70a70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b57b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b57ac.md#insn-005b57b4)
- 新版 [`005b57c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57bc.md#insn-005b57c4)

~~~diff
- 005b57b4 ["COPY", "tmp:0:8", ["const:7e0:8"]]
- 005b57b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b57b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b57b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b57c4 ["COPY", "tmp:0:8", ["const:a70:8"]]
+ 005b57c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b57c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b57c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b57b4 bytes 29811f91
+ 005b57c4 bytes 29c12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03f018e7d79058f857fdb7f14dfba1da"></a>

### [`005b5824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5824.md) → [`005b5834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5834.md) FUN_005b5834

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
      "definition_site": "005b583c",
      "incomplete_value": false,
      "site": "005b5840",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b582c",
      "incomplete_value": false,
      "site": "005b5830",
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
            "const:870:8"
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
      "005b5840",
      "DATA",
      [
        "storage",
        "00c70870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5840",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b582c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5824.md#insn-005b582c)
- 新版 [`005b583c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5834.md#insn-005b583c)

~~~diff
- 005b582c ["COPY", "tmp:0:8", ["const:870:8"]]
- 005b582c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b582c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b582c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b583c ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 005b583c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b583c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b583c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b582c bytes 29c12191
+ 005b583c bytes 29012c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdb4e32842a497ee88bfe6577ccd1c2a"></a>

### [`005b5844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5844.md) → [`005b5854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md) FUN_005b5854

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
      "definition_site": "005b585c",
      "incomplete_value": false,
      "site": "005b5860",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b584c",
      "incomplete_value": false,
      "site": "005b5850",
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
            "const:870:8"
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
      "005b5860",
      "DATA",
      [
        "storage",
        "00c70870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5860",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b584c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5844.md#insn-005b584c) · [`005b5870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5844.md#insn-005b5870)
- 新版 [`005b585c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md#insn-005b585c) · [`005b5880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5854.md#insn-005b5880)

~~~diff
- 005b584c ["COPY", "tmp:0:8", ["const:870:8"]]
- 005b584c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b584c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b584c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b585c ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 005b585c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b585c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b585c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b584c bytes 29c12191
+ 005b585c bytes 29012c91
- 005b5870 ["INT_ADD", "register:40f0:8", ["const:5b5870:8", "const:4:8"]]
- 005b5870 ["CALL", null, ["callee:00c591e0:8"]]
+ 005b5880 ["INT_ADD", "register:40f0:8", ["const:5b5880:8", "const:4:8"]]
+ 005b5880 ["CALL", null, ["callee:00c591e0:8"]]
- 005b5870 bytes b88d1a94
+ 005b5880 bytes 588e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f6082ce51fe358bdce63d970017651b"></a>

### [`005b5884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5884.md) → [`005b5894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md) FUN_005b5894

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "005b58c4",
      "incomplete_value": false,
      "site": "005b58c4",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b58b4",
      "incomplete_value": false,
      "site": "005b58b4",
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
            "const:870:8"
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
      "005b58c4",
      "DATA",
      [
        "storage",
        "00c70870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b58c4",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5884.md#insn-005b5898) · [`005b58a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5884.md#insn-005b58a8) · [`005b58d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5884.md#insn-005b58d8)
- 新版 [`005b58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b58a8) · [`005b58b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b58b8) · [`005b58e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5894.md#insn-005b58e8)

~~~diff
- 005b5898 ["INT_ADD", "register:40f0:8", ["const:5b5898:8", "const:4:8"]]
- 005b5898 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b58a8 ["INT_ADD", "register:40f0:8", ["const:5b58a8:8", "const:4:8"]]
+ 005b58a8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5898 bytes a68d1a94
+ 005b58a8 bytes 468e1a94
- 005b58a8 ["COPY", "tmp:0:8", ["const:870:8"]]
- 005b58a8 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
- 005b58a8 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
- 005b58a8 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
+ 005b58b8 ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 005b58b8 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
+ 005b58b8 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
+ 005b58b8 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
- 005b58a8 bytes 6bc12191
+ 005b58b8 bytes 6b012c91
- 005b58d8 ["INT_ADD", "register:40f0:8", ["const:5b58d8:8", "const:4:8"]]
- 005b58d8 ["CALL", null, ["callee:0043be90:8"]]
+ 005b58e8 ["INT_ADD", "register:40f0:8", ["const:5b58e8:8", "const:4:8"]]
+ 005b58e8 ["CALL", null, ["callee:0043be90:8"]]
- 005b58d8 bytes 6a19fa97
+ 005b58e8 bytes 6a19fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33dd32540b0280c31555a906c393e752"></a>

### [`005b5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5900.md) → [`005b5910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5910.md) FUN_005b5910

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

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
      "definition_site": "005b591c",
      "incomplete_value": false,
      "site": "005b591c",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b590c",
      "incomplete_value": false,
      "site": "005b590c",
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
            "const:870:8"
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
      "005b591c",
      "DATA",
      [
        "storage",
        "00c70870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b591c",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5900.md#insn-005b5908)
- 新版 [`005b5918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5910.md#insn-005b5918)

~~~diff
- 005b5908 ["COPY", "tmp:0:8", ["const:870:8"]]
- 005b5908 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5908 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5908 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5918 ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 005b5918 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5918 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5918 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5908 bytes 29c12191
+ 005b5918 bytes 29012c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c086bef9dedb3d37c764f8efc4a6673"></a>

### [`005b59c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b59c4.md) → [`005b59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b59d4.md) FUN_005b59d4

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
      "definition_site": "005b59f8",
      "incomplete_value": false,
      "site": "005b59f8",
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
            "const:b90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b59e8",
      "incomplete_value": false,
      "site": "005b59e8",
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
            "const:900:8"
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
      "005b59f8",
      "DATA",
      [
        "storage",
        "00c70900",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b59f8",
      "DATA",
      [
        "storage",
        "00c70b90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b59d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b59c4.md#insn-005b59d8) · [`005b59e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b59c4.md#insn-005b59e4)
- 新版 [`005b59e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b59d4.md#insn-005b59e8) · [`005b59f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b59d4.md#insn-005b59f4)

~~~diff
- 005b59d8 ["INT_ADD", "register:40f0:8", ["const:5b59d8:8", "const:4:8"]]
- 005b59d8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b59e8 ["INT_ADD", "register:40f0:8", ["const:5b59e8:8", "const:4:8"]]
+ 005b59e8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b59d8 bytes 568d1a94
+ 005b59e8 bytes f68d1a94
- 005b59e4 ["COPY", "tmp:0:8", ["const:900:8"]]
- 005b59e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b59e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b59e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b59f4 ["COPY", "tmp:0:8", ["const:b90:8"]]
+ 005b59f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b59f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b59f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b59e4 bytes 08012491
+ 005b59f4 bytes 08412e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-333ff08bbbaee5ce72cf6d9fc0eab080"></a>

### [`005b5a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5a7c.md) → [`005b5a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md) FUN_005b5a8c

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
      "definition_site": "005b5ab0",
      "incomplete_value": false,
      "site": "005b5ab0",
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
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5aa0",
      "incomplete_value": false,
      "site": "005b5aa0",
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
            "const:980:8"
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
      "005b5ab0",
      "DATA",
      [
        "storage",
        "00c70980",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5ab0",
      "DATA",
      [
        "storage",
        "00c70c10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5a7c.md#insn-005b5a90) · [`005b5a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5a7c.md#insn-005b5a9c)
- 新版 [`005b5aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md#insn-005b5aa0) · [`005b5aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a8c.md#insn-005b5aac)

~~~diff
- 005b5a90 ["INT_ADD", "register:40f0:8", ["const:5b5a90:8", "const:4:8"]]
- 005b5a90 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5aa0 ["INT_ADD", "register:40f0:8", ["const:5b5aa0:8", "const:4:8"]]
+ 005b5aa0 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5a90 bytes 288d1a94
+ 005b5aa0 bytes c88d1a94
- 005b5a9c ["COPY", "tmp:0:8", ["const:980:8"]]
- 005b5a9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5a9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5a9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5aac ["COPY", "tmp:0:8", ["const:c10:8"]]
+ 005b5aac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5aac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5aac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5a9c bytes 08012691
+ 005b5aac bytes 08413091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e8740533dda287a715bb96a88aaa124"></a>

### [`005b5ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ab0.md) → [`005b5ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ac0.md) FUN_005b5ac0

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
      "definition_site": "005b5acc",
      "incomplete_value": false,
      "site": "005b5acc",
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
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5abc",
      "incomplete_value": false,
      "site": "005b5abc",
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
            "const:980:8"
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
      "005b5acc",
      "DATA",
      [
        "storage",
        "00c70980",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5acc",
      "DATA",
      [
        "storage",
        "00c70c10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ab0.md#insn-005b5ab8)
- 新版 [`005b5ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ac0.md#insn-005b5ac8)

~~~diff
- 005b5ab8 ["COPY", "tmp:0:8", ["const:980:8"]]
- 005b5ab8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ab8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ab8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5ac8 ["COPY", "tmp:0:8", ["const:c10:8"]]
+ 005b5ac8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5ac8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5ac8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5ab8 bytes 29012691
+ 005b5ac8 bytes 29413091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c62f1092bd326bb95b5430b84335adc"></a>

### [`005b5b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5b34.md) → [`005b5b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b44.md) FUN_005b5b44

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
      "definition_site": "005b5b50",
      "incomplete_value": false,
      "site": "005b5b50",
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
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5b40",
      "incomplete_value": false,
      "site": "005b5b40",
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
            "const:a00:8"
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
      "005b5b50",
      "DATA",
      [
        "storage",
        "00c70a00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5b50",
      "DATA",
      [
        "storage",
        "00c70c90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5b34.md#insn-005b5b3c)
- 新版 [`005b5b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b44.md#insn-005b5b4c)

~~~diff
- 005b5b3c ["COPY", "tmp:0:8", ["const:a00:8"]]
- 005b5b3c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5b3c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5b3c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5b4c ["COPY", "tmp:0:8", ["const:c90:8"]]
+ 005b5b4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5b4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5b4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5b3c bytes 29012891
+ 005b5b4c bytes 29413291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1706a090cef620c901cdbe859126dc8a"></a>

### [`005b5bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5bb4.md) → [`005b5bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md) FUN_005b5bc4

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
      "definition_site": "005b5be8",
      "incomplete_value": false,
      "site": "005b5be8",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5bd8",
      "incomplete_value": false,
      "site": "005b5bd8",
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
            "const:a80:8"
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
      "005b5be8",
      "DATA",
      [
        "storage",
        "00c70a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5be8",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5bb4.md#insn-005b5bc8) · [`005b5bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5bb4.md#insn-005b5bd4)
- 新版 [`005b5bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md#insn-005b5bd8) · [`005b5be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bc4.md#insn-005b5be4)

~~~diff
- 005b5bc8 ["INT_ADD", "register:40f0:8", ["const:5b5bc8:8", "const:4:8"]]
- 005b5bc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5bd8 ["INT_ADD", "register:40f0:8", ["const:5b5bd8:8", "const:4:8"]]
+ 005b5bd8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5bc8 bytes da8c1a94
+ 005b5bd8 bytes 7a8d1a94
- 005b5bd4 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 005b5bd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5bd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5bd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5be4 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 005b5be4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5be4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5be4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5bd4 bytes 08012a91
+ 005b5be4 bytes 08413491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcf6dd7006c3a7fceedca5c0fddbb533"></a>

### [`005b5be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5be8.md) → [`005b5bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bf8.md) FUN_005b5bf8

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
      "definition_site": "005b5c04",
      "incomplete_value": false,
      "site": "005b5c04",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5bf4",
      "incomplete_value": false,
      "site": "005b5bf4",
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
            "const:a80:8"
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
      "005b5c04",
      "DATA",
      [
        "storage",
        "00c70a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5c04",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5be8.md#insn-005b5bf0)
- 新版 [`005b5c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5bf8.md#insn-005b5c00)

~~~diff
- 005b5bf0 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 005b5bf0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5bf0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5bf0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5c00 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 005b5c00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5c00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5c00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5bf0 bytes 29012a91
+ 005b5c00 bytes 29413491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee9217bf803b9e007cfacbd18e0e69aa"></a>

### [`005b5c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c04.md) → [`005b5c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md) FUN_005b5c14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048eb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md) [`005b5e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e64.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) [`005b5e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e74.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5c90",
      "incomplete_value": false,
      "site": "005b5c98",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5c80",
      "incomplete_value": false,
      "site": "005b5c88",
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
            "const:af0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b5c40",
      "value": [
        "leaf",
        "ram:48d068:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b5c30",
      "value": [
        "leaf",
        "ram:48d058:8"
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
      "005b5c40",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d058"
      ]
    ],
    [
      "005b5c98",
      "DATA",
      [
        "storage",
        "00c70af0",
        null,
        "pointer"
      ]
    ],
    [
      "005b5d30",
      "READ",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5c40",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "005b5c98",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ],
    [
      "005b5d30",
      "READ",
      [
        "storage",
        "00c70d90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c04.md#insn-005b5c30) · [`005b5c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c04.md#insn-005b5c78) · [`005b5c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c04.md#insn-005b5c34)
- 新版 [`005b5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c40) · [`005b5c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c88) · [`005b5c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md#insn-005b5c44)

~~~diff
- 005b5c30 ["INT_ADD", "register:40f0:8", ["const:5b5c30:8", "const:4:8"]]
- 005b5c30 ["CALL", null, ["ram:48d058:8"]]
+ 005b5c40 ["INT_ADD", "register:40f0:8", ["const:5b5c40:8", "const:4:8"]]
+ 005b5c40 ["CALL", null, ["ram:48d068:8"]]
- 005b5c30 bytes 0a5dfb97
+ 005b5c40 bytes 0a5dfb97
- 005b5c78 ["INT_ADD", "register:40f0:8", ["const:5b5c78:8", "const:4:8"]]
- 005b5c78 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5c88 ["INT_ADD", "register:40f0:8", ["const:5b5c88:8", "const:4:8"]]
+ 005b5c88 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5c78 bytes ae8c1a94
+ 005b5c88 bytes 4e8d1a94
- 005b5c34 ["INT_ADD", "register:40f0:8", ["const:5b5c34:8", "const:4:8"]]
- 005b5c34 ["CALL", null, ["callee:0048eb50:8"]]
+ 005b5c44 ["INT_ADD", "register:40f0:8", ["const:5b5c44:8", "const:4:8"]]
+ 005b5c44 ["CALL", null, ["callee:0048eb50:8"]]
- 005b5c34 bytes c363fb97
+ 005b5c44 bytes c363fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3519abba8756ca9429509d0ec1cca148"></a>

### [`005b5e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e24.md) → [`005b5e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e34.md) FUN_005b5e34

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
      "definition_site": "005b5e38",
      "incomplete_value": false,
      "site": "005b5e3c",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5e28",
      "incomplete_value": false,
      "site": "005b5e2c",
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
            "const:af0:8"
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
      "005b5e3c",
      "DATA",
      [
        "storage",
        "00c70af0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b5e3c",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e24.md#insn-005b5e28)
- 新版 [`005b5e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e34.md#insn-005b5e38)

~~~diff
- 005b5e28 ["COPY", "tmp:0:8", ["const:af0:8"]]
- 005b5e28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5e38 ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 005b5e38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5e38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5e38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5e28 bytes 08c12b91
+ 005b5e38 bytes 08013691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f062ae38ee32cffaa4f656a374d0b1ea"></a>

### [`005b5e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e34.md) → [`005b5e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md) FUN_005b5e44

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
      "definition_site": "005b5e54",
      "incomplete_value": false,
      "site": "005b5e5c",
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
            "const:d80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5e44",
      "incomplete_value": false,
      "site": "005b5e4c",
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
            "const:af0:8"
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
      "005b5e5c",
      "DATA",
      [
        "storage",
        "00c70af0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b5e5c",
      "DATA",
      [
        "storage",
        "00c70d80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e34.md#insn-005b5e44) · [`005b5e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e34.md#insn-005b5e50)
- 新版 [`005b5e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md#insn-005b5e54) · [`005b5e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e44.md#insn-005b5e60)

~~~diff
- 005b5e44 ["COPY", "tmp:0:8", ["const:af0:8"]]
- 005b5e44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5e44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5e54 ["COPY", "tmp:0:8", ["const:d80:8"]]
+ 005b5e54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5e54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5e54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5e44 bytes 08c12b91
+ 005b5e54 bytes 08013691
- 005b5e50 ["INT_ADD", "register:40f0:8", ["const:5b5e50:8", "const:4:8"]]
- 005b5e50 ["CALL", null, ["callee:00c591d0:8"]]
+ 005b5e60 ["INT_ADD", "register:40f0:8", ["const:5b5e60:8", "const:4:8"]]
+ 005b5e60 ["CALL", null, ["callee:00c591d0:8"]]
- 005b5e50 bytes 3c8c1a94
+ 005b5e60 bytes dc8c1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ee379d82fb15f283123ed6e3d86502c"></a>

### [`005b5e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e80.md) → [`005b5e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md) FUN_005b5e90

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
      "definition_site": "005b5eb4",
      "incomplete_value": false,
      "site": "005b5eb4",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5ea4",
      "incomplete_value": false,
      "site": "005b5ea4",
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
            "const:b50:8"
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
      "005b5eb4",
      "DATA",
      [
        "storage",
        "00c70b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5eb4",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e80.md#insn-005b5e94) · [`005b5ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5e80.md#insn-005b5ea0)
- 新版 [`005b5ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md#insn-005b5ea4) · [`005b5eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5e90.md#insn-005b5eb0)

~~~diff
- 005b5e94 ["INT_ADD", "register:40f0:8", ["const:5b5e94:8", "const:4:8"]]
- 005b5e94 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5ea4 ["INT_ADD", "register:40f0:8", ["const:5b5ea4:8", "const:4:8"]]
+ 005b5ea4 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5e94 bytes 278c1a94
+ 005b5ea4 bytes c78c1a94
- 005b5ea0 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b5ea0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5ea0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5ea0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5eb0 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 005b5eb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5eb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5eb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5ea0 bytes 08412d91
+ 005b5eb0 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af6517846ed66be1107e462e14b81a13"></a>

### [`005b5eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5eb4.md) → [`005b5ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ec4.md) FUN_005b5ec4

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
      "definition_site": "005b5ed0",
      "incomplete_value": false,
      "site": "005b5ed0",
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
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5ec0",
      "incomplete_value": false,
      "site": "005b5ec0",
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
            "const:b50:8"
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
      "005b5ed0",
      "DATA",
      [
        "storage",
        "00c70b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5ed0",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5eb4.md#insn-005b5ebc)
- 新版 [`005b5ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ec4.md#insn-005b5ecc)

~~~diff
- 005b5ebc ["COPY", "tmp:0:8", ["const:b50:8"]]
- 005b5ebc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ebc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5ebc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b5ecc ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 005b5ecc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5ecc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b5ecc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5ebc bytes 29412d91
+ 005b5ecc bytes 29813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc2fa56ea84723dff606a322f83273c0"></a>

### [`005b5ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ed0.md) → [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) FUN_005b5ee0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048eb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md) [`005b26e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b2/005b26e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) [`005b26f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "site": "005b5efc",
      "value": [
        "leaf",
        "ram:48d068:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b5eec",
      "value": [
        "leaf",
        "ram:48d058:8"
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
      "005b5efc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d058"
      ]
    ]
  ],
  "added": [
    [
      "005b5efc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ed0.md#insn-005b5eec) · [`005b5ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ed0.md#insn-005b5ef0)
- 新版 [`005b5efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md#insn-005b5efc) · [`005b5f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md#insn-005b5f00)

~~~diff
- 005b5eec ["INT_ADD", "register:40f0:8", ["const:5b5eec:8", "const:4:8"]]
- 005b5eec ["CALL", null, ["ram:48d058:8"]]
+ 005b5efc ["INT_ADD", "register:40f0:8", ["const:5b5efc:8", "const:4:8"]]
+ 005b5efc ["CALL", null, ["ram:48d068:8"]]
- 005b5eec bytes 5b5cfb97
+ 005b5efc bytes 5b5cfb97
- 005b5ef0 ["INT_ADD", "register:40f0:8", ["const:5b5ef0:8", "const:4:8"]]
- 005b5ef0 ["CALL", null, ["callee:0048eb50:8"]]
+ 005b5f00 ["INT_ADD", "register:40f0:8", ["const:5b5f00:8", "const:4:8"]]
+ 005b5f00 ["CALL", null, ["callee:0048eb50:8"]]
- 005b5ef0 bytes 1463fb97
+ 005b5f00 bytes 1463fb97
~~~


<a id="compare-b24566cebb5b15716611584be42d700d"></a>

### [`005b5f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f44.md) → [`005b5f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md) FUN_005b5f54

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
      "definition_site": "005b5f74",
      "incomplete_value": false,
      "site": "005b5f78",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5f64",
      "incomplete_value": false,
      "site": "005b5f68",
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
            "const:be0:8"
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
      "005b5f78",
      "DATA",
      [
        "storage",
        "00c70be0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5f78",
      "DATA",
      [
        "storage",
        "00c70e70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f44.md#insn-005b5f58) · [`005b5f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5f44.md#insn-005b5f64)
- 新版 [`005b5f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md#insn-005b5f68) · [`005b5f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5f54.md#insn-005b5f74)

~~~diff
- 005b5f58 ["INT_ADD", "register:40f0:8", ["const:5b5f58:8", "const:4:8"]]
- 005b5f58 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b5f68 ["INT_ADD", "register:40f0:8", ["const:5b5f68:8", "const:4:8"]]
+ 005b5f68 ["CALL", null, ["callee:00c591c0:8"]]
- 005b5f58 bytes f68b1a94
+ 005b5f68 bytes 968c1a94
- 005b5f64 ["COPY", "tmp:0:8", ["const:be0:8"]]
- 005b5f64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5f64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5f64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b5f74 ["COPY", "tmp:0:8", ["const:e70:8"]]
+ 005b5f74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5f74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b5f74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5f64 bytes 08812f91
+ 005b5f74 bytes 08c13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-503182e39b05d456fdd61660a10def85"></a>

### [`005b5fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5fec.md) → [`005b5ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md) FUN_005b5ffc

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
      "definition_site": "005b6020",
      "incomplete_value": false,
      "site": "005b6020",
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
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6010",
      "incomplete_value": false,
      "site": "005b6010",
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
            "const:c60:8"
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
      "005b6020",
      "DATA",
      [
        "storage",
        "00c70c60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6020",
      "DATA",
      [
        "storage",
        "00c70ef0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5fec.md#insn-005b6000) · [`005b600c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5fec.md#insn-005b600c)
- 新版 [`005b6010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md#insn-005b6010) · [`005b601c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ffc.md#insn-005b601c)

~~~diff
- 005b6000 ["INT_ADD", "register:40f0:8", ["const:5b6000:8", "const:4:8"]]
- 005b6000 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b6010 ["INT_ADD", "register:40f0:8", ["const:5b6010:8", "const:4:8"]]
+ 005b6010 ["CALL", null, ["callee:00c591c0:8"]]
- 005b6000 bytes cc8b1a94
+ 005b6010 bytes 6c8c1a94
- 005b600c ["COPY", "tmp:0:8", ["const:c60:8"]]
- 005b600c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b600c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b600c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b601c ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 005b601c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b601c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b601c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b600c bytes 08813191
+ 005b601c bytes 08c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfbf993149059e40e7237b4b33d7f707"></a>

### [`005b6020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6020.md) → [`005b6030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6030.md) FUN_005b6030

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
      "definition_site": "005b603c",
      "incomplete_value": false,
      "site": "005b603c",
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
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b602c",
      "incomplete_value": false,
      "site": "005b602c",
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
            "const:c60:8"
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
      "005b603c",
      "DATA",
      [
        "storage",
        "00c70c60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b603c",
      "DATA",
      [
        "storage",
        "00c70ef0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6020.md#insn-005b6028)
- 新版 [`005b6038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6030.md#insn-005b6038)

~~~diff
- 005b6028 ["COPY", "tmp:0:8", ["const:c60:8"]]
- 005b6028 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6028 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6028 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b6038 ["COPY", "tmp:0:8", ["const:ef0:8"]]
+ 005b6038 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6038 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6038 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6028 bytes 29813191
+ 005b6038 bytes 29c13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ee0aa7a41fc7a6ff76b54c53c351563"></a>

### [`005b6080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6080.md) → [`005b6090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md) FUN_005b6090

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
      "definition_site": "005b60b4",
      "incomplete_value": false,
      "site": "005b60b4",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b60a4",
      "incomplete_value": false,
      "site": "005b60a4",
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
            "const:ce0:8"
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
      "005b60b4",
      "DATA",
      [
        "storage",
        "00c70ce0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b60b4",
      "DATA",
      [
        "storage",
        "00c70f70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6080.md#insn-005b6094) · [`005b60a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6080.md#insn-005b60a0)
- 新版 [`005b60a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md#insn-005b60a4) · [`005b60b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6090.md#insn-005b60b0)

~~~diff
- 005b6094 ["INT_ADD", "register:40f0:8", ["const:5b6094:8", "const:4:8"]]
- 005b6094 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b60a4 ["INT_ADD", "register:40f0:8", ["const:5b60a4:8", "const:4:8"]]
+ 005b60a4 ["CALL", null, ["callee:00c591c0:8"]]
- 005b6094 bytes a78b1a94
+ 005b60a4 bytes 478c1a94
- 005b60a0 ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 005b60a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b60a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b60a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b60b0 ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 005b60b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b60b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b60b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b60a0 bytes 08813391
+ 005b60b0 bytes 08c13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46e810ae09bf42e9b618c932ef8c33cf"></a>

### [`005b60b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60b4.md) → [`005b60c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60c4.md) FUN_005b60c4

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
      "definition_site": "005b60d0",
      "incomplete_value": false,
      "site": "005b60d0",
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
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b60c0",
      "incomplete_value": false,
      "site": "005b60c0",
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
            "const:ce0:8"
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
      "005b60d0",
      "DATA",
      [
        "storage",
        "00c70ce0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b60d0",
      "DATA",
      [
        "storage",
        "00c70f70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b60bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b60b4.md#insn-005b60bc)
- 新版 [`005b60cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60c4.md#insn-005b60cc)

~~~diff
- 005b60bc ["COPY", "tmp:0:8", ["const:ce0:8"]]
- 005b60bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b60bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b60bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b60cc ["COPY", "tmp:0:8", ["const:f70:8"]]
+ 005b60cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b60cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b60cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b60bc bytes 29813391
+ 005b60cc bytes 29c13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61d0269a717d376e2c14007f815fe3a9"></a>

### [`005b61a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61a8.md) → [`005b61b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md) FUN_005b61b8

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
      "definition_site": "005b61dc",
      "incomplete_value": false,
      "site": "005b61dc",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b61cc",
      "incomplete_value": false,
      "site": "005b61cc",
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
            "const:d60:8"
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
      "005b61dc",
      "DATA",
      [
        "storage",
        "00c70d60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b61dc",
      "DATA",
      [
        "storage",
        "00c70ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b61bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61a8.md#insn-005b61bc) · [`005b61c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61a8.md#insn-005b61c8)
- 新版 [`005b61cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md#insn-005b61cc) · [`005b61d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61b8.md#insn-005b61d8)

~~~diff
- 005b61bc ["INT_ADD", "register:40f0:8", ["const:5b61bc:8", "const:4:8"]]
- 005b61bc ["CALL", null, ["callee:00c591c0:8"]]
+ 005b61cc ["INT_ADD", "register:40f0:8", ["const:5b61cc:8", "const:4:8"]]
+ 005b61cc ["CALL", null, ["callee:00c591c0:8"]]
- 005b61bc bytes 5d8b1a94
+ 005b61cc bytes fd8b1a94
- 005b61c8 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005b61c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b61c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b61c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b61d8 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 005b61d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b61d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b61d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b61c8 bytes 08813591
+ 005b61d8 bytes 08c13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae086d7fe10163dcfd603cbc9efbc5bd"></a>

### [`005b61dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61dc.md) → [`005b61ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61ec.md) FUN_005b61ec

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
      "definition_site": "005b61f8",
      "incomplete_value": false,
      "site": "005b61f8",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b61e8",
      "incomplete_value": false,
      "site": "005b61e8",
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
            "const:d60:8"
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
      "005b61f8",
      "DATA",
      [
        "storage",
        "00c70d60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b61f8",
      "DATA",
      [
        "storage",
        "00c70ff0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b61e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b61dc.md#insn-005b61e4)
- 新版 [`005b61f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b61ec.md#insn-005b61f4)

~~~diff
- 005b61e4 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 005b61e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b61e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b61e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b61f4 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 005b61f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b61f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b61f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b61e4 bytes 29813591
+ 005b61f4 bytes 29c13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cad525fec956213a4e82265f1083adb"></a>

### [`005b6240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6240.md) → [`005b6250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6250.md) FUN_005b6250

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
      "definition_site": "005b6270",
      "incomplete_value": false,
      "site": "005b6274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6260",
      "incomplete_value": false,
      "site": "005b6264",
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
            "const:de0:8"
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
      "005b6274",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6274",
      "DATA",
      [
        "storage",
        "00c71070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6240.md#insn-005b6254) · [`005b625c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6240.md#insn-005b625c) · [`005b6260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6240.md#insn-005b6260)
- 新版 [`005b6264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6250.md#insn-005b6264) · [`005b626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6250.md#insn-005b626c) · [`005b6270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6250.md#insn-005b6270)

~~~diff
- 005b6254 ["INT_ADD", "register:40f0:8", ["const:5b6254:8", "const:4:8"]]
- 005b6254 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b6264 ["INT_ADD", "register:40f0:8", ["const:5b6264:8", "const:4:8"]]
+ 005b6264 ["CALL", null, ["callee:00c591c0:8"]]
- 005b6254 bytes 378b1a94
+ 005b6264 bytes d78b1a94
- 005b625c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b626c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b625c bytes c83500d0
+ 005b626c bytes c83500f0
- 005b6260 ["COPY", "tmp:0:8", ["const:de0:8"]]
- 005b6260 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6260 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6260 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b6270 ["COPY", "tmp:0:8", ["const:70:8"]]
+ 005b6270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6260 bytes 08813791
+ 005b6270 bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c5c2822bcfdd38a030215a72dfd4b43"></a>

### [`005b6278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6278.md) → [`005b6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md) FUN_005b6288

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
      "definition_site": "005b628c",
      "incomplete_value": false,
      "site": "005b6290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b627c",
      "incomplete_value": false,
      "site": "005b6280",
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
            "const:de0:8"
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
      "005b6290",
      "DATA",
      [
        "storage",
        "00c70de0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6290",
      "DATA",
      [
        "storage",
        "00c71070",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6278.md#insn-005b6278) · [`005b627c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6278.md#insn-005b627c)
- 新版 [`005b6288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md#insn-005b6288) · [`005b628c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6288.md#insn-005b628c)

~~~diff
- 005b6278 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b6288 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b6278 bytes c83500d0
+ 005b6288 bytes c83500f0
- 005b627c ["COPY", "tmp:0:8", ["const:de0:8"]]
- 005b627c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b627c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b627c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b628c ["COPY", "tmp:0:8", ["const:70:8"]]
+ 005b628c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b628c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b628c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b627c bytes 08813791
+ 005b628c bytes 08c10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52239fa95985b7885e3485d41e671208"></a>

### [`005b6394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6394.md) → [`005b63a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md) FUN_005b63a4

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
      "definition_site": "005b63c4",
      "incomplete_value": false,
      "site": "005b63c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b63b4",
      "incomplete_value": false,
      "site": "005b63b8",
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
            "const:e70:8"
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
      "005b63c8",
      "DATA",
      [
        "storage",
        "00c70e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b63c8",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b63a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6394.md#insn-005b63a8) · [`005b63b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6394.md#insn-005b63b0) · [`005b63b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6394.md#insn-005b63b4)
- 新版 [`005b63b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63b8) · [`005b63c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63c0) · [`005b63c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63a4.md#insn-005b63c4)

~~~diff
- 005b63a8 ["INT_ADD", "register:40f0:8", ["const:5b63a8:8", "const:4:8"]]
- 005b63a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b63b8 ["INT_ADD", "register:40f0:8", ["const:5b63b8:8", "const:4:8"]]
+ 005b63b8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b63a8 bytes e28a1a94
+ 005b63b8 bytes 828b1a94
- 005b63b0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b63c0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b63b0 bytes c83500d0
+ 005b63c0 bytes c83500f0
- 005b63b4 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 005b63b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b63b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b63b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b63c4 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 005b63c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b63c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b63c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b63b4 bytes 08c13991
+ 005b63c4 bytes 08010491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f037b0796ae9276cda162a4a8f41fcb"></a>

### [`005b63cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63cc.md) → [`005b63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md) FUN_005b63dc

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
      "definition_site": "005b63e0",
      "incomplete_value": false,
      "site": "005b63e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b63d0",
      "incomplete_value": false,
      "site": "005b63d4",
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
            "const:e70:8"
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
      "005b63e4",
      "DATA",
      [
        "storage",
        "00c70e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b63e4",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b63cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63cc.md#insn-005b63cc) · [`005b63d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b63cc.md#insn-005b63d0)
- 新版 [`005b63dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md#insn-005b63dc) · [`005b63e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63dc.md#insn-005b63e0)

~~~diff
- 005b63cc ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b63dc ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b63cc bytes c83500d0
+ 005b63dc bytes c83500f0
- 005b63d0 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 005b63d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b63d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b63d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b63e0 ["COPY", "tmp:0:8", ["const:100:8"]]
+ 005b63e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b63e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b63e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b63d0 bytes 08c13991
+ 005b63e0 bytes 08010491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08715763fada13e6b00b96b857dea476"></a>

### [`005b64fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b64fc.md) → [`005b650c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md) FUN_005b650c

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
      "definition_site": "005b652c",
      "incomplete_value": false,
      "site": "005b6530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b651c",
      "incomplete_value": false,
      "site": "005b6520",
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
            "const:f00:8"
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
      "005b6530",
      "DATA",
      [
        "storage",
        "00c70f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6530",
      "DATA",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b64fc.md#insn-005b6510) · [`005b6518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b64fc.md#insn-005b6518) · [`005b651c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b64fc.md#insn-005b651c)
- 新版 [`005b6520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b6520) · [`005b6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b6528) · [`005b652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b650c.md#insn-005b652c)

~~~diff
- 005b6510 ["INT_ADD", "register:40f0:8", ["const:5b6510:8", "const:4:8"]]
- 005b6510 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b6520 ["INT_ADD", "register:40f0:8", ["const:5b6520:8", "const:4:8"]]
+ 005b6520 ["CALL", null, ["callee:00c591c0:8"]]
- 005b6510 bytes 888a1a94
+ 005b6520 bytes 288b1a94
- 005b6518 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b6528 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b6518 bytes c83500d0
+ 005b6528 bytes c83500f0
- 005b651c ["COPY", "tmp:0:8", ["const:f00:8"]]
- 005b651c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b651c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b651c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b652c ["COPY", "tmp:0:8", ["const:190:8"]]
+ 005b652c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b652c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b652c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b651c bytes 08013c91
+ 005b652c bytes 08410691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-157a566c60b89c396306c9ccc672a5a7"></a>

### [`005b6534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6534.md) → [`005b6544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6544.md) FUN_005b6544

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
      "definition_site": "005b6548",
      "incomplete_value": false,
      "site": "005b654c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:190:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6538",
      "incomplete_value": false,
      "site": "005b653c",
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
            "const:f00:8"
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
      "005b654c",
      "DATA",
      [
        "storage",
        "00c70f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b654c",
      "DATA",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6534.md#insn-005b6534) · [`005b6538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6534.md#insn-005b6538)
- 新版 [`005b6544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6544.md#insn-005b6544) · [`005b6548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6544.md#insn-005b6548)

~~~diff
- 005b6534 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b6544 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b6534 bytes c83500d0
+ 005b6544 bytes c83500f0
- 005b6538 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 005b6538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b6548 ["COPY", "tmp:0:8", ["const:190:8"]]
+ 005b6548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6538 bytes 08013c91
+ 005b6548 bytes 08410691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8176822a30bb4d77fefc7693cf74da50"></a>

### [`005b6594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6594.md) → [`005b65a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md) FUN_005b65a4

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
      "definition_site": "005b65c8",
      "incomplete_value": false,
      "site": "005b65c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b65b8",
      "incomplete_value": false,
      "site": "005b65b8",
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
            "const:f80:8"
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
      "005b65c8",
      "DATA",
      [
        "storage",
        "00c70f80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b65c8",
      "DATA",
      [
        "storage",
        "00c71210",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b65a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6594.md#insn-005b65a8) · [`005b65b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6594.md#insn-005b65b0) · [`005b65b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6594.md#insn-005b65b4)
- 新版 [`005b65b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65b8) · [`005b65c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65c0) · [`005b65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65a4.md#insn-005b65c4)

~~~diff
- 005b65a8 ["INT_ADD", "register:40f0:8", ["const:5b65a8:8", "const:4:8"]]
- 005b65a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b65b8 ["INT_ADD", "register:40f0:8", ["const:5b65b8:8", "const:4:8"]]
+ 005b65b8 ["CALL", null, ["callee:00c591c0:8"]]
- 005b65a8 bytes 628a1a94
+ 005b65b8 bytes 028b1a94
- 005b65b0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b65c0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005b65b0 bytes c83500d0
+ 005b65c0 bytes c83500f0
- 005b65b4 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 005b65b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b65b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b65b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b65c4 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005b65c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b65c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b65c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b65b4 bytes 08013e91
+ 005b65c4 bytes 08410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11750a3d95905cedfe76620722b245df"></a>

### [`005b65c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b65c8.md) → [`005b65d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md) FUN_005b65d8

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
      "definition_site": "005b65e4",
      "incomplete_value": false,
      "site": "005b65e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b65d4",
      "incomplete_value": false,
      "site": "005b65d4",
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
            "const:f80:8"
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
      "005b65e4",
      "DATA",
      [
        "storage",
        "00c70f80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b65e4",
      "DATA",
      [
        "storage",
        "00c71210",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b65cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b65c8.md#insn-005b65cc) · [`005b65d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b65c8.md#insn-005b65d0)
- 新版 [`005b65dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md#insn-005b65dc) · [`005b65e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65d8.md#insn-005b65e0)

~~~diff
- 005b65cc ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b65dc ["COPY", "register:4048:8", ["const:c71000:8"]]
- 005b65cc bytes c93500d0
+ 005b65dc bytes c93500f0
- 005b65d0 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 005b65d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b65d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b65d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b65e0 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 005b65e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b65e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b65e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b65d0 bytes 29013e91
+ 005b65e0 bytes 29410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc278f37ef8a95c1350f526eff5c7948"></a>

### [`005b6648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6648.md) → [`005b6658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md) FUN_005b6658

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
      "definition_site": "005b667c",
      "incomplete_value": false,
      "site": "005b667c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b666c",
      "incomplete_value": false,
      "site": "005b666c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:0:8"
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
      "005b667c",
      "DATA",
      [
        "storage",
        "00c71000",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b667c",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b665c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6648.md#insn-005b665c) · [`005b6668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6648.md#insn-005b6668)
- 新版 [`005b666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md#insn-005b666c) · [`005b6678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6658.md#insn-005b6678)

~~~diff
- 005b665c ["INT_ADD", "register:40f0:8", ["const:5b665c:8", "const:4:8"]]
- 005b665c ["CALL", null, ["callee:00c591c0:8"]]
+ 005b666c ["INT_ADD", "register:40f0:8", ["const:5b666c:8", "const:4:8"]]
+ 005b666c ["CALL", null, ["callee:00c591c0:8"]]
- 005b665c bytes 358a1a94
+ 005b666c bytes d58a1a94
- 005b6668 ["COPY", "tmp:0:8", ["const:0:8"]]
- 005b6668 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6668 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6668 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b6678 ["COPY", "tmp:0:8", ["const:290:8"]]
+ 005b6678 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6678 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6678 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6668 bytes 08010091
+ 005b6678 bytes 08410a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21090d214faeff5b3651424395e3740e"></a>

### [`005b667c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b667c.md) → [`005b668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b668c.md) FUN_005b668c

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
      "definition_site": "005b6698",
      "incomplete_value": false,
      "site": "005b6698",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6688",
      "incomplete_value": false,
      "site": "005b6688",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:0:8"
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
      "005b6698",
      "DATA",
      [
        "storage",
        "00c71000",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6698",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b667c.md#insn-005b6684)
- 新版 [`005b6694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b668c.md#insn-005b6694)

~~~diff
- 005b6684 ["COPY", "tmp:0:8", ["const:0:8"]]
- 005b6684 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6684 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6684 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b6694 ["COPY", "tmp:0:8", ["const:290:8"]]
+ 005b6694 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6694 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6694 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6684 bytes 29010091
+ 005b6694 bytes 29410a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e09ce81db180ca76a7bc1cba0079f87a"></a>

### [`005b6770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6770.md) → [`005b6780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md) FUN_005b6780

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
      "definition_site": "005b67a4",
      "incomplete_value": false,
      "site": "005b67a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6794",
      "incomplete_value": false,
      "site": "005b6794",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:80:8"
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
      "005b67a4",
      "DATA",
      [
        "storage",
        "00c71080",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b67a4",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6770.md#insn-005b6784) · [`005b6790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6770.md#insn-005b6790)
- 新版 [`005b6794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md#insn-005b6794) · [`005b67a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6780.md#insn-005b67a0)

~~~diff
- 005b6784 ["INT_ADD", "register:40f0:8", ["const:5b6784:8", "const:4:8"]]
- 005b6784 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b6794 ["INT_ADD", "register:40f0:8", ["const:5b6794:8", "const:4:8"]]
+ 005b6794 ["CALL", null, ["callee:00c591c0:8"]]
- 005b6784 bytes eb891a94
+ 005b6794 bytes 8b8a1a94
- 005b6790 ["COPY", "tmp:0:8", ["const:80:8"]]
- 005b6790 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6790 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6790 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b67a0 ["COPY", "tmp:0:8", ["const:310:8"]]
+ 005b67a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b67a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b67a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6790 bytes 08010291
+ 005b67a0 bytes 08410c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ab31732cb07af6dbc33d419c582d73a"></a>

### [`005b67a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b67a4.md) → [`005b67b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67b4.md) FUN_005b67b4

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
      "definition_site": "005b67c0",
      "incomplete_value": false,
      "site": "005b67c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b67b0",
      "incomplete_value": false,
      "site": "005b67b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:80:8"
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
      "005b67c0",
      "DATA",
      [
        "storage",
        "00c71080",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b67c0",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b67ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b67a4.md#insn-005b67ac)
- 新版 [`005b67bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67b4.md#insn-005b67bc)

~~~diff
- 005b67ac ["COPY", "tmp:0:8", ["const:80:8"]]
- 005b67ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b67ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b67ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b67bc ["COPY", "tmp:0:8", ["const:310:8"]]
+ 005b67bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b67bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b67bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b67ac bytes 29010291
+ 005b67bc bytes 29410c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6e6cd757d263fe98e39ac2dd44c4ec8"></a>

### [`005b6808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6808.md) → [`005b6818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md) FUN_005b6818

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
      "definition_site": "005b683c",
      "incomplete_value": false,
      "site": "005b683c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b682c",
      "incomplete_value": false,
      "site": "005b682c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b683c",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b683c",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b681c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6808.md#insn-005b681c) · [`005b6828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6808.md#insn-005b6828)
- 新版 [`005b682c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md#insn-005b682c) · [`005b6838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6818.md#insn-005b6838)

~~~diff
- 005b681c ["INT_ADD", "register:40f0:8", ["const:5b681c:8", "const:4:8"]]
- 005b681c ["CALL", null, ["callee:00c591c0:8"]]
+ 005b682c ["INT_ADD", "register:40f0:8", ["const:5b682c:8", "const:4:8"]]
+ 005b682c ["CALL", null, ["callee:00c591c0:8"]]
- 005b681c bytes c5891a94
+ 005b682c bytes 658a1a94
- 005b6828 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005b6828 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b6828 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b6828 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b6838 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005b6838 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6838 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b6838 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b6828 bytes 08010491
+ 005b6838 bytes 08410e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d3b3fe7a2a6a640a66d00f38382c1a0"></a>

### [`005b683c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b683c.md) → [`005b684c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b684c.md) FUN_005b684c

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
      "definition_site": "005b6858",
      "incomplete_value": false,
      "site": "005b6858",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b6848",
      "incomplete_value": false,
      "site": "005b6848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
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
      "005b6858",
      "DATA",
      [
        "storage",
        "00c71100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6858",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b6844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b683c.md#insn-005b6844)
- 新版 [`005b6854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b684c.md#insn-005b6854)

~~~diff
- 005b6844 ["COPY", "tmp:0:8", ["const:100:8"]]
- 005b6844 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b6844 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b6844 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b6854 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005b6854 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6854 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b6854 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b6844 bytes 29010491
+ 005b6854 bytes 29410e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43ef92e968a9eb1ecc386bdcb5e919cd"></a>

### [`005b6858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6858.md) → [`005b6868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md) FUN_005b6868

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0053f378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053f/0053f378.md) [`005b6a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6a7c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0053f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md) [`005b6a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6a8c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b68e4",
      "incomplete_value": false,
      "site": "005b68fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b68d4",
      "incomplete_value": false,
      "site": "005b68ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:180:8"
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
      "005b68fc",
      "DATA",
      [
        "storage",
        "00c71180",
        null,
        "pointer"
      ]
    ],
    [
      "005b6960",
      "READ",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b68fc",
      "DATA",
      [
        "storage",
        "00c71410",
        null,
        "pointer"
      ]
    ],
    [
      "005b6960",
      "READ",
      [
        "storage",
        "00c71420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b68c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6858.md#insn-005b68c0) · [`005b68d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6858.md#insn-005b68d4) · [`005b6918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b6/005b6858.md#insn-005b6918)
- 新版 [`005b68d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md#insn-005b68d0) · [`005b68e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md#insn-005b68e4) · [`005b6928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6868.md#insn-005b6928)

~~~diff
- 005b68c0 ["INT_ADD", "register:40f0:8", ["const:5b68c0:8", "const:4:8"]]
- 005b68c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005b68d0 ["INT_ADD", "register:40f0:8", ["const:5b68d0:8", "const:4:8"]]
+ 005b68d0 ["CALL", null, ["callee:00c591c0:8"]]
- 005b68c0 bytes 9c891a94
+ 005b68d0 bytes 3c8a1a94
- 005b68d4 ["COPY", "tmp:0:8", ["const:180:8"]]
- 005b68d4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b68d4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b68d4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b68e4 ["COPY", "tmp:0:8", ["const:410:8"]]
+ 005b68e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b68e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b68e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b68d4 bytes 29010691
+ 005b68e4 bytes 29411091
- 005b6918 ["INT_ADD", "register:40f0:8", ["const:5b6918:8", "const:4:8"]]
- 005b6918 ["CALL", null, ["callee:0053f388:8"]]
+ 005b6928 ["INT_ADD", "register:40f0:8", ["const:5b6928:8", "const:4:8"]]
+ 005b6928 ["CALL", null, ["callee:0053f388:8"]]
- 005b6918 bytes 9822fe97
+ 005b6928 bytes 9822fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

