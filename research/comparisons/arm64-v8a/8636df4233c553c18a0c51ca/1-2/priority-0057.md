# v16.0.3 → v16.0.4 · 最優先の変更候補 (57)

[一覧の目次](README.md)

<a id="compare-8d67030553471cd26dcc58a66b8232a5"></a>

### [`009a4b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4b78.md) → [`009a4ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4ee0.md) FUN_009a4ee0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a4ef4",
      "incomplete_value": false,
      "site": "009a4ef8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a4b8c",
      "incomplete_value": false,
      "site": "009a4b90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "009a4ef8",
      "DATA",
      [
        "storage",
        "00c895b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a4ef8",
      "DATA",
      [
        "storage",
        "00c89840",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a4b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4b78.md#insn-009a4b84) · [`009a4b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4b78.md#insn-009a4b8c)
- 新版 [`009a4eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4ee0.md#insn-009a4eec) · [`009a4ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4ee0.md#insn-009a4ef4)

~~~diff
- 009a4b84 ["INT_ADD", "register:40f0:8", ["const:9a4b84:8", "const:4:8"]]
- 009a4b84 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a4eec ["INT_ADD", "register:40f0:8", ["const:9a4eec:8", "const:4:8"]]
+ 009a4eec ["CALL", null, ["callee:00c591c0:8"]]
- 009a4b84 bytes ebd00a94
+ 009a4eec bytes b5d00a94
- 009a4b8c ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 009a4b8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a4b8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a4b8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a4ef4 ["COPY", "tmp:0:8", ["const:840:8"]]
+ 009a4ef4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4ef4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4ef4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a4b8c bytes 08c11691
+ 009a4ef4 bytes 08012191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-433448fda90ca90d75fb054fb8523026"></a>

### [`009a4b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4b9c.md) → [`009a4f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f04.md) FUN_009a4f04

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a4f08",
      "incomplete_value": false,
      "site": "009a4f0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a4ba0",
      "incomplete_value": false,
      "site": "009a4ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "009a4f0c",
      "DATA",
      [
        "storage",
        "00c895b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a4f0c",
      "DATA",
      [
        "storage",
        "00c89840",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a4ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4b9c.md#insn-009a4ba0)
- 新版 [`009a4f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f04.md#insn-009a4f08)

~~~diff
- 009a4ba0 ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 009a4ba0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a4ba0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a4ba0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a4f08 ["COPY", "tmp:0:8", ["const:840:8"]]
+ 009a4f08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4f08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4f08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a4ba0 bytes 08c11691
+ 009a4f08 bytes 08012191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b056ba31e0e324eb2aac0e35cc7d36b"></a>

### [`009a4bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4bb4.md) → [`009a4f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f1c.md) FUN_009a4f1c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "009a4f40",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009a4bd8",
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
      "009a4f40",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "009a4f40",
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

- 旧版 [`009a4bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4bb4.md#insn-009a4bd8) · [`009a4be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4bb4.md#insn-009a4be4)
- 新版 [`009a4f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f1c.md#insn-009a4f40) · [`009a4f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f1c.md#insn-009a4f4c)

~~~diff
- 009a4bd8 ["INT_ADD", "register:40f0:8", ["const:9a4bd8:8", "const:4:8"]]
- 009a4bd8 ["CALL", null, ["ram:47b054:8"]]
+ 009a4f40 ["INT_ADD", "register:40f0:8", ["const:9a4f40:8", "const:4:8"]]
+ 009a4f40 ["CALL", null, ["ram:47b064:8"]]
- 009a4bd8 bytes 1f59eb97
+ 009a4f40 bytes 4958eb97
- 009a4be4 ["INT_ADD", "register:40f0:8", ["const:9a4be4:8", "const:4:8"]]
- 009a4be4 ["CALL", null, ["callee:0047d144:8"]]
+ 009a4f4c ["INT_ADD", "register:40f0:8", ["const:9a4f4c:8", "const:4:8"]]
+ 009a4f4c ["CALL", null, ["callee:0047d144:8"]]
- 009a4be4 bytes 5461eb97
+ 009a4f4c bytes 7e60eb97
~~~


<a id="compare-e55d3c95eb293165bfe0fa1ee88b443f"></a>

### [`009a4c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c28.md) → [`009a4f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f90.md) FUN_009a4f90

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a4fa4",
      "incomplete_value": false,
      "site": "009a4fa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:8c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a4c3c",
      "incomplete_value": false,
      "site": "009a4c40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:630:8"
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
      "009a4fa8",
      "DATA",
      [
        "storage",
        "00c89630",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a4fa8",
      "DATA",
      [
        "storage",
        "00c898c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a4c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c28.md#insn-009a4c34) · [`009a4c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c28.md#insn-009a4c3c)
- 新版 [`009a4f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f90.md#insn-009a4f9c) · [`009a4fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4f90.md#insn-009a4fa4)

~~~diff
- 009a4c34 ["INT_ADD", "register:40f0:8", ["const:9a4c34:8", "const:4:8"]]
- 009a4c34 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a4f9c ["INT_ADD", "register:40f0:8", ["const:9a4f9c:8", "const:4:8"]]
+ 009a4f9c ["CALL", null, ["callee:00c591c0:8"]]
- 009a4c34 bytes bfd00a94
+ 009a4f9c bytes 89d00a94
- 009a4c3c ["COPY", "tmp:0:8", ["const:630:8"]]
- 009a4c3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a4c3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a4c3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a4fa4 ["COPY", "tmp:0:8", ["const:8c0:8"]]
+ 009a4fa4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4fa4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a4fa4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a4c3c bytes 08c11891
+ 009a4fa4 bytes 08012391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3edca7ba04b27b83e0ba7c492778a114"></a>

### [`009a4c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c64.md) → [`009a4fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4fcc.md) FUN_009a4fcc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "009a4ff0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009a4c88",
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
      "009a4ff0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "009a4ff0",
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

- 旧版 [`009a4c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c64.md#insn-009a4c88) · [`009a4c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4c64.md#insn-009a4c94)
- 新版 [`009a4ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4fcc.md#insn-009a4ff0) · [`009a4ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4fcc.md#insn-009a4ffc)

~~~diff
- 009a4c88 ["INT_ADD", "register:40f0:8", ["const:9a4c88:8", "const:4:8"]]
- 009a4c88 ["CALL", null, ["ram:47b054:8"]]
+ 009a4ff0 ["INT_ADD", "register:40f0:8", ["const:9a4ff0:8", "const:4:8"]]
+ 009a4ff0 ["CALL", null, ["ram:47b064:8"]]
- 009a4c88 bytes f358eb97
+ 009a4ff0 bytes 1d58eb97
- 009a4c94 ["INT_ADD", "register:40f0:8", ["const:9a4c94:8", "const:4:8"]]
- 009a4c94 ["CALL", null, ["callee:0047d144:8"]]
+ 009a4ffc ["INT_ADD", "register:40f0:8", ["const:9a4ffc:8", "const:4:8"]]
+ 009a4ffc ["CALL", null, ["callee:0047d144:8"]]
- 009a4c94 bytes 2861eb97
+ 009a4ffc bytes 5260eb97
~~~


<a id="compare-1c39837f2fa1d03c8614a92483894345"></a>

### [`009a4cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4cd4.md) → [`009a503c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a503c.md) _INIT_191

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 84.18% / 新版 84.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 3件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a5078",
      "incomplete_value": true,
      "site": "009a5094",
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
      "definition_site": "009a4d10",
      "incomplete_value": true,
      "site": "009a4d2c",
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
      "definition_site": "009a509c",
      "incomplete_value": true,
      "site": "009a50b8",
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
      "definition_site": "009a4d34",
      "incomplete_value": true,
      "site": "009a4d50",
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
      "definition_site": "009a50bc",
      "incomplete_value": true,
      "site": "009a50d8",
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
      "definition_site": "009a4d54",
      "incomplete_value": true,
      "site": "009a4d70",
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
      "009a5078",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009a509c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009a50bc",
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
      "009a5078",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009a509c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009a50bc",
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

- 旧版 [`009a4e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4cd4.md#insn-009a4e34) · [`009a4f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4cd4.md#insn-009a4f08) · [`009a4d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a4/009a4cd4.md#insn-009a4d00)
- 新版 [`009a519c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a503c.md#insn-009a519c) · [`009a5270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a503c.md#insn-009a5270) · [`009a5068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a503c.md#insn-009a5068)

~~~diff
- 009a4e34 ["INT_ADD", "register:40f0:8", ["const:9a4e34:8", "const:4:8"]]
- 009a4e34 ["CALL", null, ["callee:0043bb68:8"]]
+ 009a519c ["INT_ADD", "register:40f0:8", ["const:9a519c:8", "const:4:8"]]
+ 009a519c ["CALL", null, ["callee:0043bb68:8"]]
- 009a4e34 bytes 495bea97
+ 009a519c bytes 735aea97
- 009a4f08 ["INT_ADD", "register:40f0:8", ["const:9a4f08:8", "const:4:8"]]
- 009a4f08 ["CALL", null, ["callee:00c59160:8"]]
+ 009a5270 ["INT_ADD", "register:40f0:8", ["const:9a5270:8", "const:4:8"]]
+ 009a5270 ["CALL", null, ["callee:00c59160:8"]]
- 009a4f08 bytes f2cf0a94
+ 009a5270 bytes bccf0a94
- 009a4d00 ["COPY", "tmp:0:8", ["const:c00:8"]]
- 009a4d00 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 009a4d00 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 009a4d00 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 009a5068 ["COPY", "tmp:0:8", ["const:e80:8"]]
+ 009a5068 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5068 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5068 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 009a4d00 bytes 73023091
+ 009a5068 bytes 73023a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40985f45ca99f299b59576fdc8da4263"></a>

### [`009a5734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5734.md) → [`009a5a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5a9c.md) _INIT_192

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.27% / 新版 89.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a5ad8",
      "incomplete_value": true,
      "site": "009a5af4",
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
      "definition_site": "009a5770",
      "incomplete_value": true,
      "site": "009a578c",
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
      "definition_site": "009a5b58",
      "incomplete_value": true,
      "site": "009a5b74",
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
      "definition_site": "009a57f0",
      "incomplete_value": true,
      "site": "009a580c",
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
      "definition_site": "009a5b98",
      "incomplete_value": true,
      "site": "009a5bdc",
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
      "definition_site": "009a5830",
      "incomplete_value": true,
      "site": "009a5874",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009a5ad8",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009a5afc",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009a5b1c",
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
      "009a5ad8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009a5afc",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009a5b1c",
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

- 旧版 [`009a5968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5734.md#insn-009a5968) · [`009a5760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5734.md#insn-009a5760) · [`009a5768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5734.md#insn-009a5768)
- 新版 [`009a5cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5a9c.md#insn-009a5cd0) · [`009a5ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5a9c.md#insn-009a5ac8)

~~~diff
- 009a5968 ["INT_ADD", "register:40f0:8", ["const:9a5968:8", "const:4:8"]]
- 009a5968 ["CALL", null, ["callee:00c59160:8"]]
+ 009a5cd0 ["INT_ADD", "register:40f0:8", ["const:9a5cd0:8", "const:4:8"]]
+ 009a5cd0 ["CALL", null, ["callee:00c59160:8"]]
- 009a5968 bytes 5acd0a94
+ 009a5cd0 bytes 24cd0a94
- 009a5760 ["COPY", "tmp:0:8", ["const:c18:8"]]
- 009a5760 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 009a5760 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 009a5760 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 009a5ac8 ["COPY", "tmp:0:8", ["const:e98:8"]]
+ 009a5ac8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5ac8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5ac8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 009a5760 bytes 73623091
+ 009a5ac8 bytes 73623a91
- 009a5768 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 009a5768 bytes 89c8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31fd05b1ca60d6773865284368ac7ed2"></a>

### [`009a5ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5ac4.md) → [`009a5e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5e2c.md) _INIT_193

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "009a5e68",
      "incomplete_value": true,
      "site": "009a5e84",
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
      "definition_site": "009a5b00",
      "incomplete_value": true,
      "site": "009a5b1c",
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
      "definition_site": "009a5e8c",
      "incomplete_value": true,
      "site": "009a5ea8",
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
      "definition_site": "009a5b24",
      "incomplete_value": true,
      "site": "009a5b40",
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
      "definition_site": "009a5eac",
      "incomplete_value": true,
      "site": "009a5ec8",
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
      "definition_site": "009a5b44",
      "incomplete_value": true,
      "site": "009a5b60",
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
      "009a5e68",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009a5e8c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009a5eac",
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
      "009a5e68",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009a5e8c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009a5eac",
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

- 旧版 [`009a5c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5ac4.md#insn-009a5c24) · [`009a5cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5ac4.md#insn-009a5cf8) · [`009a5af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5ac4.md#insn-009a5af0)
- 新版 [`009a5f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5e2c.md#insn-009a5f8c) · [`009a6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5e2c.md#insn-009a6060) · [`009a5e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a5/009a5e2c.md#insn-009a5e58)

~~~diff
- 009a5c24 ["INT_ADD", "register:40f0:8", ["const:9a5c24:8", "const:4:8"]]
- 009a5c24 ["CALL", null, ["callee:0043bb68:8"]]
+ 009a5f8c ["INT_ADD", "register:40f0:8", ["const:9a5f8c:8", "const:4:8"]]
+ 009a5f8c ["CALL", null, ["callee:0043bb68:8"]]
- 009a5c24 bytes cd57ea97
+ 009a5f8c bytes f756ea97
- 009a5cf8 ["INT_ADD", "register:40f0:8", ["const:9a5cf8:8", "const:4:8"]]
- 009a5cf8 ["CALL", null, ["callee:00c59160:8"]]
+ 009a6060 ["INT_ADD", "register:40f0:8", ["const:9a6060:8", "const:4:8"]]
+ 009a6060 ["CALL", null, ["callee:00c59160:8"]]
- 009a5cf8 bytes 76cc0a94
+ 009a6060 bytes 40cc0a94
- 009a5af0 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 009a5af0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 009a5af0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 009a5af0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 009a5e58 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 009a5e58 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5e58 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 009a5e58 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 009a5af0 bytes 73c23091
+ 009a5e58 bytes 73c23a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28f570d577204be66a3985cdc4451efd"></a>

### [`009a5e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e5c.md) → [`009a61c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61c4.md) FUN_009a61c4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 1件 [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md)
- 新版 呼出元 1件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 1件 [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009a61d4",
      "incomplete_value": false,
      "site": "009a61dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1124000:8"
          ],
          [
            "leaf",
            "const:ee0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a5e6c",
      "incomplete_value": false,
      "site": "009a5e74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1124000:8"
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
      "009a61d4",
      "PARAM",
      [
        "storage",
        "01124c60",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009a61d4",
      "PARAM",
      [
        "storage",
        "01124ee0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a5e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e5c.md#insn-009a5e74) · [`009a5e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e5c.md#insn-009a5e6c)
- 新版 [`009a61dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61c4.md#insn-009a61dc) · [`009a61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61c4.md#insn-009a61d4)

~~~diff
- 009a5e74 ["INT_ADD", "register:40f0:8", ["const:9a5e74:8", "const:4:8"]]
- 009a5e74 ["CALL", null, ["callee:0048e428:8"]]
+ 009a61dc ["INT_ADD", "register:40f0:8", ["const:9a61dc:8", "const:4:8"]]
+ 009a61dc ["CALL", null, ["callee:0048e428:8"]]
- 009a5e74 bytes 69a1eb97
+ 009a61dc bytes 93a0eb97
- 009a5e6c ["COPY", "tmp:0:8", ["const:c60:8"]]
- 009a5e6c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 009a5e6c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 009a5e6c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 009a61d4 ["COPY", "tmp:0:8", ["const:ee0:8"]]
+ 009a61d4 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 009a61d4 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 009a61d4 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 009a5e6c bytes 21803191
+ 009a61d4 bytes 21803b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99f7bac50de93894ac3f84f6c1631e7b"></a>

### [`009a5e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e88.md) → [`009a61f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61f0.md) FUN_009a61f0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 1件 [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md)
- 新版 呼出元 1件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 1件 [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009a6200",
      "incomplete_value": false,
      "site": "009a6208",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1124000:8"
          ],
          [
            "leaf",
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a5e98",
      "incomplete_value": false,
      "site": "009a5ea0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1124000:8"
          ],
          [
            "leaf",
            "const:c80:8"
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
      "009a6200",
      "PARAM",
      [
        "storage",
        "01124c80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009a6200",
      "PARAM",
      [
        "storage",
        "01124f00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a5ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e88.md#insn-009a5ea0) · [`009a5e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5e88.md#insn-009a5e98)
- 新版 [`009a6208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61f0.md#insn-009a6208) · [`009a6200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a61f0.md#insn-009a6200)

~~~diff
- 009a5ea0 ["INT_ADD", "register:40f0:8", ["const:9a5ea0:8", "const:4:8"]]
- 009a5ea0 ["CALL", null, ["callee:0048e428:8"]]
+ 009a6208 ["INT_ADD", "register:40f0:8", ["const:9a6208:8", "const:4:8"]]
+ 009a6208 ["CALL", null, ["callee:0048e428:8"]]
- 009a5ea0 bytes 5ea1eb97
+ 009a6208 bytes 88a0eb97
- 009a5e98 ["COPY", "tmp:0:8", ["const:c80:8"]]
- 009a5e98 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 009a5e98 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 009a5e98 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 009a6200 ["COPY", "tmp:0:8", ["const:f00:8"]]
+ 009a6200 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 009a6200 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 009a6200 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 009a5e98 bytes 21003291
+ 009a6200 bytes 21003c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7821c9784c0d4236a0e9919bdc33b6b"></a>

### [`009a5eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md) → [`009a621c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md) FUN_009a621c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 12件 [`0048e4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md) [`00493fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fd8.md) [`00493fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fe0.md) [`00494048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494048.md) [`009a60c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md)
- 新版 呼出元 1件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 12件 [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) [`00493fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493fe8.md) [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) [`00494058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md) [`009a6428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.29% / 新版 95.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a62a8",
      "incomplete_value": false,
      "site": "009a62a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:940:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a5f40",
      "incomplete_value": false,
      "site": "009a5f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:6b0:8"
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
      "definition_site": "009a62c0",
      "incomplete_value": false,
      "site": "009a62c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a5f58",
      "incomplete_value": false,
      "site": "009a5f5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "009a62a8",
      "DATA",
      [
        "storage",
        "00c896b0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a62c4",
      "DATA",
      [
        "storage",
        "00c89740",
        null,
        "undefined *"
      ]
    ],
    [
      "009a62fc",
      "READ",
      [
        "storage",
        "00c89760",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "009a62a8",
      "DATA",
      [
        "storage",
        "00c89940",
        null,
        "undefined *"
      ]
    ],
    [
      "009a62c4",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a62fc",
      "READ",
      [
        "storage",
        "00c899f0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a5eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md#insn-009a5eec) · [`009a5ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md#insn-009a5ef8) · [`009a5f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md#insn-009a5f0c)
- 新版 [`009a6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md#insn-009a6254) · [`009a6260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md#insn-009a6260) · [`009a6274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md#insn-009a6274)

~~~diff
- 009a5eec ["INT_ADD", "register:40f0:8", ["const:9a5eec:8", "const:4:8"]]
- 009a5eec ["CALL", null, ["callee:0048e504:8"]]
+ 009a6254 ["INT_ADD", "register:40f0:8", ["const:9a6254:8", "const:4:8"]]
+ 009a6254 ["CALL", null, ["callee:0048e504:8"]]
- 009a5eec bytes 82a1eb97
+ 009a6254 bytes aca0eb97
- 009a5ef8 ["INT_ADD", "register:40f0:8", ["const:9a5ef8:8", "const:4:8"]]
- 009a5ef8 ["CALL", null, ["callee:00494058:8"]]
+ 009a6260 ["INT_ADD", "register:40f0:8", ["const:9a6260:8", "const:4:8"]]
+ 009a6260 ["CALL", null, ["callee:00494058:8"]]
- 009a5ef8 bytes 54b8eb97
+ 009a6260 bytes 7eb7eb97
- 009a5f0c ["INT_ADD", "register:40f0:8", ["const:9a5f0c:8", "const:4:8"]]
- 009a5f0c ["CALL", null, ["callee:00493ff0:8"]]
+ 009a6274 ["INT_ADD", "register:40f0:8", ["const:9a6274:8", "const:4:8"]]
+ 009a6274 ["CALL", null, ["callee:00493ff0:8"]]
- 009a5f0c bytes 35b8eb97
+ 009a6274 bytes 5fb7eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aeaafa5d02996369936be305777e8e2e"></a>

### [`009a60c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md) → [`009a6428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md) FUN_009a6428

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009a5eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005a7924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7924.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md) [`00796290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796290.md)
- 新版 呼出元 1件 [`009a621c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a7934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7934.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.51% / 新版 98.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a656c",
      "incomplete_value": true,
      "site": "009a656c",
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
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a6204",
      "incomplete_value": true,
      "site": "009a6204",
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
            "const:8d0:8"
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
      "009a649c",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a656c",
      "DATA",
      [
        "storage",
        "00c898d0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6620",
      "READ",
      [
        "storage",
        "00c898f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a649c",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "009a656c",
      "DATA",
      [
        "storage",
        "00c89b60",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6620",
      "READ",
      [
        "storage",
        "00c89b88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a60f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md#insn-009a60f4) · [`009a6100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md#insn-009a6100) · [`009a6114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md#insn-009a6114)
- 新版 [`009a645c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md#insn-009a645c) · [`009a6468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md#insn-009a6468) · [`009a647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md#insn-009a647c)

~~~diff
- 009a60f4 ["INT_ADD", "register:40f0:8", ["const:9a60f4:8", "const:4:8"]]
- 009a60f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a645c ["INT_ADD", "register:40f0:8", ["const:9a645c:8", "const:4:8"]]
+ 009a645c ["CALL", null, ["callee:00c591c0:8"]]
- 009a60f4 bytes 8fcb0a94
+ 009a645c bytes 59cb0a94
- 009a6100 ["INT_ADD", "register:40f0:8", ["const:9a6100:8", "const:4:8"]]
- 009a6100 ["CALL", null, ["callee:005a7934:8"]]
+ 009a6468 ["INT_ADD", "register:40f0:8", ["const:9a6468:8", "const:4:8"]]
+ 009a6468 ["CALL", null, ["callee:005a7934:8"]]
- 009a6100 bytes 0906f097
+ 009a6468 bytes 3305f097
- 009a6114 ["INT_ADD", "register:40f0:8", ["const:9a6114:8", "const:4:8"]]
- 009a6114 ["CALL", null, ["callee:009a9384:8"]]
+ 009a647c ["INT_ADD", "register:40f0:8", ["const:9a647c:8", "const:4:8"]]
+ 009a647c ["CALL", null, ["callee:009a9384:8"]]
- 009a6114 bytes c20b0094
+ 009a647c bytes c20b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a06bb74f60594da79b7d728e2374e0dc"></a>

### [`009a6508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6508.md) → [`009a6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6870.md) FUN_009a6870

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 12件 [`0048e4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md) [`00493fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fd8.md) [`00493fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fe0.md) [`00494048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494048.md) [`009a67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md)
- 新版 呼出元 1件 [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 12件 [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) [`00493fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493fe8.md) [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) [`00494058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md) [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.58% / 新版 96.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a6964",
      "incomplete_value": false,
      "site": "009a6964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a65fc",
      "incomplete_value": false,
      "site": "009a65fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "definition_site": "009a6980",
      "incomplete_value": false,
      "site": "009a6984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a6618",
      "incomplete_value": false,
      "site": "009a661c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:850:8"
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
      "009a6964",
      "DATA",
      [
        "storage",
        "00c897c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6984",
      "DATA",
      [
        "storage",
        "00c89850",
        null,
        "undefined *"
      ]
    ],
    [
      "009a69bc",
      "READ",
      [
        "storage",
        "00c89870",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "009a6964",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6984",
      "DATA",
      [
        "storage",
        "00c89ae0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a69bc",
      "READ",
      [
        "storage",
        "00c89b00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a6564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6508.md#insn-009a6564) · [`009a6570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6508.md#insn-009a6570) · [`009a6580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6508.md#insn-009a6580)
- 新版 [`009a68cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6870.md#insn-009a68cc) · [`009a68d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6870.md#insn-009a68d8) · [`009a68e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6870.md#insn-009a68e8)

~~~diff
- 009a6564 ["INT_ADD", "register:40f0:8", ["const:9a6564:8", "const:4:8"]]
- 009a6564 ["CALL", null, ["callee:0048e504:8"]]
+ 009a68cc ["INT_ADD", "register:40f0:8", ["const:9a68cc:8", "const:4:8"]]
+ 009a68cc ["CALL", null, ["callee:0048e504:8"]]
- 009a6564 bytes e49feb97
+ 009a68cc bytes 0e9feb97
- 009a6570 ["INT_ADD", "register:40f0:8", ["const:9a6570:8", "const:4:8"]]
- 009a6570 ["CALL", null, ["callee:00494058:8"]]
+ 009a68d8 ["INT_ADD", "register:40f0:8", ["const:9a68d8:8", "const:4:8"]]
+ 009a68d8 ["CALL", null, ["callee:00494058:8"]]
- 009a6570 bytes b6b6eb97
+ 009a68d8 bytes e0b5eb97
- 009a6580 ["INT_ADD", "register:40f0:8", ["const:9a6580:8", "const:4:8"]]
- 009a6580 ["CALL", null, ["callee:00494058:8"]]
+ 009a68e8 ["INT_ADD", "register:40f0:8", ["const:9a68e8:8", "const:4:8"]]
+ 009a68e8 ["CALL", null, ["callee:00494058:8"]]
- 009a6580 bytes b2b6eb97
+ 009a68e8 bytes dcb5eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdc23941598fb9f74628c154ceb9dab5"></a>

### [`009a67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md) → [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md) FUN_009a6b1c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009a6508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6508.md) · 呼出先 13件 [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005a8928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a8/005a8928.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md) [`00796290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796290.md)
- 新版 呼出元 1件 [`009a6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6870.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a8938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8938.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md) [`0079629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/0079629c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.54% / 新版 97.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a6b94",
      "incomplete_value": false,
      "site": "009a6b98",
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
      "definition_site": "009a682c",
      "incomplete_value": false,
      "site": "009a6830",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a6c68",
      "incomplete_value": false,
      "site": "009a6c68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a6900",
      "incomplete_value": false,
      "site": "009a6900",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:950:8"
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
      "009a6b98",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6c68",
      "DATA",
      [
        "storage",
        "00c89950",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6d1c",
      "READ",
      [
        "storage",
        "00c89978",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a6b98",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6c68",
      "DATA",
      [
        "storage",
        "00c89be0",
        null,
        "undefined *"
      ]
    ],
    [
      "009a6d1c",
      "READ",
      [
        "storage",
        "00c89c08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a67ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md#insn-009a67ec) · [`009a67fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md#insn-009a67fc) · [`009a6810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md#insn-009a6810)
- 新版 [`009a6b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md#insn-009a6b54) · [`009a6b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md#insn-009a6b64) · [`009a6b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md#insn-009a6b78)

~~~diff
- 009a67ec ["INT_ADD", "register:40f0:8", ["const:9a67ec:8", "const:4:8"]]
- 009a67ec ["CALL", null, ["callee:00c591c0:8"]]
+ 009a6b54 ["INT_ADD", "register:40f0:8", ["const:9a6b54:8", "const:4:8"]]
+ 009a6b54 ["CALL", null, ["callee:00c591c0:8"]]
- 009a67ec bytes d1c90a94
+ 009a6b54 bytes 9bc90a94
- 009a67fc ["INT_ADD", "register:40f0:8", ["const:9a67fc:8", "const:4:8"]]
- 009a67fc ["CALL", null, ["callee:005a8938:8"]]
+ 009a6b64 ["INT_ADD", "register:40f0:8", ["const:9a6b64:8", "const:4:8"]]
+ 009a6b64 ["CALL", null, ["callee:005a8938:8"]]
- 009a67fc bytes 4b08f097
+ 009a6b64 bytes 7507f097
- 009a6810 ["INT_ADD", "register:40f0:8", ["const:9a6810:8", "const:4:8"]]
- 009a6810 ["CALL", null, ["callee:009a9ae0:8"]]
+ 009a6b78 ["INT_ADD", "register:40f0:8", ["const:9a6b78:8", "const:4:8"]]
+ 009a6b78 ["CALL", null, ["callee:009a9ae0:8"]]
- 009a6810 bytes da0b0094
+ 009a6b78 bytes da0b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47e518ab9a6b34aca239a084e6da0e2c"></a>

### [`009a6c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md) → [`009a6f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md) FUN_009a6f6c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`009a73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md) [`009a7cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7cfc.md) · 呼出先 12件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004744f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744f8.md) [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0049302c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049302c.md) [`007493c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00749/007493c0.md)
- 新版 呼出元 2件 [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) [`009a8064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8064.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00474508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474508.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0049303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049303c.md) [`007493cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/007493cc.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.26% / 新版 93.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a6fcc",
      "incomplete_value": true,
      "site": "009a6fcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9b4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a6c64",
      "incomplete_value": true,
      "site": "009a6c64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a57:8"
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
      "definition_site": "009a7188",
      "incomplete_value": true,
      "site": "009a7188",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ffb:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a6e20",
      "incomplete_value": true,
      "site": "009a6e20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:86:8"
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
      "definition_site": "009a7170",
      "incomplete_value": true,
      "site": "009a718c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009a6e08",
      "incomplete_value": true,
      "site": "009a6e24",
      "value": [
        "LOAD",
        "8",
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
      "009a6fbc",
      "READ",
      [
        "storage",
        "002baa57",
        null,
        "string"
      ]
    ],
    [
      "009a7134",
      "PARAM",
      [
        "storage",
        "002a9b58",
        null,
        null
      ]
    ],
    [
      "009a716c",
      "READ",
      [
        "storage",
        "002af086",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009a6fbc",
      "READ",
      [
        "storage",
        "002ba9b4",
        null,
        "string"
      ]
    ],
    [
      "009a7134",
      "PARAM",
      [
        "storage",
        "002a9acd",
        null,
        null
      ]
    ],
    [
      "009a716c",
      "READ",
      [
        "storage",
        "002aeffb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a6fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md#insn-009a6fac) · [`009a6c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md#insn-009a6c50) · [`009a6c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md#insn-009a6c74)
- 新版 [`009a7314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md#insn-009a7314) · [`009a6fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md#insn-009a6fb8) · [`009a6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md#insn-009a6fdc)

~~~diff
- 009a6fac ["INT_ADD", "register:40f0:8", ["const:9a6fac:8", "const:4:8"]]
- 009a6fac ["CALL", null, ["ram:48d058:8"]]
+ 009a7314 ["INT_ADD", "register:40f0:8", ["const:9a7314:8", "const:4:8"]]
+ 009a7314 ["CALL", null, ["ram:48d068:8"]]
- 009a6fac bytes 2b98eb97
+ 009a7314 bytes 5597eb97
- 009a6c50 ["COPY", "tmp:0:8", ["const:a57:8"]]
- 009a6c50 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009a6c50 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009a6c50 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009a6fb8 ["COPY", "tmp:0:8", ["const:9b4:8"]]
+ 009a6fb8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009a6fb8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009a6fb8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009a6c50 bytes 295d2991
+ 009a6fb8 bytes 29d12691
- 009a6c74 ["INT_ADD", "register:40f0:8", ["const:9a6c74:8", "const:4:8"]]
- 009a6c74 ["CALL", null, ["callee:007493cc:8"]]
+ 009a6fdc ["INT_ADD", "register:40f0:8", ["const:9a6fdc:8", "const:4:8"]]
+ 009a6fdc ["CALL", null, ["callee:007493cc:8"]]
- 009a6c74 bytes d389f697
+ 009a6fdc bytes fc88f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bae8839d56e5ebf8b62803b7a1cd2f5c"></a>

### [`009a7258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7258.md) → [`009a75c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a75c0.md) FUN_009a75c0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "009a75e4",
      "incomplete_value": true,
      "site": "009a75e8",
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
      "definition_site": "009a727c",
      "incomplete_value": true,
      "site": "009a7280",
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
      "009a75e8",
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
      "009a75e8",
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

- 旧版 [`009a7274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7258.md#insn-009a7274) · [`009a728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7258.md#insn-009a728c) · [`009a729c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7258.md#insn-009a729c)
- 新版 [`009a75dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a75c0.md#insn-009a75dc) · [`009a75f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a75c0.md#insn-009a75f4) · [`009a7604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a75c0.md#insn-009a7604)

~~~diff
- 009a7274 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 009a7274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a75dc ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 009a75dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a75dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a75dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7274 bytes 08c12a91
+ 009a75dc bytes 08013591
- 009a728c ["INT_ADD", "register:40f0:8", ["const:9a728c:8", "const:4:8"]]
- 009a728c ["CALL", null, ["callee:00c591e0:8"]]
+ 009a75f4 ["INT_ADD", "register:40f0:8", ["const:9a75f4:8", "const:4:8"]]
+ 009a75f4 ["CALL", null, ["callee:00c591e0:8"]]
- 009a728c bytes 31c70a94
+ 009a75f4 bytes fbc60a94
- 009a729c ["INT_ADD", "register:40f0:8", ["const:9a729c:8", "const:4:8"]]
- 009a729c ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7604 ["INT_ADD", "register:40f0:8", ["const:9a7604:8", "const:4:8"]]
+ 009a7604 ["CALL", null, ["callee:00c591e0:8"]]
- 009a729c bytes 2dc70a94
+ 009a7604 bytes f7c60a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4db244b7c4b8d4ad20093215f3a0aaf9"></a>

### [`009a7380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7380.md) → [`009a76e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a76e8.md) FUN_009a76e8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a76f0",
      "incomplete_value": false,
      "site": "009a76f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:940:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7388",
      "incomplete_value": false,
      "site": "009a738c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:6b0:8"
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
      "009a76f4",
      "DATA",
      [
        "storage",
        "00c896b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a76f4",
      "DATA",
      [
        "storage",
        "00c89940",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7380.md#insn-009a7388)
- 新版 [`009a76f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a76e8.md#insn-009a76f0)

~~~diff
- 009a7388 ["COPY", "tmp:0:8", ["const:6b0:8"]]
- 009a7388 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009a7388 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009a7388 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009a76f0 ["COPY", "tmp:0:8", ["const:940:8"]]
+ 009a76f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009a76f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009a76f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009a7388 bytes 29c11a91
+ 009a76f0 bytes 29012591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8943c07655a852443b41557f4ccc57eb"></a>

### [`009a73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md) → [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) FUN_009a7708

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005a7bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a7/005a7bfc.md) [`009a6c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md) [`009a789c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md) [`009a7a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) [`009a6f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md) [`009a7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md) [`009a7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.58% / 新版 98.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a7924",
      "incomplete_value": true,
      "site": "009a7924",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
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
      "definition_site": "009a75bc",
      "incomplete_value": true,
      "site": "009a75bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:9c7:8"
              ]
            ]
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
      "009a7908",
      "READ",
      [
        "storage",
        "002b69c7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009a7908",
      "READ",
      [
        "storage",
        "002b68a8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a73fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md#insn-009a73fc) · [`009a7458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md#insn-009a7458) · [`009a7488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md#insn-009a7488)
- 新版 [`009a7764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md#insn-009a7764) · [`009a77c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md#insn-009a77c0) · [`009a77f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md#insn-009a77f0)

~~~diff
- 009a73fc ["INT_ADD", "register:40f0:8", ["const:9a73fc:8", "const:4:8"]]
- 009a73fc ["CALL", null, ["callee:005a7c0c:8"]]
+ 009a7764 ["INT_ADD", "register:40f0:8", ["const:9a7764:8", "const:4:8"]]
+ 009a7764 ["CALL", null, ["callee:005a7c0c:8"]]
- 009a73fc bytes 0002f097
+ 009a7764 bytes 2a01f097
- 009a7458 ["INT_ADD", "register:40f0:8", ["const:9a7458:8", "const:4:8"]]
- 009a7458 ["CALL", null, ["callee:0043be90:8"]]
+ 009a77c0 ["INT_ADD", "register:40f0:8", ["const:9a77c0:8", "const:4:8"]]
+ 009a77c0 ["CALL", null, ["callee:0043be90:8"]]
- 009a7458 bytes 8a52ea97
+ 009a77c0 bytes b451ea97
- 009a7488 ["INT_ADD", "register:40f0:8", ["const:9a7488:8", "const:4:8"]]
- 009a7488 ["CALL", null, ["callee:0043be90:8"]]
+ 009a77f0 ["INT_ADD", "register:40f0:8", ["const:9a77f0:8", "const:4:8"]]
+ 009a77f0 ["CALL", null, ["callee:0043be90:8"]]
- 009a7488 bytes 7e52ea97
+ 009a77f0 bytes a851ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96cb730cc1a2588096154ff024414351"></a>

### [`009a79e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md) → [`009a7d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md) FUN_009a7d4c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`009a789c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md) [`009a7a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 2件 [`009a7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md) [`009a7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "009a7d58",
      "incomplete_value": false,
      "site": "009a7d5c",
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
      "definition_site": "009a79f0",
      "incomplete_value": false,
      "site": "009a79f4",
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
      "009a7d58",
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
      "009a7d58",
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

- 旧版 [`009a79f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md#insn-009a79f4) · [`009a79ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md#insn-009a79ec) · [`009a79f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md#insn-009a79f0)
- 新版 [`009a7d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md#insn-009a7d5c) · [`009a7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md#insn-009a7d54) · [`009a7d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md#insn-009a7d58)

~~~diff
- 009a79f4 ["INT_ADD", "register:40f0:8", ["const:9a79f4:8", "const:4:8"]]
- 009a79f4 ["CALL", null, ["callee:0043bae8:8"]]
+ 009a7d5c ["INT_ADD", "register:40f0:8", ["const:9a7d5c:8", "const:4:8"]]
+ 009a7d5c ["CALL", null, ["callee:0043bae8:8"]]
- 009a79f4 bytes 3950ea97
+ 009a7d5c bytes 634fea97
- 009a79ec ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 009a7d54 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 009a79ec bytes 80c8ffb0
+ 009a7d54 bytes 80c8ff90
- 009a79f0 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 009a79f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009a79f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009a79f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 009a7d58 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 009a7d58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 009a7d58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 009a7d58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009a79f0 bytes 006c0191
+ 009a7d58 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d143c9d998e635db60e1a2610aaeb8f6"></a>

### [`009a7c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7c34.md) → [`009a7f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f9c.md) FUN_009a7f9c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a7fb0",
      "incomplete_value": false,
      "site": "009a7fb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7c48",
      "incomplete_value": false,
      "site": "009a7c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "009a7fb4",
      "DATA",
      [
        "storage",
        "00c89740",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a7fb4",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7c34.md#insn-009a7c40) · [`009a7c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7c34.md#insn-009a7c48)
- 新版 [`009a7fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f9c.md#insn-009a7fa8) · [`009a7fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f9c.md#insn-009a7fb0)

~~~diff
- 009a7c40 ["INT_ADD", "register:40f0:8", ["const:9a7c40:8", "const:4:8"]]
- 009a7c40 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a7fa8 ["INT_ADD", "register:40f0:8", ["const:9a7fa8:8", "const:4:8"]]
+ 009a7fa8 ["CALL", null, ["callee:00c591c0:8"]]
- 009a7c40 bytes bcc40a94
+ 009a7fa8 bytes 86c40a94
- 009a7c48 ["COPY", "tmp:0:8", ["const:740:8"]]
- 009a7c48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7c48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7c48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a7fb0 ["COPY", "tmp:0:8", ["const:9d0:8"]]
+ 009a7fb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a7fb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a7fb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7c48 bytes 08011d91
+ 009a7fb0 bytes 08412791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a7eba6b85b9abe31e3f79881f15511d"></a>

### [`009a7c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7c58.md) → [`009a7fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7fc0.md) FUN_009a7fc0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a7fc4",
      "incomplete_value": false,
      "site": "009a7fc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7c5c",
      "incomplete_value": false,
      "site": "009a7c60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "009a7fc8",
      "DATA",
      [
        "storage",
        "00c89740",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a7fc8",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7c58.md#insn-009a7c5c)
- 新版 [`009a7fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7fc0.md#insn-009a7fc4)

~~~diff
- 009a7c5c ["COPY", "tmp:0:8", ["const:740:8"]]
- 009a7c5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7c5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7c5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a7fc4 ["COPY", "tmp:0:8", ["const:9d0:8"]]
+ 009a7fc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a7fc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a7fc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7c5c bytes 08011d91
+ 009a7fc4 bytes 08412791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fac2ca81eed565d65007936f28e70da"></a>

### [`009a7ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ca4.md) → [`009a800c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a800c.md) FUN_009a800c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a802c",
      "incomplete_value": false,
      "site": "009a8030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7cc4",
      "incomplete_value": false,
      "site": "009a7cc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "009a8030",
      "DATA",
      [
        "storage",
        "00c897c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a8030",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ca4.md#insn-009a7cb8) · [`009a7cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ca4.md#insn-009a7cc4)
- 新版 [`009a8020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a800c.md#insn-009a8020) · [`009a802c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a800c.md#insn-009a802c)

~~~diff
- 009a7cb8 ["INT_ADD", "register:40f0:8", ["const:9a7cb8:8", "const:4:8"]]
- 009a7cb8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a8020 ["INT_ADD", "register:40f0:8", ["const:9a8020:8", "const:4:8"]]
+ 009a8020 ["CALL", null, ["callee:00c591c0:8"]]
- 009a7cb8 bytes 9ec40a94
+ 009a8020 bytes 68c40a94
- 009a7cc4 ["COPY", "tmp:0:8", ["const:7c0:8"]]
- 009a7cc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7cc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7cc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a802c ["COPY", "tmp:0:8", ["const:a50:8"]]
+ 009a802c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a802c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a802c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7cc4 bytes 08011f91
+ 009a802c bytes 08412991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d22840812f425cf0daf981673b366d4"></a>

### [`009a7cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7cdc.md) → [`009a8044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8044.md) FUN_009a8044

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a804c",
      "incomplete_value": false,
      "site": "009a8050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7ce4",
      "incomplete_value": false,
      "site": "009a7ce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "009a8050",
      "DATA",
      [
        "storage",
        "00c897c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a8050",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7cdc.md#insn-009a7ce4)
- 新版 [`009a804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8044.md#insn-009a804c)

~~~diff
- 009a7ce4 ["COPY", "tmp:0:8", ["const:7c0:8"]]
- 009a7ce4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009a7ce4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009a7ce4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009a804c ["COPY", "tmp:0:8", ["const:a50:8"]]
+ 009a804c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009a804c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009a804c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009a7ce4 bytes 29011f91
+ 009a804c bytes 29412991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c47fde2e6533df23c15226c6ed7caed9"></a>

### [`009a7e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e80.md) → [`009a81e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a81e8.md) FUN_009a81e8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a81fc",
      "incomplete_value": false,
      "site": "009a8200",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7e94",
      "incomplete_value": false,
      "site": "009a7e98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:850:8"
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
      "009a8200",
      "DATA",
      [
        "storage",
        "00c89850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a8200",
      "DATA",
      [
        "storage",
        "00c89ae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e80.md#insn-009a7e8c) · [`009a7e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e80.md#insn-009a7e94)
- 新版 [`009a81f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a81e8.md#insn-009a81f4) · [`009a81fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a81e8.md#insn-009a81fc)

~~~diff
- 009a7e8c ["INT_ADD", "register:40f0:8", ["const:9a7e8c:8", "const:4:8"]]
- 009a7e8c ["CALL", null, ["callee:00c591c0:8"]]
+ 009a81f4 ["INT_ADD", "register:40f0:8", ["const:9a81f4:8", "const:4:8"]]
+ 009a81f4 ["CALL", null, ["callee:00c591c0:8"]]
- 009a7e8c bytes 29c40a94
+ 009a81f4 bytes f3c30a94
- 009a7e94 ["COPY", "tmp:0:8", ["const:850:8"]]
- 009a7e94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7e94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7e94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a81fc ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 009a81fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a81fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a81fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7e94 bytes 08412191
+ 009a81fc bytes 08812b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c75d14eca696372ba8975c0747ebd833"></a>

### [`009a7ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ea4.md) → [`009a820c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a820c.md) FUN_009a820c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009a8210",
      "incomplete_value": false,
      "site": "009a8214",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a7ea8",
      "incomplete_value": false,
      "site": "009a7eac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:850:8"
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
      "009a8214",
      "DATA",
      [
        "storage",
        "00c89850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a8214",
      "DATA",
      [
        "storage",
        "00c89ae0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a7ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ea4.md#insn-009a7ea8)
- 新版 [`009a8210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a820c.md#insn-009a8210)

~~~diff
- 009a7ea8 ["COPY", "tmp:0:8", ["const:850:8"]]
- 009a7ea8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a7ea8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a7ea8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a8210 ["COPY", "tmp:0:8", ["const:ae0:8"]]
+ 009a8210 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a8210 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a8210 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a7ea8 bytes 08412191
+ 009a8210 bytes 08812b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f27fc157f494a3b44b10dd256b32182a"></a>

### [`009a7ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ee8.md) → [`009a8250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8250.md) FUN_009a8250

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`009a6c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md) [`009a7ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ee8.md) · 呼出先 22件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`0044204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md)
- 新版 呼出元 2件 [`009a6f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md) [`009a8250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8250.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.13% / 新版 99.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009a83a4",
      "incomplete_value": false,
      "site": "009a83ac",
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
      "definition_site": "009a803c",
      "incomplete_value": false,
      "site": "009a8044",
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
      "definition_site": "009a84fc",
      "incomplete_value": false,
      "site": "009a8504",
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
      "definition_site": "009a8194",
      "incomplete_value": false,
      "site": "009a819c",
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
      "definition_site": "009a85a4",
      "incomplete_value": false,
      "site": "009a85b0",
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
      "definition_site": "009a823c",
      "incomplete_value": false,
      "site": "009a8248",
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
      "009a83a4",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "009a84fc",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "009a85a4",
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
      "009a83a4",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "009a84fc",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "009a85a4",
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

- 旧版 [`009a8044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ee8.md#insn-009a8044) · [`009a819c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ee8.md#insn-009a819c) · [`009a8248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ee8.md#insn-009a8248)
- 新版 [`009a83ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8250.md#insn-009a83ac) · [`009a8504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8250.md#insn-009a8504) · [`009a85b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8250.md#insn-009a85b0)

~~~diff
- 009a8044 ["INT_ADD", "register:40f0:8", ["const:9a8044:8", "const:4:8"]]
- 009a8044 ["CALL", null, ["callee:00442204:8"]]
+ 009a83ac ["INT_ADD", "register:40f0:8", ["const:9a83ac:8", "const:4:8"]]
+ 009a83ac ["CALL", null, ["callee:00442204:8"]]
- 009a8044 bytes 6c68ea97
+ 009a83ac bytes 9667ea97
- 009a819c ["INT_ADD", "register:40f0:8", ["const:9a819c:8", "const:4:8"]]
- 009a819c ["CALL", null, ["callee:00442204:8"]]
+ 009a8504 ["INT_ADD", "register:40f0:8", ["const:9a8504:8", "const:4:8"]]
+ 009a8504 ["CALL", null, ["callee:00442204:8"]]
- 009a819c bytes 1668ea97
+ 009a8504 bytes 4067ea97
- 009a8248 ["INT_ADD", "register:40f0:8", ["const:9a8248:8", "const:4:8"]]
- 009a8248 ["CALL", null, ["callee:0044205c:8"]]
+ 009a85b0 ["INT_ADD", "register:40f0:8", ["const:9a85b0:8", "const:4:8"]]
+ 009a85b0 ["CALL", null, ["callee:0044205c:8"]]
- 009a8248 bytes 8167ea97
+ 009a85b0 bytes ab66ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b1b61856d836deed2b3917505098f0a"></a>

### [`009a86e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a8/009a86e8.md) → [`009a8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md) FUN_009a8a50

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`009a6c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a6c04.md) [`009a86e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a8/009a86e8.md) [`009b1504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md) [`00b0f9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0f/00b0f9c4.md) · 呼出先 23件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004412d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412d0.md) [`0044204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/0044204c.md)
- 新版 呼出元 4件 [`009a6f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6f6c.md) [`009a8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md) [`009b186c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md) [`00b0fc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0f/00b0fc48.md) · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.25% / 新版 99.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009a8ba4",
      "incomplete_value": false,
      "site": "009a8bac",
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
      "definition_site": "009a883c",
      "incomplete_value": false,
      "site": "009a8844",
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
      "definition_site": "009a8c60",
      "incomplete_value": false,
      "site": "009a8c68",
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
      "definition_site": "009a88f8",
      "incomplete_value": false,
      "site": "009a8900",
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009a90c8",
      "incomplete_value": false,
      "site": "009a90d4",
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
      "definition_site": "009a8d60",
      "incomplete_value": false,
      "site": "009a8d6c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009a8ba4",
      "PARAM",
      [
        "storage",
        "002b8062",
        null,
        null
      ]
    ],
    [
      "009a8c60",
      "PARAM",
      [
        "storage",
        "002b5ef6",
        null,
        null
      ]
    ],
    [
      "009a90c8",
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
      "009a8ba4",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "009a8c60",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ],
    [
      "009a90c8",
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

- 旧版 [`009a8844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a8/009a86e8.md#insn-009a8844) · [`009a8900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a8/009a86e8.md#insn-009a8900) · [`009a8d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a8/009a86e8.md#insn-009a8d6c)
- 新版 [`009a8bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md#insn-009a8bac) · [`009a8c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md#insn-009a8c68) · [`009a90d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8a50.md#insn-009a90d4)

~~~diff
- 009a8844 ["INT_ADD", "register:40f0:8", ["const:9a8844:8", "const:4:8"]]
- 009a8844 ["CALL", null, ["callee:00442204:8"]]
+ 009a8bac ["INT_ADD", "register:40f0:8", ["const:9a8bac:8", "const:4:8"]]
+ 009a8bac ["CALL", null, ["callee:00442204:8"]]
- 009a8844 bytes 6c66ea97
+ 009a8bac bytes 9665ea97
- 009a8900 ["INT_ADD", "register:40f0:8", ["const:9a8900:8", "const:4:8"]]
- 009a8900 ["CALL", null, ["callee:00442204:8"]]
+ 009a8c68 ["INT_ADD", "register:40f0:8", ["const:9a8c68:8", "const:4:8"]]
+ 009a8c68 ["CALL", null, ["callee:00442204:8"]]
- 009a8900 bytes 3d66ea97
+ 009a8c68 bytes 6765ea97
- 009a8d6c ["INT_ADD", "register:40f0:8", ["const:9a8d6c:8", "const:4:8"]]
- 009a8d6c ["CALL", null, ["callee:0044205c:8"]]
+ 009a90d4 ["INT_ADD", "register:40f0:8", ["const:9a90d4:8", "const:4:8"]]
+ 009a90d4 ["CALL", null, ["callee:0044205c:8"]]
- 009a8d6c bytes b864ea97
+ 009a90d4 bytes e263ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7396a0a09a487001cfbb50580ff7976f"></a>

### [`009a901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a901c.md) → [`009a9384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9384.md) FUN_009a9384

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`009a60c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md) · 呼出先 7件 [`00598230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598230.md) [`005b772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b772c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009a6428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a93bc",
      "incomplete_value": false,
      "site": "009a93c4",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a9054",
      "incomplete_value": false,
      "site": "009a905c",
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
            "const:660:8"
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
      "009a93c4",
      "DATA",
      [
        "storage",
        "00c71660",
        null,
        "pointer"
      ]
    ],
    [
      "009a947c",
      "READ",
      [
        "storage",
        "00c71670",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a93c4",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "009a947c",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a901c.md#insn-009a904c) · [`009a9054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a901c.md#insn-009a9054) · [`009a9058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a901c.md#insn-009a9058)
- 新版 [`009a93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9384.md#insn-009a93b4) · [`009a93bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9384.md#insn-009a93bc)

~~~diff
- 009a904c ["INT_ADD", "register:40f0:8", ["const:9a904c:8", "const:4:8"]]
- 009a904c ["CALL", null, ["callee:00c591c0:8"]]
+ 009a93b4 ["INT_ADD", "register:40f0:8", ["const:9a93b4:8", "const:4:8"]]
+ 009a93b4 ["CALL", null, ["callee:00c591c0:8"]]
- 009a904c bytes b9bf0a94
+ 009a93b4 bytes 83bf0a94
- 009a9054 ["COPY", "tmp:0:8", ["const:660:8"]]
- 009a9054 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a9054 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a9054 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a93bc ["COPY", "tmp:0:8", ["const:8f0:8"]]
+ 009a93bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a93bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a93bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a9054 bytes 08811991
+ 009a93bc bytes 08c12391
- 009a9058 ["COPY", "register:4098:8", ["register:4000:8"]]
- 009a9058 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d110643393da290ba2144ad0cec4e3d0"></a>

### [`009a93b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a93b8.md) → [`009a9720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9720.md) FUN_009a9720

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a9748",
      "incomplete_value": false,
      "site": "009a9748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:b60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a93e0",
      "incomplete_value": false,
      "site": "009a93e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:8d0:8"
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
      "009a9748",
      "DATA",
      [
        "storage",
        "00c898d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a9748",
      "DATA",
      [
        "storage",
        "00c89b60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a93d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a93b8.md#insn-009a93d8) · [`009a93dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a93b8.md#insn-009a93dc) · [`009a93fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a93b8.md#insn-009a93fc)
- 新版 [`009a9740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9720.md#insn-009a9740) · [`009a9764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9720.md#insn-009a9764)

~~~diff
- 009a93d8 ["COPY", "tmp:0:8", ["const:8d0:8"]]
- 009a93d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a93d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a93d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a9740 ["COPY", "tmp:0:8", ["const:b60:8"]]
+ 009a9740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a93d8 bytes 08412391
+ 009a9740 bytes 08812d91
- 009a93dc ["COPY", "register:40a0:8", ["register:4008:8"]]
- 009a93dc bytes f40301aa
- 009a93fc ["COPY", "register:0:8", ["register:4040:8"]]
- 009a93fc ["INT_ADD", "register:40f0:8", ["const:9a93fc:8", "const:4:8"]]
- 009a93fc ["CALLIND", null, ["register:0:8"]]
+ 009a9764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9764 ["INT_ADD", "register:40f0:8", ["const:9a9764:8", "const:4:8"]]
+ 009a9764 ["CALLIND", null, ["register:0:8"]]
- 009a93fc bytes 00013fd6
+ 009a9764 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-532ab88ad361b9539d8ae5a6ff8ee7bc"></a>

### [`009a9778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9778.md) → [`009a9ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ae0.md) FUN_009a9ae0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`009a67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md) · 呼出先 7件 [`00598230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598230.md) [`005b772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b7/005b772c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md) · 呼出先 7件 [`00598240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598240.md) [`005b773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b773c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009a9b18",
      "incomplete_value": false,
      "site": "009a9b20",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a97b0",
      "incomplete_value": false,
      "site": "009a97b8",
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
            "const:660:8"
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
      "009a9b20",
      "DATA",
      [
        "storage",
        "00c71660",
        null,
        "pointer"
      ]
    ],
    [
      "009a9bd8",
      "READ",
      [
        "storage",
        "00c71670",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a9b20",
      "DATA",
      [
        "storage",
        "00c718f0",
        null,
        "pointer"
      ]
    ],
    [
      "009a9bd8",
      "READ",
      [
        "storage",
        "00c71900",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a97a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9778.md#insn-009a97a8) · [`009a97b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9778.md#insn-009a97b0) · [`009a97b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9778.md#insn-009a97b4)
- 新版 [`009a9b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ae0.md#insn-009a9b10) · [`009a9b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ae0.md#insn-009a9b18)

~~~diff
- 009a97a8 ["INT_ADD", "register:40f0:8", ["const:9a97a8:8", "const:4:8"]]
- 009a97a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a9b10 ["INT_ADD", "register:40f0:8", ["const:9a9b10:8", "const:4:8"]]
+ 009a9b10 ["CALL", null, ["callee:00c591c0:8"]]
- 009a97a8 bytes e2bd0a94
+ 009a9b10 bytes acbd0a94
- 009a97b0 ["COPY", "tmp:0:8", ["const:660:8"]]
- 009a97b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a97b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a97b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a9b18 ["COPY", "tmp:0:8", ["const:8f0:8"]]
+ 009a9b18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9b18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9b18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a97b0 bytes 08811991
+ 009a9b18 bytes 08c12391
- 009a97b4 ["COPY", "register:4098:8", ["register:4000:8"]]
- 009a97b4 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6ad7417081a91686a665ad0195e1cd3"></a>

### [`009a98f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a98f0.md) → [`009a9c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9c58.md) FUN_009a9c58

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009a9c70",
      "incomplete_value": false,
      "site": "009a9c80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a9908",
      "incomplete_value": false,
      "site": "009a9918",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:950:8"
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
      "009a9c80",
      "DATA",
      [
        "storage",
        "00c89950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a9c80",
      "DATA",
      [
        "storage",
        "00c89be0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a9908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a98f0.md#insn-009a9908) · [`009a993c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a98f0.md#insn-009a993c)
- 新版 [`009a9c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9c58.md#insn-009a9c70) · [`009a9ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9c58.md#insn-009a9ca4)

~~~diff
- 009a9908 ["COPY", "tmp:0:8", ["const:950:8"]]
- 009a9908 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a9908 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a9908 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a9c70 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 009a9c70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9c70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9c70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a9908 bytes 08412591
+ 009a9c70 bytes 08812f91
- 009a993c ["COPY", "register:0:8", ["register:4040:8"]]
- 009a993c ["INT_ADD", "register:40f0:8", ["const:9a993c:8", "const:4:8"]]
- 009a993c ["CALLIND", null, ["register:0:8"]]
+ 009a9ca4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9ca4 ["INT_ADD", "register:40f0:8", ["const:9a9ca4:8", "const:4:8"]]
+ 009a9ca4 ["CALLIND", null, ["register:0:8"]]
- 009a993c bytes 00013fd6
+ 009a9ca4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-088842c7f18079ca81b6147df81eefa3"></a>

### [`009a9980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9980.md) → [`009a9ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ce8.md) FUN_009a9ce8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "009a9d00",
      "incomplete_value": false,
      "site": "009a9d10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a9998",
      "incomplete_value": false,
      "site": "009a99a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:950:8"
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
      "009a9d10",
      "DATA",
      [
        "storage",
        "00c89950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a9d10",
      "DATA",
      [
        "storage",
        "00c89be0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a9998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9980.md#insn-009a9998) · [`009a99cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9980.md#insn-009a99cc) · [`009a99f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9980.md#insn-009a99f8)
- 新版 [`009a9d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ce8.md#insn-009a9d00) · [`009a9d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ce8.md#insn-009a9d34) · [`009a9d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9ce8.md#insn-009a9d60)

~~~diff
- 009a9998 ["COPY", "tmp:0:8", ["const:950:8"]]
- 009a9998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a9998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a9998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a9d00 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 009a9d00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9d00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9d00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a9998 bytes 08412591
+ 009a9d00 bytes 08812f91
- 009a99cc ["COPY", "register:0:8", ["register:4040:8"]]
- 009a99cc ["INT_ADD", "register:40f0:8", ["const:9a99cc:8", "const:4:8"]]
- 009a99cc ["CALLIND", null, ["register:0:8"]]
+ 009a9d34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9d34 ["INT_ADD", "register:40f0:8", ["const:9a9d34:8", "const:4:8"]]
+ 009a9d34 ["CALLIND", null, ["register:0:8"]]
- 009a99cc bytes 00013fd6
+ 009a9d34 bytes 00013fd6
- 009a99f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a99f8 ["INT_ADD", "register:40f0:8", ["const:9a99f8:8", "const:4:8"]]
- 009a99f8 ["CALLIND", null, ["register:0:8"]]
+ 009a9d60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9d60 ["INT_ADD", "register:40f0:8", ["const:9a9d60:8", "const:4:8"]]
+ 009a9d60 ["CALLIND", null, ["register:0:8"]]
- 009a99f8 bytes 00013fd6
+ 009a9d60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-546f3fdcd7933b8f13d8765da4eb8055"></a>

### [`009a9b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9b14.md) → [`009a9e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9e7c.md) FUN_009a9e7c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009a9ea4",
      "incomplete_value": true,
      "site": "009a9ea4",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009a9b3c",
      "incomplete_value": true,
      "site": "009a9b3c",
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
            "const:950:8"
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
      "009a9ea4",
      "DATA",
      [
        "storage",
        "00c89950",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009a9ea4",
      "DATA",
      [
        "storage",
        "00c89be0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009a9b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9b14.md#insn-009a9b34) · [`009a9b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9b14.md#insn-009a9b58) · [`009a9b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9b14.md#insn-009a9b90)
- 新版 [`009a9e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9e7c.md#insn-009a9e9c) · [`009a9ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9e7c.md#insn-009a9ec0) · [`009a9ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9e7c.md#insn-009a9ef8)

~~~diff
- 009a9b34 ["COPY", "tmp:0:8", ["const:950:8"]]
- 009a9b34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009a9b34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009a9b34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009a9e9c ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 009a9e9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9e9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009a9e9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009a9b34 bytes 08412591
+ 009a9e9c bytes 08812f91
- 009a9b58 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9b58 ["INT_ADD", "register:40f0:8", ["const:9a9b58:8", "const:4:8"]]
- 009a9b58 ["CALLIND", null, ["register:0:8"]]
+ 009a9ec0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9ec0 ["INT_ADD", "register:40f0:8", ["const:9a9ec0:8", "const:4:8"]]
+ 009a9ec0 ["CALLIND", null, ["register:0:8"]]
- 009a9b58 bytes 00013fd6
+ 009a9ec0 bytes 00013fd6
- 009a9b90 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9b90 ["INT_ADD", "register:40f0:8", ["const:9a9b90:8", "const:4:8"]]
- 009a9b90 ["CALLIND", null, ["register:0:8"]]
+ 009a9ef8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9ef8 ["INT_ADD", "register:40f0:8", ["const:9a9ef8:8", "const:4:8"]]
+ 009a9ef8 ["CALLIND", null, ["register:0:8"]]
- 009a9b90 bytes 00013fd6
+ 009a9ef8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9209955f3b42c8e9d0a74cd1701720f2"></a>

### [`009a9ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ed4.md) → [`009aa23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa23c.md) _INIT_194

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 77.31% / 新版 77.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 7件, `store_value` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009aa278",
      "incomplete_value": true,
      "site": "009aa294",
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
      "definition_site": "009a9f10",
      "incomplete_value": true,
      "site": "009a9f2c",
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
      "definition_site": "009aa29c",
      "incomplete_value": true,
      "site": "009aa2b8",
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
      "definition_site": "009a9f34",
      "incomplete_value": true,
      "site": "009a9f50",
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
      "definition_site": "009aa2bc",
      "incomplete_value": true,
      "site": "009aa2d8",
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
      "definition_site": "009a9f54",
      "incomplete_value": true,
      "site": "009a9f70",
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
      "009aa278",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009aa29c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009aa2bc",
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
      "009aa278",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009aa29c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009aa2bc",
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

- 旧版 [`009aa034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ed4.md#insn-009aa034) · [`009aa160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ed4.md#insn-009aa160) · [`009aa1a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ed4.md#insn-009aa1a4)
- 新版 [`009aa39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa23c.md#insn-009aa39c) · [`009aa4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa23c.md#insn-009aa4c8) · [`009aa50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa23c.md#insn-009aa50c)

~~~diff
- 009aa034 ["INT_ADD", "register:40f0:8", ["const:9aa034:8", "const:4:8"]]
- 009aa034 ["CALL", null, ["callee:0043bb68:8"]]
+ 009aa39c ["INT_ADD", "register:40f0:8", ["const:9aa39c:8", "const:4:8"]]
+ 009aa39c ["CALL", null, ["callee:0043bb68:8"]]
- 009aa034 bytes c946ea97
+ 009aa39c bytes f345ea97
- 009aa160 ["INT_ADD", "register:40f0:8", ["const:9aa160:8", "const:4:8"]]
- 009aa160 ["CALL", null, ["callee:00c59160:8"]]
+ 009aa4c8 ["INT_ADD", "register:40f0:8", ["const:9aa4c8:8", "const:4:8"]]
+ 009aa4c8 ["CALL", null, ["callee:00c59160:8"]]
- 009aa160 bytes 5cbb0a94
+ 009aa4c8 bytes 26bb0a94
- 009aa1a4 ["INT_ADD", "register:40f0:8", ["const:9aa1a4:8", "const:4:8"]]
- 009aa1a4 ["CALL", null, ["callee:00c59160:8"]]
+ 009aa50c ["INT_ADD", "register:40f0:8", ["const:9aa50c:8", "const:4:8"]]
+ 009aa50c ["CALL", null, ["callee:00c59160:8"]]
- 009aa1a4 bytes 4bbb0a94
+ 009aa50c bytes 15bb0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f310d9b1aa756cf75b5b062655115603"></a>

### [`009aa300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md) → [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) FUN_009aa668

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00764918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md) [`009adc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md) [`009b6bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md) [`009b6c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c2c.md) · 呼出先 2件 [`00a34be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34be4.md) [`00c59230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59230.md)
- 新版 呼出元 4件 [`00764924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md) [`009adf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md) [`009b6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md) [`009b6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md) · 呼出先 2件 [`00a34f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34f4c.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009aa688",
      "incomplete_value": false,
      "site": "009aa690",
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
      "definition_site": "009aa320",
      "incomplete_value": false,
      "site": "009aa328",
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
      "009aa688",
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
      "009aa688",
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

- 旧版 [`009aa328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md#insn-009aa328) · [`009aa320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md#insn-009aa320) · [`009aa34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md#insn-009aa34c)
- 新版 [`009aa690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md#insn-009aa690) · [`009aa688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md#insn-009aa688) · [`009aa6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md#insn-009aa6b4)

~~~diff
- 009aa328 ["INT_ADD", "register:40f0:8", ["const:9aa328:8", "const:4:8"]]
- 009aa328 ["CALL", null, ["callee:00c594c0:8"]]
+ 009aa690 ["INT_ADD", "register:40f0:8", ["const:9aa690:8", "const:4:8"]]
+ 009aa690 ["CALL", null, ["callee:00c594c0:8"]]
- 009aa328 bytes c2bb0a94
+ 009aa690 bytes 8cbb0a94
- 009aa320 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 009aa320 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 009aa320 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 009aa320 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 009aa688 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 009aa688 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 009aa688 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 009aa688 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 009aa320 bytes 21981391
+ 009aa688 bytes 21380f91
- 009aa34c ["INT_ADD", "register:40f0:8", ["const:9aa34c:8", "const:4:8"]]
- 009aa34c ["CALL", null, ["callee:00a34f4c:8"]]
+ 009aa6b4 ["INT_ADD", "register:40f0:8", ["const:9aa6b4:8", "const:4:8"]]
+ 009aa6b4 ["CALL", null, ["callee:00a34f4c:8"]]
- 009aa34c bytes 262a0294
+ 009aa6b4 bytes 262a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e1245ad548639d8f4311913c05b42d1"></a>

### [`009aa790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md) → [`009aaaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md) FUN_009aaaf8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`009ab07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab07c.md) · 呼出先 15件 [`0044bab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044bab4.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00562094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562094.md) [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009ac0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac0e8.md)
- 新版 呼出元 1件 [`009ab3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3e4.md) · 呼出先 15件 [`0044bac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bac4.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009ac450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac450.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.69% / 新版 95.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009aad08",
      "incomplete_value": true,
      "site": "009aad08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8fe:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009aa9a0",
      "incomplete_value": true,
      "site": "009aa9a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:989:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 42,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009aad00",
      "incomplete_value": true,
      "site": "009aad14",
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
                "const:6cf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009aa998",
      "incomplete_value": true,
      "site": "009aa9ac",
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
                "const:75a:8"
              ]
            ]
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
      "definition_site": "009aaf70",
      "incomplete_value": false,
      "site": "009aaf74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009aac08",
      "incomplete_value": false,
      "site": "009aac0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
          ]
        ]
      ]
    },
    "ordinal": 66,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009aab74",
      "PARAM",
      [
        "storage",
        "002b7b1e",
        null,
        "string"
      ]
    ],
    [
      "009aabd8",
      "PARAM",
      [
        "storage",
        "002b96fd",
        null,
        "string"
      ]
    ],
    [
      "009aac48",
      "PARAM",
      [
        "storage",
        "002b315f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009aab74",
      "PARAM",
      [
        "storage",
        "002b7a8a",
        null,
        "string"
      ]
    ],
    [
      "009aabd8",
      "PARAM",
      [
        "storage",
        "002b9669",
        null,
        "string"
      ]
    ],
    [
      "009aac48",
      "PARAM",
      [
        "storage",
        "002b30d4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009aa814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md#insn-009aa814) · [`009aa878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md#insn-009aa878) · [`009aa8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md#insn-009aa8e8)
- 新版 [`009aab7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md#insn-009aab7c) · [`009aabe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md#insn-009aabe0) · [`009aac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md#insn-009aac50)

~~~diff
- 009aa814 ["INT_ADD", "register:40f0:8", ["const:9aa814:8", "const:4:8"]]
- 009aa814 ["CALL", null, ["callee:00c592a0:8"]]
+ 009aab7c ["INT_ADD", "register:40f0:8", ["const:9aab7c:8", "const:4:8"]]
+ 009aab7c ["CALL", null, ["callee:00c592a0:8"]]
- 009aa814 bytes ffb90a94
+ 009aab7c bytes c9b90a94
- 009aa878 ["INT_ADD", "register:40f0:8", ["const:9aa878:8", "const:4:8"]]
- 009aa878 ["CALL", null, ["callee:00c592a0:8"]]
+ 009aabe0 ["INT_ADD", "register:40f0:8", ["const:9aabe0:8", "const:4:8"]]
+ 009aabe0 ["CALL", null, ["callee:00c592a0:8"]]
- 009aa878 bytes e6b90a94
+ 009aabe0 bytes b0b90a94
- 009aa8e8 ["INT_ADD", "register:40f0:8", ["const:9aa8e8:8", "const:4:8"]]
- 009aa8e8 ["CALL", null, ["callee:00c592a0:8"]]
+ 009aac50 ["INT_ADD", "register:40f0:8", ["const:9aac50:8", "const:4:8"]]
+ 009aac50 ["CALL", null, ["callee:00c592a0:8"]]
- 009aa8e8 bytes cab90a94
+ 009aac50 bytes 94b90a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89bb6f0473df06de37d7f2228a5e274a"></a>

### [`009ab07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab07c.md) → [`009ab3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3e4.md) FUN_009ab3e4

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009c06d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c0/009c06d8.md) · 呼出先 16件 [`0044bab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0044b/0044bab4.md) [`00562094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562094.md) [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009aa790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md) [`009ac740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac740.md)
- 新版 呼出元 1件 [`009c0a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c0a40.md) · 呼出先 16件 [`0044bac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044b/0044bac4.md) [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009aaaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md) [`009acaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acaa8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009ab434",
      "incomplete_value": false,
      "site": "009ab434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ab0cc",
      "incomplete_value": false,
      "site": "009ab0cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "definition_site": "009ab608",
      "incomplete_value": true,
      "site": "009ab608",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f47:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ab2a0",
      "incomplete_value": true,
      "site": "009ab2a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fd2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 37,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009ab60c",
      "incomplete_value": true,
      "site": "009ab60c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009ab2a4",
      "incomplete_value": true,
      "site": "009ab2a4",
      "value": [
        "LOAD",
        "8",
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
      "009ab434",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ],
    [
      "009ab490",
      "PARAM",
      [
        "storage",
        "002b7b1e",
        null,
        "string"
      ]
    ],
    [
      "009ab4f4",
      "PARAM",
      [
        "storage",
        "002b96fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009ab434",
      "DATA",
      [
        "storage",
        "00c89ce0",
        null,
        "undefined *"
      ]
    ],
    [
      "009ab490",
      "PARAM",
      [
        "storage",
        "002b7a8a",
        null,
        "string"
      ]
    ],
    [
      "009ab4f4",
      "PARAM",
      [
        "storage",
        "002b9669",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ab204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab07c.md#insn-009ab204) · [`009ab234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab07c.md#insn-009ab234) · [`009ab0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab07c.md#insn-009ab0c0)
- 新版 [`009ab56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3e4.md#insn-009ab56c) · [`009ab59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3e4.md#insn-009ab59c) · [`009ab428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab3e4.md#insn-009ab428)

~~~diff
- 009ab204 ["INT_ADD", "register:40f0:8", ["const:9ab204:8", "const:4:8"]]
- 009ab204 ["CALL", null, ["callee:00c592a0:8"]]
+ 009ab56c ["INT_ADD", "register:40f0:8", ["const:9ab56c:8", "const:4:8"]]
+ 009ab56c ["CALL", null, ["callee:00c592a0:8"]]
- 009ab204 bytes 83b70a94
+ 009ab56c bytes 4db70a94
- 009ab234 ["INT_ADD", "register:40f0:8", ["const:9ab234:8", "const:4:8"]]
- 009ab234 ["CALL", null, ["callee:005620a4:8"]]
+ 009ab59c ["INT_ADD", "register:40f0:8", ["const:9ab59c:8", "const:4:8"]]
+ 009ab59c ["CALL", null, ["callee:005620a4:8"]]
- 009ab234 bytes 98dbee97
+ 009ab59c bytes c2daee97
- 009ab0c0 ["COPY", "tmp:0:8", ["const:a50:8"]]
- 009ab0c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009ab0c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009ab0c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009ab428 ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 009ab428 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009ab428 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009ab428 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009ab0c0 bytes 08412991
+ 009ab428 bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89a22b6a55eb388aad0e1b9037ee2309"></a>

### [`009ab624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md) → [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) FUN_009ab98c

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`009b7c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7c58.md) · 呼出先 18件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md)
- 新版 呼出元 1件 [`009b7fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md) · 呼出先 18件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.75% / 新版 99.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "009abd24",
      "incomplete_value": false,
      "site": "009abd28",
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
            "const:b24:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ab9bc",
      "incomplete_value": false,
      "site": "009ab9c0",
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
            "const:bc7:8"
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
      "009abcc0",
      "DATA",
      [
        "storage",
        "003965a4",
        "fde_003965a4",
        "dword"
      ]
    ],
    [
      "009abd24",
      "PARAM",
      [
        "storage",
        "002bbbc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009abcc0",
      "DATA",
      [
        "storage",
        "003965a4",
        null,
        "qword"
      ]
    ],
    [
      "009abd24",
      "PARAM",
      [
        "storage",
        "002bbb24",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ab9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md#insn-009ab9c0) · [`009ab69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md#insn-009ab69c) · [`009ab6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md#insn-009ab6d4)
- 新版 [`009abd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md#insn-009abd28) · [`009aba04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md#insn-009aba04) · [`009aba3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md#insn-009aba3c)

~~~diff
- 009ab9c0 ["INT_ADD", "register:40f0:8", ["const:9ab9c0:8", "const:4:8"]]
- 009ab9c0 ["CALL", null, ["callee:00c594c0:8"]]
+ 009abd28 ["INT_ADD", "register:40f0:8", ["const:9abd28:8", "const:4:8"]]
+ 009abd28 ["CALL", null, ["callee:00c594c0:8"]]
- 009ab9c0 bytes 1cb60a94
+ 009abd28 bytes e6b50a94
- 009ab69c ["INT_ADD", "register:40f0:8", ["const:9ab69c:8", "const:4:8"]]
- 009ab69c ["CALL", null, ["callee:005aa354:8"]]
+ 009aba04 ["INT_ADD", "register:40f0:8", ["const:9aba04:8", "const:4:8"]]
+ 009aba04 ["CALL", null, ["callee:005aa354:8"]]
- 009ab69c bytes 2afbef97
+ 009aba04 bytes 54faef97
- 009ab6d4 ["INT_ADD", "register:40f0:8", ["const:9ab6d4:8", "const:4:8"]]
- 009ab6d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009aba3c ["INT_ADD", "register:40f0:8", ["const:9aba3c:8", "const:4:8"]]
+ 009aba3c ["CALL", null, ["callee:00c591c0:8"]]
- 009ab6d4 bytes 17b60a94
+ 009aba3c bytes e1b50a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d50314b6711caea4893d23731974820d"></a>

### [`009abef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abef4.md) → [`009ac25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac25c.md) FUN_009ac25c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009ac268",
      "incomplete_value": false,
      "site": "009ac274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009abf00",
      "incomplete_value": false,
      "site": "009abf0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "009ac274",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ac274",
      "DATA",
      [
        "storage",
        "00c89c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009abf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abef4.md#insn-009abf00)
- 新版 [`009ac268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac25c.md#insn-009ac268)

~~~diff
- 009abf00 ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 009abf00 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 009abf00 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 009abf00 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 009ac268 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 009ac268 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 009ac268 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 009ac268 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 009abf00 bytes 4a412791
+ 009ac268 bytes 4a813191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bec15819110b8da5646c8b178ed797a8"></a>

### [`009abf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf38.md) → [`009ac2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2a0.md) FUN_009ac2a0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "009ac2b8",
      "incomplete_value": false,
      "site": "009ac2c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009abf50",
      "incomplete_value": false,
      "site": "009abf5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "009ac2c4",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ac2c4",
      "DATA",
      [
        "storage",
        "00c89c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009abf50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf38.md#insn-009abf50) · [`009abf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf38.md#insn-009abf80)
- 新版 [`009ac2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2a0.md#insn-009ac2b8) · [`009ac2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2a0.md#insn-009ac2e8)

~~~diff
- 009abf50 ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 009abf50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009abf50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009abf50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009ac2b8 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 009ac2b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009ac2b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009ac2b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009abf50 bytes 08412791
+ 009ac2b8 bytes 08813191
- 009abf80 ["COPY", "register:0:8", ["register:4040:8"]]
- 009abf80 ["INT_ADD", "register:40f0:8", ["const:9abf80:8", "const:4:8"]]
- 009abf80 ["CALLIND", null, ["register:0:8"]]
+ 009ac2e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac2e8 ["INT_ADD", "register:40f0:8", ["const:9ac2e8:8", "const:4:8"]]
+ 009ac2e8 ["CALLIND", null, ["register:0:8"]]
- 009abf80 bytes 00013fd6
+ 009ac2e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dc6a91a810453b925c163bed159a314"></a>

### [`009abf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf94.md) → [`009ac2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2fc.md) FUN_009ac2fc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "009ac324",
      "incomplete_value": false,
      "site": "009ac328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009abfbc",
      "incomplete_value": false,
      "site": "009abfc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "009ac328",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ac328",
      "DATA",
      [
        "storage",
        "00c89c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009abfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf94.md#insn-009abfa8) · [`009abfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf94.md#insn-009abfbc) · [`009abfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abf94.md#insn-009abfe0)
- 新版 [`009ac310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2fc.md#insn-009ac310) · [`009ac324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2fc.md#insn-009ac324) · [`009ac348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac2fc.md#insn-009ac348)

~~~diff
- 009abfa8 ["INT_ADD", "register:40f0:8", ["const:9abfa8:8", "const:4:8"]]
- 009abfa8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009ac310 ["INT_ADD", "register:40f0:8", ["const:9ac310:8", "const:4:8"]]
+ 009ac310 ["CALL", null, ["callee:00c591c0:8"]]
- 009abfa8 bytes e2b30a94
+ 009ac310 bytes acb30a94
- 009abfbc ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 009abfbc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009abfbc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009abfbc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009ac324 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 009ac324 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009ac324 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009ac324 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009abfbc bytes 29412791
+ 009ac324 bytes 29813191
- 009abfe0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009abfe0 ["INT_ADD", "register:40f0:8", ["const:9abfe0:8", "const:4:8"]]
- 009abfe0 ["CALLIND", null, ["register:0:8"]]
+ 009ac348 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac348 ["INT_ADD", "register:40f0:8", ["const:9ac348:8", "const:4:8"]]
+ 009ac348 ["CALLIND", null, ["register:0:8"]]
- 009abfe0 bytes 00013fd6
+ 009ac348 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-533392cfed627d423bf5d47ba7e67fb3"></a>

### [`009ac02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac02c.md) → [`009ac394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac394.md) FUN_009ac394

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009ac3b4",
      "incomplete_value": false,
      "site": "009ac3b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ac04c",
      "incomplete_value": false,
      "site": "009ac050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:9d0:8"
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
      "009ac3b8",
      "DATA",
      [
        "storage",
        "00c899d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ac3b8",
      "DATA",
      [
        "storage",
        "00c89c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ac04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac02c.md#insn-009ac04c) · [`009ac070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac02c.md#insn-009ac070) · [`009ac098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac02c.md#insn-009ac098)
- 新版 [`009ac3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac394.md#insn-009ac3b4) · [`009ac3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac394.md#insn-009ac3d8) · [`009ac400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac394.md#insn-009ac400)

~~~diff
- 009ac04c ["COPY", "tmp:0:8", ["const:9d0:8"]]
- 009ac04c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009ac04c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009ac04c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009ac3b4 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 009ac3b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009ac3b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009ac3b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009ac04c bytes 29412791
+ 009ac3b4 bytes 29813191
- 009ac070 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ac070 ["INT_ADD", "register:40f0:8", ["const:9ac070:8", "const:4:8"]]
- 009ac070 ["CALLIND", null, ["register:0:8"]]
+ 009ac3d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac3d8 ["INT_ADD", "register:40f0:8", ["const:9ac3d8:8", "const:4:8"]]
+ 009ac3d8 ["CALLIND", null, ["register:0:8"]]
- 009ac070 bytes 00013fd6
+ 009ac3d8 bytes 00013fd6
- 009ac098 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ac098 ["INT_ADD", "register:40f0:8", ["const:9ac098:8", "const:4:8"]]
- 009ac098 ["CALLIND", null, ["register:0:8"]]
+ 009ac400 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac400 ["INT_ADD", "register:40f0:8", ["const:9ac400:8", "const:4:8"]]
+ 009ac400 ["CALLIND", null, ["register:0:8"]]
- 009ac098 bytes 00013fd6
+ 009ac400 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d625e8804ed9baccce5363a121555a10"></a>

### [`009ac138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac138.md) → [`009ac4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac4a0.md) FUN_009ac4a0

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0059728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059728c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009ac66c",
      "incomplete_value": true,
      "site": "009ac66c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "009ac304",
      "incomplete_value": true,
      "site": "009ac304",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009ac660",
      "incomplete_value": true,
      "site": "009ac670",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009ac2f8",
      "incomplete_value": true,
      "site": "009ac308",
      "value": [
        "LOAD",
        "8",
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
      "009ac65c",
      "READ",
      [
        "storage",
        "002b914d",
        null,
        "string"
      ]
    ],
    [
      "009ac660",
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
      "009ac65c",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ],
    [
      "009ac660",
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

- 旧版 [`009ac17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac138.md#insn-009ac17c) · [`009ac19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac138.md#insn-009ac19c) · [`009ac1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac138.md#insn-009ac1a8)
- 新版 [`009ac4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac4a0.md#insn-009ac4e4) · [`009ac504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac4a0.md#insn-009ac504) · [`009ac510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac4a0.md#insn-009ac510)

~~~diff
- 009ac17c ["COPY", "register:0:8", ["register:4040:8"]]
- 009ac17c ["INT_ADD", "register:40f0:8", ["const:9ac17c:8", "const:4:8"]]
- 009ac17c ["CALLIND", null, ["register:0:8"]]
+ 009ac4e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac4e4 ["INT_ADD", "register:40f0:8", ["const:9ac4e4:8", "const:4:8"]]
+ 009ac4e4 ["CALLIND", null, ["register:0:8"]]
- 009ac17c bytes 00013fd6
+ 009ac4e4 bytes 00013fd6
- 009ac19c ["INT_ADD", "register:40f0:8", ["const:9ac19c:8", "const:4:8"]]
- 009ac19c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009ac504 ["INT_ADD", "register:40f0:8", ["const:9ac504:8", "const:4:8"]]
+ 009ac504 ["CALL", null, ["callee:00c54ff0:8"]]
- 009ac19c bytes f1a20a94
+ 009ac504 bytes bba20a94
- 009ac1a8 ["INT_ADD", "register:40f0:8", ["const:9ac1a8:8", "const:4:8"]]
- 009ac1a8 ["CALL", null, ["callee:0059729c:8"]]
+ 009ac510 ["INT_ADD", "register:40f0:8", ["const:9ac510:8", "const:4:8"]]
+ 009ac510 ["CALL", null, ["callee:0059729c:8"]]
- 009ac1a8 bytes 39acef97
+ 009ac510 bytes 63abef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71714b512e37539d75670f08cab65aa6"></a>

### [`009ac70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac70c.md) → [`009aca74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca74.md) FUN_009aca74

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009aca88",
      "incomplete_value": false,
      "site": "009aca8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ac720",
      "incomplete_value": false,
      "site": "009ac724",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "009aca8c",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009aca8c",
      "DATA",
      [
        "storage",
        "00c89ce0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ac718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac70c.md#insn-009ac718) · [`009ac720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac70c.md#insn-009ac720)
- 新版 [`009aca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca74.md#insn-009aca80) · [`009aca88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca74.md#insn-009aca88)

~~~diff
- 009ac718 ["INT_ADD", "register:40f0:8", ["const:9ac718:8", "const:4:8"]]
- 009ac718 ["CALL", null, ["callee:00c591c0:8"]]
+ 009aca80 ["INT_ADD", "register:40f0:8", ["const:9aca80:8", "const:4:8"]]
+ 009aca80 ["CALL", null, ["callee:00c591c0:8"]]
- 009ac718 bytes 06b20a94
+ 009aca80 bytes d0b10a94
- 009ac720 ["COPY", "tmp:0:8", ["const:a50:8"]]
- 009ac720 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009ac720 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009ac720 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009aca88 ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 009aca88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009aca88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009aca88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009ac720 bytes 08412991
+ 009aca88 bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f208aa9616a1bab1c7243b3b904c42c"></a>

### [`009ac730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac730.md) → [`009aca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca98.md) FUN_009aca98

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009aca9c",
      "incomplete_value": false,
      "site": "009acaa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ac734",
      "incomplete_value": false,
      "site": "009ac738",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:a50:8"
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
      "009acaa0",
      "DATA",
      [
        "storage",
        "00c89a50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009acaa0",
      "DATA",
      [
        "storage",
        "00c89ce0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ac734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac730.md#insn-009ac734)
- 新版 [`009aca9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009aca98.md#insn-009aca9c)

~~~diff
- 009ac734 ["COPY", "tmp:0:8", ["const:a50:8"]]
- 009ac734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009ac734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009ac734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009aca9c ["COPY", "tmp:0:8", ["const:ce0:8"]]
+ 009aca9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009aca9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009aca9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009ac734 bytes 08412991
+ 009aca9c bytes 08813391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd2ceef2bcc783ce48ce1edacaebd62e"></a>

### [`009ac778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac778.md) → [`009acae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acae0.md) FUN_009acae0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009acb04",
      "incomplete_value": false,
      "site": "009acb04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ac79c",
      "incomplete_value": false,
      "site": "009ac79c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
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
      "009acb04",
      "DATA",
      [
        "storage",
        "00c89ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009acb04",
      "DATA",
      [
        "storage",
        "00c89d60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ac78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac778.md#insn-009ac78c) · [`009ac798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac778.md#insn-009ac798)
- 新版 [`009acaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acae0.md#insn-009acaf4) · [`009acb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acae0.md#insn-009acb00)

~~~diff
- 009ac78c ["INT_ADD", "register:40f0:8", ["const:9ac78c:8", "const:4:8"]]
- 009ac78c ["CALL", null, ["callee:00c591c0:8"]]
+ 009acaf4 ["INT_ADD", "register:40f0:8", ["const:9acaf4:8", "const:4:8"]]
+ 009acaf4 ["CALL", null, ["callee:00c591c0:8"]]
- 009ac78c bytes e9b10a94
+ 009acaf4 bytes b3b10a94
- 009ac798 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 009ac798 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009ac798 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009ac798 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009acb00 ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 009acb00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009acb00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009acb00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009ac798 bytes 08412b91
+ 009acb00 bytes 08813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f46664de0427d0ccade789dd7858b93"></a>

### [`009ac7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7ac.md) → [`009acb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb14.md) FUN_009acb14

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009acb20",
      "incomplete_value": false,
      "site": "009acb20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ac7b8",
      "incomplete_value": false,
      "site": "009ac7b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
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
      "009acb20",
      "DATA",
      [
        "storage",
        "00c89ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009acb20",
      "DATA",
      [
        "storage",
        "00c89d60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ac7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7ac.md#insn-009ac7b4)
- 新版 [`009acb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb14.md#insn-009acb1c)

~~~diff
- 009ac7b4 ["COPY", "tmp:0:8", ["const:ad0:8"]]
- 009ac7b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009ac7b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009ac7b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009acb1c ["COPY", "tmp:0:8", ["const:d60:8"]]
+ 009acb1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009acb1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009acb1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009ac7b4 bytes 29412b91
+ 009acb1c bytes 29813591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f701a3bb6c4f32f875029ee137153fd4"></a>

### [`009ac7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7c8.md) → [`009acb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb30.md) FUN_009acb30

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0059728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059728c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.17% / 新版 98.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009acc5c",
      "incomplete_value": true,
      "site": "009acc5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "009ac8f4",
      "incomplete_value": true,
      "site": "009ac8f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009acc50",
      "incomplete_value": true,
      "site": "009acc60",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009ac8e8",
      "incomplete_value": true,
      "site": "009ac8f8",
      "value": [
        "LOAD",
        "8",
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
      "009acc4c",
      "READ",
      [
        "storage",
        "002b914d",
        null,
        "string"
      ]
    ],
    [
      "009acc50",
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
      "009acc4c",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ],
    [
      "009acc50",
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

- 旧版 [`009ac808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7c8.md#insn-009ac808) · [`009ac828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7c8.md#insn-009ac828) · [`009ac834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac7c8.md#insn-009ac834)
- 新版 [`009acb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb30.md#insn-009acb70) · [`009acb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb30.md#insn-009acb90) · [`009acb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009acb30.md#insn-009acb9c)

~~~diff
- 009ac808 ["COPY", "register:0:8", ["register:4048:8"]]
- 009ac808 ["INT_ADD", "register:40f0:8", ["const:9ac808:8", "const:4:8"]]
- 009ac808 ["CALLIND", null, ["register:0:8"]]
+ 009acb70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 009acb70 ["INT_ADD", "register:40f0:8", ["const:9acb70:8", "const:4:8"]]
+ 009acb70 ["CALLIND", null, ["register:0:8"]]
- 009ac808 bytes 20013fd6
+ 009acb70 bytes 20013fd6
- 009ac828 ["INT_ADD", "register:40f0:8", ["const:9ac828:8", "const:4:8"]]
- 009ac828 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009acb90 ["INT_ADD", "register:40f0:8", ["const:9acb90:8", "const:4:8"]]
+ 009acb90 ["CALL", null, ["callee:00c54ff0:8"]]
- 009ac828 bytes 4ea10a94
+ 009acb90 bytes 18a10a94
- 009ac834 ["INT_ADD", "register:40f0:8", ["const:9ac834:8", "const:4:8"]]
- 009ac834 ["CALL", null, ["callee:0059729c:8"]]
+ 009acb9c ["INT_ADD", "register:40f0:8", ["const:9acb9c:8", "const:4:8"]]
+ 009acb9c ["CALL", null, ["callee:0059729c:8"]]
- 009ac834 bytes 96aaef97
+ 009acb9c bytes c0a9ef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-148abb047b3226dc80c9f5ee8d7bc2aa"></a>

### [`009ad048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md) → [`009ad3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md) FUN_009ad3b0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`009accc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md) [`009ad2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 2件 [`009ad028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md) [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "009ad3bc",
      "incomplete_value": false,
      "site": "009ad3c0",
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
      "definition_site": "009ad054",
      "incomplete_value": false,
      "site": "009ad058",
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
      "009ad3bc",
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
      "009ad3bc",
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

- 旧版 [`009ad058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md#insn-009ad058) · [`009ad050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md#insn-009ad050) · [`009ad054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md#insn-009ad054)
- 新版 [`009ad3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md#insn-009ad3c0) · [`009ad3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md#insn-009ad3b8) · [`009ad3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md#insn-009ad3bc)

~~~diff
- 009ad058 ["INT_ADD", "register:40f0:8", ["const:9ad058:8", "const:4:8"]]
- 009ad058 ["CALL", null, ["callee:0043bae8:8"]]
+ 009ad3c0 ["INT_ADD", "register:40f0:8", ["const:9ad3c0:8", "const:4:8"]]
+ 009ad3c0 ["CALL", null, ["callee:0043bae8:8"]]
- 009ad058 bytes a03aea97
+ 009ad3c0 bytes ca39ea97
- 009ad050 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 009ad3b8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 009ad050 bytes 40c8fff0
+ 009ad3b8 bytes 40c8ffd0
- 009ad054 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 009ad054 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009ad054 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009ad054 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 009ad3bc ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 009ad3bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 009ad3bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 009ad3bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009ad054 bytes 006c0191
+ 009ad3bc bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f65618252713660cc240b0a0dd944430"></a>

### [`009ad444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad444.md) → [`009ad7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad7ac.md) _INIT_195

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "009ad7e8",
      "incomplete_value": true,
      "site": "009ad804",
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
      "definition_site": "009ad480",
      "incomplete_value": true,
      "site": "009ad49c",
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
      "definition_site": "009ad82c",
      "incomplete_value": true,
      "site": "009ad848",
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
      "definition_site": "009ad4c4",
      "incomplete_value": true,
      "site": "009ad4e0",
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
      "definition_site": "009ad84c",
      "incomplete_value": true,
      "site": "009ad864",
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
      "definition_site": "009ad4e4",
      "incomplete_value": true,
      "site": "009ad4fc",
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
      "009ad7e8",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009ad80c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009ad82c",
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
      "009ad7e8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009ad80c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009ad82c",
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

- 旧版 [`009ad678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad444.md#insn-009ad678) · [`009ad470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad444.md#insn-009ad470) · [`009ad478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad444.md#insn-009ad478)
- 新版 [`009ad9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad7ac.md#insn-009ad9e0) · [`009ad7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad7ac.md#insn-009ad7d8)

~~~diff
- 009ad678 ["INT_ADD", "register:40f0:8", ["const:9ad678:8", "const:4:8"]]
- 009ad678 ["CALL", null, ["callee:00c59160:8"]]
+ 009ad9e0 ["INT_ADD", "register:40f0:8", ["const:9ad9e0:8", "const:4:8"]]
+ 009ad9e0 ["CALL", null, ["callee:00c59160:8"]]
- 009ad678 bytes 16ae0a94
+ 009ad9e0 bytes e0ad0a94
- 009ad470 ["COPY", "tmp:0:8", ["const:c98:8"]]
- 009ad470 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 009ad470 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 009ad470 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 009ad7d8 ["COPY", "tmp:0:8", ["const:f18:8"]]
+ 009ad7d8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 009ad7d8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 009ad7d8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 009ad470 bytes 73623291
+ 009ad7d8 bytes 73623c91
- 009ad478 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 009ad478 bytes 49c8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15f8daabced310d4a9572bbbaed2c411"></a>

### [`009adc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md) → [`009adf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md) FUN_009adf98

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a8b47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a8b/00a8b47c.md) · 呼出先 16件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0086aef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086aef8.md) [`009aa300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa300.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009ad2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md)
- 新版 呼出元 1件 [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0086b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b260.md) [`009aa668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa668.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009ae0fc",
      "incomplete_value": false,
      "site": "009ae108",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009add94",
      "incomplete_value": false,
      "site": "009adda0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:b50:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009ae108",
      "DATA",
      [
        "storage",
        "00c89b50",
        null,
        "pointer"
      ]
    ],
    [
      "009ae178",
      "READ",
      [
        "storage",
        "00c89b60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ae108",
      "DATA",
      [
        "storage",
        "00c89de0",
        null,
        "pointer"
      ]
    ],
    [
      "009ae178",
      "READ",
      [
        "storage",
        "00c89df0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009adca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md#insn-009adca8) · [`009adcf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md#insn-009adcf4) · [`009adcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md#insn-009adcfc)
- 新版 [`009ae010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md#insn-009ae010) · [`009ae05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md#insn-009ae05c) · [`009ae064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md#insn-009ae064)

~~~diff
- 009adca8 ["INT_ADD", "register:40f0:8", ["const:9adca8:8", "const:4:8"]]
- 009adca8 ["CALL", null, ["callee:0043be90:8"]]
+ 009ae010 ["INT_ADD", "register:40f0:8", ["const:9ae010:8", "const:4:8"]]
+ 009ae010 ["CALL", null, ["callee:0043be90:8"]]
- 009adca8 bytes 7638ea97
+ 009ae010 bytes a037ea97
- 009adcf4 ["INT_ADD", "register:40f0:8", ["const:9adcf4:8", "const:4:8"]]
- 009adcf4 ["CALL", null, ["callee:009ad620:8"]]
+ 009ae05c ["INT_ADD", "register:40f0:8", ["const:9ae05c:8", "const:4:8"]]
+ 009ae05c ["CALL", null, ["callee:009ad620:8"]]
- 009adcf4 bytes 71fdff97
+ 009ae05c bytes 71fdff97
- 009adcfc ["INT_ADD", "register:40f0:8", ["const:9adcfc:8", "const:4:8"]]
- 009adcfc ["CALL", null, ["callee:009aaad0:8"]]
+ 009ae064 ["INT_ADD", "register:40f0:8", ["const:9ae064:8", "const:4:8"]]
+ 009ae064 ["CALL", null, ["callee:009aaad0:8"]]
- 009adcfc bytes 9bf2ff97
+ 009ae064 bytes 9bf2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23d16d4cbfc15aabd491d0bebe11845f"></a>

### [`009adf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md) → [`009ae2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md) FUN_009ae2d0

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 18件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`008075d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00807/008075d0.md) [`009b1be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md) [`009b1d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md)
- 新版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 18件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`00807710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807710.md) [`009b1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md) [`009b20ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.69% / 新版 99.69%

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
      "site": "009ae604",
      "value": [
        "leaf",
        "ram:807710:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009ae29c",
      "value": [
        "leaf",
        "ram:8075d0:8"
      ]
    },
    "ordinal": 20,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009ae604",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008075d0"
      ]
    ]
  ],
  "added": [
    [
      "009ae604",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00807710"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ae29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md#insn-009ae29c) · [`009adfdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md#insn-009adfdc) · [`009adff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md#insn-009adff8)
- 新版 [`009ae604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md#insn-009ae604) · [`009ae344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md#insn-009ae344) · [`009ae360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md#insn-009ae360)

~~~diff
- 009ae29c ["INT_ADD", "register:40f0:8", ["const:9ae29c:8", "const:4:8"]]
- 009ae29c ["CALL", null, ["ram:8075d0:8"]]
+ 009ae604 ["INT_ADD", "register:40f0:8", ["const:9ae604:8", "const:4:8"]]
+ 009ae604 ["CALL", null, ["ram:807710:8"]]
- 009ae29c bytes cd64f997
+ 009ae604 bytes 4364f997
- 009adfdc ["INT_ADD", "register:40f0:8", ["const:9adfdc:8", "const:4:8"]]
- 009adfdc ["CALL", null, ["callee:00c54ff0:8"]]
+ 009ae344 ["INT_ADD", "register:40f0:8", ["const:9ae344:8", "const:4:8"]]
+ 009ae344 ["CALL", null, ["callee:00c54ff0:8"]]
- 009adfdc bytes 619b0a94
+ 009ae344 bytes 2b9b0a94
- 009adff8 ["INT_ADD", "register:40f0:8", ["const:9adff8:8", "const:4:8"]]
- 009adff8 ["CALL", null, ["callee:009b54bc:8"]]
+ 009ae360 ["INT_ADD", "register:40f0:8", ["const:9ae360:8", "const:4:8"]]
+ 009ae360 ["CALL", null, ["callee:009b54bc:8"]]
- 009adff8 bytes 571c0094
+ 009ae360 bytes 571c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bab4330f7607fd9df36db55d1f87192"></a>

### [`009ae4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md) → [`009ae80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md) FUN_009ae80c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00764918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00764/00764918.md) · 呼出先 11件 [`009b1bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1bdc.md) [`009b1be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md) [`009b4b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b00.md) [`009b5154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5154.md) [`009b6c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c2c.md)
- 新版 呼出元 1件 [`00764924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764924.md) · 呼出先 11件 [`009b1f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f44.md) [`009b1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md) [`009b4e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e68.md) [`009b54bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54bc.md) [`009b6f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f94.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009ae95c",
      "incomplete_value": false,
      "site": "009ae968",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009ae5f4",
      "incomplete_value": false,
      "site": "009ae600",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "009ae968",
      "DATA",
      [
        "storage",
        "00c89b50",
        null,
        "pointer"
      ]
    ],
    [
      "009aea20",
      "READ",
      [
        "storage",
        "00c89b60",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009ae968",
      "DATA",
      [
        "storage",
        "00c89de0",
        null,
        "pointer"
      ]
    ],
    [
      "009aea20",
      "READ",
      [
        "storage",
        "00c89df0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009ae518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md#insn-009ae518) · [`009ae520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md#insn-009ae520) · [`009ae52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae4a4.md#insn-009ae52c)
- 新版 [`009ae880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md#insn-009ae880) · [`009ae888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md#insn-009ae888) · [`009ae894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae80c.md#insn-009ae894)

~~~diff
- 009ae518 ["INT_ADD", "register:40f0:8", ["const:9ae518:8", "const:4:8"]]
- 009ae518 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009ae880 ["INT_ADD", "register:40f0:8", ["const:9ae880:8", "const:4:8"]]
+ 009ae880 ["CALL", null, ["callee:00c54ff0:8"]]
- 009ae518 bytes 129a0a94
+ 009ae880 bytes dc990a94
- 009ae520 ["INT_ADD", "register:40f0:8", ["const:9ae520:8", "const:4:8"]]
- 009ae520 ["CALL", null, ["callee:009b54bc:8"]]
+ 009ae888 ["INT_ADD", "register:40f0:8", ["const:9ae888:8", "const:4:8"]]
+ 009ae888 ["CALL", null, ["callee:009b54bc:8"]]
- 009ae520 bytes 0d1b0094
+ 009ae888 bytes 0d1b0094
- 009ae52c ["INT_ADD", "register:40f0:8", ["const:9ae52c:8", "const:4:8"]]
- 009ae52c ["CALL", null, ["callee:00a38c24:8"]]
+ 009ae894 ["INT_ADD", "register:40f0:8", ["const:9ae894:8", "const:4:8"]]
+ 009ae894 ["CALL", null, ["callee:00a38c24:8"]]
- 009ae52c bytes e4280294
+ 009ae894 bytes e4280294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17c0ae8921bc55aa34b873b17803da5f"></a>

### [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) → [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) FUN_009af5d4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0078c18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078c/0078c18c.md) [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) [`009b3210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md) [`00a92818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a92/00a92818.md) · 呼出先 15件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) [`009b3190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3190.md) [`009b35b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b35b4.md)
- 新版 呼出元 4件 [`0078c198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c198.md) [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) [`009b3578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md) [`00a92a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a92/00a92a9c.md) · 呼出先 15件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) [`009b34f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b34f8.md) [`009b391c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b391c.md)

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
      "definition_site": "009af7dc",
      "incomplete_value": false,
      "site": "009af7e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009af474",
      "incomplete_value": false,
      "site": "009af480",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ba0:8"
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
      "009af7e8",
      "DATA",
      [
        "storage",
        "00c89ba0",
        null,
        "undefined *"
      ]
    ],
    [
      "009af8ac",
      "DATA",
      [
        "storage",
        "00c89c20",
        null,
        "undefined *"
      ]
    ],
    [
      "009af92c",
      "READ",
      [
        "storage",
        "00c89c48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009af7e8",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ],
    [
      "009af8ac",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ],
    [
      "009af92c",
      "READ",
      [
        "storage",
        "00c89ed8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009af2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md#insn-009af2d0) · [`009af2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md#insn-009af2e0) · [`009af2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md#insn-009af2f4)
- 新版 [`009af638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md#insn-009af638) · [`009af648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md#insn-009af648) · [`009af65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md#insn-009af65c)

~~~diff
- 009af2d0 ["INT_ADD", "register:40f0:8", ["const:9af2d0:8", "const:4:8"]]
- 009af2d0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009af638 ["INT_ADD", "register:40f0:8", ["const:9af638:8", "const:4:8"]]
+ 009af638 ["CALL", null, ["callee:00c54ff0:8"]]
- 009af2d0 bytes a4960a94
+ 009af638 bytes 6e960a94
- 009af2e0 ["INT_ADD", "register:40f0:8", ["const:9af2e0:8", "const:4:8"]]
- 009af2e0 ["CALL", null, ["callee:009b700c:8"]]
+ 009af648 ["INT_ADD", "register:40f0:8", ["const:9af648:8", "const:4:8"]]
+ 009af648 ["CALL", null, ["callee:009b700c:8"]]
- 009af2e0 bytes 711e0094
+ 009af648 bytes 711e0094
- 009af2f4 ["INT_ADD", "register:40f0:8", ["const:9af2f4:8", "const:4:8"]]
- 009af2f4 ["CALL", null, ["callee:009b54bc:8"]]
+ 009af65c ["INT_ADD", "register:40f0:8", ["const:9af65c:8", "const:4:8"]]
+ 009af65c ["CALL", null, ["callee:009b54bc:8"]]
- 009af2f4 bytes 98170094
+ 009af65c bytes 98170094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab4f80321db1a08176cd8f416248e2d3"></a>

### [`009afd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afd80.md) → [`009b00e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b00e8.md) FUN_009b00e8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 13件 [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`0062fe48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062fe48.md) [`008ba85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba85c.md) [`008bbccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008bb/008bbccc.md) [`009b3744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3744.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 13件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0062fe58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062fe58.md) [`008babc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008babc4.md) [`008bc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bc/008bc034.md) [`009b3aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3aac.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.46% / 新版 93.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b0170",
      "incomplete_value": true,
      "site": "009b0170",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e5e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009afe08",
      "incomplete_value": true,
      "site": "009afe08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f01:8"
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
      "definition_site": "009b0174",
      "incomplete_value": true,
      "site": "009b0174",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009afe0c",
      "incomplete_value": true,
      "site": "009afe0c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b01d0",
      "incomplete_value": false,
      "site": "009b01d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009afe68",
      "incomplete_value": false,
      "site": "009afe68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "009b0160",
      "READ",
      [
        "storage",
        "002bcf01",
        null,
        "string"
      ]
    ],
    [
      "009b0164",
      "READ",
      [
        "storage",
        "002bcf06",
        null,
        "string"
      ]
    ],
    [
      "009b01d0",
      "DATA",
      [
        "storage",
        "00c89d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b0160",
      "READ",
      [
        "storage",
        "002bce5e",
        null,
        "string"
      ]
    ],
    [
      "009b0164",
      "READ",
      [
        "storage",
        "002bce63",
        null,
        "string"
      ]
    ],
    [
      "009b01d0",
      "DATA",
      [
        "storage",
        "00c89fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009afdc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afd80.md#insn-009afdc8) · [`009afddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afd80.md#insn-009afddc) · [`009afde8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009afd80.md#insn-009afde8)
- 新版 [`009b0130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b00e8.md#insn-009b0130) · [`009b0144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b00e8.md#insn-009b0144) · [`009b0150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b00e8.md#insn-009b0150)

~~~diff
- 009afdc8 ["INT_ADD", "register:40f0:8", ["const:9afdc8:8", "const:4:8"]]
- 009afdc8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b0130 ["INT_ADD", "register:40f0:8", ["const:9b0130:8", "const:4:8"]]
+ 009b0130 ["CALL", null, ["callee:00c54ff0:8"]]
- 009afdc8 bytes e6930a94
+ 009b0130 bytes b0930a94
- 009afddc ["INT_ADD", "register:40f0:8", ["const:9afddc:8", "const:4:8"]]
- 009afddc ["CALL", null, ["callee:009b70cc:8"]]
+ 009b0144 ["INT_ADD", "register:40f0:8", ["const:9b0144:8", "const:4:8"]]
+ 009b0144 ["CALL", null, ["callee:009b70cc:8"]]
- 009afddc bytes e21b0094
+ 009b0144 bytes e21b0094
- 009afde8 ["INT_ADD", "register:40f0:8", ["const:9afde8:8", "const:4:8"]]
- 009afde8 ["CALL", null, ["callee:009b70dc:8"]]
+ 009b0150 ["INT_ADD", "register:40f0:8", ["const:9b0150:8", "const:4:8"]]
+ 009b0150 ["CALL", null, ["callee:009b70dc:8"]]
- 009afde8 bytes e31b0094
+ 009b0150 bytes e31b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa18696f32292cf82290672890c677a0"></a>

### [`009b0200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0200.md) → [`009b0568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0568.md) FUN_009b0568

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 15件 [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`008b11a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b1/008b11a4.md) [`008ba85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba85c.md) [`008bbccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008bb/008bbccc.md) [`009b37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37f4.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 15件 [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`008b150c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b1/008b150c.md) [`008babc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008babc4.md) [`008bc034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008bc/008bc034.md) [`009b3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b5c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.85% / 新版 93.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b0690",
      "incomplete_value": false,
      "site": "009b0690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b0328",
      "incomplete_value": false,
      "site": "009b0328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:da0:8"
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
      "009b05f4",
      "READ",
      [
        "storage",
        "002b69d4",
        null,
        "string"
      ]
    ],
    [
      "009b05f8",
      "READ",
      [
        "storage",
        "002b69e4",
        null,
        "string"
      ]
    ],
    [
      "009b0690",
      "DATA",
      [
        "storage",
        "00c89da0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b05f4",
      "READ",
      [
        "storage",
        "002b68b5",
        null,
        "string"
      ]
    ],
    [
      "009b05f8",
      "READ",
      [
        "storage",
        "002b68c5",
        null,
        "string"
      ]
    ],
    [
      "009b0690",
      "DATA",
      [
        "storage",
        "00c8a030",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b0254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0200.md#insn-009b0254) · [`009b0268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0200.md#insn-009b0268) · [`009b0270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0200.md#insn-009b0270)
- 新版 [`009b05bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0568.md#insn-009b05bc) · [`009b05d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0568.md#insn-009b05d0) · [`009b05d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0568.md#insn-009b05d8)

~~~diff
- 009b0254 ["INT_ADD", "register:40f0:8", ["const:9b0254:8", "const:4:8"]]
- 009b0254 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b05bc ["INT_ADD", "register:40f0:8", ["const:9b05bc:8", "const:4:8"]]
+ 009b05bc ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0254 bytes c3920a94
+ 009b05bc bytes 8d920a94
- 009b0268 ["INT_ADD", "register:40f0:8", ["const:9b0268:8", "const:4:8"]]
- 009b0268 ["CALL", null, ["callee:009b7074:8"]]
+ 009b05d0 ["INT_ADD", "register:40f0:8", ["const:9b05d0:8", "const:4:8"]]
+ 009b05d0 ["CALL", null, ["callee:009b7074:8"]]
- 009b0268 bytes a91a0094
+ 009b05d0 bytes a91a0094
- 009b0270 ["COPY", "tmp:0:8", ["const:9d4:8"]]
- 009b0270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b0270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b0270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b05d8 ["COPY", "tmp:0:8", ["const:8b5:8"]]
+ 009b05d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b05d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b05d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b0270 bytes 08512791
+ 009b05d8 bytes 08d52291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f055fa3337b0da4903e93fe7ba1e3fd"></a>

### [`009b088c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b088c.md) → [`009b0bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0bf4.md) FUN_009b0bf4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a9d754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9d/00a9d754.md) · 呼出先 6件 [`008075d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00807/008075d0.md) [`009b6c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6c94.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00a9d9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d9d8.md) · 呼出先 6件 [`00807710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807710.md) [`009b6ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ffc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.15% / 新版 98.15%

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
      "site": "009b0c90",
      "value": [
        "leaf",
        "ram:807710:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009b0928",
      "value": [
        "leaf",
        "ram:8075d0:8"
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
      "009b0c90",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "008075d0"
      ]
    ]
  ],
  "added": [
    [
      "009b0c90",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00807710"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b0928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b088c.md#insn-009b0928) · [`009b0914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b088c.md#insn-009b0914) · [`009b091c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b088c.md#insn-009b091c)
- 新版 [`009b0c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0bf4.md#insn-009b0c90) · [`009b0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0bf4.md#insn-009b0c7c) · [`009b0c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0bf4.md#insn-009b0c84)

~~~diff
- 009b0928 ["INT_ADD", "register:40f0:8", ["const:9b0928:8", "const:4:8"]]
- 009b0928 ["CALL", null, ["ram:8075d0:8"]]
+ 009b0c90 ["INT_ADD", "register:40f0:8", ["const:9b0c90:8", "const:4:8"]]
+ 009b0c90 ["CALL", null, ["ram:807710:8"]]
- 009b0928 bytes 2a5bf997
+ 009b0c90 bytes a05af997
- 009b0914 ["INT_ADD", "register:40f0:8", ["const:9b0914:8", "const:4:8"]]
- 009b0914 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b0c7c ["INT_ADD", "register:40f0:8", ["const:9b0c7c:8", "const:4:8"]]
+ 009b0c7c ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0914 bytes 13910a94
+ 009b0c7c bytes dd900a94
- 009b091c ["INT_ADD", "register:40f0:8", ["const:9b091c:8", "const:4:8"]]
- 009b091c ["CALL", null, ["callee:009b6ffc:8"]]
+ 009b0c84 ["INT_ADD", "register:40f0:8", ["const:9b0c84:8", "const:4:8"]]
+ 009b0c84 ["CALL", null, ["callee:009b6ffc:8"]]
- 009b091c bytes de180094
+ 009b0c84 bytes de180094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dfdc40310cbd134496bff9a87764dfc"></a>

### [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) → [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) FUN_009b0cf0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 13件 [`009ad890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad890.md) [`009ada24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada24.md) [`009b0e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0e24.md) [`009b1d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md) [`009b3c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3c48.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 13件 [`009adbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adbf8.md) [`009add8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md) [`009b118c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b118c.md) [`009b20ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md) [`009b3fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3fb0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.23% / 新版 99.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b0e88",
      "incomplete_value": false,
      "site": "009b0e88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b0b20",
      "incomplete_value": false,
      "site": "009b0b20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009b0e88",
      "DATA",
      [
        "storage",
        "00c89e20",
        null,
        "undefined *"
      ]
    ],
    [
      "009b0f3c",
      "READ",
      [
        "storage",
        "00c89e48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b0e88",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b0f3c",
      "READ",
      [
        "storage",
        "00c8a0d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b09e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md#insn-009b09e4) · [`009b0a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md#insn-009b0a34) · [`009b0a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md#insn-009b0a6c)
- 新版 [`009b0d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md#insn-009b0d4c) · [`009b0d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md#insn-009b0d9c) · [`009b0dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md#insn-009b0dd4)

~~~diff
- 009b09e4 ["INT_ADD", "register:40f0:8", ["const:9b09e4:8", "const:4:8"]]
- 009b09e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b0d4c ["INT_ADD", "register:40f0:8", ["const:9b0d4c:8", "const:4:8"]]
+ 009b0d4c ["CALL", null, ["callee:00c591c0:8"]]
- 009b09e4 bytes 53a10a94
+ 009b0d4c bytes 1da10a94
- 009b0a34 ["INT_ADD", "register:40f0:8", ["const:9b0a34:8", "const:4:8"]]
- 009b0a34 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b0d9c ["INT_ADD", "register:40f0:8", ["const:9b0d9c:8", "const:4:8"]]
+ 009b0d9c ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0a34 bytes cb900a94
+ 009b0d9c bytes 95900a94
- 009b0a6c ["INT_ADD", "register:40f0:8", ["const:9b0a6c:8", "const:4:8"]]
- 009b0a6c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009b0dd4 ["INT_ADD", "register:40f0:8", ["const:9b0dd4:8", "const:4:8"]]
+ 009b0dd4 ["CALL", null, ["callee:00c54ff0:8"]]
- 009b0a6c bytes bd900a94
+ 009b0dd4 bytes 87900a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3570c0cd8d67b96f39f84a5335eb8c5c"></a>

### [`009b0ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md) → [`009b1210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md) FUN_009b1210

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 18件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`0049302c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049302c.md) [`00729d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00729/00729d7c.md)
- 新版 呼出元 1件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 18件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`0049303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049303c.md) [`00729d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00729/00729d88.md)

変更の種類 call, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.71% / 新版 97.71%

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
      "site": "009b126c",
      "value": [
        "leaf",
        "ram:48d068:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009b0f04",
      "value": [
        "leaf",
        "ram:48d058:8"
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
      "009b126c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d058"
      ]
    ],
    [
      "009b12a8",
      "READ",
      [
        "storage",
        "002a49e0",
        null,
        null
      ]
    ],
    [
      "009b12a8",
      "READ",
      [
        "storage",
        "002a49f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "009b126c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "009b12a8",
      "READ",
      [
        "storage",
        "002a4955",
        null,
        null
      ]
    ],
    [
      "009b12a8",
      "READ",
      [
        "storage",
        "002a4965",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b0f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md#insn-009b0f04) · [`009b0ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md#insn-009b0ee4) · [`009b0f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md#insn-009b0f1c)
- 新版 [`009b126c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md#insn-009b126c) · [`009b124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md#insn-009b124c) · [`009b1284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md#insn-009b1284)

~~~diff
- 009b0f04 ["INT_ADD", "register:40f0:8", ["const:9b0f04:8", "const:4:8"]]
- 009b0f04 ["CALL", null, ["ram:48d058:8"]]
+ 009b126c ["INT_ADD", "register:40f0:8", ["const:9b126c:8", "const:4:8"]]
+ 009b126c ["CALL", null, ["ram:48d068:8"]]
- 009b0f04 bytes 5570eb97
+ 009b126c bytes 7f6feb97
- 009b0ee4 ["INT_ADD", "register:40f0:8", ["const:9b0ee4:8", "const:4:8"]]
- 009b0ee4 ["CALL", null, ["callee:009aece8:8"]]
+ 009b124c ["INT_ADD", "register:40f0:8", ["const:9b124c:8", "const:4:8"]]
+ 009b124c ["CALL", null, ["callee:009aece8:8"]]
- 009b0ee4 bytes a7f6ff97
+ 009b124c bytes a7f6ff97
- 009b0f1c ["INT_ADD", "register:40f0:8", ["const:9b0f1c:8", "const:4:8"]]
- 009b0f1c ["CALL", null, ["callee:009ac110:8"]]
+ 009b1284 ["INT_ADD", "register:40f0:8", ["const:9b1284:8", "const:4:8"]]
+ 009b1284 ["CALL", null, ["callee:009ac110:8"]]
- 009b0f1c bytes a3ebff97
+ 009b1284 bytes a3ebff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-509ad1a992262fe77ddbc23a00efe3e9"></a>

### [`009b1504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md) → [`009b186c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md) FUN_009b186c

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0ea8.md) · 呼出先 22件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`004744f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00474/004744f8.md) [`0048c360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048c/0048c360.md) [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md)
- 新版 呼出元 1件 [`009b1210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1210.md) · 呼出先 22件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00474508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474508.md) [`0048c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048c/0048c370.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.61% / 新版 96.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b1a40",
      "incomplete_value": true,
      "site": "009b1a60",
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
                "const:9c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b16d8",
      "incomplete_value": true,
      "site": "009b16f8",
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
                "const:a63:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b1a40",
      "incomplete_value": true,
      "site": "009b1a60",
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
      "definition_site": "009b16d8",
      "incomplete_value": true,
      "site": "009b16f8",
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
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b1c28",
      "incomplete_value": true,
      "site": "009b1c40",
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
                "const:a94:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b18c0",
      "incomplete_value": true,
      "site": "009b18d8",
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
                "const:b28:8"
              ]
            ]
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
      "009b192c",
      "DATA",
      [
        "storage",
        "003965a4",
        "fde_003965a4",
        "dword"
      ]
    ],
    [
      "009b1a40",
      "READ",
      [
        "storage",
        "002baa63",
        null,
        "string"
      ]
    ],
    [
      "009b1a40",
      "READ",
      [
        "storage",
        "002baa73",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009b192c",
      "DATA",
      [
        "storage",
        "003965a4",
        null,
        "qword"
      ]
    ],
    [
      "009b1a40",
      "READ",
      [
        "storage",
        "002ba9c0",
        null,
        "string"
      ]
    ],
    [
      "009b1a40",
      "READ",
      [
        "storage",
        "002ba9d0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b19a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md#insn-009b19a4) · [`009b1550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md#insn-009b1550) · [`009b15b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md#insn-009b15b8)
- 新版 [`009b1d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md#insn-009b1d0c) · [`009b18b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md#insn-009b18b8) · [`009b1920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md#insn-009b1920)

~~~diff
- 009b19a4 ["INT_ADD", "register:40f0:8", ["const:9b19a4:8", "const:4:8"]]
- 009b19a4 ["CALL", null, ["ram:48d058:8"]]
+ 009b1d0c ["INT_ADD", "register:40f0:8", ["const:9b1d0c:8", "const:4:8"]]
+ 009b1d0c ["CALL", null, ["ram:48d068:8"]]
- 009b19a4 bytes ad6deb97
+ 009b1d0c bytes d76ceb97
- 009b1550 ["INT_ADD", "register:40f0:8", ["const:9b1550:8", "const:4:8"]]
- 009b1550 ["CALL", null, ["callee:009ac138:8"]]
+ 009b18b8 ["INT_ADD", "register:40f0:8", ["const:9b18b8:8", "const:4:8"]]
+ 009b18b8 ["CALL", null, ["callee:009ac138:8"]]
- 009b1550 bytes 20eaff97
+ 009b18b8 bytes 20eaff97
- 009b15b8 ["INT_ADD", "register:40f0:8", ["const:9b15b8:8", "const:4:8"]]
- 009b15b8 ["CALL", null, ["callee:00852654:8"]]
+ 009b1920 ["INT_ADD", "register:40f0:8", ["const:9b1920:8", "const:4:8"]]
+ 009b1920 ["CALL", null, ["callee:00852654:8"]]
- 009b15b8 bytes d183fa97
+ 009b1920 bytes 4d83fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd8039b525acb4adade7461a7454bfbe"></a>

### [`009b1b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1b9c.md) → [`009b1f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f04.md) FUN_009b1f04

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b1f08",
      "incomplete_value": false,
      "site": "009b1f0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b1ba0",
      "incomplete_value": false,
      "site": "009b1ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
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
      "009b1f0c",
      "DATA",
      [
        "storage",
        "00c89b50",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "009b1f0c",
      "DATA",
      [
        "storage",
        "00c89de0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b1ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1b9c.md#insn-009b1ba0)
- 新版 [`009b1f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f04.md#insn-009b1f08)

~~~diff
- 009b1ba0 ["COPY", "tmp:0:8", ["const:b50:8"]]
- 009b1ba0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b1ba0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b1ba0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b1f08 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 009b1f08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b1f08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b1f08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b1ba0 bytes 08412d91
+ 009b1f08 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f39c3d7d9c772b0d5326993035b3220"></a>

### [`009b1bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1bac.md) → [`009b1f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f14.md) FUN_009b1f14

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b1f24",
      "incomplete_value": false,
      "site": "009b1f2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b1bbc",
      "incomplete_value": false,
      "site": "009b1bc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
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
      "009b1f2c",
      "DATA",
      [
        "storage",
        "00c89b50",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "009b1f2c",
      "DATA",
      [
        "storage",
        "00c89de0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b1bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1bac.md#insn-009b1bbc) · [`009b1bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1bac.md#insn-009b1bc8)
- 新版 [`009b1f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f14.md#insn-009b1f24) · [`009b1f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f14.md#insn-009b1f30)

~~~diff
- 009b1bbc ["COPY", "tmp:0:8", ["const:b50:8"]]
- 009b1bbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b1bbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b1bbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b1f24 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 009b1f24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b1f24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b1f24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b1bbc bytes 08412d91
+ 009b1f24 bytes 08813791
- 009b1bc8 ["INT_ADD", "register:40f0:8", ["const:9b1bc8:8", "const:4:8"]]
- 009b1bc8 ["CALL", null, ["callee:00c591d0:8"]]
+ 009b1f30 ["INT_ADD", "register:40f0:8", ["const:9b1f30:8", "const:4:8"]]
+ 009b1f30 ["CALL", null, ["callee:00c591d0:8"]]
- 009b1bc8 bytes de9c0a94
+ 009b1f30 bytes a89c0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c2969cbe2cf0d9b0649d74126e1354e"></a>

### [`009b1d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md) → [`009b20ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md) FUN_009b20ac

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`009adf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adf68.md) [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) [`009b1be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1be8.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 3件 [`009ae2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae2d0.md) [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) [`009b1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b1f50.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "009b20b8",
      "incomplete_value": false,
      "site": "009b20bc",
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
      "definition_site": "009b1d50",
      "incomplete_value": false,
      "site": "009b1d54",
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
      "009b20b8",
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
      "009b20b8",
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

- 旧版 [`009b1d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md#insn-009b1d54) · [`009b1d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md#insn-009b1d4c) · [`009b1d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1d44.md#insn-009b1d50)
- 新版 [`009b20bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md#insn-009b20bc) · [`009b20b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md#insn-009b20b4) · [`009b20b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b2/009b20ac.md#insn-009b20b8)

~~~diff
- 009b1d54 ["INT_ADD", "register:40f0:8", ["const:9b1d54:8", "const:4:8"]]
- 009b1d54 ["CALL", null, ["callee:0043bae8:8"]]
+ 009b20bc ["INT_ADD", "register:40f0:8", ["const:9b20bc:8", "const:4:8"]]
+ 009b20bc ["CALL", null, ["callee:0043bae8:8"]]
- 009b1d54 bytes 6127ea97
+ 009b20bc bytes 8b26ea97
- 009b1d4c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 009b20b4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 009b1d4c bytes 20c8fff0
+ 009b20b4 bytes 20c8ffb0
- 009b1d50 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 009b1d50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 009b1d50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 009b1d50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 009b20b8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 009b20b8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 009b20b8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 009b20b8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 009b1d50 bytes 006c0191
+ 009b20b8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c44b30a1250bb623b744c15b4f5cd3be"></a>

### [`009b2f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2f34.md) → [`009b329c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b329c.md) FUN_009b329c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "009b32b4",
      "incomplete_value": false,
      "site": "009b32b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b2f4c",
      "incomplete_value": false,
      "site": "009b2f50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ba0:8"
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
      "009b32b8",
      "DATA",
      [
        "storage",
        "00c89ba0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b32b8",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b2f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2f34.md#insn-009b2f4c) · [`009b2f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2f34.md#insn-009b2f60) · [`009b2f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2f34.md#insn-009b2f74)
- 新版 [`009b32b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b329c.md#insn-009b32b4) · [`009b32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b329c.md#insn-009b32c8) · [`009b32dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b329c.md#insn-009b32dc)

~~~diff
- 009b2f4c ["COPY", "tmp:0:8", ["const:ba0:8"]]
- 009b2f4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b2f4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b2f4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b32b4 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 009b32b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b32b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b32b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b2f4c bytes 08812e91
+ 009b32b4 bytes 08c13891
- 009b2f60 ["INT_ADD", "register:40f0:8", ["const:9b2f60:8", "const:4:8"]]
- 009b2f60 ["CALL", null, ["callee:00c55020:8"]]
+ 009b32c8 ["INT_ADD", "register:40f0:8", ["const:9b32c8:8", "const:4:8"]]
+ 009b32c8 ["CALL", null, ["callee:00c55020:8"]]
- 009b2f60 bytes 8c870a94
+ 009b32c8 bytes 56870a94
- 009b2f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b2f74 ["INT_ADD", "register:40f0:8", ["const:9b2f74:8", "const:4:8"]]
- 009b2f74 ["CALLIND", null, ["register:0:8"]]
+ 009b32dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b32dc ["INT_ADD", "register:40f0:8", ["const:9b32dc:8", "const:4:8"]]
+ 009b32dc ["CALLIND", null, ["register:0:8"]]
- 009b2f74 bytes 00013fd6
+ 009b32dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-431af27bfabf3b66d1cbad3f3ace3629"></a>

### [`009b2fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2fc0.md) → [`009b3328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3328.md) FUN_009b3328

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "009b3344",
      "incomplete_value": false,
      "site": "009b3354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b2fdc",
      "incomplete_value": false,
      "site": "009b2fec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ba0:8"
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
      "009b3354",
      "DATA",
      [
        "storage",
        "00c89ba0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3354",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b2fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2fc0.md#insn-009b2fd4) · [`009b2fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2fc0.md#insn-009b2fdc) · [`009b3014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b2/009b2fc0.md#insn-009b3014)
- 新版 [`009b333c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3328.md#insn-009b333c) · [`009b3344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3328.md#insn-009b3344) · [`009b337c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3328.md#insn-009b337c)

~~~diff
- 009b2fd4 ["INT_ADD", "register:40f0:8", ["const:9b2fd4:8", "const:4:8"]]
- 009b2fd4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b333c ["INT_ADD", "register:40f0:8", ["const:9b333c:8", "const:4:8"]]
+ 009b333c ["CALL", null, ["callee:00c591c0:8"]]
- 009b2fd4 bytes d7970a94
+ 009b333c bytes a1970a94
- 009b2fdc ["COPY", "tmp:0:8", ["const:ba0:8"]]
- 009b2fdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b2fdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b2fdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3344 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 009b3344 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3344 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3344 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b2fdc bytes 08812e91
+ 009b3344 bytes 08c13891
- 009b3014 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3014 ["INT_ADD", "register:40f0:8", ["const:9b3014:8", "const:4:8"]]
- 009b3014 ["CALLIND", null, ["register:0:8"]]
+ 009b337c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b337c ["INT_ADD", "register:40f0:8", ["const:9b337c:8", "const:4:8"]]
+ 009b337c ["CALLIND", null, ["register:0:8"]]
- 009b3014 bytes 00013fd6
+ 009b337c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34b485d230294fbb61c9339917b1f31b"></a>

### [`009b3070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3070.md) → [`009b33d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b33d8.md) FUN_009b33d8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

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
      "definition_site": "009b33e8",
      "incomplete_value": false,
      "site": "009b33f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b3080",
      "incomplete_value": false,
      "site": "009b3088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ba0:8"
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
      "009b33f0",
      "DATA",
      [
        "storage",
        "00c89ba0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b33f0",
      "DATA",
      [
        "storage",
        "00c89e30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3070.md#insn-009b3080) · [`009b30bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3070.md#insn-009b30bc) · [`009b30e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3070.md#insn-009b30e4)
- 新版 [`009b33e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b33d8.md#insn-009b33e8) · [`009b3424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b33d8.md#insn-009b3424) · [`009b344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b33d8.md#insn-009b344c)

~~~diff
- 009b3080 ["COPY", "tmp:0:8", ["const:ba0:8"]]
- 009b3080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b3080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b3080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b33e8 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 009b33e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b33e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b33e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b3080 bytes 08812e91
+ 009b33e8 bytes 08c13891
- 009b30bc ["COPY", "register:0:8", ["register:4040:8"]]
- 009b30bc ["INT_ADD", "register:40f0:8", ["const:9b30bc:8", "const:4:8"]]
- 009b30bc ["CALLIND", null, ["register:0:8"]]
+ 009b3424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b3424 ["INT_ADD", "register:40f0:8", ["const:9b3424:8", "const:4:8"]]
+ 009b3424 ["CALLIND", null, ["register:0:8"]]
- 009b30bc bytes 00013fd6
+ 009b3424 bytes 00013fd6
- 009b30e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b30e4 ["INT_ADD", "register:40f0:8", ["const:9b30e4:8", "const:4:8"]]
- 009b30e4 ["CALLIND", null, ["register:0:8"]]
+ 009b344c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b344c ["INT_ADD", "register:40f0:8", ["const:9b344c:8", "const:4:8"]]
+ 009b344c ["CALLIND", null, ["register:0:8"]]
- 009b30e4 bytes 00013fd6
+ 009b344c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8895c3225c2720bf03e34b4ec0f74e58"></a>

### [`009b33e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b33e0.md) → [`009b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3748.md) FUN_009b3748

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009b3754",
      "incomplete_value": false,
      "site": "009b3760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b33ec",
      "incomplete_value": false,
      "site": "009b33f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "009b3760",
      "DATA",
      [
        "storage",
        "00c89c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3760",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b33ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b33e0.md#insn-009b33ec)
- 新版 [`009b3754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3748.md#insn-009b3754)

~~~diff
- 009b33ec ["COPY", "tmp:0:8", ["const:c20:8"]]
- 009b33ec ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 009b33ec ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 009b33ec ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 009b3754 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 009b3754 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 009b3754 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 009b3754 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 009b33ec bytes 4a813091
+ 009b3754 bytes 4ac13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a683f6ac26f5fb407a46ad55c6e9cd28"></a>

### [`009b3424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3424.md) → [`009b378c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b378c.md) FUN_009b378c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "009b37a4",
      "incomplete_value": false,
      "site": "009b37b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b343c",
      "incomplete_value": false,
      "site": "009b3448",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "009b37b0",
      "DATA",
      [
        "storage",
        "00c89c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b37b0",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3424.md#insn-009b343c) · [`009b346c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3424.md#insn-009b346c)
- 新版 [`009b37a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b378c.md#insn-009b37a4) · [`009b37d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b378c.md#insn-009b37d4)

~~~diff
- 009b343c ["COPY", "tmp:0:8", ["const:c20:8"]]
- 009b343c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b343c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b343c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b37a4 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 009b37a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b37a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b37a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b343c bytes 08813091
+ 009b37a4 bytes 08c13a91
- 009b346c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b346c ["INT_ADD", "register:40f0:8", ["const:9b346c:8", "const:4:8"]]
- 009b346c ["CALLIND", null, ["register:0:8"]]
+ 009b37d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b37d4 ["INT_ADD", "register:40f0:8", ["const:9b37d4:8", "const:4:8"]]
+ 009b37d4 ["CALLIND", null, ["register:0:8"]]
- 009b346c bytes 00013fd6
+ 009b37d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41d735636758994c4045b795dd80f337"></a>

### [`009b3480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3480.md) → [`009b37e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b37e8.md) FUN_009b37e8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b3814",
      "incomplete_value": false,
      "site": "009b3814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b34ac",
      "incomplete_value": false,
      "site": "009b34ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:c20:8"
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
      "009b3814",
      "DATA",
      [
        "storage",
        "00c89c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3814",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3480.md#insn-009b3494) · [`009b34a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3480.md#insn-009b34a4) · [`009b34c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3480.md#insn-009b34c8)
- 新版 [`009b37fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b37e8.md#insn-009b37fc) · [`009b380c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b37e8.md#insn-009b380c) · [`009b3830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b37e8.md#insn-009b3830)

~~~diff
- 009b3494 ["INT_ADD", "register:40f0:8", ["const:9b3494:8", "const:4:8"]]
- 009b3494 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b37fc ["INT_ADD", "register:40f0:8", ["const:9b37fc:8", "const:4:8"]]
+ 009b37fc ["CALL", null, ["callee:00c591c0:8"]]
- 009b3494 bytes a7960a94
+ 009b37fc bytes 71960a94
- 009b34a4 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 009b34a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b34a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b34a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b380c ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 009b380c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b380c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b380c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b34a4 bytes 08813091
+ 009b380c bytes 08c13a91
- 009b34c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b34c8 ["INT_ADD", "register:40f0:8", ["const:9b34c8:8", "const:4:8"]]
- 009b34c8 ["CALLIND", null, ["register:0:8"]]
+ 009b3830 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b3830 ["INT_ADD", "register:40f0:8", ["const:9b3830:8", "const:4:8"]]
+ 009b3830 ["CALLIND", null, ["register:0:8"]]
- 009b34c8 bytes 00013fd6
+ 009b3830 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-494c4df4cbe7e25cf70859b4a3500b52"></a>

### [`009b3508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3508.md) → [`009b3870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3870.md) FUN_009b3870

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b388c",
      "incomplete_value": true,
      "site": "009b388c",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b3524",
      "incomplete_value": true,
      "site": "009b3524",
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
            "const:c20:8"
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
      "009b388c",
      "DATA",
      [
        "storage",
        "00c89c20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b388c",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3508.md#insn-009b3520) · [`009b3544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3508.md#insn-009b3544)
- 新版 [`009b3888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3870.md#insn-009b3888) · [`009b38ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3870.md#insn-009b38ac)

~~~diff
- 009b3520 ["COPY", "tmp:0:8", ["const:c20:8"]]
- 009b3520 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009b3520 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009b3520 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009b3888 ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 009b3888 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009b3888 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009b3888 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009b3520 bytes 29813091
+ 009b3888 bytes 29c13a91
- 009b3544 ["COPY", "register:0:8", ["register:4048:8"]]
- 009b3544 ["INT_ADD", "register:40f0:8", ["const:9b3544:8", "const:4:8"]]
- 009b3544 ["CALLIND", null, ["register:0:8"]]
+ 009b38ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 009b38ac ["INT_ADD", "register:40f0:8", ["const:9b38ac:8", "const:4:8"]]
+ 009b38ac ["CALLIND", null, ["register:0:8"]]
- 009b3544 bytes 20013fd6
+ 009b38ac bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e1fab3ec8e2d2f0c88742647a0abc8f"></a>

### [`009b36a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b36a4.md) → [`009b3a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a0c.md) FUN_009b3a0c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3a20",
      "incomplete_value": false,
      "site": "009b3a24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b36b8",
      "incomplete_value": false,
      "site": "009b36bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "009b3a24",
      "DATA",
      [
        "storage",
        "00c89ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3a24",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b36b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b36a4.md#insn-009b36b0) · [`009b36b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b36a4.md#insn-009b36b8)
- 新版 [`009b3a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a0c.md#insn-009b3a18) · [`009b3a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a0c.md#insn-009b3a20)

~~~diff
- 009b36b0 ["INT_ADD", "register:40f0:8", ["const:9b36b0:8", "const:4:8"]]
- 009b36b0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b3a18 ["INT_ADD", "register:40f0:8", ["const:9b3a18:8", "const:4:8"]]
+ 009b3a18 ["CALL", null, ["callee:00c591c0:8"]]
- 009b36b0 bytes 20960a94
+ 009b3a18 bytes ea950a94
- 009b36b8 ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 009b36b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b36b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b36b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3a20 ["COPY", "tmp:0:8", ["const:f30:8"]]
+ 009b3a20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b36b8 bytes 08813291
+ 009b3a20 bytes 08c13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe3c3a33546c2d4ba225b758c028caee"></a>

### [`009b36c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b36c8.md) → [`009b3a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a30.md) FUN_009b3a30

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3a34",
      "incomplete_value": false,
      "site": "009b3a38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b36cc",
      "incomplete_value": false,
      "site": "009b36d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:ca0:8"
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
      "009b3a38",
      "DATA",
      [
        "storage",
        "00c89ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3a38",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b36cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b36c8.md#insn-009b36cc)
- 新版 [`009b3a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a30.md#insn-009b3a34)

~~~diff
- 009b36cc ["COPY", "tmp:0:8", ["const:ca0:8"]]
- 009b36cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b36cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b36cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3a34 ["COPY", "tmp:0:8", ["const:f30:8"]]
+ 009b3a34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b36cc bytes 08813291
+ 009b3a34 bytes 08c13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3b431a66d14e2175ec85fb3c253e25a"></a>

### [`009b3710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3710.md) → [`009b3a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a78.md) FUN_009b3a78

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3a8c",
      "incomplete_value": false,
      "site": "009b3a90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b3724",
      "incomplete_value": false,
      "site": "009b3728",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "009b3a90",
      "DATA",
      [
        "storage",
        "00c89d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3a90",
      "DATA",
      [
        "storage",
        "00c89fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b371c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3710.md#insn-009b371c) · [`009b3724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3710.md#insn-009b3724)
- 新版 [`009b3a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a78.md#insn-009b3a84) · [`009b3a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a78.md#insn-009b3a8c)

~~~diff
- 009b371c ["INT_ADD", "register:40f0:8", ["const:9b371c:8", "const:4:8"]]
- 009b371c ["CALL", null, ["callee:00c591c0:8"]]
+ 009b3a84 ["INT_ADD", "register:40f0:8", ["const:9b3a84:8", "const:4:8"]]
+ 009b3a84 ["CALL", null, ["callee:00c591c0:8"]]
- 009b371c bytes 05960a94
+ 009b3a84 bytes cf950a94
- 009b3724 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 009b3724 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b3724 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b3724 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3a8c ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 009b3a8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3a8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b3724 bytes 08813491
+ 009b3a8c bytes 08c13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05ab82aa41b8fc714505268f1e23874a"></a>

### [`009b3734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3734.md) → [`009b3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a9c.md) FUN_009b3a9c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3aa0",
      "incomplete_value": false,
      "site": "009b3aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b3738",
      "incomplete_value": false,
      "site": "009b373c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "009b3aa4",
      "DATA",
      [
        "storage",
        "00c89d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3aa4",
      "DATA",
      [
        "storage",
        "00c89fb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3734.md#insn-009b3738)
- 新版 [`009b3aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3a9c.md#insn-009b3aa0)

~~~diff
- 009b3738 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 009b3738 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b3738 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b3738 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3aa0 ["COPY", "tmp:0:8", ["const:fb0:8"]]
+ 009b3aa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3aa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3aa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b3738 bytes 08813491
+ 009b3aa0 bytes 08c13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df489dde18e8b3226d0dfa61c1d1b21d"></a>

### [`009b374c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b374c.md) → [`009b3ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3ab4.md) FUN_009b3ab4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "site": "009b3ad8",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009b3770",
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
      "009b3ad8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "009b3ad8",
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

- 旧版 [`009b3770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b374c.md#insn-009b3770) · [`009b377c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b374c.md#insn-009b377c)
- 新版 [`009b3ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3ab4.md#insn-009b3ad8) · [`009b3ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3ab4.md#insn-009b3ae4)

~~~diff
- 009b3770 ["INT_ADD", "register:40f0:8", ["const:9b3770:8", "const:4:8"]]
- 009b3770 ["CALL", null, ["ram:47b054:8"]]
+ 009b3ad8 ["INT_ADD", "register:40f0:8", ["const:9b3ad8:8", "const:4:8"]]
+ 009b3ad8 ["CALL", null, ["ram:47b064:8"]]
- 009b3770 bytes 391eeb97
+ 009b3ad8 bytes 631deb97
- 009b377c ["INT_ADD", "register:40f0:8", ["const:9b377c:8", "const:4:8"]]
- 009b377c ["CALL", null, ["callee:0047d144:8"]]
+ 009b3ae4 ["INT_ADD", "register:40f0:8", ["const:9b3ae4:8", "const:4:8"]]
+ 009b3ae4 ["CALL", null, ["callee:0047d144:8"]]
- 009b377c bytes 6e26eb97
+ 009b3ae4 bytes 9825eb97
~~~


<a id="compare-509922e475509d31f90ee05cfd165a0c"></a>

### [`009b37c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37c0.md) → [`009b3b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b28.md) FUN_009b3b28

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3b3c",
      "incomplete_value": false,
      "site": "009b3b40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b37d4",
      "incomplete_value": false,
      "site": "009b37d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:da0:8"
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
      "009b3b40",
      "DATA",
      [
        "storage",
        "00c89da0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3b40",
      "DATA",
      [
        "storage",
        "00c8a030",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b37cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37c0.md#insn-009b37cc) · [`009b37d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37c0.md#insn-009b37d0) · [`009b37d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37c0.md#insn-009b37d4)
- 新版 [`009b3b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b28.md#insn-009b3b34) · [`009b3b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b28.md#insn-009b3b38) · [`009b3b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b28.md#insn-009b3b3c)

~~~diff
- 009b37cc ["INT_ADD", "register:40f0:8", ["const:9b37cc:8", "const:4:8"]]
- 009b37cc ["CALL", null, ["callee:00c591c0:8"]]
+ 009b3b34 ["INT_ADD", "register:40f0:8", ["const:9b3b34:8", "const:4:8"]]
+ 009b3b34 ["CALL", null, ["callee:00c591c0:8"]]
- 009b37cc bytes d9950a94
+ 009b3b34 bytes a3950a94
- 009b37d0 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b3b38 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b37d0 bytes a81600d0
+ 009b3b38 bytes a81600f0
- 009b37d4 ["COPY", "tmp:0:8", ["const:da0:8"]]
- 009b37d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b37d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b37d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3b3c ["COPY", "tmp:0:8", ["const:30:8"]]
+ 009b3b3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3b3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3b3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b37d4 bytes 08813691
+ 009b3b3c bytes 08c10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d05c4bc80268df5e6a42e4e053f14e93"></a>

### [`009b37e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37e4.md) → [`009b3b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b4c.md) FUN_009b3b4c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b3b50",
      "incomplete_value": false,
      "site": "009b3b54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b37e8",
      "incomplete_value": false,
      "site": "009b37ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:da0:8"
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
      "009b3b54",
      "DATA",
      [
        "storage",
        "00c89da0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3b54",
      "DATA",
      [
        "storage",
        "00c8a030",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b37e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37e4.md#insn-009b37e4) · [`009b37e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37e4.md#insn-009b37e8)
- 新版 [`009b3b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b4c.md#insn-009b3b4c) · [`009b3b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b4c.md#insn-009b3b50)

~~~diff
- 009b37e4 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b3b4c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b37e4 bytes a81600d0
+ 009b3b4c bytes a81600f0
- 009b37e8 ["COPY", "tmp:0:8", ["const:da0:8"]]
- 009b37e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b37e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b37e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3b50 ["COPY", "tmp:0:8", ["const:30:8"]]
+ 009b3b50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3b50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3b50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b37e8 bytes 08813691
+ 009b3b50 bytes 08c10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0762a625db0dc04772154f34b071ca85"></a>

### [`009b37fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37fc.md) → [`009b3b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b64.md) FUN_009b3b64

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b054.md) [`0047d134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d134.md) [`008ba17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba17c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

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
      "site": "009b3b88",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009b3820",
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
      "site": "009b3bb0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "009b3848",
      "value": [
        "leaf",
        "ram:47b054:8"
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
      "009b3b88",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ],
    [
      "009b3bb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b054"
      ]
    ]
  ],
  "added": [
    [
      "009b3b88",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "009b3bb0",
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

- 旧版 [`009b3820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37fc.md#insn-009b3820) · [`009b3848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37fc.md#insn-009b3848) · [`009b382c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b37fc.md#insn-009b382c)
- 新版 [`009b3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b64.md#insn-009b3b88) · [`009b3bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b64.md#insn-009b3bb0) · [`009b3b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3b64.md#insn-009b3b94)

~~~diff
- 009b3820 ["INT_ADD", "register:40f0:8", ["const:9b3820:8", "const:4:8"]]
- 009b3820 ["CALL", null, ["ram:47b054:8"]]
+ 009b3b88 ["INT_ADD", "register:40f0:8", ["const:9b3b88:8", "const:4:8"]]
+ 009b3b88 ["CALL", null, ["ram:47b064:8"]]
- 009b3820 bytes 0d1eeb97
+ 009b3b88 bytes 371deb97
- 009b3848 ["INT_ADD", "register:40f0:8", ["const:9b3848:8", "const:4:8"]]
- 009b3848 ["CALL", null, ["ram:47b054:8"]]
+ 009b3bb0 ["INT_ADD", "register:40f0:8", ["const:9b3bb0:8", "const:4:8"]]
+ 009b3bb0 ["CALL", null, ["ram:47b064:8"]]
- 009b3848 bytes 031eeb97
+ 009b3bb0 bytes 2d1deb97
- 009b382c ["INT_ADD", "register:40f0:8", ["const:9b382c:8", "const:4:8"]]
- 009b382c ["CALL", null, ["callee:0047d144:8"]]
+ 009b3b94 ["INT_ADD", "register:40f0:8", ["const:9b3b94:8", "const:4:8"]]
+ 009b3b94 ["CALL", null, ["callee:0047d144:8"]]
- 009b382c bytes 4226eb97
+ 009b3b94 bytes 6c25eb97
~~~


<a id="compare-1f57663c7ad452e1bacee8c4953546de"></a>

### [`009b3924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3924.md) → [`009b3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3c8c.md) FUN_009b3c8c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "009b3ca4",
      "incomplete_value": false,
      "site": "009b3cb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b393c",
      "incomplete_value": false,
      "site": "009b394c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "009b3cb4",
      "DATA",
      [
        "storage",
        "00c89e20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3cb4",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3924.md#insn-009b3938) · [`009b393c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3924.md#insn-009b393c) · [`009b3970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3924.md#insn-009b3970)
- 新版 [`009b3ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3c8c.md#insn-009b3ca0) · [`009b3ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3c8c.md#insn-009b3ca4) · [`009b3cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3c8c.md#insn-009b3cd8)

~~~diff
- 009b3938 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b3ca0 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b3938 bytes a81600d0
+ 009b3ca0 bytes a81600f0
- 009b393c ["COPY", "tmp:0:8", ["const:e20:8"]]
- 009b393c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b393c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b393c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3ca4 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 009b3ca4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3ca4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3ca4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b393c bytes 08813891
+ 009b3ca4 bytes 08c10291
- 009b3970 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b3970 ["INT_ADD", "register:40f0:8", ["const:9b3970:8", "const:4:8"]]
- 009b3970 ["CALLIND", null, ["register:0:8"]]
+ 009b3cd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b3cd8 ["INT_ADD", "register:40f0:8", ["const:9b3cd8:8", "const:4:8"]]
+ 009b3cd8 ["CALLIND", null, ["register:0:8"]]
- 009b3970 bytes 00013fd6
+ 009b3cd8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc33804ac462e58b4ac2e408c02598a2"></a>

### [`009b39b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b39b0.md) → [`009b3d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3d18.md) FUN_009b3d18

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "009b3d48",
      "incomplete_value": false,
      "site": "009b3d48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b39e0",
      "incomplete_value": false,
      "site": "009b39e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "009b3d48",
      "DATA",
      [
        "storage",
        "00c89e20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3d48",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b39c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b39b0.md#insn-009b39c8) · [`009b39d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b39b0.md#insn-009b39d4) · [`009b39d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b39b0.md#insn-009b39d8)
- 新版 [`009b3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3d18.md#insn-009b3d30) · [`009b3d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3d18.md#insn-009b3d3c) · [`009b3d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3d18.md#insn-009b3d40)

~~~diff
- 009b39c8 ["INT_ADD", "register:40f0:8", ["const:9b39c8:8", "const:4:8"]]
- 009b39c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b3d30 ["INT_ADD", "register:40f0:8", ["const:9b3d30:8", "const:4:8"]]
+ 009b3d30 ["CALL", null, ["callee:00c591c0:8"]]
- 009b39c8 bytes 5a950a94
+ 009b3d30 bytes 24950a94
- 009b39d4 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b3d3c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b39d4 bytes a81600d0
+ 009b3d3c bytes a81600f0
- 009b39d8 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 009b39d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b39d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b39d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3d40 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 009b3d40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3d40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3d40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b39d8 bytes 08813891
+ 009b3d40 bytes 08c10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b30d1898388c236bd15b89648b3f4db"></a>

### [`009b3ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3ab8.md) → [`009b3e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3e20.md) FUN_009b3e20

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b3e48",
      "incomplete_value": false,
      "site": "009b3e48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b3ae0",
      "incomplete_value": false,
      "site": "009b3ae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "009b3e48",
      "DATA",
      [
        "storage",
        "00c89e20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b3e48",
      "DATA",
      [
        "storage",
        "00c8a0b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b3ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3ab8.md#insn-009b3ad4) · [`009b3ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3ab8.md#insn-009b3ad8) · [`009b3adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3ab8.md#insn-009b3adc)
- 新版 [`009b3e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3e20.md#insn-009b3e3c) · [`009b3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3e20.md#insn-009b3e40)

~~~diff
- 009b3ad4 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b3e3c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b3ad4 bytes a81600d0
+ 009b3e3c bytes a81600f0
- 009b3ad8 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 009b3ad8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b3ad8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b3ad8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b3e40 ["COPY", "tmp:0:8", ["const:b0:8"]]
+ 009b3e40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3e40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b3e40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b3ad8 bytes 08813891
+ 009b3e40 bytes 08c10291
- 009b3adc ["COPY", "register:40a0:8", ["register:4008:8"]]
- 009b3adc bytes f40301aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86dd416e07ee5539e91dfef9a004d6e0"></a>

### [`009b3da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3da4.md) → [`009b410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b410c.md) _INIT_196

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.83% / 新版 89.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b4148",
      "incomplete_value": true,
      "site": "009b4164",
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
      "definition_site": "009b3de0",
      "incomplete_value": true,
      "site": "009b3dfc",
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
      "definition_site": "009b41ac",
      "incomplete_value": true,
      "site": "009b41c4",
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
      "definition_site": "009b3e44",
      "incomplete_value": true,
      "site": "009b3e5c",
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
      "definition_site": "009b433c",
      "incomplete_value": false,
      "site": "009b4340",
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
      "definition_site": "009b3fd4",
      "incomplete_value": false,
      "site": "009b3fd8",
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
      "009b4148",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "009b416c",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "009b418c",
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
      "009b4148",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "009b416c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "009b418c",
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

- 旧版 [`009b3fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3da4.md#insn-009b3fd8) · [`009b3dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3da4.md#insn-009b3dd0) · [`009b3dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3da4.md#insn-009b3dd8)
- 新版 [`009b4340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b410c.md#insn-009b4340) · [`009b4138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b410c.md#insn-009b4138)

~~~diff
- 009b3fd8 ["INT_ADD", "register:40f0:8", ["const:9b3fd8:8", "const:4:8"]]
- 009b3fd8 ["CALL", null, ["callee:00c59160:8"]]
+ 009b4340 ["INT_ADD", "register:40f0:8", ["const:9b4340:8", "const:4:8"]]
+ 009b4340 ["CALL", null, ["callee:00c59160:8"]]
- 009b3fd8 bytes be930a94
+ 009b4340 bytes 88930a94
- 009b3dd0 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 009b3dd0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 009b3dd0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 009b3dd0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 009b4138 ["COPY", "tmp:0:8", ["const:f30:8"]]
+ 009b4138 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 009b4138 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 009b4138 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 009b3dd0 bytes 73c23291
+ 009b4138 bytes 73c23c91
- 009b3dd8 ["COPY", "register:4048:8", ["const:2b8000:8"]]
- 009b3dd8 bytes 29c8ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d69c13b17eddb7a4df7c919055ad4cb1"></a>

### [`009b4134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md) → [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) FUN_009b449c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005a9218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9218.md) · 呼出先 6件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005aa344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa344.md) [`009b4798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md) [`009b6d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6d84.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005a9228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) [`009b70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.68% / 新版 98.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b4608",
      "incomplete_value": true,
      "site": "009b4618",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "009b42a0",
      "incomplete_value": true,
      "site": "009b42b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b461c",
      "incomplete_value": true,
      "site": "009b461c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "009b42b4",
      "incomplete_value": true,
      "site": "009b42b4",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 33,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009b4608",
      "READ",
      [
        "storage",
        "002b914d",
        null,
        "string"
      ]
    ],
    [
      "009b4610",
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
      "009b4608",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ],
    [
      "009b4610",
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

- 旧版 [`009b4200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md#insn-009b4200) · [`009b421c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md#insn-009b421c) · [`009b4238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md#insn-009b4238)
- 新版 [`009b4568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md#insn-009b4568) · [`009b4584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md#insn-009b4584) · [`009b45a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md#insn-009b45a0)

~~~diff
- 009b4200 ["INT_ADD", "register:40f0:8", ["const:9b4200:8", "const:4:8"]]
- 009b4200 ["CALL", null, ["callee:004413fc:8"]]
+ 009b4568 ["INT_ADD", "register:40f0:8", ["const:9b4568:8", "const:4:8"]]
+ 009b4568 ["CALL", null, ["callee:004413fc:8"]]
- 009b4200 bytes 7b34ea97
+ 009b4568 bytes a533ea97
- 009b421c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b421c ["INT_ADD", "register:40f0:8", ["const:9b421c:8", "const:4:8"]]
- 009b421c ["CALLIND", null, ["register:0:8"]]
+ 009b4584 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b4584 ["INT_ADD", "register:40f0:8", ["const:9b4584:8", "const:4:8"]]
+ 009b4584 ["CALLIND", null, ["register:0:8"]]
- 009b421c bytes 00013fd6
+ 009b4584 bytes 00013fd6
- 009b4238 ["INT_ADD", "register:40f0:8", ["const:9b4238:8", "const:4:8"]]
- 009b4238 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b45a0 ["INT_ADD", "register:40f0:8", ["const:9b45a0:8", "const:4:8"]]
+ 009b45a0 ["CALL", null, ["callee:00c591e0:8"]]
- 009b4238 bytes 46930a94
+ 009b45a0 bytes 10930a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1adca266e2a61a70699ba10b9037f6c"></a>

### [`009b4798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md) → [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) FUN_009b4b00

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005aab9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aab9c.md) [`005abd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005abd04.md) [`009b4134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4134.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`005aa560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005aa/005aa560.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`005aabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) [`005abd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md) [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.53% / 新版 98.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b4b6c",
      "incomplete_value": true,
      "site": "009b4b6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:16:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b4804",
      "incomplete_value": true,
      "site": "009b4804",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b9:8"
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
      "009b4b54",
      "READ",
      [
        "storage",
        "002ba0b9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "009b4b54",
      "READ",
      [
        "storage",
        "002ba016",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b47e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md#insn-009b47e8) · [`009b4860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md#insn-009b4860) · [`009b487c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4798.md#insn-009b487c)
- 新版 [`009b4b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md#insn-009b4b50) · [`009b4bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md#insn-009b4bc8) · [`009b4be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md#insn-009b4be4)

~~~diff
- 009b47e8 ["COPY", "tmp:0:8", ["const:b9:8"]]
- 009b47e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 009b47e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 009b47e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 009b4b50 ["COPY", "tmp:0:8", ["const:16:8"]]
+ 009b4b50 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 009b4b50 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 009b4b50 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 009b47e8 bytes 29e50291
+ 009b4b50 bytes 29590091
- 009b4860 ["INT_ADD", "register:40f0:8", ["const:9b4860:8", "const:4:8"]]
- 009b4860 ["CALL", null, ["callee:004413fc:8"]]
+ 009b4bc8 ["INT_ADD", "register:40f0:8", ["const:9b4bc8:8", "const:4:8"]]
+ 009b4bc8 ["CALL", null, ["callee:004413fc:8"]]
- 009b4860 bytes e332ea97
+ 009b4bc8 bytes 0d32ea97
- 009b487c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b487c ["INT_ADD", "register:40f0:8", ["const:9b487c:8", "const:4:8"]]
- 009b487c ["CALLIND", null, ["register:0:8"]]
+ 009b4be4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b4be4 ["INT_ADD", "register:40f0:8", ["const:9b4be4:8", "const:4:8"]]
+ 009b4be4 ["CALLIND", null, ["register:0:8"]]
- 009b487c bytes 00013fd6
+ 009b4be4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e5b434ca7eb5d93b4fbbbeb04f4658a"></a>

### [`009b4b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md) → [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) FUN_009b4ed0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`009af130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af130.md) [`009af988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af988.md) [`009b56a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md) · 呼出先 10件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009aa778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa778.md) [`009b5164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md)
- 新版 呼出元 3件 [`009af498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af498.md) [`009afcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009afcf0.md) [`009b5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md) · 呼出先 10件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009aaae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaae0.md) [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.55% / 新版 98.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b5058",
      "incomplete_value": false,
      "site": "009b5064",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b4cf0",
      "incomplete_value": false,
      "site": "009b4cfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "definition_site": "009b5118",
      "incomplete_value": false,
      "site": "009b5124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b4db0",
      "incomplete_value": false,
      "site": "009b4dbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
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
      "009b5064",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5124",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ],
    [
      "009b51b4",
      "READ",
      [
        "storage",
        "00c89f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b5064",
      "DATA",
      [
        "storage",
        "00c8a140",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5124",
      "DATA",
      [
        "storage",
        "00c8a1c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b51b4",
      "READ",
      [
        "storage",
        "00c8a1e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b4ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md#insn-009b4ba8) · [`009b4bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md#insn-009b4bb4) · [`009b4be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md#insn-009b4be4)
- 新版 [`009b4f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md#insn-009b4f10) · [`009b4f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md#insn-009b4f1c) · [`009b4f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md#insn-009b4f4c)

~~~diff
- 009b4ba8 ["INT_ADD", "register:40f0:8", ["const:9b4ba8:8", "const:4:8"]]
- 009b4ba8 ["CALL", null, ["callee:009aaae0:8"]]
+ 009b4f10 ["INT_ADD", "register:40f0:8", ["const:9b4f10:8", "const:4:8"]]
+ 009b4f10 ["CALL", null, ["callee:009aaae0:8"]]
- 009b4ba8 bytes f4d6ff97
+ 009b4f10 bytes f4d6ff97
- 009b4bb4 ["INT_ADD", "register:40f0:8", ["const:9b4bb4:8", "const:4:8"]]
- 009b4bb4 ["CALL", null, ["callee:009aaad0:8"]]
+ 009b4f1c ["INT_ADD", "register:40f0:8", ["const:9b4f1c:8", "const:4:8"]]
+ 009b4f1c ["CALL", null, ["callee:009aaad0:8"]]
- 009b4bb4 bytes edd6ff97
+ 009b4f1c bytes edd6ff97
- 009b4be4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b4be4 ["INT_ADD", "register:40f0:8", ["const:9b4be4:8", "const:4:8"]]
- 009b4be4 ["CALLIND", null, ["register:0:8"]]
+ 009b4f4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b4f4c ["INT_ADD", "register:40f0:8", ["const:9b4f4c:8", "const:4:8"]]
+ 009b4f4c ["CALLIND", null, ["register:0:8"]]
- 009b4be4 bytes 00013fd6
+ 009b4f4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4ff42e513605bde584c94bbb18faa37"></a>

### [`009b5164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md) → [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) FUN_009b54cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007463bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00746/007463bc.md) [`009b4b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b68.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005ac3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ac/005ac3e0.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md)
- 新版 呼出元 2件 [`007463c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00746/007463c8.md) [`009b4ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4ed0.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005ac3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.15% / 新版 97.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b559c",
      "incomplete_value": false,
      "site": "009b55a0",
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
      "definition_site": "009b5234",
      "incomplete_value": false,
      "site": "009b5238",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b562c",
      "incomplete_value": false,
      "site": "009b562c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:6c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b52c4",
      "incomplete_value": false,
      "site": "009b52c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:430:8"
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
      "definition_site": "009b573c",
      "incomplete_value": false,
      "site": "009b573c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b53d4",
      "incomplete_value": false,
      "site": "009b53d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:4b0:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "009b55a0",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b562c",
      "DATA",
      [
        "storage",
        "00c8a430",
        null,
        "undefined *"
      ]
    ],
    [
      "009b56a0",
      "READ",
      [
        "storage",
        "00c8a458",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b55a0",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "009b562c",
      "DATA",
      [
        "storage",
        "00c8a6c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b56a0",
      "READ",
      [
        "storage",
        "00c8a6e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b51a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md#insn-009b51a4) · [`009b51d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md#insn-009b51d0) · [`009b51e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5164.md#insn-009b51e4)
- 新版 [`009b550c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md#insn-009b550c) · [`009b5538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md#insn-009b5538) · [`009b554c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md#insn-009b554c)

~~~diff
- 009b51a4 ["INT_ADD", "register:40f0:8", ["const:9b51a4:8", "const:4:8"]]
- 009b51a4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b550c ["INT_ADD", "register:40f0:8", ["const:9b550c:8", "const:4:8"]]
+ 009b550c ["CALL", null, ["callee:00c591c0:8"]]
- 009b51a4 bytes 638f0a94
+ 009b550c bytes 2d8f0a94
- 009b51d0 ["INT_ADD", "register:40f0:8", ["const:9b51d0:8", "const:4:8"]]
- 009b51d0 ["CALL", null, ["callee:0043be90:8"]]
+ 009b5538 ["INT_ADD", "register:40f0:8", ["const:9b5538:8", "const:4:8"]]
+ 009b5538 ["CALL", null, ["callee:0043be90:8"]]
- 009b51d0 bytes 2c1bea97
+ 009b5538 bytes 561aea97
- 009b51e4 ["INT_ADD", "register:40f0:8", ["const:9b51e4:8", "const:4:8"]]
- 009b51e4 ["CALL", null, ["callee:005ac3f0:8"]]
+ 009b554c ["INT_ADD", "register:40f0:8", ["const:9b554c:8", "const:4:8"]]
+ 009b554c ["CALL", null, ["callee:005ac3f0:8"]]
- 009b51e4 bytes 7fdcef97
+ 009b554c bytes a9dbef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bf6e3e488caffccd328f0172370e2c8"></a>

### [`009b56a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md) → [`009b5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md) FUN_009b5a08

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ae87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ae/009ae87c.md) · 呼出先 15件 [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009aa770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa770.md) [`009abd18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abd18.md) [`009abda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abda0.md)
- 新版 呼出元 1件 [`009aebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009aebe4.md) · 呼出先 15件 [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009aaad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad8.md) [`009ac080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac080.md) [`009ac108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac108.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.23% / 新版 92.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b5a70",
      "incomplete_value": false,
      "site": "009b5a70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b5708",
      "incomplete_value": false,
      "site": "009b5708",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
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
      "definition_site": "009b5ac4",
      "incomplete_value": false,
      "site": "009b5ac4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b575c",
      "incomplete_value": false,
      "site": "009b575c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "definition_site": "009b5ad8",
      "incomplete_value": false,
      "site": "009b5adc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:340:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b5770",
      "incomplete_value": false,
      "site": "009b5774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:b0:8"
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
      "009b5a3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009aa770"
      ]
    ],
    [
      "009b5a4c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009aa770"
      ]
    ],
    [
      "009b5a70",
      "DATA",
      [
        "storage",
        "00c89fb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b5a3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009aaad8"
      ]
    ],
    [
      "009b5a4c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009aaad8"
      ]
    ],
    [
      "009b5a70",
      "DATA",
      [
        "storage",
        "00c8a240",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b56d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md#insn-009b56d4) · [`009b56e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md#insn-009b56e4) · [`009b56c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md#insn-009b56c8)
- 新版 [`009b5a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md#insn-009b5a3c) · [`009b5a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md#insn-009b5a4c) · [`009b5a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md#insn-009b5a30)

~~~diff
- 009b56d4 ["INT_ADD", "register:40f0:8", ["const:9b56d4:8", "const:4:8"]]
- 009b56d4 ["CALL", null, ["ram:9aa770:8"]]
+ 009b5a3c ["INT_ADD", "register:40f0:8", ["const:9b5a3c:8", "const:4:8"]]
+ 009b5a3c ["CALL", null, ["ram:9aaad8:8"]]
- 009b56d4 bytes 27d4ff97
+ 009b5a3c bytes 27d4ff97
- 009b56e4 ["INT_ADD", "register:40f0:8", ["const:9b56e4:8", "const:4:8"]]
- 009b56e4 ["CALL", null, ["ram:9aa770:8"]]
+ 009b5a4c ["INT_ADD", "register:40f0:8", ["const:9b5a4c:8", "const:4:8"]]
+ 009b5a4c ["CALL", null, ["ram:9aaad8:8"]]
- 009b56e4 bytes 23d4ff97
+ 009b5a4c bytes 23d4ff97
- 009b56c8 ["INT_ADD", "register:40f0:8", ["const:9b56c8:8", "const:4:8"]]
- 009b56c8 ["CALL", null, ["callee:009ac108:8"]]
+ 009b5a30 ["INT_ADD", "register:40f0:8", ["const:9b5a30:8", "const:4:8"]]
+ 009b5a30 ["CALL", null, ["callee:009ac108:8"]]
- 009b56c8 bytes b6d9ff97
+ 009b5a30 bytes b6d9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ac0d678adaeadf7d86232ccc24cda4a"></a>

### [`009b5900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md) → [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) FUN_009b5c68

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00745e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00745/00745e2c.md) [`00746abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00746/00746abc.md) [`009af26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009af/009af26c.md) [`009b56a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b56a0.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005ab278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ab/005ab278.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md)
- 新版 呼出元 4件 [`00745e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745e38.md) [`00746ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00746/00746ac8.md) [`009af5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009af/009af5d4.md) [`009b5a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5a08.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005ab288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.93% / 新版 97.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b5dbc",
      "incomplete_value": false,
      "site": "009b5dbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b5a54",
      "incomplete_value": false,
      "site": "009b5a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b5ecc",
      "incomplete_value": false,
      "site": "009b5ecc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b5b64",
      "incomplete_value": false,
      "site": "009b5b64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:3b0:8"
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
      "009b5d30",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5dbc",
      "DATA",
      [
        "storage",
        "00c8a330",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5e30",
      "READ",
      [
        "storage",
        "00c8a358",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b5d30",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5dbc",
      "DATA",
      [
        "storage",
        "00c8a5c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b5e30",
      "READ",
      [
        "storage",
        "00c8a5e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b5938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md#insn-009b5938) · [`009b5964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md#insn-009b5964) · [`009b5974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5900.md#insn-009b5974)
- 新版 [`009b5ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md#insn-009b5ca0) · [`009b5ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md#insn-009b5ccc) · [`009b5cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md#insn-009b5cdc)

~~~diff
- 009b5938 ["INT_ADD", "register:40f0:8", ["const:9b5938:8", "const:4:8"]]
- 009b5938 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b5ca0 ["INT_ADD", "register:40f0:8", ["const:9b5ca0:8", "const:4:8"]]
+ 009b5ca0 ["CALL", null, ["callee:00c591c0:8"]]
- 009b5938 bytes 7e8d0a94
+ 009b5ca0 bytes 488d0a94
- 009b5964 ["INT_ADD", "register:40f0:8", ["const:9b5964:8", "const:4:8"]]
- 009b5964 ["CALL", null, ["callee:0043be90:8"]]
+ 009b5ccc ["INT_ADD", "register:40f0:8", ["const:9b5ccc:8", "const:4:8"]]
+ 009b5ccc ["CALL", null, ["callee:0043be90:8"]]
- 009b5964 bytes 4719ea97
+ 009b5ccc bytes 7118ea97
- 009b5974 ["INT_ADD", "register:40f0:8", ["const:9b5974:8", "const:4:8"]]
- 009b5974 ["CALL", null, ["callee:005ab288:8"]]
+ 009b5cdc ["INT_ADD", "register:40f0:8", ["const:9b5cdc:8", "const:4:8"]]
+ 009b5cdc ["CALL", null, ["callee:005ab288:8"]]
- 009b5974 bytes 41d6ef97
+ 009b5cdc bytes 6bd5ef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb56e699d8c9bb0de91e363f062cae22"></a>

### [`009b5e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md) → [`009b6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md) FUN_009b6194

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) · 呼出先 10件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00752688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00752/00752688.md) [`009aa768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa768.md) [`009ab61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab61c.md) [`009b63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md)
- 新版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 10件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00752694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00752/00752694.md) [`009aaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaad0.md) [`009ab984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab984.md) [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b62f0",
      "incomplete_value": false,
      "site": "009b62f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:3c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b5f88",
      "incomplete_value": false,
      "site": "009b5f88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b63b0",
      "incomplete_value": false,
      "site": "009b63b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:440:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b6048",
      "incomplete_value": false,
      "site": "009b6048",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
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
      "009b62f0",
      "DATA",
      [
        "storage",
        "00c8a130",
        null,
        "undefined *"
      ]
    ],
    [
      "009b63b0",
      "DATA",
      [
        "storage",
        "00c8a1b0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b6438",
      "READ",
      [
        "storage",
        "00c8a1d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b62f0",
      "DATA",
      [
        "storage",
        "00c8a3c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b63b0",
      "DATA",
      [
        "storage",
        "00c8a440",
        null,
        "undefined *"
      ]
    ],
    [
      "009b6438",
      "READ",
      [
        "storage",
        "00c8a468",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b5e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md#insn-009b5e60) · [`009b5e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md#insn-009b5e6c) · [`009b5e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md#insn-009b5e9c)
- 新版 [`009b61c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md#insn-009b61c8) · [`009b61d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md#insn-009b61d4) · [`009b6204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md#insn-009b6204)

~~~diff
- 009b5e60 ["INT_ADD", "register:40f0:8", ["const:9b5e60:8", "const:4:8"]]
- 009b5e60 ["CALL", null, ["callee:009ab984:8"]]
+ 009b61c8 ["INT_ADD", "register:40f0:8", ["const:9b61c8:8", "const:4:8"]]
+ 009b61c8 ["CALL", null, ["callee:009ab984:8"]]
- 009b5e60 bytes efd5ff97
+ 009b61c8 bytes efd5ff97
- 009b5e6c ["INT_ADD", "register:40f0:8", ["const:9b5e6c:8", "const:4:8"]]
- 009b5e6c ["CALL", null, ["callee:009aaad0:8"]]
+ 009b61d4 ["INT_ADD", "register:40f0:8", ["const:9b61d4:8", "const:4:8"]]
+ 009b61d4 ["CALL", null, ["callee:009aaad0:8"]]
- 009b5e6c bytes 3fd2ff97
+ 009b61d4 bytes 3fd2ff97
- 009b5e9c ["COPY", "register:0:8", ["register:4040:8"]]
- 009b5e9c ["INT_ADD", "register:40f0:8", ["const:9b5e9c:8", "const:4:8"]]
- 009b5e9c ["CALLIND", null, ["register:0:8"]]
+ 009b6204 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b6204 ["INT_ADD", "register:40f0:8", ["const:9b6204:8", "const:4:8"]]
+ 009b6204 ["CALLIND", null, ["register:0:8"]]
- 009b5e9c bytes 00013fd6
+ 009b6204 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79ebbe4b9929ee79a383f78e25c4fc40"></a>

### [`009b63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md) → [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) FUN_009b6724

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`007470f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00747/007470f4.md) [`009b5e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b5/009b5e2c.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00598e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00598/00598e94.md) [`00599054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00599/00599054.md) [`005a9b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005a9/005a9b50.md) [`00796258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00796/00796258.md)
- 新版 呼出元 2件 [`00747100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747100.md) [`009b6194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6194.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005a9b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.11% / 新版 97.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b67e8",
      "incomplete_value": false,
      "site": "009b67ec",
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
      "definition_site": "009b6480",
      "incomplete_value": false,
      "site": "009b6484",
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
      "definition_site": "009b6878",
      "incomplete_value": false,
      "site": "009b6878",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:4c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b6510",
      "incomplete_value": false,
      "site": "009b6510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b6988",
      "incomplete_value": false,
      "site": "009b6988",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:540:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b6620",
      "incomplete_value": false,
      "site": "009b6620",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:2b0:8"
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
      "009b67ec",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b6878",
      "DATA",
      [
        "storage",
        "00c8a230",
        null,
        "undefined *"
      ]
    ],
    [
      "009b68ec",
      "READ",
      [
        "storage",
        "00c8a258",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b67ec",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "009b6878",
      "DATA",
      [
        "storage",
        "00c8a4c0",
        null,
        "undefined *"
      ]
    ],
    [
      "009b68ec",
      "READ",
      [
        "storage",
        "00c8a4e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b63f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md#insn-009b63f4) · [`009b6420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md#insn-009b6420) · [`009b6430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b63bc.md#insn-009b6430)
- 新版 [`009b675c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md#insn-009b675c) · [`009b6788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md#insn-009b6788) · [`009b6798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md#insn-009b6798)

~~~diff
- 009b63f4 ["INT_ADD", "register:40f0:8", ["const:9b63f4:8", "const:4:8"]]
- 009b63f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b675c ["INT_ADD", "register:40f0:8", ["const:9b675c:8", "const:4:8"]]
+ 009b675c ["CALL", null, ["callee:00c591c0:8"]]
- 009b63f4 bytes cf8a0a94
+ 009b675c bytes 998a0a94
- 009b6420 ["INT_ADD", "register:40f0:8", ["const:9b6420:8", "const:4:8"]]
- 009b6420 ["CALL", null, ["callee:0043be90:8"]]
+ 009b6788 ["INT_ADD", "register:40f0:8", ["const:9b6788:8", "const:4:8"]]
+ 009b6788 ["CALL", null, ["callee:0043be90:8"]]
- 009b6420 bytes 9816ea97
+ 009b6788 bytes c215ea97
- 009b6430 ["INT_ADD", "register:40f0:8", ["const:9b6430:8", "const:4:8"]]
- 009b6430 ["CALL", null, ["callee:005a9b60:8"]]
+ 009b6798 ["INT_ADD", "register:40f0:8", ["const:9b6798:8", "const:4:8"]]
+ 009b6798 ["CALL", null, ["callee:005a9b60:8"]]
- 009b6430 bytes c8cdef97
+ 009b6798 bytes f2ccef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13e0536191acfdf0b1f19df6a8fb0dec"></a>

### [`009b6a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a1c.md) → [`009b6d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6d84.md) FUN_009b6d84

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "009b6db8",
      "incomplete_value": true,
      "site": "009b6dbc",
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
      "definition_site": "009b6a50",
      "incomplete_value": true,
      "site": "009b6a54",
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
      "009b6dbc",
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
      "009b6dbc",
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

- 旧版 [`009b6a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a1c.md#insn-009b6a40) · [`009b6a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a1c.md#insn-009b6a48) · [`009b6a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a1c.md#insn-009b6a60)
- 新版 [`009b6da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6d84.md#insn-009b6da8) · [`009b6db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6d84.md#insn-009b6db0) · [`009b6dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6d84.md#insn-009b6dc8)

~~~diff
- 009b6a40 ["INT_ADD", "register:40f0:8", ["const:9b6a40:8", "const:4:8"]]
- 009b6a40 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b6da8 ["INT_ADD", "register:40f0:8", ["const:9b6da8:8", "const:4:8"]]
+ 009b6da8 ["CALL", null, ["callee:00c591e0:8"]]
- 009b6a40 bytes 44890a94
+ 009b6da8 bytes 0e890a94
- 009b6a48 ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 009b6a48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b6a48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b6a48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b6db0 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 009b6db0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b6db0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b6db0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b6a48 bytes 08c12a91
+ 009b6db0 bytes 08013591
- 009b6a60 ["INT_ADD", "register:40f0:8", ["const:9b6a60:8", "const:4:8"]]
- 009b6a60 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b6dc8 ["INT_ADD", "register:40f0:8", ["const:9b6dc8:8", "const:4:8"]]
+ 009b6dc8 ["CALL", null, ["callee:00c591e0:8"]]
- 009b6a60 bytes 3c890a94
+ 009b6dc8 bytes 06890a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32e8f1b28a693f4e95331e8909fac1d4"></a>

### [`009b6a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a90.md) → [`009b6df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6df8.md) FUN_009b6df8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "009b6e2c",
      "incomplete_value": false,
      "site": "009b6e30",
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
      "definition_site": "009b6ac4",
      "incomplete_value": false,
      "site": "009b6ac8",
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
      "009b6e30",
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
      "009b6e30",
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

- 旧版 [`009b6ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a90.md#insn-009b6ab4) · [`009b6abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a90.md#insn-009b6abc) · [`009b6ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6a90.md#insn-009b6ad4)
- 新版 [`009b6e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6df8.md#insn-009b6e1c) · [`009b6e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6df8.md#insn-009b6e24) · [`009b6e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6df8.md#insn-009b6e3c)

~~~diff
- 009b6ab4 ["INT_ADD", "register:40f0:8", ["const:9b6ab4:8", "const:4:8"]]
- 009b6ab4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b6e1c ["INT_ADD", "register:40f0:8", ["const:9b6e1c:8", "const:4:8"]]
+ 009b6e1c ["CALL", null, ["callee:00c591e0:8"]]
- 009b6ab4 bytes 27890a94
+ 009b6e1c bytes f1880a94
- 009b6abc ["COPY", "tmp:0:8", ["const:ab0:8"]]
- 009b6abc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b6abc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b6abc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b6e24 ["COPY", "tmp:0:8", ["const:d40:8"]]
+ 009b6e24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b6e24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b6e24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b6abc bytes 08c12a91
+ 009b6e24 bytes 08013591
- 009b6ad4 ["INT_ADD", "register:40f0:8", ["const:9b6ad4:8", "const:4:8"]]
- 009b6ad4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009b6e3c ["INT_ADD", "register:40f0:8", ["const:9b6e3c:8", "const:4:8"]]
+ 009b6e3c ["CALL", null, ["callee:00c591e0:8"]]
- 009b6ad4 bytes 1f890a94
+ 009b6e3c bytes e9880a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ac38487349b66b6d03e34c39cdd42f9"></a>

### [`009b7028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7028.md) → [`009b7390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7390.md) FUN_009b7390

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009b739c",
      "incomplete_value": false,
      "site": "009b73a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b7034",
      "incomplete_value": false,
      "site": "009b7040",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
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
      "009b73a8",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b73a8",
      "DATA",
      [
        "storage",
        "00c8a140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b7030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7028.md#insn-009b7030) · [`009b7034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7028.md#insn-009b7034)
- 新版 [`009b7398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7390.md#insn-009b7398) · [`009b739c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7390.md#insn-009b739c)

~~~diff
- 009b7030 ["COPY", "register:4050:8", ["const:c89000:8"]]
+ 009b7398 ["COPY", "register:4050:8", ["const:c8a000:8"]]
- 009b7030 bytes 8a1600d0
+ 009b7398 bytes 8a1600f0
- 009b7034 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 009b7034 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 009b7034 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 009b7034 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 009b739c ["COPY", "tmp:0:8", ["const:140:8"]]
+ 009b739c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 009b739c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 009b739c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 009b7034 bytes 4ac13a91
+ 009b739c bytes 4a010591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdb720ba7f82cc31523deef2477053b2"></a>

### [`009b706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b706c.md) → [`009b73d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b73d4.md) FUN_009b73d4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "009b73ec",
      "incomplete_value": false,
      "site": "009b73f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b7084",
      "incomplete_value": false,
      "site": "009b7090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "009b73f8",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b73f8",
      "DATA",
      [
        "storage",
        "00c8a140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b7080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b706c.md#insn-009b7080) · [`009b7084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b706c.md#insn-009b7084) · [`009b70b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b706c.md#insn-009b70b4)
- 新版 [`009b73e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b73d4.md#insn-009b73e8) · [`009b73ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b73d4.md#insn-009b73ec) · [`009b741c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b73d4.md#insn-009b741c)

~~~diff
- 009b7080 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b73e8 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b7080 bytes 881600d0
+ 009b73e8 bytes 881600f0
- 009b7084 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 009b7084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b7084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b7084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b73ec ["COPY", "tmp:0:8", ["const:140:8"]]
+ 009b73ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b73ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b73ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b7084 bytes 08c13a91
+ 009b73ec bytes 08010591
- 009b70b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b70b4 ["INT_ADD", "register:40f0:8", ["const:9b70b4:8", "const:4:8"]]
- 009b70b4 ["CALLIND", null, ["register:0:8"]]
+ 009b741c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b741c ["INT_ADD", "register:40f0:8", ["const:9b741c:8", "const:4:8"]]
+ 009b741c ["CALLIND", null, ["register:0:8"]]
- 009b70b4 bytes 00013fd6
+ 009b741c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c70521f3b08244230cba7c0124f62d34"></a>

### [`009b70c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b70c8.md) → [`009b7430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7430.md) FUN_009b7430

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "009b744c",
      "incomplete_value": false,
      "site": "009b745c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b70e4",
      "incomplete_value": false,
      "site": "009b70f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "009b745c",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b745c",
      "DATA",
      [
        "storage",
        "00c8a140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b70dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b70c8.md#insn-009b70dc) · [`009b70e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b70c8.md#insn-009b70e0) · [`009b70e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b70c8.md#insn-009b70e4)
- 新版 [`009b7444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7430.md#insn-009b7444) · [`009b7448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7430.md#insn-009b7448) · [`009b744c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7430.md#insn-009b744c)

~~~diff
- 009b70dc ["INT_ADD", "register:40f0:8", ["const:9b70dc:8", "const:4:8"]]
- 009b70dc ["CALL", null, ["callee:00c591c0:8"]]
+ 009b7444 ["INT_ADD", "register:40f0:8", ["const:9b7444:8", "const:4:8"]]
+ 009b7444 ["CALL", null, ["callee:00c591c0:8"]]
- 009b70dc bytes 95870a94
+ 009b7444 bytes 5f870a94
- 009b70e0 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b7448 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b70e0 bytes 881600d0
+ 009b7448 bytes 881600f0
- 009b70e4 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 009b70e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b70e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b70e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b744c ["COPY", "tmp:0:8", ["const:140:8"]]
+ 009b744c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b744c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b744c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b70e4 bytes 08c13a91
+ 009b744c bytes 08010591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b696d9f9d25258cacb17ef4be3d96c02"></a>

### [`009b7160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7160.md) → [`009b74c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b74c8.md) FUN_009b74c8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b74d8",
      "incomplete_value": false,
      "site": "009b74e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:140:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b7170",
      "incomplete_value": false,
      "site": "009b7178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "009b74e0",
      "DATA",
      [
        "storage",
        "00c89eb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b74e0",
      "DATA",
      [
        "storage",
        "00c8a140",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b716c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7160.md#insn-009b716c) · [`009b7170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7160.md#insn-009b7170) · [`009b71ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7160.md#insn-009b71ac)
- 新版 [`009b74d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b74c8.md#insn-009b74d4) · [`009b74d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b74c8.md#insn-009b74d8) · [`009b7514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b74c8.md#insn-009b7514)

~~~diff
- 009b716c ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b74d4 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b716c bytes 881600d0
+ 009b74d4 bytes 881600f0
- 009b7170 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 009b7170 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b7170 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b7170 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b74d8 ["COPY", "tmp:0:8", ["const:140:8"]]
+ 009b74d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b74d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b74d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b7170 bytes 08c13a91
+ 009b74d8 bytes 08010591
- 009b71ac ["COPY", "register:0:8", ["register:4048:8"]]
- 009b71ac ["INT_ADD", "register:40f0:8", ["const:9b71ac:8", "const:4:8"]]
- 009b71ac ["CALLIND", null, ["register:0:8"]]
+ 009b7514 ["COPY", "register:0:8", ["register:4048:8"]]
+ 009b7514 ["INT_ADD", "register:40f0:8", ["const:9b7514:8", "const:4:8"]]
+ 009b7514 ["CALLIND", null, ["register:0:8"]]
- 009b71ac bytes 20013fd6
+ 009b7514 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0933a86524bacc689f442665c179c69d"></a>

### [`009b747c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b747c.md) → [`009b77e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b77e4.md) FUN_009b77e4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "009b77f0",
      "incomplete_value": false,
      "site": "009b77fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b7488",
      "incomplete_value": false,
      "site": "009b7494",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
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
      "009b77fc",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b77fc",
      "DATA",
      [
        "storage",
        "00c8a1c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b7484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b747c.md#insn-009b7484) · [`009b7488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b747c.md#insn-009b7488)
- 新版 [`009b77ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b77e4.md#insn-009b77ec) · [`009b77f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b77e4.md#insn-009b77f0)

~~~diff
- 009b7484 ["COPY", "register:4050:8", ["const:c89000:8"]]
+ 009b77ec ["COPY", "register:4050:8", ["const:c8a000:8"]]
- 009b7484 bytes 8a1600d0
+ 009b77ec bytes 8a1600f0
- 009b7488 ["COPY", "tmp:0:8", ["const:f30:8"]]
- 009b7488 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 009b7488 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 009b7488 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 009b77f0 ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 009b77f0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 009b77f0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 009b77f0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 009b7488 bytes 4ac13c91
+ 009b77f0 bytes 4a010791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b6b2f6c673b40308696df30b4c9f4ab"></a>

### [`009b74c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b74c0.md) → [`009b7828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7828.md) FUN_009b7828

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "009b7840",
      "incomplete_value": false,
      "site": "009b784c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b74d8",
      "incomplete_value": false,
      "site": "009b74e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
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
      "009b784c",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b784c",
      "DATA",
      [
        "storage",
        "00c8a1c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b74d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b74c0.md#insn-009b74d4) · [`009b74d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b74c0.md#insn-009b74d8) · [`009b7508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b74c0.md#insn-009b7508)
- 新版 [`009b783c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7828.md#insn-009b783c) · [`009b7840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7828.md#insn-009b7840) · [`009b7870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7828.md#insn-009b7870)

~~~diff
- 009b74d4 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b783c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b74d4 bytes 881600d0
+ 009b783c bytes 881600f0
- 009b74d8 ["COPY", "tmp:0:8", ["const:f30:8"]]
- 009b74d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b74d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b74d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b7840 ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 009b7840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b7840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b7840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b74d8 bytes 08c13c91
+ 009b7840 bytes 08010791
- 009b7508 ["COPY", "register:0:8", ["register:4040:8"]]
- 009b7508 ["INT_ADD", "register:40f0:8", ["const:9b7508:8", "const:4:8"]]
- 009b7508 ["CALLIND", null, ["register:0:8"]]
+ 009b7870 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009b7870 ["INT_ADD", "register:40f0:8", ["const:9b7870:8", "const:4:8"]]
+ 009b7870 ["CALLIND", null, ["register:0:8"]]
- 009b7508 bytes 00013fd6
+ 009b7870 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cc0fc1e0096188414e23540d4c04623"></a>

### [`009b751c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b751c.md) → [`009b7884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7884.md) FUN_009b7884

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "009b78a0",
      "incomplete_value": false,
      "site": "009b78b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b7538",
      "incomplete_value": false,
      "site": "009b7548",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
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
      "009b78b0",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b78b0",
      "DATA",
      [
        "storage",
        "00c8a1c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b7530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b751c.md#insn-009b7530) · [`009b7534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b751c.md#insn-009b7534) · [`009b7538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b751c.md#insn-009b7538)
- 新版 [`009b7898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7884.md#insn-009b7898) · [`009b789c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7884.md#insn-009b789c) · [`009b78a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7884.md#insn-009b78a0)

~~~diff
- 009b7530 ["INT_ADD", "register:40f0:8", ["const:9b7530:8", "const:4:8"]]
- 009b7530 ["CALL", null, ["callee:00c591c0:8"]]
+ 009b7898 ["INT_ADD", "register:40f0:8", ["const:9b7898:8", "const:4:8"]]
+ 009b7898 ["CALL", null, ["callee:00c591c0:8"]]
- 009b7530 bytes 80860a94
+ 009b7898 bytes 4a860a94
- 009b7534 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b789c ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b7534 bytes 881600d0
+ 009b789c bytes 881600f0
- 009b7538 ["COPY", "tmp:0:8", ["const:f30:8"]]
- 009b7538 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b7538 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b7538 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b78a0 ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 009b78a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b78a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b78a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b7538 bytes 08c13c91
+ 009b78a0 bytes 08010791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56501879b9aa2958dfe12061ac136257"></a>

### [`009b75b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b75b4.md) → [`009b791c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b791c.md) FUN_009b791c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "009b792c",
      "incomplete_value": false,
      "site": "009b7934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8a000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "009b75c4",
      "incomplete_value": false,
      "site": "009b75cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c89000:8"
          ],
          [
            "leaf",
            "const:f30:8"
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
      "009b7934",
      "DATA",
      [
        "storage",
        "00c89f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "009b7934",
      "DATA",
      [
        "storage",
        "00c8a1c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`009b75c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b75b4.md#insn-009b75c0) · [`009b75c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b75b4.md#insn-009b75c4) · [`009b7600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b75b4.md#insn-009b7600)
- 新版 [`009b7928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b791c.md#insn-009b7928) · [`009b792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b791c.md#insn-009b792c) · [`009b7968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b791c.md#insn-009b7968)

~~~diff
- 009b75c0 ["COPY", "register:4040:8", ["const:c89000:8"]]
+ 009b7928 ["COPY", "register:4040:8", ["const:c8a000:8"]]
- 009b75c0 bytes 881600d0
+ 009b7928 bytes 881600f0
- 009b75c4 ["COPY", "tmp:0:8", ["const:f30:8"]]
- 009b75c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 009b75c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 009b75c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 009b792c ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 009b792c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 009b792c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 009b792c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 009b75c4 bytes 08c13c91
+ 009b792c bytes 08010791
- 009b7600 ["COPY", "register:0:8", ["register:4048:8"]]
- 009b7600 ["INT_ADD", "register:40f0:8", ["const:9b7600:8", "const:4:8"]]
- 009b7600 ["CALLIND", null, ["register:0:8"]]
+ 009b7968 ["COPY", "register:0:8", ["register:4048:8"]]
+ 009b7968 ["INT_ADD", "register:40f0:8", ["const:9b7968:8", "const:4:8"]]
+ 009b7968 ["CALLIND", null, ["register:0:8"]]
- 009b7600 bytes 20013fd6
+ 009b7968 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

