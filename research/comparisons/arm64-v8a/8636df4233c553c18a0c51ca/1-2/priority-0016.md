# v16.0.3 → v16.0.4 · 最優先の変更候補 (16)

[一覧の目次](README.md)

<a id="compare-a074e8a9e61958abeed061131f372d23"></a>

### [`00563b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563b9c.md) → [`00563bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bac.md) FUN_00563bac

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
      "definition_site": "00563bb0",
      "incomplete_value": false,
      "site": "00563bb4",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563ba0",
      "incomplete_value": false,
      "site": "00563ba4",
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
            "const:600:8"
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
      "00563bb4",
      "DATA",
      [
        "storage",
        "00c6c600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563bb4",
      "DATA",
      [
        "storage",
        "00c6c890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563b9c.md#insn-00563ba0)
- 新版 [`00563bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bac.md#insn-00563bb0)

~~~diff
- 00563ba0 ["COPY", "tmp:0:8", ["const:600:8"]]
- 00563ba0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563ba0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563ba0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563bb0 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 00563bb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563bb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563bb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563ba0 bytes 08011891
+ 00563bb0 bytes 08412291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a1992ac65727677a295b8212e28e07b"></a>

### [`00563bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bac.md) → [`00563bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md) FUN_00563bbc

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
      "definition_site": "00563bcc",
      "incomplete_value": false,
      "site": "00563bd4",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563bbc",
      "incomplete_value": false,
      "site": "00563bc4",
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
      "00563bd4",
      "DATA",
      [
        "storage",
        "00c6c600",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563bd4",
      "DATA",
      [
        "storage",
        "00c6c890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bac.md#insn-00563bbc) · [`00563bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bac.md#insn-00563bc8)
- 新版 [`00563bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md#insn-00563bcc) · [`00563bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bbc.md#insn-00563bd8)

~~~diff
- 00563bbc ["COPY", "tmp:0:8", ["const:600:8"]]
- 00563bbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00563bbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00563bbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00563bcc ["COPY", "tmp:0:8", ["const:890:8"]]
+ 00563bcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00563bcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00563bcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00563bbc bytes 08011891
+ 00563bcc bytes 08412291
- 00563bc8 ["INT_ADD", "register:40f0:8", ["const:563bc8:8", "const:4:8"]]
- 00563bc8 ["CALL", null, ["callee:00c591d0:8"]]
+ 00563bd8 ["INT_ADD", "register:40f0:8", ["const:563bd8:8", "const:4:8"]]
+ 00563bd8 ["CALL", null, ["callee:00c591d0:8"]]
- 00563bc8 bytes ded41b94
+ 00563bd8 bytes 7ed51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf37069c34cff336bd6b7bcc33c9d3cc"></a>

### [`00563bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bdc.md) → [`00563bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bec.md) FUN_00563bec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00563bfc",
      "incomplete_value": false,
      "site": "00563c00",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563bec",
      "incomplete_value": false,
      "site": "00563bf0",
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
            "const:650:8"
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
      "00563c00",
      "DATA",
      [
        "storage",
        "00c6c650",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563c00",
      "DATA",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bdc.md#insn-00563bec)
- 新版 [`00563bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563bec.md#insn-00563bfc)

~~~diff
- 00563bec ["COPY", "tmp:0:8", ["const:650:8"]]
- 00563bec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00563bec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00563bec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00563bfc ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 00563bfc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00563bfc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00563bfc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00563bec bytes 29411991
+ 00563bfc bytes 29812391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5dd7b050638c181fb7593e36cb52bb5"></a>

### [`00563bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md) → [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) FUN_00563c0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00565674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565674.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00562a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md) [`00563e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563e64.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00565684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565684.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) [`00563e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.36% / 新版 98.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00563c38",
      "incomplete_value": false,
      "site": "00563c54",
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
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00563c28",
      "incomplete_value": false,
      "site": "00563c44",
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
            "const:650:8"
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
      "00563c54",
      "DATA",
      [
        "storage",
        "00c6c650",
        null,
        "undefined *"
      ]
    ],
    [
      "00563d04",
      "READ",
      [
        "storage",
        "00c6c650",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00563c54",
      "DATA",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00563d04",
      "READ",
      [
        "storage",
        "00c6c8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00563c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md#insn-00563c28) · [`00563c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md#insn-00563c68) · [`00563c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md#insn-00563c78)
- 新版 [`00563c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c38) · [`00563c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c78) · [`00563c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md#insn-00563c88)

~~~diff
- 00563c28 ["COPY", "tmp:0:8", ["const:650:8"]]
- 00563c28 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00563c28 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00563c28 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00563c38 ["COPY", "tmp:0:8", ["const:8e0:8"]]
+ 00563c38 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00563c38 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00563c38 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00563c28 bytes 4a411991
+ 00563c38 bytes 4a812391
- 00563c68 ["INT_ADD", "register:40f0:8", ["const:563c68:8", "const:4:8"]]
- 00563c68 ["CALL", null, ["callee:00562a64:8"]]
+ 00563c78 ["INT_ADD", "register:40f0:8", ["const:563c78:8", "const:4:8"]]
+ 00563c78 ["CALL", null, ["callee:00562a64:8"]]
- 00563c68 bytes 7bfbff97
+ 00563c78 bytes 7bfbff97
- 00563c78 ["INT_ADD", "register:40f0:8", ["const:563c78:8", "const:4:8"]]
- 00563c78 ["CALL", null, ["callee:00c591e0:8"]]
+ 00563c88 ["INT_ADD", "register:40f0:8", ["const:563c88:8", "const:4:8"]]
+ 00563c88 ["CALL", null, ["callee:00c591e0:8"]]
- 00563c78 bytes b6d41b94
+ 00563c88 bytes 56d51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-256add1573a8bedd8ed4351692954032"></a>

### [`005648e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005648e8.md) → [`005648f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md) FUN_005648f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00564190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564190.md) [`00865ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865ce4.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`0091b294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0091b/0091b294.md) [`00a44180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a44/00a44180.md) · 呼出先 9件 [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59040.md) [`00c59050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59050.md)
- 新版 呼出元 5件 [`005641a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md) [`0086604c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086604c.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`0091b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091b5fc.md) [`00a444e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a44/00a444e8.md) · 呼出先 9件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.07% / 新版 91.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00564940",
      "incomplete_value": true,
      "site": "00564950",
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
      "definition_site": "00564930",
      "incomplete_value": true,
      "site": "00564940",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00564948",
      "incomplete_value": true,
      "site": "00564954",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564938",
      "incomplete_value": true,
      "site": "00564944",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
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
      "definition_site": "005649a8",
      "incomplete_value": true,
      "site": "005649ac",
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
      "definition_site": "00564998",
      "incomplete_value": true,
      "site": "0056499c",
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
      "0056492c",
      "READ",
      [
        "storage",
        "00c9bd28",
        null,
        "pointer"
      ]
    ],
    [
      "00564930",
      "READ",
      [
        "storage",
        "00c9bc58",
        null,
        "pointer"
      ]
    ],
    [
      "00564948",
      "READ",
      [
        "storage",
        "00c942a8",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "0056492c",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00564930",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "00564948",
      "READ",
      [
        "storage",
        "00c94538",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005648e8.md#insn-0056491c) · [`00564920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005648e8.md#insn-00564920) · [`00564964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005648e8.md#insn-00564964)
- 新版 [`0056492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-0056492c) · [`00564930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-00564930) · [`00564974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md#insn-00564974)

~~~diff
- 0056491c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:d28:8"]]
- 0056491c ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
+ 0056492c ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:fb8:8"]]
+ 0056492c ["LOAD", "register:40d0:8", ["const:1b1:8", "tmp:0:8"]]
- 0056491c bytes 5a9746f9
+ 0056492c bytes 5adf47f9
- 00564920 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:c58:8"]]
- 00564920 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00564930 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:ee8:8"]]
+ 00564930 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 00564920 bytes 392f46f9
+ 00564930 bytes 397747f9
- 00564964 ["INT_ADD", "register:40f0:8", ["const:564964:8", "const:4:8"]]
- 00564964 ["CALL", null, ["callee:00c59510:8"]]
+ 00564974 ["INT_ADD", "register:40f0:8", ["const:564974:8", "const:4:8"]]
+ 00564974 ["CALL", null, ["callee:00c59510:8"]]
- 00564964 bytes 47d21b94
+ 00564974 bytes e7d21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bc91ca16f09e89766909908d05490d8"></a>

### [`00564af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564af4.md) → [`00564b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b04.md) FUN_00564b04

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
      "definition_site": "00564b08",
      "incomplete_value": false,
      "site": "00564b0c",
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
            "const:950:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564af8",
      "incomplete_value": false,
      "site": "00564afc",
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
            "const:6c0:8"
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
      "00564b0c",
      "DATA",
      [
        "storage",
        "00c6c6c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00564b0c",
      "DATA",
      [
        "storage",
        "00c6c950",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564af4.md#insn-00564af8)
- 新版 [`00564b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b04.md#insn-00564b08)

~~~diff
- 00564af8 ["COPY", "tmp:0:8", ["const:6c0:8"]]
- 00564af8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564af8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564af8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00564b08 ["COPY", "tmp:0:8", ["const:950:8"]]
+ 00564b08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564af8 bytes 08011b91
+ 00564b08 bytes 08412591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae45a62bda94a2359cff63a61b8f8aae"></a>

### [`00564b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b04.md) → [`00564b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md) FUN_00564b14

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
      "definition_site": "00564b24",
      "incomplete_value": false,
      "site": "00564b2c",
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
            "const:950:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564b14",
      "incomplete_value": false,
      "site": "00564b1c",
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
            "const:6c0:8"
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
      "00564b2c",
      "DATA",
      [
        "storage",
        "00c6c6c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00564b2c",
      "DATA",
      [
        "storage",
        "00c6c950",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b04.md#insn-00564b14) · [`00564b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b04.md#insn-00564b20)
- 新版 [`00564b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md#insn-00564b24) · [`00564b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b14.md#insn-00564b30)

~~~diff
- 00564b14 ["COPY", "tmp:0:8", ["const:6c0:8"]]
- 00564b14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564b14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564b14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00564b24 ["COPY", "tmp:0:8", ["const:950:8"]]
+ 00564b24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564b14 bytes 08011b91
+ 00564b24 bytes 08412591
- 00564b20 ["INT_ADD", "register:40f0:8", ["const:564b20:8", "const:4:8"]]
- 00564b20 ["CALL", null, ["callee:00c591d0:8"]]
+ 00564b30 ["INT_ADD", "register:40f0:8", ["const:564b30:8", "const:4:8"]]
+ 00564b30 ["CALL", null, ["callee:00c591d0:8"]]
- 00564b20 bytes 08d11b94
+ 00564b30 bytes a8d11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5e4ebc2fe8cace1823d50e95df68ac5"></a>

### [`00564b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b40.md) → [`00564b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md) FUN_00564b50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00562330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562330.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00562340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "00564b74",
      "incomplete_value": false,
      "site": "00564b74",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00564b64",
      "incomplete_value": false,
      "site": "00564b64",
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
            "const:710:8"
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
      "00564b74",
      "DATA",
      [
        "storage",
        "00c6c710",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00564b74",
      "DATA",
      [
        "storage",
        "00c6c9a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00564b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b40.md#insn-00564b5c) · [`00564b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b40.md#insn-00564b60)
- 新版 [`00564b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md#insn-00564b6c) · [`00564b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b50.md#insn-00564b70)

~~~diff
- 00564b5c ["COPY", "tmp:0:8", ["const:710:8"]]
- 00564b5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00564b5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00564b5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00564b6c ["COPY", "tmp:0:8", ["const:9a0:8"]]
+ 00564b6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00564b6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00564b5c bytes 08411c91
+ 00564b6c bytes 08812691
- 00564b60 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00564b60 bytes f40300aa
+ 00564b70 ["COPY", "register:40a0:8", ["register:4000:8"]]
+ 00564b70 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-474f47d64f14088be232305947e31672"></a>

### [`005650ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005650ac.md) → [`005650bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md) FUN_005650bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056513c",
      "incomplete_value": false,
      "site": "00565144",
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
            "const:cbd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056512c",
      "incomplete_value": false,
      "site": "00565134",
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
            "const:d48:8"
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
      "definition_site": "00565314",
      "incomplete_value": false,
      "site": "00565320",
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
            "const:9bb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565304",
      "incomplete_value": false,
      "site": "00565310",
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
            "const:a46:8"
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
      "0056513c",
      "PARAM",
      [
        "storage",
        "002b2d48",
        null,
        null
      ]
    ],
    [
      "00565278",
      "PARAM",
      [
        "storage",
        "002a214b",
        null,
        null
      ]
    ],
    [
      "00565314",
      "PARAM",
      [
        "storage",
        "002a7a46",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0056513c",
      "PARAM",
      [
        "storage",
        "002b2cbd",
        null,
        null
      ]
    ],
    [
      "00565278",
      "PARAM",
      [
        "storage",
        "002a20c0",
        null,
        null
      ]
    ],
    [
      "00565314",
      "PARAM",
      [
        "storage",
        "002a79bb",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005650ac.md#insn-00565124) · [`00565134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005650ac.md#insn-00565134) · [`00565310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005650ac.md#insn-00565310)
- 新版 [`00565134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-00565134) · [`00565144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-00565144) · [`00565320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005650bc.md#insn-00565320)

~~~diff
- 00565124 ["COPY", "register:0:8", ["register:4048:8"]]
- 00565124 ["INT_ADD", "register:40f0:8", ["const:565124:8", "const:4:8"]]
- 00565124 ["CALLIND", null, ["register:0:8"]]
+ 00565134 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00565134 ["INT_ADD", "register:40f0:8", ["const:565134:8", "const:4:8"]]
+ 00565134 ["CALLIND", null, ["register:0:8"]]
- 00565124 bytes 20013fd6
+ 00565134 bytes 20013fd6
- 00565134 ["INT_ADD", "register:40f0:8", ["const:565134:8", "const:4:8"]]
- 00565134 ["CALL", null, ["callee:00c592a0:8"]]
+ 00565144 ["INT_ADD", "register:40f0:8", ["const:565144:8", "const:4:8"]]
+ 00565144 ["CALL", null, ["callee:00c592a0:8"]]
- 00565134 bytes b7cf1b94
+ 00565144 bytes 57d01b94
- 00565310 ["INT_ADD", "register:40f0:8", ["const:565310:8", "const:4:8"]]
- 00565310 ["CALL", null, ["callee:00c59290:8"]]
+ 00565320 ["INT_ADD", "register:40f0:8", ["const:565320:8", "const:4:8"]]
+ 00565320 ["CALL", null, ["callee:00c59290:8"]]
- 00565310 bytes 3ccf1b94
+ 00565320 bytes dccf1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7556d81e1d6b437ed66e3e30566e3c45"></a>

### [`00565744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565744.md) → [`00565754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md) FUN_00565754

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00564b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564b34.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00564b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564b44.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056576c",
      "incomplete_value": false,
      "site": "00565770",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056575c",
      "incomplete_value": false,
      "site": "00565760",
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
            "const:710:8"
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
      "00565770",
      "DATA",
      [
        "storage",
        "00c6c710",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00565770",
      "DATA",
      [
        "storage",
        "00c6c9a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00565770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565744.md#insn-00565770) · [`0056575c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565744.md#insn-0056575c) · [`005657b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565744.md#insn-005657b8)
- 新版 [`00565780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-00565780) · [`0056576c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-0056576c) · [`005657c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565754.md#insn-005657c8)

~~~diff
- 00565770 ["INT_ADD", "register:40f0:8", ["const:565770:8", "const:4:8"]]
- 00565770 ["CALL", null, ["callee:00c55020:8"]]
+ 00565780 ["INT_ADD", "register:40f0:8", ["const:565780:8", "const:4:8"]]
+ 00565780 ["CALL", null, ["callee:00c55020:8"]]
- 00565770 bytes 88bd1b94
+ 00565780 bytes 28be1b94
- 0056575c ["COPY", "tmp:0:8", ["const:710:8"]]
- 0056575c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056575c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056575c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056576c ["COPY", "tmp:0:8", ["const:9a0:8"]]
+ 0056576c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056576c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056576c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056575c bytes 08411c91
+ 0056576c bytes 08812691
- 005657b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005657b8 ["INT_ADD", "register:40f0:8", ["const:5657b8:8", "const:4:8"]]
- 005657b8 ["CALLIND", null, ["register:0:8"]]
+ 005657c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005657c8 ["INT_ADD", "register:40f0:8", ["const:5657c8:8", "const:4:8"]]
+ 005657c8 ["CALLIND", null, ["register:0:8"]]
- 005657b8 bytes 00013fd6
+ 005657c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8d4b21025be80a66ab440d11f7ad2a1"></a>

### [`0056581c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/0056581c.md) → [`0056582c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md) _INIT_27

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00561344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561344.md) [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00561354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561354.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 52.00% / 新版 52.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 10件, `unresolved_call_alignment` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00565854",
      "incomplete_value": false,
      "site": "00565854",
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
                "const:fe0:8"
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
      "definition_site": "00565844",
      "incomplete_value": false,
      "site": "00565844",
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
                "const:d60:8"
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
      "definition_site": "00565874",
      "incomplete_value": false,
      "site": "00565874",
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
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00565864",
      "incomplete_value": false,
      "site": "00565864",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056587c",
      "incomplete_value": false,
      "site": "0056587c",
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
                "const:10:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056586c",
      "incomplete_value": false,
      "site": "0056586c",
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
                "const:d90:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:1:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00565844",
      "PARAM",
      [
        "storage",
        "00ca6d60",
        null,
        null
      ]
    ],
    [
      "0056584c",
      "PARAM",
      [
        "storage",
        "00561344",
        null,
        null
      ]
    ],
    [
      "00565850",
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
      "00565844",
      "PARAM",
      [
        "storage",
        "00ca6fe0",
        null,
        null
      ]
    ],
    [
      "0056584c",
      "PARAM",
      [
        "storage",
        "00561354",
        null,
        null
      ]
    ],
    [
      "00565850",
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

- 旧版 [`00565834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/0056581c.md#insn-00565834) · [`00565848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/0056581c.md#insn-00565848) · [`00565854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/0056581c.md#insn-00565854)
- 新版 [`00565844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-00565844) · [`00565858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-00565858) · [`00565864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/0056582c.md#insn-00565864)

~~~diff
- 00565834 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00565834 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00565834 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00565834 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00565844 ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00565844 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00565844 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00565844 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00565834 bytes 21803591
+ 00565844 bytes 21803f91
- 00565848 ["INT_ADD", "register:40f0:8", ["const:565848:8", "const:4:8"]]
- 00565848 ["CALL", null, ["callee:00c59160:8"]]
+ 00565858 ["INT_ADD", "register:40f0:8", ["const:565858:8", "const:4:8"]]
+ 00565858 ["CALL", null, ["callee:00c59160:8"]]
- 00565848 bytes a2cd1b94
+ 00565858 bytes 42ce1b94
- 00565854 ["COPY", "tmp:0:8", ["const:d90:8"]]
- 00565854 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00565854 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00565854 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00565864 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 00565864 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00565864 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00565864 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00565854 bytes 21403691
+ 00565864 bytes 21400091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3f287382a81433837dad402654ad7ec"></a>

### [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) → [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) FUN_00566f70

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md) · 呼出先 28件 [`00565c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565c7c.md) [`00568c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568c88.md) [`0056a2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a2d4.md) [`0056a370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md) [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md)
- 新版 呼出元 1件 [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) · 呼出先 28件 [`00565c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565c8c.md) [`00568c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md) [`0056a2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md) [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.79% / 新版 99.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005673dc",
      "value": [
        "leaf",
        "ram:56fa20:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005673cc",
      "value": [
        "leaf",
        "ram:56fa10:8"
      ]
    },
    "ordinal": 39,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005680d0",
      "incomplete_value": false,
      "site": "005680d4",
      "value": [
        "leaf",
        "const:5700f8:8"
      ]
    },
    "old": {
      "definition_site": "005680c0",
      "incomplete_value": false,
      "site": "005680c4",
      "value": [
        "leaf",
        "const:5700e8:8"
      ]
    },
    "ordinal": 110,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00567094",
      "READ",
      [
        "storage",
        "00ca4e94",
        null,
        "string"
      ]
    ],
    [
      "0056709c",
      "READ",
      [
        "storage",
        "00ca4e98",
        null,
        "string"
      ]
    ],
    [
      "00567240",
      "READ",
      [
        "storage",
        "00ca4e94",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00567094",
      "READ",
      [
        "storage",
        "00ca5124",
        null,
        "string"
      ]
    ],
    [
      "0056709c",
      "READ",
      [
        "storage",
        "00ca5128",
        null,
        "string"
      ]
    ],
    [
      "00567240",
      "READ",
      [
        "storage",
        "00ca5124",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005673cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md#insn-005673cc) · [`005680c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md#insn-005680c4) · [`00566f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md#insn-00566f9c)
- 新版 [`005673dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-005673dc) · [`005680d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-005680d4) · [`00566fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md#insn-00566fac)

~~~diff
- 005673cc ["INT_ADD", "register:40f0:8", ["const:5673cc:8", "const:4:8"]]
- 005673cc ["CALL", null, ["ram:56fa10:8"]]
+ 005673dc ["INT_ADD", "register:40f0:8", ["const:5673dc:8", "const:4:8"]]
+ 005673dc ["CALL", null, ["ram:56fa20:8"]]
- 005673cc bytes 91210094
+ 005673dc bytes 91210094
- 005680c4 ["INT_ADD", "register:40f0:8", ["const:5680c4:8", "const:4:8"]]
- 005680c4 ["CALL", null, ["callee:00c5b370:8"]]
+ 005680d4 ["INT_ADD", "register:40f0:8", ["const:5680d4:8", "const:4:8"]]
+ 005680d4 ["CALL", null, ["callee:00c5b370:8"]]
- 005680c4 bytes 07cc1b94
+ 005680d4 bytes a7cc1b94
- 00566f9c ["INT_ADD", "register:40f0:8", ["const:566f9c:8", "const:4:8"]]
- 00566f9c ["CALL", null, ["callee:0056d650:8"]]
+ 00566fac ["INT_ADD", "register:40f0:8", ["const:566fac:8", "const:4:8"]]
+ 00566fac ["CALL", null, ["callee:0056d650:8"]]
- 00566f9c bytes a9190094
+ 00566fac bytes a9190094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f693b402739610cdf3924371a40519d"></a>

### [`0056aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md) → [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) FUN_0056aed8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b28c.md) · 呼出先 11件 [`0056b2cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b2cc.md) [`0056b33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b33c.md) [`0056b654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b654.md) [`00571198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571198.md) [`005711a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md)
- 新版 呼出元 1件 [`0043b29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b29c.md) · 呼出先 11件 [`0056b2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md) [`0056b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md) [`0056b664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md) [`005711a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711a8.md) [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 82.63% / 新版 82.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 3件, `call_argument_candidate` 12件, `call_target` 4件, `store_condition` 5件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `store_destination` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056b020",
      "incomplete_value": false,
      "site": "0056b02c",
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
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b010",
      "incomplete_value": false,
      "site": "0056b01c",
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
            "const:8d8:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056b09c",
      "incomplete_value": false,
      "site": "0056b09c",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b08c",
      "incomplete_value": false,
      "site": "0056b08c",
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
            "const:df8:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0056b150",
      "incomplete_value": false,
      "site": "0056b150",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b140",
      "incomplete_value": false,
      "site": "0056b140",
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
            "const:df8:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0056af08",
      "READ",
      [
        "storage",
        "00ca6e08",
        null,
        "undefined8"
      ]
    ],
    [
      "0056af20",
      "PARAM",
      [
        "storage",
        "00ca6e08",
        null,
        "undefined8"
      ]
    ],
    [
      "0056af44",
      "READ",
      [
        "storage",
        "00ca6e08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0056af08",
      "READ",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ],
    [
      "0056af20",
      "PARAM",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ],
    [
      "0056af44",
      "READ",
      [
        "storage",
        "00ca7088",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056aeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md#insn-0056aeec) · [`0056af0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md#insn-0056af0c) · [`0056af2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md#insn-0056af2c)
- 新版 [`0056aefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056aefc) · [`0056af1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056af1c) · [`0056af3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md#insn-0056af3c)

~~~diff
- 0056aeec ["COPY", "register:4098:8", ["const:ca6000:8"]]
+ 0056aefc ["COPY", "register:4098:8", ["const:ca7000:8"]]
- 0056aeec bytes f3390090
+ 0056aefc bytes f33900b0
- 0056af0c ["COPY", "register:4000:8", ["const:ca6000:8"]]
+ 0056af1c ["COPY", "register:4000:8", ["const:ca7000:8"]]
- 0056af0c bytes e0390090
+ 0056af1c bytes e03900b0
- 0056af2c ["INT_ADD", "register:40f0:8", ["const:56af2c:8", "const:4:8"]]
- 0056af2c ["CALL", null, ["callee:00c5b3e0:8"]]
+ 0056af3c ["INT_ADD", "register:40f0:8", ["const:56af3c:8", "const:4:8"]]
+ 0056af3c ["CALL", null, ["callee:00c5b3e0:8"]]
- 0056af2c bytes 89c01b94
+ 0056af3c bytes 29c11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69c79d55ba8d11d5e6f82c37bcb8a384"></a>

### [`0056b59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b59c.md) → [`0056b5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md) FUN_0056b5ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047c/0047c140.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0047c150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c150.md) · 呼出先 0件 

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 86.05% / 新版 86.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0056b5c8",
      "incomplete_value": true,
      "site": "0056b5cc",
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
      "definition_site": "0056b5b8",
      "incomplete_value": true,
      "site": "0056b5bc",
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
      "0056b5c4",
      "READ",
      [
        "storage",
        "00ca6dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b5c4",
      "READ",
      [
        "storage",
        "00ca6de0",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b610",
      "READ",
      [
        "storage",
        "00ca6df0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0056b5c4",
      "READ",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b5c4",
      "READ",
      [
        "storage",
        "00ca7060",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b610",
      "READ",
      [
        "storage",
        "00ca7070",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056b5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b59c.md#insn-0056b5ac) · [`0056b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b59c.md#insn-0056b5b0) · [`0056b5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b59c.md#insn-0056b5e4)
- 新版 [`0056b5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5bc) · [`0056b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5c0) · [`0056b5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b5ac.md#insn-0056b5f4)

~~~diff
- 0056b5ac ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 0056b5bc ["COPY", "register:4040:8", ["const:ca7000:8"]]
- 0056b5ac bytes c83900f0
+ 0056b5bc bytes e8390090
- 0056b5b0 ["COPY", "tmp:0:8", ["const:dd8:8"]]
- 0056b5b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0056b5b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0056b5b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056b5c0 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 0056b5c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056b5c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056b5c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0056b5b0 bytes 08613791
+ 0056b5c0 bytes 08610191
- 0056b5e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b5e4 ["INT_ADD", "register:40f0:8", ["const:56b5e4:8", "const:4:8"]]
- 0056b5e4 ["CALLIND", null, ["register:0:8"]]
+ 0056b5f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056b5f4 ["INT_ADD", "register:40f0:8", ["const:56b5f4:8", "const:4:8"]]
+ 0056b5f4 ["CALLIND", null, ["register:0:8"]]
- 0056b5e4 bytes 00013fd6
+ 0056b5f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6deb07b01d9ea8bbe5ee3ae05afd8e17"></a>

### [`0056b654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b654.md) → [`0056b664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md) FUN_0056b664

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0056aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md) · 呼出先 3件 [`0056b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b974.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b160.md)
- 新版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 3件 [`0056b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b984.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3f0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 89.44% / 新版 89.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 6件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056b6a0",
      "incomplete_value": false,
      "site": "0056b6a4",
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
            "const:a20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b690",
      "incomplete_value": false,
      "site": "0056b694",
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
            "const:790:8"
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
      "definition_site": "0056b6d0",
      "incomplete_value": true,
      "site": "0056b758",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056b6c0",
      "incomplete_value": true,
      "site": "0056b748",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
                "const:e18:8"
              ]
            ]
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
      "definition_site": "0056b794",
      "incomplete_value": true,
      "site": "0056b794",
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
      "definition_site": "0056b784",
      "incomplete_value": true,
      "site": "0056b784",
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
      "0056b6a4",
      "DATA",
      [
        "storage",
        "00c6c790",
        null,
        "undefined *"
      ]
    ],
    [
      "0056b6d0",
      "READ",
      [
        "storage",
        "00ca6e18",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b74c",
      "READ",
      [
        "storage",
        "00c9c340",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0056b6a4",
      "DATA",
      [
        "storage",
        "00c6ca20",
        null,
        "undefined *"
      ]
    ],
    [
      "0056b6d0",
      "READ",
      [
        "storage",
        "00ca7098",
        null,
        "undefined8"
      ]
    ],
    [
      "0056b74c",
      "READ",
      [
        "storage",
        "00c9c5d0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056b79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b654.md#insn-0056b79c) · [`0056b7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b654.md#insn-0056b7dc) · [`0056b82c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b654.md#insn-0056b82c)
- 新版 [`0056b7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b7ac) · [`0056b7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b7ec) · [`0056b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b664.md#insn-0056b83c)

~~~diff
- 0056b79c ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 0056b7ac ["COPY", "register:4040:8", ["const:ca7000:8"]]
- 0056b79c bytes c83900f0
+ 0056b7ac bytes e8390090
- 0056b7dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b7dc ["INT_ADD", "register:40f0:8", ["const:56b7dc:8", "const:4:8"]]
- 0056b7dc ["CALLIND", null, ["register:0:8"]]
+ 0056b7ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056b7ec ["INT_ADD", "register:40f0:8", ["const:56b7ec:8", "const:4:8"]]
+ 0056b7ec ["CALLIND", null, ["register:0:8"]]
- 0056b7dc bytes 00013fd6
+ 0056b7ec bytes 00013fd6
- 0056b82c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b82c ["INT_ADD", "register:40f0:8", ["const:56b82c:8", "const:4:8"]]
- 0056b82c ["CALLIND", null, ["register:0:8"]]
+ 0056b83c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056b83c ["INT_ADD", "register:40f0:8", ["const:56b83c:8", "const:4:8"]]
+ 0056b83c ["CALLIND", null, ["register:0:8"]]
- 0056b82c bytes 00013fd6
+ 0056b83c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-619935a7974c370084c83d65511895c9"></a>

### [`0056bafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bafc.md) → [`0056bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md) FUN_0056bb0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00571198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571198.md) · 呼出先 8件 [`005658e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 1件 [`005711a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711a8.md) · 呼出先 8件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 96.70% / 新版 96.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056bb24",
      "incomplete_value": false,
      "site": "0056bb28",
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
            "const:a20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056bb14",
      "incomplete_value": false,
      "site": "0056bb18",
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
            "const:790:8"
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
      "definition_site": "0056bb78",
      "incomplete_value": false,
      "site": "0056bb78",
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
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056bb68",
      "incomplete_value": false,
      "site": "0056bb68",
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
            "const:e20:8"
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
      "0056bb28",
      "DATA",
      [
        "storage",
        "00c6c790",
        null,
        "undefined *"
      ]
    ],
    [
      "0056bb70",
      "READ",
      [
        "storage",
        "00ca6e20",
        null,
        "undefined4"
      ]
    ],
    [
      "0056bb78",
      "WRITE",
      [
        "storage",
        "00ca6e20",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0056bb28",
      "DATA",
      [
        "storage",
        "00c6ca20",
        null,
        "undefined *"
      ]
    ],
    [
      "0056bb70",
      "READ",
      [
        "storage",
        "00ca70a0",
        null,
        "undefined4"
      ]
    ],
    [
      "0056bb78",
      "WRITE",
      [
        "storage",
        "00ca70a0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bafc.md#insn-0056bb58) · [`0056bb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bafc.md#insn-0056bb68) · [`0056bb14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bafc.md#insn-0056bb14)
- 新版 [`0056bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb68) · [`0056bb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb78) · [`0056bb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md#insn-0056bb24)

~~~diff
- 0056bb58 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056bb58 ["INT_ADD", "register:40f0:8", ["const:56bb58:8", "const:4:8"]]
- 0056bb58 ["CALLIND", null, ["register:0:8"]]
+ 0056bb68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056bb68 ["INT_ADD", "register:40f0:8", ["const:56bb68:8", "const:4:8"]]
+ 0056bb68 ["CALLIND", null, ["register:0:8"]]
- 0056bb58 bytes 00013fd6
+ 0056bb68 bytes 00013fd6
- 0056bb68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
- 0056bb68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 0056bb78 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a0:8"]]
+ 0056bb78 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 0056bb68 bytes 09210eb9
+ 0056bb78 bytes 09a100b9
- 0056bb14 ["COPY", "tmp:0:8", ["const:790:8"]]
- 0056bb14 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0056bb14 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0056bb14 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0056bb24 ["COPY", "tmp:0:8", ["const:a20:8"]]
+ 0056bb24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0056bb24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0056bb24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0056bb14 bytes 29411e91
+ 0056bb24 bytes 29812891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bed6ee9a3b54241ec71ca9ef82ca4bb"></a>

### [`0056c85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c85c.md) → [`0056c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md) FUN_0056c86c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0056ca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ca9c.md) [`0056caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056caa0.md) · 呼出先 8件 [`0056c054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c054.md) [`00c54880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54880.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`0056caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056caac.md) [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) · 呼出先 8件 [`0056c064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md) [`00c54b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b10.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.08% / 新版 92.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056c9dc",
      "incomplete_value": false,
      "site": "0056c9dc",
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
            "const:bd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056c9cc",
      "incomplete_value": false,
      "site": "0056c9cc",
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
            "const:940:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0056c8a8",
      "incomplete_value": true,
      "site": "0056c8ac",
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
      "definition_site": "0056c898",
      "incomplete_value": true,
      "site": "0056c89c",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0056c910",
      "incomplete_value": false,
      "site": "0056c91c",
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
            "const:ba8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0056c900",
      "incomplete_value": false,
      "site": "0056c90c",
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
            "const:918:8"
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
      "0056c8a4",
      "READ",
      [
        "storage",
        "00ca6dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "0056c8a4",
      "READ",
      [
        "storage",
        "00ca6de0",
        null,
        "undefined8"
      ]
    ],
    [
      "0056c910",
      "PARAM",
      [
        "storage",
        "00c6c918",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0056c8a4",
      "READ",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "0056c8a4",
      "READ",
      [
        "storage",
        "00ca7060",
        null,
        "undefined8"
      ]
    ],
    [
      "0056c910",
      "PARAM",
      [
        "storage",
        "00c6cba8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0056c88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c85c.md#insn-0056c88c) · [`0056c90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c85c.md#insn-0056c90c) · [`0056c9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c85c.md#insn-0056c9bc)
- 新版 [`0056c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c89c) · [`0056c91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c91c) · [`0056c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md#insn-0056c9cc)

~~~diff
- 0056c88c ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 0056c89c ["COPY", "register:4040:8", ["const:ca7000:8"]]
- 0056c88c bytes c83900d0
+ 0056c89c bytes c83900f0
- 0056c90c ["INT_ADD", "register:40f0:8", ["const:56c90c:8", "const:4:8"]]
- 0056c90c ["CALL", null, ["callee:00c59940:8"]]
+ 0056c91c ["INT_ADD", "register:40f0:8", ["const:56c91c:8", "const:4:8"]]
+ 0056c91c ["CALL", null, ["callee:00c59940:8"]]
- 0056c90c bytes 69b31b94
+ 0056c91c bytes 09b41b94
- 0056c9bc ["INT_ADD", "register:40f0:8", ["const:56c9bc:8", "const:4:8"]]
- 0056c9bc ["CALL", null, ["callee:00c591c0:8"]]
+ 0056c9cc ["INT_ADD", "register:40f0:8", ["const:56c9cc:8", "const:4:8"]]
+ 0056c9cc ["CALL", null, ["callee:00c591c0:8"]]
- 0056c9bc bytes 5db11b94
+ 0056c9cc bytes fdb11b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1c14b3245c9669989d782704d2d70a9"></a>

### [`00571158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571158.md) → [`00571168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571168.md) FUN_00571168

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
      "definition_site": "0057116c",
      "incomplete_value": false,
      "site": "00571170",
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
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057115c",
      "incomplete_value": false,
      "site": "00571160",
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
            "const:8d8:8"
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
      "00571170",
      "DATA",
      [
        "storage",
        "00c6c8d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00571170",
      "DATA",
      [
        "storage",
        "00c6cb68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057115c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571158.md#insn-0057115c)
- 新版 [`0057116c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571168.md#insn-0057116c)

~~~diff
- 0057115c ["COPY", "tmp:0:8", ["const:8d8:8"]]
- 0057115c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057115c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057115c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057116c ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 0057116c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057116c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057116c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057115c bytes 08612391
+ 0057116c bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a924f98ae075cde5cbcda8a3a501be3"></a>

### [`00571168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571168.md) → [`00571178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md) FUN_00571178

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
      "definition_site": "00571188",
      "incomplete_value": false,
      "site": "00571190",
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
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571178",
      "incomplete_value": false,
      "site": "00571180",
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
            "const:8d8:8"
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
      "00571190",
      "DATA",
      [
        "storage",
        "00c6c8d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00571190",
      "DATA",
      [
        "storage",
        "00c6cb68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571168.md#insn-00571178) · [`00571184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571168.md#insn-00571184)
- 新版 [`00571188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md#insn-00571188) · [`00571194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571178.md#insn-00571194)

~~~diff
- 00571178 ["COPY", "tmp:0:8", ["const:8d8:8"]]
- 00571178 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00571178 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00571178 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00571188 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00571188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00571188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00571188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00571178 bytes 08612391
+ 00571188 bytes 08a12d91
- 00571184 ["INT_ADD", "register:40f0:8", ["const:571184:8", "const:4:8"]]
- 00571184 ["CALL", null, ["callee:00c591d0:8"]]
+ 00571194 ["INT_ADD", "register:40f0:8", ["const:571194:8", "const:4:8"]]
+ 00571194 ["CALL", null, ["callee:00c591d0:8"]]
- 00571184 bytes 6f9f1b94
+ 00571194 bytes 0fa01b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b89deeb0edb950e8521c9ffec2eb480"></a>

### [`00571300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571300.md) → [`00571310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md) FUN_00571310

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005711a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0057131c",
      "incomplete_value": true,
      "site": "00571320",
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
            "const:fc7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057130c",
      "incomplete_value": true,
      "site": "00571310",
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
      "0057131c",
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
      "0057131c",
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

- 旧版 [`00571310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571300.md#insn-00571310) · [`00571308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571300.md#insn-00571308) · [`0057130c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571300.md#insn-0057130c)
- 新版 [`00571320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-00571320) · [`00571318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-00571318) · [`0057131c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md#insn-0057131c)

~~~diff
- 00571310 ["INT_ADD", "register:40f0:8", ["const:571310:8", "const:4:8"]]
- 00571310 ["CALL", null, ["callee:0043bae8:8"]]
+ 00571320 ["INT_ADD", "register:40f0:8", ["const:571320:8", "const:4:8"]]
+ 00571320 ["CALL", null, ["callee:0043bae8:8"]]
- 00571310 bytes f229fb97
+ 00571320 bytes f229fb97
- 00571308 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 00571318 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00571308 bytes 20eafff0
+ 00571318 bytes 20eaffd0
- 0057130c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0057130c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0057130c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0057130c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0057131c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0057131c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0057131c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0057131c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0057130c bytes 006c0191
+ 0057131c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af4f166eb119050319ece12294b721e9"></a>

### [`00571314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571314.md) → [`00571324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md) FUN_00571324

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)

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
      "definition_site": "0057133c",
      "incomplete_value": false,
      "site": "00571340",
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
            "const:bd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057132c",
      "incomplete_value": false,
      "site": "00571330",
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
            "const:940:8"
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
      "00571340",
      "DATA",
      [
        "storage",
        "00c6c940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00571340",
      "DATA",
      [
        "storage",
        "00c6cbd0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571314.md#insn-00571340) · [`0057132c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571314.md#insn-0057132c) · [`00571354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571314.md#insn-00571354)
- 新版 [`00571350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-00571350) · [`0057133c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-0057133c) · [`00571364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571324.md#insn-00571364)

~~~diff
- 00571340 ["INT_ADD", "register:40f0:8", ["const:571340:8", "const:4:8"]]
- 00571340 ["CALL", null, ["callee:00c55020:8"]]
+ 00571350 ["INT_ADD", "register:40f0:8", ["const:571350:8", "const:4:8"]]
+ 00571350 ["CALL", null, ["callee:00c55020:8"]]
- 00571340 bytes 948e1b94
+ 00571350 bytes 348f1b94
- 0057132c ["COPY", "tmp:0:8", ["const:940:8"]]
- 0057132c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057132c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057132c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057133c ["COPY", "tmp:0:8", ["const:bd0:8"]]
+ 0057133c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057133c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057133c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057132c bytes 08012591
+ 0057133c bytes 08412f91
- 00571354 ["COPY", "register:0:8", ["register:4040:8"]]
- 00571354 ["INT_ADD", "register:40f0:8", ["const:571354:8", "const:4:8"]]
- 00571354 ["CALLIND", null, ["register:0:8"]]
+ 00571364 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00571364 ["INT_ADD", "register:40f0:8", ["const:571364:8", "const:4:8"]]
+ 00571364 ["CALLIND", null, ["register:0:8"]]
- 00571354 bytes 00013fd6
+ 00571364 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c21eda1316c5053ed97c4fc5e8fa8926"></a>

### [`00571370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571370.md) → [`00571380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md) FUN_00571380

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00571398",
      "incomplete_value": false,
      "site": "0057139c",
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
            "const:bd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571388",
      "incomplete_value": false,
      "site": "0057138c",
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
            "const:940:8"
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
      "0057139c",
      "DATA",
      [
        "storage",
        "00c6c940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057139c",
      "DATA",
      [
        "storage",
        "00c6cbd0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057139c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571370.md#insn-0057139c) · [`00571388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571370.md#insn-00571388) · [`005713b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571370.md#insn-005713b0)
- 新版 [`005713ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-005713ac) · [`00571398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-00571398) · [`005713c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571380.md#insn-005713c0)

~~~diff
- 0057139c ["INT_ADD", "register:40f0:8", ["const:57139c:8", "const:4:8"]]
- 0057139c ["CALL", null, ["callee:00c55020:8"]]
+ 005713ac ["INT_ADD", "register:40f0:8", ["const:5713ac:8", "const:4:8"]]
+ 005713ac ["CALL", null, ["callee:00c55020:8"]]
- 0057139c bytes 7d8e1b94
+ 005713ac bytes 1d8f1b94
- 00571388 ["COPY", "tmp:0:8", ["const:940:8"]]
- 00571388 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00571388 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00571388 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00571398 ["COPY", "tmp:0:8", ["const:bd0:8"]]
+ 00571398 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00571398 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00571398 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00571388 bytes 08012591
+ 00571398 bytes 08412f91
- 005713b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005713b0 ["INT_ADD", "register:40f0:8", ["const:5713b0:8", "const:4:8"]]
- 005713b0 ["CALLIND", null, ["register:0:8"]]
+ 005713c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005713c0 ["INT_ADD", "register:40f0:8", ["const:5713c0:8", "const:4:8"]]
+ 005713c0 ["CALLIND", null, ["register:0:8"]]
- 005713b0 bytes 00013fd6
+ 005713c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83ac4fd10ea8830ad6e176c6d095ffc0"></a>

### [`00571454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571454.md) → [`00571464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md) FUN_00571464

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)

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
      "definition_site": "0057147c",
      "incomplete_value": false,
      "site": "00571480",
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
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057146c",
      "incomplete_value": false,
      "site": "00571470",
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
            "const:990:8"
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
      "00571480",
      "DATA",
      [
        "storage",
        "00c6c990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00571480",
      "DATA",
      [
        "storage",
        "00c6cc20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00571480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571454.md#insn-00571480) · [`0057146c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571454.md#insn-0057146c) · [`00571494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571454.md#insn-00571494)
- 新版 [`00571490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-00571490) · [`0057147c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-0057147c) · [`005714a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571464.md#insn-005714a4)

~~~diff
- 00571480 ["INT_ADD", "register:40f0:8", ["const:571480:8", "const:4:8"]]
- 00571480 ["CALL", null, ["callee:00c55020:8"]]
+ 00571490 ["INT_ADD", "register:40f0:8", ["const:571490:8", "const:4:8"]]
+ 00571490 ["CALL", null, ["callee:00c55020:8"]]
- 00571480 bytes 448e1b94
+ 00571490 bytes e48e1b94
- 0057146c ["COPY", "tmp:0:8", ["const:990:8"]]
- 0057146c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057146c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057146c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057147c ["COPY", "tmp:0:8", ["const:c20:8"]]
+ 0057147c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057147c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057147c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057146c bytes 08412691
+ 0057147c bytes 08813091
- 00571494 ["COPY", "register:0:8", ["register:4040:8"]]
- 00571494 ["INT_ADD", "register:40f0:8", ["const:571494:8", "const:4:8"]]
- 00571494 ["CALLIND", null, ["register:0:8"]]
+ 005714a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005714a4 ["INT_ADD", "register:40f0:8", ["const:5714a4:8", "const:4:8"]]
+ 005714a4 ["CALLIND", null, ["register:0:8"]]
- 00571494 bytes 00013fd6
+ 005714a4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f19760dc38c91727b595e7be682759c8"></a>

### [`005714b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005714b0.md) → [`005714c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md) FUN_005714c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005714d8",
      "incomplete_value": false,
      "site": "005714dc",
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
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005714c8",
      "incomplete_value": false,
      "site": "005714cc",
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
            "const:990:8"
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
      "005714dc",
      "DATA",
      [
        "storage",
        "00c6c990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005714dc",
      "DATA",
      [
        "storage",
        "00c6cc20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005714dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005714b0.md#insn-005714dc) · [`005714c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005714b0.md#insn-005714c8) · [`005714f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005714b0.md#insn-005714f0)
- 新版 [`005714ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-005714ec) · [`005714d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-005714d8) · [`00571500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005714c0.md#insn-00571500)

~~~diff
- 005714dc ["INT_ADD", "register:40f0:8", ["const:5714dc:8", "const:4:8"]]
- 005714dc ["CALL", null, ["callee:00c55020:8"]]
+ 005714ec ["INT_ADD", "register:40f0:8", ["const:5714ec:8", "const:4:8"]]
+ 005714ec ["CALL", null, ["callee:00c55020:8"]]
- 005714dc bytes 2d8e1b94
+ 005714ec bytes cd8e1b94
- 005714c8 ["COPY", "tmp:0:8", ["const:990:8"]]
- 005714c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005714c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005714c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005714d8 ["COPY", "tmp:0:8", ["const:c20:8"]]
+ 005714d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005714d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005714d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005714c8 bytes 08412691
+ 005714d8 bytes 08813091
- 005714f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005714f0 ["INT_ADD", "register:40f0:8", ["const:5714f0:8", "const:4:8"]]
- 005714f0 ["CALLIND", null, ["register:0:8"]]
+ 00571500 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00571500 ["INT_ADD", "register:40f0:8", ["const:571500:8", "const:4:8"]]
+ 00571500 ["CALLIND", null, ["register:0:8"]]
- 005714f0 bytes 00013fd6
+ 00571500 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d25399dbb5e5614f187ab351aa5df50"></a>

### [`00571594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571594.md) → [`005715a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715a4.md) FUN_005715a4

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
      "definition_site": "005715a8",
      "incomplete_value": false,
      "site": "005715ac",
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
      "definition_site": "00571598",
      "incomplete_value": false,
      "site": "0057159c",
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
      "005715ac",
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
      "005715ac",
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

- 旧版 [`00571598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571594.md#insn-00571598)
- 新版 [`005715a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715a4.md#insn-005715a8)

~~~diff
- 00571598 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 00571598 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00571598 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00571598 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005715a8 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 005715a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005715a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005715a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00571598 bytes 08812791
+ 005715a8 bytes 08c13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58833a6a23f123b9ebadb113e76f3f1b"></a>

### [`005715a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715a4.md) → [`005715b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md) FUN_005715b4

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
      "definition_site": "005715c4",
      "incomplete_value": false,
      "site": "005715cc",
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
      "definition_site": "005715b4",
      "incomplete_value": false,
      "site": "005715bc",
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
      "005715cc",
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
      "005715cc",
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

- 旧版 [`005715b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715a4.md#insn-005715b4) · [`005715c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715a4.md#insn-005715c0)
- 新版 [`005715c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md#insn-005715c4) · [`005715d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715b4.md#insn-005715d0)

~~~diff
- 005715b4 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 005715b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005715b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005715b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005715c4 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 005715c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005715c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005715c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005715b4 bytes 08812791
+ 005715c4 bytes 08c13191
- 005715c0 ["INT_ADD", "register:40f0:8", ["const:5715c0:8", "const:4:8"]]
- 005715c0 ["CALL", null, ["callee:00c591d0:8"]]
+ 005715d0 ["INT_ADD", "register:40f0:8", ["const:5715d0:8", "const:4:8"]]
+ 005715d0 ["CALL", null, ["callee:00c591d0:8"]]
- 005715c0 bytes 609e1b94
+ 005715d0 bytes 009f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e82b2f03a11e9978cb6f0f7db605d066"></a>

### [`005715e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715e4.md) → [`005715f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md) _INIT_28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 2件 [`0056ae30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ae30.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0056ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 56.52% / 新版 56.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00571620",
      "incomplete_value": false,
      "site": "00571620",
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
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571610",
      "incomplete_value": false,
      "site": "00571610",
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
            "const:dd8:8"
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
      "definition_site": "00571620",
      "incomplete_value": false,
      "site": "00571620",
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
                "const:58:8"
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
      "definition_site": "00571610",
      "incomplete_value": false,
      "site": "00571610",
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
                "const:dd8:8"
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
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00571624",
      "incomplete_value": false,
      "site": "00571624",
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
                "const:58:8"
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
      "definition_site": "00571614",
      "incomplete_value": false,
      "site": "00571614",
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
                "const:dd8:8"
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
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00571614",
      "PARAM",
      [
        "storage",
        "00ca6dd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00571618",
      "PARAM",
      [
        "storage",
        "0056ae30",
        null,
        null
      ]
    ],
    [
      "0057161c",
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
      "00571614",
      "PARAM",
      [
        "storage",
        "00ca7058",
        null,
        "undefined8"
      ]
    ],
    [
      "00571618",
      "PARAM",
      [
        "storage",
        "0056ae40",
        null,
        null
      ]
    ],
    [
      "0057161c",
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

- 旧版 [`00571604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715e4.md#insn-00571604) · [`00571618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715e4.md#insn-00571618)
- 新版 [`00571614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571614) · [`00571610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571610) · [`00571628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md#insn-00571628)

~~~diff
- 00571604 ["COPY", "tmp:0:8", ["const:dd8:8"]]
- 00571604 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00571604 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00571604 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00571614 ["COPY", "tmp:0:8", ["const:58:8"]]
+ 00571614 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00571614 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00571614 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00571604 bytes 21603791
+ 00571614 bytes 21600191
+ 00571610 ["COPY", "register:4008:8", ["const:ca7000:8"]]
+ 00571610 bytes a13900d0
- 00571618 ["INT_ADD", "register:40f0:8", ["const:571618:8", "const:4:8"]]
- 00571618 ["CALL", null, ["callee:00c59160:8"]]
+ 00571628 ["INT_ADD", "register:40f0:8", ["const:571628:8", "const:4:8"]]
+ 00571628 ["CALL", null, ["callee:00c59160:8"]]
- 00571618 bytes 2e9e1b94
+ 00571628 bytes ce9e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7080469c24a11c95692e191339e21d2c"></a>

### [`00571640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md) → [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) FUN_00571650

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00573ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00573/00573ec0.md) [`005741e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md) [`00574440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md) · 呼出先 10件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`00574bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574bbc.md) [`0059728c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059728c.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md)
- 新版 呼出元 3件 [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 10件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00574bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md) [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.37% / 新版 95.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005716d8",
      "incomplete_value": true,
      "site": "005716d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:290:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005716c8",
      "incomplete_value": true,
      "site": "005716c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:31b:8"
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
      "definition_site": "00571740",
      "incomplete_value": true,
      "site": "00571740",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cc1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00571730",
      "incomplete_value": true,
      "site": "00571730",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d4c:8"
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
      "definition_site": "0057180c",
      "incomplete_value": true,
      "site": "0057180c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dda:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005717fc",
      "incomplete_value": true,
      "site": "005717fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e65:8"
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
      "005716c8",
      "READ",
      [
        "storage",
        "002a331b",
        null,
        "string"
      ]
    ],
    [
      "00571728",
      "READ",
      [
        "storage",
        "002b2d4c",
        null,
        "string"
      ]
    ],
    [
      "005717fc",
      "READ",
      [
        "storage",
        "002b1e65",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005716c8",
      "READ",
      [
        "storage",
        "002a3290",
        null,
        "string"
      ]
    ],
    [
      "00571728",
      "READ",
      [
        "storage",
        "002b2cc1",
        null,
        "string"
      ]
    ],
    [
      "005717fc",
      "READ",
      [
        "storage",
        "002b1dda",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005716d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md#insn-005716d8) · [`00571740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md#insn-00571740) · [`00571810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md#insn-00571810)
- 新版 [`005716e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-005716e8) · [`00571750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-00571750) · [`00571820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md#insn-00571820)

~~~diff
- 005716d8 ["INT_ADD", "register:40f0:8", ["const:5716d8:8", "const:4:8"]]
- 005716d8 ["CALL", null, ["callee:004413fc:8"]]
+ 005716e8 ["INT_ADD", "register:40f0:8", ["const:5716e8:8", "const:4:8"]]
+ 005716e8 ["CALL", null, ["callee:004413fc:8"]]
- 005716d8 bytes 453ffb97
+ 005716e8 bytes 453ffb97
- 00571740 ["INT_ADD", "register:40f0:8", ["const:571740:8", "const:4:8"]]
- 00571740 ["CALL", null, ["callee:004413fc:8"]]
+ 00571750 ["INT_ADD", "register:40f0:8", ["const:571750:8", "const:4:8"]]
+ 00571750 ["CALL", null, ["callee:004413fc:8"]]
- 00571740 bytes 2b3ffb97
+ 00571750 bytes 2b3ffb97
- 00571810 ["INT_ADD", "register:40f0:8", ["const:571810:8", "const:4:8"]]
- 00571810 ["CALL", null, ["callee:004413fc:8"]]
+ 00571820 ["INT_ADD", "register:40f0:8", ["const:571820:8", "const:4:8"]]
+ 00571820 ["CALL", null, ["callee:004413fc:8"]]
- 00571810 bytes f73efb97
+ 00571820 bytes f73efb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b8188968b001f88678e452e49a9d0ca"></a>

### [`00572178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md) → [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) FUN_00572188

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550cf4.md) · 呼出先 15件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`00550d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d04.md) · 呼出先 15件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.24% / 新版 93.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572200",
      "incomplete_value": true,
      "site": "00572214",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:714:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005721f0",
      "incomplete_value": true,
      "site": "00572204",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:7b7:8"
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
      "definition_site": "00572200",
      "incomplete_value": true,
      "site": "00572214",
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
      "definition_site": "005721f0",
      "incomplete_value": true,
      "site": "00572204",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572218",
      "incomplete_value": true,
      "site": "00572218",
      "value": [
        "LOAD",
        "8",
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
                "const:1f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572208",
      "incomplete_value": true,
      "site": "00572208",
      "value": [
        "LOAD",
        "8",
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
                "const:1f:8"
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
      "00572200",
      "READ",
      [
        "storage",
        "002bc7b7",
        null,
        "string"
      ]
    ],
    [
      "00572200",
      "READ",
      [
        "storage",
        "002bc7c7",
        null,
        "string"
      ]
    ],
    [
      "00572208",
      "READ",
      [
        "storage",
        "002bc7d6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00572200",
      "READ",
      [
        "storage",
        "002bc714",
        null,
        "string"
      ]
    ],
    [
      "00572200",
      "READ",
      [
        "storage",
        "002bc724",
        null,
        "string"
      ]
    ],
    [
      "00572208",
      "READ",
      [
        "storage",
        "002bc733",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005721ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md#insn-005721ac) · [`005721b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md#insn-005721b4) · [`005721e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md#insn-005721e0)
- 新版 [`005721bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721bc) · [`005721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721c4) · [`005721f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md#insn-005721f0)

~~~diff
- 005721ac ["INT_ADD", "register:40f0:8", ["const:5721ac:8", "const:4:8"]]
- 005721ac ["CALL", null, ["callee:005891dc:8"]]
+ 005721bc ["INT_ADD", "register:40f0:8", ["const:5721bc:8", "const:4:8"]]
+ 005721bc ["CALL", null, ["callee:005891dc:8"]]
- 005721ac bytes 085c0094
+ 005721bc bytes 085c0094
- 005721b4 ["INT_ADD", "register:40f0:8", ["const:5721b4:8", "const:4:8"]]
- 005721b4 ["CALL", null, ["callee:005894cc:8"]]
+ 005721c4 ["INT_ADD", "register:40f0:8", ["const:5721c4:8", "const:4:8"]]
+ 005721c4 ["CALL", null, ["callee:005894cc:8"]]
- 005721b4 bytes c25c0094
+ 005721c4 bytes c25c0094
- 005721e0 ["INT_ADD", "register:40f0:8", ["const:5721e0:8", "const:4:8"]]
- 005721e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005721f0 ["INT_ADD", "register:40f0:8", ["const:5721f0:8", "const:4:8"]]
+ 005721f0 ["CALL", null, ["callee:00c591c0:8"]]
- 005721e0 bytes 549b1b94
+ 005721f0 bytes f49b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-701b343992cfe7d6d9f64c0cffd4ebb2"></a>

### [`00572458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md) → [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) FUN_00572468

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550cf8.md) · 呼出先 11件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d08.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.05% / 新版 94.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005724cc",
      "incomplete_value": true,
      "site": "005724dc",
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
                "const:df:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005724bc",
      "incomplete_value": true,
      "site": "005724cc",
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
                "const:16a:8"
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
      "definition_site": "005724e0",
      "incomplete_value": true,
      "site": "005724e0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005724d0",
      "incomplete_value": true,
      "site": "005724d0",
      "value": [
        "LOAD",
        "8",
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
      "005724cc",
      "READ",
      [
        "storage",
        "002a216a",
        null,
        "string"
      ]
    ],
    [
      "005724d4",
      "READ",
      [
        "storage",
        "002a2178",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005724cc",
      "READ",
      [
        "storage",
        "002a20df",
        null,
        "string"
      ]
    ],
    [
      "005724d4",
      "READ",
      [
        "storage",
        "002a20ed",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005724e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md#insn-005724e0) · [`00572484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md#insn-00572484) · [`0057248c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md#insn-0057248c)
- 新版 [`005724f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-005724f0) · [`00572494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-00572494) · [`0057249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md#insn-0057249c)

~~~diff
- 005724e0 ["INT_ADD", "register:40f0:8", ["const:5724e0:8", "const:4:8"]]
- 005724e0 ["CALL", null, ["callee:00589690:8"]]
+ 005724f0 ["INT_ADD", "register:40f0:8", ["const:5724f0:8", "const:4:8"]]
+ 005724f0 ["CALL", null, ["callee:00589690:8"]]
- 005724e0 bytes 685c0094
+ 005724f0 bytes 685c0094
- 00572484 ["INT_ADD", "register:40f0:8", ["const:572484:8", "const:4:8"]]
- 00572484 ["CALL", null, ["callee:005891dc:8"]]
+ 00572494 ["INT_ADD", "register:40f0:8", ["const:572494:8", "const:4:8"]]
+ 00572494 ["CALL", null, ["callee:005891dc:8"]]
- 00572484 bytes 525b0094
+ 00572494 bytes 525b0094
- 0057248c ["INT_ADD", "register:40f0:8", ["const:57248c:8", "const:4:8"]]
- 0057248c ["CALL", null, ["callee:005894cc:8"]]
+ 0057249c ["INT_ADD", "register:40f0:8", ["const:57249c:8", "const:4:8"]]
+ 0057249c ["CALL", null, ["callee:005894cc:8"]]
- 0057248c bytes 0c5c0094
+ 0057249c bytes 0c5c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7f359e974b712e78ae80d32b4ad4405"></a>

### [`0057260c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md) → [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) FUN_0057261c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550cfc.md) · 呼出先 11件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d0c.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.05% / 新版 94.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572680",
      "incomplete_value": true,
      "site": "00572690",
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
                "const:df:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572670",
      "incomplete_value": true,
      "site": "00572680",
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
                "const:16a:8"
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
      "definition_site": "00572694",
      "incomplete_value": true,
      "site": "00572694",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00572684",
      "incomplete_value": true,
      "site": "00572684",
      "value": [
        "LOAD",
        "8",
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
      "00572680",
      "READ",
      [
        "storage",
        "002a216a",
        null,
        "string"
      ]
    ],
    [
      "00572688",
      "READ",
      [
        "storage",
        "002a2178",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00572680",
      "READ",
      [
        "storage",
        "002a20df",
        null,
        "string"
      ]
    ],
    [
      "00572688",
      "READ",
      [
        "storage",
        "002a20ed",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md#insn-00572694) · [`00572638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md#insn-00572638) · [`00572640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md#insn-00572640)
- 新版 [`005726a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-005726a4) · [`00572648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-00572648) · [`00572650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md#insn-00572650)

~~~diff
- 00572694 ["INT_ADD", "register:40f0:8", ["const:572694:8", "const:4:8"]]
- 00572694 ["CALL", null, ["callee:00589690:8"]]
+ 005726a4 ["INT_ADD", "register:40f0:8", ["const:5726a4:8", "const:4:8"]]
+ 005726a4 ["CALL", null, ["callee:00589690:8"]]
- 00572694 bytes fb5b0094
+ 005726a4 bytes fb5b0094
- 00572638 ["INT_ADD", "register:40f0:8", ["const:572638:8", "const:4:8"]]
- 00572638 ["CALL", null, ["callee:005891dc:8"]]
+ 00572648 ["INT_ADD", "register:40f0:8", ["const:572648:8", "const:4:8"]]
+ 00572648 ["CALL", null, ["callee:005891dc:8"]]
- 00572638 bytes e55a0094
+ 00572648 bytes e55a0094
- 00572640 ["INT_ADD", "register:40f0:8", ["const:572640:8", "const:4:8"]]
- 00572640 ["CALL", null, ["callee:005894cc:8"]]
+ 00572650 ["INT_ADD", "register:40f0:8", ["const:572650:8", "const:4:8"]]
+ 00572650 ["CALL", null, ["callee:005894cc:8"]]
- 00572640 bytes 9f5b0094
+ 00572650 bytes 9f5b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3681e9a2779c784be17ab68d30826e4a"></a>

### [`005727c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md) → [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) FUN_005727d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d00.md) · 呼出先 19件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005750e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005750e8.md)
- 新版 呼出元 1件 [`00550d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d10.md) · 呼出先 19件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005750f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057284c",
      "incomplete_value": true,
      "site": "0057285c",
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
                "const:71:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057283c",
      "incomplete_value": true,
      "site": "0057284c",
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
                "const:105:8"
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
      "definition_site": "00572860",
      "incomplete_value": true,
      "site": "00572860",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00572850",
      "incomplete_value": true,
      "site": "00572850",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005728c8",
      "incomplete_value": false,
      "site": "005728c8",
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
            "const:4f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005728b8",
      "incomplete_value": false,
      "site": "005728b8",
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
            "const:278:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0057284c",
      "READ",
      [
        "storage",
        "002b9105",
        null,
        "string"
      ]
    ],
    [
      "00572850",
      "READ",
      [
        "storage",
        "002b9114",
        null,
        "string"
      ]
    ],
    [
      "005728bc",
      "READ",
      [
        "storage",
        "00ca7278",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0057284c",
      "READ",
      [
        "storage",
        "002b9071",
        null,
        "string"
      ]
    ],
    [
      "00572850",
      "READ",
      [
        "storage",
        "002b9080",
        null,
        "string"
      ]
    ],
    [
      "005728bc",
      "READ",
      [
        "storage",
        "00ca74f8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005728a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md#insn-005728a8) · [`005728ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md#insn-005728ac) · [`005728b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md#insn-005728b8)
- 新版 [`005728b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-005728b8) · [`005728bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-005728bc) · [`005728c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md#insn-005728c8)

~~~diff
- 005728a8 ["COPY", "tmp:0:8", ["const:268:8"]]
- 005728a8 ["INT_CARRY", "register:105:1", ["register:40c8:8", "tmp:0:8"]]
- 005728a8 ["INT_SCARRY", "register:106:1", ["register:40c8:8", "tmp:0:8"]]
- 005728a8 ["INT_ADD", "tmp:1:8", ["register:40c8:8", "tmp:0:8"]]
+ 005728b8 ["COPY", "tmp:0:8", ["const:4e8:8"]]
+ 005728b8 ["INT_CARRY", "register:105:1", ["register:40c8:8", "tmp:0:8"]]
+ 005728b8 ["INT_SCARRY", "register:106:1", ["register:40c8:8", "tmp:0:8"]]
+ 005728b8 ["INT_ADD", "tmp:1:8", ["register:40c8:8", "tmp:0:8"]]
- 005728a8 bytes 39a30991
+ 005728b8 bytes 39a31391
- 005728ac ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:278:8"]]
- 005728ac ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
- 005728ac ["INT_ZEXT", "register:4040:8", ["tmp:1:4"]]
+ 005728bc ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:4f8:8"]]
+ 005728bc ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
+ 005728bc ["INT_ZEXT", "register:4040:8", ["tmp:1:4"]]
- 005728ac bytes 487942b9
+ 005728bc bytes 48f944b9
- 005728b8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:278:8"]]
- 005728b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
+ 005728c8 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:4f8:8"]]
+ 005728c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:4"]]
- 005728b8 bytes 547902b9
+ 005728c8 bytes 54f904b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-254e6eee3a9c57b3f266de2d8f72654a"></a>

### [`00572c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572c14.md) → [`00572c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md) FUN_00572c24

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d04.md) · 呼出先 8件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d14.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.08% / 新版 95.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572c70",
      "incomplete_value": true,
      "site": "00572c70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d4f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572c60",
      "incomplete_value": true,
      "site": "00572c60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dda:8"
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
      "00572c60",
      "READ",
      [
        "storage",
        "002a9dda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00572c60",
      "READ",
      [
        "storage",
        "002a9d4f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572c14.md#insn-00572c34) · [`00572c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572c14.md#insn-00572c3c) · [`00572c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572c14.md#insn-00572c48)
- 新版 [`00572c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c44) · [`00572c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c4c) · [`00572c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572c24.md#insn-00572c58)

~~~diff
- 00572c34 ["INT_ADD", "register:40f0:8", ["const:572c34:8", "const:4:8"]]
- 00572c34 ["CALL", null, ["callee:005891dc:8"]]
+ 00572c44 ["INT_ADD", "register:40f0:8", ["const:572c44:8", "const:4:8"]]
+ 00572c44 ["CALL", null, ["callee:005891dc:8"]]
- 00572c34 bytes 66590094
+ 00572c44 bytes 66590094
- 00572c3c ["INT_ADD", "register:40f0:8", ["const:572c3c:8", "const:4:8"]]
- 00572c3c ["CALL", null, ["callee:005894cc:8"]]
+ 00572c4c ["INT_ADD", "register:40f0:8", ["const:572c4c:8", "const:4:8"]]
+ 00572c4c ["CALL", null, ["callee:005894cc:8"]]
- 00572c3c bytes 205a0094
+ 00572c4c bytes 205a0094
- 00572c48 ["COPY", "tmp:0:8", ["const:dda:8"]]
- 00572c48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00572c48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00572c48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00572c58 ["COPY", "tmp:0:8", ["const:d4f:8"]]
+ 00572c58 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00572c58 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00572c58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00572c48 bytes 29693791
+ 00572c58 bytes 293d3591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5308e79afef6dff297db8fe66c2921a"></a>

### [`00572d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572d44.md) → [`00572d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md) FUN_00572d54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d08.md) · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d18.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.57% / 新版 94.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572dac",
      "incomplete_value": true,
      "site": "00572db8",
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
      "definition_site": "00572d9c",
      "incomplete_value": true,
      "site": "00572da8",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00572dbc",
      "incomplete_value": true,
      "site": "00572dbc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00572dac",
      "incomplete_value": true,
      "site": "00572dac",
      "value": [
        "LOAD",
        "8",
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
      "00572dac",
      "READ",
      [
        "storage",
        "002b3da3",
        null,
        "string"
      ]
    ],
    [
      "00572db0",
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
      "00572dac",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "00572db0",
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

- 旧版 [`00572d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572d44.md#insn-00572d68) · [`00572d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572d44.md#insn-00572d70) · [`00572d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572d44.md#insn-00572d94)
- 新版 [`00572d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572d78) · [`00572d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572d80) · [`00572da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md#insn-00572da4)

~~~diff
- 00572d68 ["INT_ADD", "register:40f0:8", ["const:572d68:8", "const:4:8"]]
- 00572d68 ["CALL", null, ["callee:005891dc:8"]]
+ 00572d78 ["INT_ADD", "register:40f0:8", ["const:572d78:8", "const:4:8"]]
+ 00572d78 ["CALL", null, ["callee:005891dc:8"]]
- 00572d68 bytes 19590094
+ 00572d78 bytes 19590094
- 00572d70 ["INT_ADD", "register:40f0:8", ["const:572d70:8", "const:4:8"]]
- 00572d70 ["CALL", null, ["callee:005894cc:8"]]
+ 00572d80 ["INT_ADD", "register:40f0:8", ["const:572d80:8", "const:4:8"]]
+ 00572d80 ["CALL", null, ["callee:005894cc:8"]]
- 00572d70 bytes d3590094
+ 00572d80 bytes d3590094
- 00572d94 ["COPY", "tmp:0:8", ["const:da3:8"]]
- 00572d94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00572d94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00572d94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00572da4 ["COPY", "tmp:0:8", ["const:c84:8"]]
+ 00572da4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00572da4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00572da4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00572d94 bytes 088d3691
+ 00572da4 bytes 08113291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90c1bd0f415f8e691ecdeee767291fe4"></a>

### [`00572f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572f00.md) → [`00572f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md) FUN_00572f10

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d0c.md) · 呼出先 2件 [`00575250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575250.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00550d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d1c.md) · 呼出先 2件 [`00575260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00572f78",
      "incomplete_value": false,
      "site": "00572f84",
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
            "const:4b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00572f68",
      "incomplete_value": false,
      "site": "00572f74",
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
            "const:230:8"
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
      "00572f78",
      "PARAM",
      [
        "storage",
        "00ca7230",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00572f78",
      "PARAM",
      [
        "storage",
        "00ca74b0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00572f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572f00.md#insn-00572f74) · [`00572f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572f00.md#insn-00572f38) · [`00572f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572f00.md#insn-00572f60)
- 新版 [`00572f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f84) · [`00572f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f48) · [`00572f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md#insn-00572f70)

~~~diff
- 00572f74 ["INT_ADD", "register:40f0:8", ["const:572f74:8", "const:4:8"]]
- 00572f74 ["CALL", null, ["callee:00575260:8"]]
+ 00572f84 ["INT_ADD", "register:40f0:8", ["const:572f84:8", "const:4:8"]]
+ 00572f84 ["CALL", null, ["callee:00575260:8"]]
- 00572f74 bytes b7080094
+ 00572f84 bytes b7080094
- 00572f38 ["COPY", "register:0:8", ["register:4048:8"]]
- 00572f38 ["INT_ADD", "register:40f0:8", ["const:572f38:8", "const:4:8"]]
- 00572f38 ["CALLIND", null, ["register:0:8"]]
+ 00572f48 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00572f48 ["INT_ADD", "register:40f0:8", ["const:572f48:8", "const:4:8"]]
+ 00572f48 ["CALLIND", null, ["register:0:8"]]
- 00572f38 bytes 20013fd6
+ 00572f48 bytes 20013fd6
- 00572f60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00572f60 ["INT_ADD", "register:40f0:8", ["const:572f60:8", "const:4:8"]]
- 00572f60 ["CALLIND", null, ["register:0:8"]]
+ 00572f70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00572f70 ["INT_ADD", "register:40f0:8", ["const:572f70:8", "const:4:8"]]
+ 00572f70 ["CALLIND", null, ["register:0:8"]]
- 00572f60 bytes 00013fd6
+ 00572f70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-859bce792f585350dcdeac1fcda7ef0f"></a>

### [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) → [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) Java_jp_co_ponos_battlecats_MyActivity_onIapList

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 18件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00571ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571ccc.md) [`005747d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005747d8.md) [`00575484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575484.md)
- 新版 呼出元 0件  · 呼出先 18件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) [`005747e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md) [`00575494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.58% / 新版 95.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_value` 10件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005730ac",
      "incomplete_value": false,
      "site": "005730ac",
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
            "const:e40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057309c",
      "incomplete_value": false,
      "site": "0057309c",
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
            "const:bb0:8"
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
      "definition_site": "005731e8",
      "incomplete_value": true,
      "site": "005731f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:290:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005731d8",
      "incomplete_value": true,
      "site": "005731e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:31b:8"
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
      "definition_site": "005732ac",
      "incomplete_value": true,
      "site": "005732bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057329c",
      "incomplete_value": true,
      "site": "005732ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:181:8"
              ]
            ]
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
      "00573014",
      "READ",
      [
        "storage",
        "00ca7268",
        null,
        "undefined8"
      ]
    ],
    [
      "005730ac",
      "DATA",
      [
        "storage",
        "00c6cbb0",
        null,
        "pointer"
      ]
    ],
    [
      "005731e8",
      "READ",
      [
        "storage",
        "002a331b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00573014",
      "READ",
      [
        "storage",
        "00ca74e8",
        null,
        "undefined8"
      ]
    ],
    [
      "005730ac",
      "DATA",
      [
        "storage",
        "00c6ce40",
        null,
        "pointer"
      ]
    ],
    [
      "005731e8",
      "READ",
      [
        "storage",
        "002a3290",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057308c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md#insn-0057308c) · [`005730ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md#insn-005730ac) · [`005731d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md#insn-005731d4)
- 新版 [`0057309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-0057309c) · [`005730bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-005730bc) · [`005731e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md#insn-005731e4)

~~~diff
- 0057308c ["INT_ADD", "register:40f0:8", ["const:57308c:8", "const:4:8"]]
- 0057308c ["CALL", null, ["callee:00c591c0:8"]]
+ 0057309c ["INT_ADD", "register:40f0:8", ["const:57309c:8", "const:4:8"]]
+ 0057309c ["CALL", null, ["callee:00c591c0:8"]]
- 0057308c bytes a9971b94
+ 0057309c bytes 49981b94
- 005730ac ["INT_ADD", "register:40f0:8", ["const:5730ac:8", "const:4:8"]]
- 005730ac ["CALL", null, ["callee:0058a994:8"]]
+ 005730bc ["INT_ADD", "register:40f0:8", ["const:5730bc:8", "const:4:8"]]
+ 005730bc ["CALL", null, ["callee:0058a994:8"]]
- 005730ac bytes 365e0094
+ 005730bc bytes 365e0094
- 005731d4 ["COPY", "tmp:0:8", ["const:31b:8"]]
- 005731d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005731d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005731d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005731e4 ["COPY", "tmp:0:8", ["const:290:8"]]
+ 005731e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005731e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005731e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005731d4 bytes 086d0c91
+ 005731e4 bytes 08410a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-238f7d00c611f49352cbd52b8f6f5cac"></a>

### [`005741e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md) → [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) Java_jp_co_ponos_battlecats_MyActivity_onIapPurchases

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00571640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md) [`0058a984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md) [`0058aa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md) [`0058ab38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab38.md) [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) [`0058ab48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab48.md) [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 98.37% / 新版 98.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057432c",
      "incomplete_value": true,
      "site": "0057432c",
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
      "definition_site": "0057431c",
      "incomplete_value": true,
      "site": "0057431c",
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
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "0057431c"
      ],
      [
        "FALL_THROUGH",
        "0057432c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "0057432c",
      "incomplete_value": true,
      "site": "00574330",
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
      "definition_site": "0057431c",
      "incomplete_value": true,
      "site": "00574320",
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
    "ordinal": 15,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00574328",
      "READ",
      [
        "storage",
        "00ca7250",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00574328",
      "READ",
      [
        "storage",
        "00ca74d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057430c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md#insn-0057430c) · [`00574220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md#insn-00574220) · [`0057422c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005741e0.md#insn-0057422c)
- 新版 [`0057431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-0057431c) · [`00574230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-00574230) · [`0057423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md#insn-0057423c)

~~~diff
- 0057430c ["INT_ADD", "register:40f0:8", ["const:57430c:8", "const:4:8"]]
- 0057430c ["CALL", null, ["callee:00c591b0:8"]]
+ 0057431c ["INT_ADD", "register:40f0:8", ["const:57431c:8", "const:4:8"]]
+ 0057431c ["CALL", null, ["callee:00c591b0:8"]]
- 0057430c bytes 05931b94
+ 0057431c bytes a5931b94
- 00574220 ["INT_ADD", "register:40f0:8", ["const:574220:8", "const:4:8"]]
- 00574220 ["CALL", null, ["callee:0058a994:8"]]
+ 00574230 ["INT_ADD", "register:40f0:8", ["const:574230:8", "const:4:8"]]
+ 00574230 ["CALL", null, ["callee:0058a994:8"]]
- 00574220 bytes d9590094
+ 00574230 bytes d9590094
- 0057422c ["INT_ADD", "register:40f0:8", ["const:57422c:8", "const:4:8"]]
- 0057422c ["CALL", null, ["callee:0058a994:8"]]
+ 0057423c ["INT_ADD", "register:40f0:8", ["const:57423c:8", "const:4:8"]]
+ 0057423c ["CALL", null, ["callee:0058a994:8"]]
- 0057422c bytes d6590094
+ 0057423c bytes d6590094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16eb8855b56ac1b7d2d1827fd2387fb8"></a>

### [`00574440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md) → [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) Java_jp_co_ponos_battlecats_MyActivity_onIapPurchases2

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00571640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md) [`0058a984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058a984.md) [`0058aa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058aa80.md) [`0058ab38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ab38.md) [`0058ac1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058a/0058ac1c.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) [`0058aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058aa90.md) [`0058ab48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab48.md) [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 98.74% / 新版 98.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005745e8",
      "incomplete_value": true,
      "site": "005745e8",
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
      "definition_site": "005745d8",
      "incomplete_value": true,
      "site": "005745d8",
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005745d8"
      ],
      [
        "FALL_THROUGH",
        "005745e8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005745e8",
      "incomplete_value": true,
      "site": "005745ec",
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
      "definition_site": "005745d8",
      "incomplete_value": true,
      "site": "005745dc",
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
    "ordinal": 17,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005745e4",
      "READ",
      [
        "storage",
        "00ca7250",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005745e4",
      "READ",
      [
        "storage",
        "00ca74d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005745c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md#insn-005745c8) · [`00574488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md#insn-00574488) · [`00574494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574440.md#insn-00574494)
- 新版 [`005745d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-005745d8) · [`00574498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-00574498) · [`005744a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md#insn-005744a4)

~~~diff
- 005745c8 ["INT_ADD", "register:40f0:8", ["const:5745c8:8", "const:4:8"]]
- 005745c8 ["CALL", null, ["callee:00c591b0:8"]]
+ 005745d8 ["INT_ADD", "register:40f0:8", ["const:5745d8:8", "const:4:8"]]
+ 005745d8 ["CALL", null, ["callee:00c591b0:8"]]
- 005745c8 bytes 56921b94
+ 005745d8 bytes f6921b94
- 00574488 ["INT_ADD", "register:40f0:8", ["const:574488:8", "const:4:8"]]
- 00574488 ["CALL", null, ["callee:0058a994:8"]]
+ 00574498 ["INT_ADD", "register:40f0:8", ["const:574498:8", "const:4:8"]]
+ 00574498 ["CALL", null, ["callee:0058a994:8"]]
- 00574488 bytes 3f590094
+ 00574498 bytes 3f590094
- 00574494 ["INT_ADD", "register:40f0:8", ["const:574494:8", "const:4:8"]]
- 00574494 ["CALL", null, ["callee:0058a994:8"]]
+ 005744a4 ["INT_ADD", "register:40f0:8", ["const:5744a4:8", "const:4:8"]]
+ 005744a4 ["CALL", null, ["callee:0058a994:8"]]
- 00574494 bytes 3c590094
+ 005744a4 bytes 3c590094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bfff083b5462c99700b52219390f602"></a>

### [`00574744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574744.md) → [`00574754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574754.md) FUN_00574754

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
      "definition_site": "00574758",
      "incomplete_value": false,
      "site": "0057475c",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574748",
      "incomplete_value": false,
      "site": "0057474c",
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
            "const:a30:8"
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
      "0057475c",
      "DATA",
      [
        "storage",
        "00c6ca30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057475c",
      "DATA",
      [
        "storage",
        "00c6ccc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574744.md#insn-00574748)
- 新版 [`00574758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574754.md#insn-00574758)

~~~diff
- 00574748 ["COPY", "tmp:0:8", ["const:a30:8"]]
- 00574748 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574748 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574748 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574758 ["COPY", "tmp:0:8", ["const:cc0:8"]]
+ 00574758 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574758 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574758 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574748 bytes 08c12891
+ 00574758 bytes 08013391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dc163849df7e44eee6c05b29bdded31"></a>

### [`00574754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574754.md) → [`00574764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md) FUN_00574764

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
      "definition_site": "00574774",
      "incomplete_value": false,
      "site": "0057477c",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574764",
      "incomplete_value": false,
      "site": "0057476c",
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
            "const:a30:8"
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
      "0057477c",
      "DATA",
      [
        "storage",
        "00c6ca30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057477c",
      "DATA",
      [
        "storage",
        "00c6ccc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574754.md#insn-00574764) · [`00574770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574754.md#insn-00574770)
- 新版 [`00574774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md#insn-00574774) · [`00574780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574764.md#insn-00574780)

~~~diff
- 00574764 ["COPY", "tmp:0:8", ["const:a30:8"]]
- 00574764 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574764 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574764 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574774 ["COPY", "tmp:0:8", ["const:cc0:8"]]
+ 00574774 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574774 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574774 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574764 bytes 08c12891
+ 00574774 bytes 08013391
- 00574770 ["INT_ADD", "register:40f0:8", ["const:574770:8", "const:4:8"]]
- 00574770 ["CALL", null, ["callee:00c591d0:8"]]
+ 00574780 ["INT_ADD", "register:40f0:8", ["const:574780:8", "const:4:8"]]
+ 00574780 ["CALL", null, ["callee:00c591d0:8"]]
- 00574770 bytes f4911b94
+ 00574780 bytes 94921b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4be8b1506b6e1f470ee3247238642ed9"></a>

### [`005747d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005747d8.md) → [`005747e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md) FUN_005747e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00574818",
      "incomplete_value": true,
      "site": "00574818",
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
      "definition_site": "00574808",
      "incomplete_value": true,
      "site": "00574808",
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
      "00574818",
      "DATA",
      [
        "storage",
        "00c6ca80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574818",
      "DATA",
      [
        "storage",
        "00c6cd10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005747f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005747d8.md#insn-005747f8) · [`00574840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005747d8.md#insn-00574840) · [`0057486c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/005747d8.md#insn-0057486c)
- 新版 [`00574808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-00574808) · [`00574850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-00574850) · [`0057487c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005747e8.md#insn-0057487c)

~~~diff
- 005747f8 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 005747f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005747f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005747f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574808 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00574808 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574808 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574808 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005747f8 bytes 08012a91
+ 00574808 bytes 08413491
- 00574840 ["INT_ADD", "register:40f0:8", ["const:574840:8", "const:4:8"]]
- 00574840 ["CALL", null, ["callee:0043be90:8"]]
+ 00574850 ["INT_ADD", "register:40f0:8", ["const:574850:8", "const:4:8"]]
+ 00574850 ["CALL", null, ["callee:0043be90:8"]]
- 00574840 bytes 901dfb97
+ 00574850 bytes 901dfb97
- 0057486c ["INT_ADD", "register:40f0:8", ["const:57486c:8", "const:4:8"]]
- 0057486c ["CALL", null, ["callee:0043be90:8"]]
+ 0057487c ["INT_ADD", "register:40f0:8", ["const:57487c:8", "const:4:8"]]
+ 0057487c ["CALL", null, ["callee:0043be90:8"]]
- 0057486c bytes 851dfb97
+ 0057487c bytes 851dfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ef2b7d59570ab91f592efa76f1146d3"></a>

### [`00574a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574a88.md) → [`00574a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md) FUN_00574a98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00574784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574784.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00574794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00574ab0",
      "incomplete_value": false,
      "site": "00574ab4",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574aa0",
      "incomplete_value": false,
      "site": "00574aa4",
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
      "00574ab4",
      "DATA",
      [
        "storage",
        "00c6ca80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574ab4",
      "DATA",
      [
        "storage",
        "00c6cd10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574a88.md#insn-00574aa0) · [`00574adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574a88.md#insn-00574adc) · [`00574aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574a88.md#insn-00574aec)
- 新版 [`00574ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574ab0) · [`00574aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574aec) · [`00574afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md#insn-00574afc)

~~~diff
- 00574aa0 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 00574aa0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00574aa0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00574aa0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00574ab0 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00574ab0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00574ab0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00574ab0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00574aa0 bytes 29012a91
+ 00574ab0 bytes 29413491
- 00574adc ["INT_ADD", "register:40f0:8", ["const:574adc:8", "const:4:8"]]
- 00574adc ["CALL", null, ["callee:00c591e0:8"]]
+ 00574aec ["INT_ADD", "register:40f0:8", ["const:574aec:8", "const:4:8"]]
+ 00574aec ["CALL", null, ["callee:00c591e0:8"]]
- 00574adc bytes 1d911b94
+ 00574aec bytes bd911b94
- 00574aec ["INT_ADD", "register:40f0:8", ["const:574aec:8", "const:4:8"]]
- 00574aec ["CALL", null, ["callee:00c591e0:8"]]
+ 00574afc ["INT_ADD", "register:40f0:8", ["const:574afc:8", "const:4:8"]]
+ 00574afc ["CALL", null, ["callee:00c591e0:8"]]
- 00574aec bytes 19911b94
+ 00574afc bytes b9911b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bf07dd72b9e6ce4424656568758e7ed"></a>

### [`00574b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b28.md) → [`00574b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b38.md) FUN_00574b38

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
      "definition_site": "00574b3c",
      "incomplete_value": true,
      "site": "00574b40",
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
            "const:d78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574b2c",
      "incomplete_value": true,
      "site": "00574b30",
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
            "const:ae8:8"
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
      "00574b40",
      "DATA",
      [
        "storage",
        "00c6cae8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574b40",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b28.md#insn-00574b2c)
- 新版 [`00574b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b38.md#insn-00574b3c)

~~~diff
- 00574b2c ["COPY", "tmp:0:8", ["const:ae8:8"]]
- 00574b2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574b2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574b2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574b3c ["COPY", "tmp:0:8", ["const:d78:8"]]
+ 00574b3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574b3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574b3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574b2c bytes 08a12b91
+ 00574b3c bytes 08e13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c508407fbe163c14a608381cf58ff343"></a>

### [`00574b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b38.md) → [`00574b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md) FUN_00574b48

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
      "definition_site": "00574b58",
      "incomplete_value": false,
      "site": "00574b60",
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
            "const:d78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574b48",
      "incomplete_value": false,
      "site": "00574b50",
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
            "const:ae8:8"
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
      "00574b60",
      "DATA",
      [
        "storage",
        "00c6cae8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574b60",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b38.md#insn-00574b48) · [`00574b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b38.md#insn-00574b54)
- 新版 [`00574b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md#insn-00574b58) · [`00574b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b48.md#insn-00574b64)

~~~diff
- 00574b48 ["COPY", "tmp:0:8", ["const:ae8:8"]]
- 00574b48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574b48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574b48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574b58 ["COPY", "tmp:0:8", ["const:d78:8"]]
+ 00574b58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574b58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574b58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574b48 bytes 08a12b91
+ 00574b58 bytes 08e13591
- 00574b54 ["INT_ADD", "register:40f0:8", ["const:574b54:8", "const:4:8"]]
- 00574b54 ["CALL", null, ["callee:00c591d0:8"]]
+ 00574b64 ["INT_ADD", "register:40f0:8", ["const:574b64:8", "const:4:8"]]
+ 00574b64 ["CALL", null, ["callee:00c591d0:8"]]
- 00574b54 bytes fb901b94
+ 00574b64 bytes 9b911b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ec925ed7eb3fdec42ec934b4aa5a54a"></a>

### [`00574bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574bbc.md) → [`00574bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md) FUN_00574bcc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00571640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571640.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00574bf0",
      "incomplete_value": false,
      "site": "00574bf0",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574be0",
      "incomplete_value": false,
      "site": "00574be0",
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
            "const:b38:8"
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
      "00574bf0",
      "DATA",
      [
        "storage",
        "00c6cb38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574bf0",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574bbc.md#insn-00574bd8) · [`00574bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574bbc.md#insn-00574bdc)
- 新版 [`00574be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md#insn-00574be8) · [`00574bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574bcc.md#insn-00574bec)

~~~diff
- 00574bd8 ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00574bd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574bd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574bd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574be8 ["COPY", "tmp:0:8", ["const:dc8:8"]]
+ 00574be8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574be8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574be8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574bd8 bytes 08e12c91
+ 00574be8 bytes 08213791
- 00574bdc ["COPY", "register:40a8:8", ["register:4000:8"]]
- 00574bdc bytes f50300aa
+ 00574bec ["COPY", "register:40a8:8", ["register:4000:8"]]
+ 00574bec bytes f50300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-585bec3d83a443589bd65da4301dda5b"></a>

### [`00574e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574e2c.md) → [`00574e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md) FUN_00574e3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00574b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b68.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00574b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00574e54",
      "incomplete_value": false,
      "site": "00574e58",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574e44",
      "incomplete_value": false,
      "site": "00574e48",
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
            "const:b38:8"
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
      "00574e58",
      "DATA",
      [
        "storage",
        "00c6cb38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574e58",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574e2c.md#insn-00574e58) · [`00574e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574e2c.md#insn-00574e44) · [`00574e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574e2c.md#insn-00574e6c)
- 新版 [`00574e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e68) · [`00574e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e54) · [`00574e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md#insn-00574e7c)

~~~diff
- 00574e58 ["INT_ADD", "register:40f0:8", ["const:574e58:8", "const:4:8"]]
- 00574e58 ["CALL", null, ["callee:00c55020:8"]]
+ 00574e68 ["INT_ADD", "register:40f0:8", ["const:574e68:8", "const:4:8"]]
+ 00574e68 ["CALL", null, ["callee:00c55020:8"]]
- 00574e58 bytes ce7f1b94
+ 00574e68 bytes 6e801b94
- 00574e44 ["COPY", "tmp:0:8", ["const:b38:8"]]
- 00574e44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574e44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574e44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574e54 ["COPY", "tmp:0:8", ["const:dc8:8"]]
+ 00574e54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574e54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574e54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574e44 bytes 08e12c91
+ 00574e54 bytes 08213791
- 00574e6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00574e6c ["INT_ADD", "register:40f0:8", ["const:574e6c:8", "const:4:8"]]
- 00574e6c ["CALLIND", null, ["register:0:8"]]
+ 00574e7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00574e7c ["INT_ADD", "register:40f0:8", ["const:574e7c:8", "const:4:8"]]
+ 00574e7c ["CALLIND", null, ["register:0:8"]]
- 00574e6c bytes 00013fd6
+ 00574e7c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-051062f0d6c289fce0054d72aa037c51"></a>

### [`00574f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574f04.md) → [`00574f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md) FUN_00574f14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00573ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00573/00573ec0.md) · 呼出先 2件 [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00573ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00573/00573ed0.md) · 呼出先 2件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00574f3c",
      "incomplete_value": false,
      "site": "00574f44",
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
            "const:d78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574f2c",
      "incomplete_value": false,
      "site": "00574f34",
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
            "const:ae8:8"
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
      "definition_site": "00574f50",
      "incomplete_value": false,
      "site": "00574f50",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00574f40",
      "incomplete_value": false,
      "site": "00574f40",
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
            "const:b38:8"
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
      "00574f44",
      "DATA",
      [
        "storage",
        "00c6cae8",
        null,
        "undefined *"
      ]
    ],
    [
      "00574f50",
      "DATA",
      [
        "storage",
        "00c6cb38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00574f44",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ],
    [
      "00574f50",
      "DATA",
      [
        "storage",
        "00c6cdc8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00574f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574f04.md#insn-00574f24) · [`00574f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574f04.md#insn-00574f2c)
- 新版 [`00574f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f34) · [`00574f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f40) · [`00574f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md#insn-00574f3c)

~~~diff
- 00574f24 ["INT_ADD", "register:40f0:8", ["const:574f24:8", "const:4:8"]]
- 00574f24 ["CALL", null, ["callee:00c591c0:8"]]
+ 00574f34 ["INT_ADD", "register:40f0:8", ["const:574f34:8", "const:4:8"]]
+ 00574f34 ["CALL", null, ["callee:00c591c0:8"]]
- 00574f24 bytes 03901b94
+ 00574f34 bytes a3901b94
+ 00574f40 ["COPY", "register:40b8:8", ["register:4000:8"]]
+ 00574f40 bytes f70300aa
- 00574f2c ["COPY", "tmp:0:8", ["const:ae8:8"]]
- 00574f2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00574f2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00574f2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00574f3c ["COPY", "tmp:0:8", ["const:d78:8"]]
+ 00574f3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00574f3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00574f3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00574f2c bytes 08a12b91
+ 00574f3c bytes 08e13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1957ded283d760bca31d4153a909a5fd"></a>

### [`005756a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756a4.md) → [`005756b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md) FUN_005756b4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00575548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575548.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`00575558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "005756c0",
      "incomplete_value": false,
      "site": "005756c4",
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
      "definition_site": "005756b0",
      "incomplete_value": false,
      "site": "005756b4",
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
      "005756c0",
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
      "005756c0",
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

- 旧版 [`005756b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756a4.md#insn-005756b4) · [`005756ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756a4.md#insn-005756ac) · [`005756b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756a4.md#insn-005756b0)
- 新版 [`005756c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756c4) · [`005756bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756bc) · [`005756c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md#insn-005756c0)

~~~diff
- 005756b4 ["INT_ADD", "register:40f0:8", ["const:5756b4:8", "const:4:8"]]
- 005756b4 ["CALL", null, ["callee:0043bae8:8"]]
+ 005756c4 ["INT_ADD", "register:40f0:8", ["const:5756c4:8", "const:4:8"]]
+ 005756c4 ["CALL", null, ["callee:0043bae8:8"]]
- 005756b4 bytes 0919fb97
+ 005756c4 bytes 0919fb97
- 005756ac ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 005756bc ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 005756ac bytes 00eafff0
+ 005756bc bytes 00eaffd0
- 005756b0 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 005756b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005756b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005756b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005756c0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 005756c0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005756c0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005756c0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005756b0 bytes 006c0191
+ 005756c0 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f971bfe251ad9403bc78f0ade8f5375"></a>

### [`005756b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756b8.md) → [`005756c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md) _INIT_29

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00571b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b28.md) [`00571b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00571b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b38.md) [`00571b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 45.83% / 新版 45.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005756f0",
      "incomplete_value": false,
      "site": "005756f0",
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
                "const:4b0:8"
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
      "definition_site": "005756e0",
      "incomplete_value": false,
      "site": "005756e0",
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
                "const:230:8"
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
      "definition_site": "0057570c",
      "incomplete_value": false,
      "site": "0057570c",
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
                "const:4e0:8"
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
      "definition_site": "005756fc",
      "incomplete_value": false,
      "site": "005756fc",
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
                "const:260:8"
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
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00575710",
      "incomplete_value": false,
      "site": "00575710",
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
                "const:4e0:8"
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
      "definition_site": "00575700",
      "incomplete_value": false,
      "site": "00575700",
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
                "const:260:8"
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
      "005756e0",
      "PARAM",
      [
        "storage",
        "00ca7230",
        null,
        null
      ]
    ],
    [
      "005756e8",
      "PARAM",
      [
        "storage",
        "00571b28",
        null,
        null
      ]
    ],
    [
      "005756ec",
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
      "005756e0",
      "PARAM",
      [
        "storage",
        "00ca74b0",
        null,
        null
      ]
    ],
    [
      "005756e8",
      "PARAM",
      [
        "storage",
        "00571b38",
        null,
        null
      ]
    ],
    [
      "005756ec",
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

- 旧版 [`005756d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756b8.md#insn-005756d0) · [`005756e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756b8.md#insn-005756e4) · [`005756ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756b8.md#insn-005756ec)
- 新版 [`005756e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756e0) · [`005756f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756f4) · [`005756fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756c8.md#insn-005756fc)

~~~diff
- 005756d0 ["COPY", "tmp:0:8", ["const:230:8"]]
- 005756d0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005756d0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005756d0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005756e0 ["COPY", "tmp:0:8", ["const:4b0:8"]]
+ 005756e0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005756e0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005756e0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005756d0 bytes 21c00891
+ 005756e0 bytes 21c01291
- 005756e4 ["INT_ADD", "register:40f0:8", ["const:5756e4:8", "const:4:8"]]
- 005756e4 ["CALL", null, ["callee:00c59160:8"]]
+ 005756f4 ["INT_ADD", "register:40f0:8", ["const:5756f4:8", "const:4:8"]]
+ 005756f4 ["CALL", null, ["callee:00c59160:8"]]
- 005756e4 bytes fb8d1b94
+ 005756f4 bytes 9b8e1b94
- 005756ec ["COPY", "tmp:0:8", ["const:260:8"]]
- 005756ec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005756ec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005756ec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005756fc ["COPY", "tmp:0:8", ["const:4e0:8"]]
+ 005756fc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005756fc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005756fc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005756ec bytes 21800991
+ 005756fc bytes 21801391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f6fe65013bffb17a4f7f496328a8ef3"></a>

### [`00575778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575778.md) → [`00575788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md) FUN_00575788

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d10.md) · 呼出先 11件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d20.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.04% / 新版 89.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005757cc",
      "incomplete_value": true,
      "site": "005757e4",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:685:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005757bc",
      "incomplete_value": true,
      "site": "005757d4",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:79d:8"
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
      "definition_site": "005757e8",
      "incomplete_value": true,
      "site": "005757f4",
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
      "definition_site": "005757d8",
      "incomplete_value": true,
      "site": "005757e4",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005757f8",
      "incomplete_value": true,
      "site": "005757f8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005757e8",
      "incomplete_value": true,
      "site": "005757e8",
      "value": [
        "LOAD",
        "8",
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
      "005757cc",
      "READ",
      [
        "storage",
        "002a579d",
        null,
        "string"
      ]
    ],
    [
      "005757e8",
      "READ",
      [
        "storage",
        "002bb56b",
        null,
        "string"
      ]
    ],
    [
      "005757ec",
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
      "005757cc",
      "READ",
      [
        "storage",
        "002a5685",
        null,
        "string"
      ]
    ],
    [
      "005757e8",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "005757ec",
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

- 旧版 [`0057579c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575778.md#insn-0057579c) · [`005757a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575778.md#insn-005757a4) · [`005757b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575778.md#insn-005757b0)
- 新版 [`005757ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757ac) · [`005757b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757b4) · [`005757c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575788.md#insn-005757c0)

~~~diff
- 0057579c ["INT_ADD", "register:40f0:8", ["const:57579c:8", "const:4:8"]]
- 0057579c ["CALL", null, ["callee:005891dc:8"]]
+ 005757ac ["INT_ADD", "register:40f0:8", ["const:5757ac:8", "const:4:8"]]
+ 005757ac ["CALL", null, ["callee:005891dc:8"]]
- 0057579c bytes 8c4e0094
+ 005757ac bytes 8c4e0094
- 005757a4 ["INT_ADD", "register:40f0:8", ["const:5757a4:8", "const:4:8"]]
- 005757a4 ["CALL", null, ["callee:005894cc:8"]]
+ 005757b4 ["INT_ADD", "register:40f0:8", ["const:5757b4:8", "const:4:8"]]
+ 005757b4 ["CALL", null, ["callee:005894cc:8"]]
- 005757a4 bytes 464f0094
+ 005757b4 bytes 464f0094
- 005757b0 ["COPY", "tmp:0:8", ["const:79d:8"]]
- 005757b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005757b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005757b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005757c0 ["COPY", "tmp:0:8", ["const:685:8"]]
+ 005757c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005757c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005757c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005757b0 bytes 29751e91
+ 005757c0 bytes 29151a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c19cbf519984d00defdb8a994db4e74"></a>

### [`005758e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md) → [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) FUN_005758f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d14.md) · 呼出先 14件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005760ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005760ec.md) [`005762f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005762f8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md)
- 新版 呼出元 1件 [`00550d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d24.md) · 呼出先 14件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005760fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md) [`00576308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.00% / 新版 84.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00575948",
      "incomplete_value": true,
      "site": "00575958",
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
                "const:33a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575938",
      "incomplete_value": true,
      "site": "00575948",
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
                "const:3c5:8"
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
      "definition_site": "00575968",
      "incomplete_value": true,
      "site": "00575968",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00575958",
      "incomplete_value": true,
      "site": "00575958",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00575974",
      "incomplete_value": true,
      "site": "00575980",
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
      "definition_site": "00575964",
      "incomplete_value": true,
      "site": "00575970",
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
      "00575948",
      "READ",
      [
        "storage",
        "002a43c5",
        null,
        "string"
      ]
    ],
    [
      "0057594c",
      "READ",
      [
        "storage",
        "002a43d4",
        null,
        "string"
      ]
    ],
    [
      "00575974",
      "READ",
      [
        "storage",
        "002b3da3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00575948",
      "READ",
      [
        "storage",
        "002a433a",
        null,
        "string"
      ]
    ],
    [
      "0057594c",
      "READ",
      [
        "storage",
        "002a4349",
        null,
        "string"
      ]
    ],
    [
      "00575974",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md#insn-00575a48) · [`00575a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md#insn-00575a5c) · [`00575a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md#insn-00575a68)
- 新版 [`00575a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575a58) · [`00575a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575a6c) · [`00575a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md#insn-00575a78)

~~~diff
- 00575a48 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 00575a48 ["INT_CARRY", "register:105:1", ["register:4030:8", "tmp:0:8"]]
- 00575a48 ["INT_SCARRY", "register:106:1", ["register:4030:8", "tmp:0:8"]]
- 00575a48 ["INT_ADD", "tmp:1:8", ["register:4030:8", "tmp:0:8"]]
+ 00575a58 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 00575a58 ["INT_CARRY", "register:105:1", ["register:4030:8", "tmp:0:8"]]
+ 00575a58 ["INT_SCARRY", "register:106:1", ["register:4030:8", "tmp:0:8"]]
+ 00575a58 ["INT_ADD", "tmp:1:8", ["register:4030:8", "tmp:0:8"]]
- 00575a48 bytes c6981391
+ 00575a58 bytes c6380f91
- 00575a5c ["INT_ADD", "register:40f0:8", ["const:575a5c:8", "const:4:8"]]
- 00575a5c ["CALL", null, ["callee:00576308:8"]]
+ 00575a6c ["INT_ADD", "register:40f0:8", ["const:575a6c:8", "const:4:8"]]
+ 00575a6c ["CALL", null, ["callee:00576308:8"]]
- 00575a5c bytes 27020094
+ 00575a6c bytes 27020094
- 00575a68 ["COPY", "tmp:0:8", ["const:4e6:8"]]
- 00575a68 ["INT_CARRY", "register:105:1", ["register:4030:8", "tmp:0:8"]]
- 00575a68 ["INT_SCARRY", "register:106:1", ["register:4030:8", "tmp:0:8"]]
- 00575a68 ["INT_ADD", "tmp:1:8", ["register:4030:8", "tmp:0:8"]]
+ 00575a78 ["COPY", "tmp:0:8", ["const:3ce:8"]]
+ 00575a78 ["INT_CARRY", "register:105:1", ["register:4030:8", "tmp:0:8"]]
+ 00575a78 ["INT_SCARRY", "register:106:1", ["register:4030:8", "tmp:0:8"]]
+ 00575a78 ["INT_ADD", "tmp:1:8", ["register:4030:8", "tmp:0:8"]]
- 00575a68 bytes c6981391
+ 00575a78 bytes c6380f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-731960684eb434bfabd2eb07cd0c9676"></a>

### [`00575b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575b30.md) → [`00575b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md) FUN_00575b40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d18.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005764b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005764b0.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`00550d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d28.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005764c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.78% / 新版 92.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00575b88",
      "incomplete_value": true,
      "site": "00575b98",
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
                "const:4de:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575b78",
      "incomplete_value": true,
      "site": "00575b88",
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
                "const:581:8"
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
      "definition_site": "00575b8c",
      "incomplete_value": true,
      "site": "00575bb0",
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
      "definition_site": "00575b7c",
      "incomplete_value": true,
      "site": "00575ba0",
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
      "00575b88",
      "READ",
      [
        "storage",
        "002bb581",
        null,
        "string"
      ]
    ],
    [
      "00575b8c",
      "READ",
      [
        "storage",
        "002bb58e",
        null,
        "string"
      ]
    ],
    [
      "00575c60",
      "PARAM",
      [
        "storage",
        "00ca7280",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00575b88",
      "READ",
      [
        "storage",
        "002bb4de",
        null,
        "string"
      ]
    ],
    [
      "00575b8c",
      "READ",
      [
        "storage",
        "002bb4eb",
        null,
        "string"
      ]
    ],
    [
      "00575c60",
      "PARAM",
      [
        "storage",
        "00ca7500",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575b30.md#insn-00575b54) · [`00575b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575b30.md#insn-00575b5c) · [`00575b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575b30.md#insn-00575b68)
- 新版 [`00575b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b64) · [`00575b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b6c) · [`00575b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md#insn-00575b78)

~~~diff
- 00575b54 ["INT_ADD", "register:40f0:8", ["const:575b54:8", "const:4:8"]]
- 00575b54 ["CALL", null, ["callee:005891dc:8"]]
+ 00575b64 ["INT_ADD", "register:40f0:8", ["const:575b64:8", "const:4:8"]]
+ 00575b64 ["CALL", null, ["callee:005891dc:8"]]
- 00575b54 bytes 9e4d0094
+ 00575b64 bytes 9e4d0094
- 00575b5c ["INT_ADD", "register:40f0:8", ["const:575b5c:8", "const:4:8"]]
- 00575b5c ["CALL", null, ["callee:005894cc:8"]]
+ 00575b6c ["INT_ADD", "register:40f0:8", ["const:575b6c:8", "const:4:8"]]
+ 00575b6c ["CALL", null, ["callee:005894cc:8"]]
- 00575b5c bytes 584e0094
+ 00575b6c bytes 584e0094
- 00575b68 ["INT_ADD", "register:40f0:8", ["const:575b68:8", "const:4:8"]]
- 00575b68 ["CALL", null, ["callee:00c591c0:8"]]
+ 00575b78 ["INT_ADD", "register:40f0:8", ["const:575b78:8", "const:4:8"]]
+ 00575b78 ["CALL", null, ["callee:00c591c0:8"]]
- 00575b68 bytes f28c1b94
+ 00575b78 bytes 928d1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dbb0c875474980aeadc479b6a32dc62"></a>

### [`00575cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575cf0.md) → [`00575d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md) FUN_00575d00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d1c.md) · 呼出先 13件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`00550d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d2c.md) · 呼出先 13件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.09% / 新版 98.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00575d64",
      "incomplete_value": true,
      "site": "00575d7c",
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
                "const:352:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00575d54",
      "incomplete_value": true,
      "site": "00575d6c",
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
                "const:3dd:8"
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
      "00575d64",
      "READ",
      [
        "storage",
        "002a43dd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00575d64",
      "READ",
      [
        "storage",
        "002a4352",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00575d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575cf0.md#insn-00575d3c) · [`00575d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575cf0.md#insn-00575d44) · [`00575d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575cf0.md#insn-00575d4c)
- 新版 [`00575d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d4c) · [`00575d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d54) · [`00575d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575d00.md#insn-00575d5c)

~~~diff
- 00575d3c ["INT_ADD", "register:40f0:8", ["const:575d3c:8", "const:4:8"]]
- 00575d3c ["CALL", null, ["callee:005891dc:8"]]
+ 00575d4c ["INT_ADD", "register:40f0:8", ["const:575d4c:8", "const:4:8"]]
+ 00575d4c ["CALL", null, ["callee:005891dc:8"]]
- 00575d3c bytes 244d0094
+ 00575d4c bytes 244d0094
- 00575d44 ["INT_ADD", "register:40f0:8", ["const:575d44:8", "const:4:8"]]
- 00575d44 ["CALL", null, ["callee:005894cc:8"]]
+ 00575d54 ["INT_ADD", "register:40f0:8", ["const:575d54:8", "const:4:8"]]
+ 00575d54 ["CALL", null, ["callee:005894cc:8"]]
- 00575d44 bytes de4d0094
+ 00575d54 bytes de4d0094
- 00575d4c ["COPY", "tmp:0:8", ["const:3dd:8"]]
- 00575d4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00575d4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00575d4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00575d5c ["COPY", "tmp:0:8", ["const:352:8"]]
+ 00575d5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00575d5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00575d5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00575d4c bytes 29750f91
+ 00575d5c bytes 29490d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88c2ab750dfb8f3eda528961cd3694df"></a>

### [`005766b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005766b4.md) → [`005766c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md) _INIT_30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00575718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575718.md) [`00575748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575748.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00575728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575728.md) [`00575758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575758.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "005766ec",
      "incomplete_value": false,
      "site": "005766ec",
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
                "const:500:8"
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
      "definition_site": "005766dc",
      "incomplete_value": false,
      "site": "005766dc",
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
                "const:280:8"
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
      "definition_site": "00576708",
      "incomplete_value": false,
      "site": "00576708",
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
                "const:530:8"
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
      "definition_site": "005766f8",
      "incomplete_value": false,
      "site": "005766f8",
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
                "const:2b0:8"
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005766e4",
      "incomplete_value": false,
      "site": "005766f0",
      "value": [
        "leaf",
        "const:575728:8"
      ]
    },
    "old": {
      "definition_site": "005766d4",
      "incomplete_value": false,
      "site": "005766e0",
      "value": [
        "leaf",
        "const:575718:8"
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
      "005766dc",
      "PARAM",
      [
        "storage",
        "00ca7280",
        null,
        null
      ]
    ],
    [
      "005766e4",
      "PARAM",
      [
        "storage",
        "00575718",
        null,
        null
      ]
    ],
    [
      "005766e8",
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
      "005766dc",
      "PARAM",
      [
        "storage",
        "00ca7500",
        null,
        null
      ]
    ],
    [
      "005766e4",
      "PARAM",
      [
        "storage",
        "00575728",
        null,
        null
      ]
    ],
    [
      "005766e8",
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

- 旧版 [`005766cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005766b4.md#insn-005766cc) · [`005766e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005766b4.md#insn-005766e0) · [`005766e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005766b4.md#insn-005766e8)
- 新版 [`005766dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766dc) · [`005766f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766f0) · [`005766f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005766c4.md#insn-005766f8)

~~~diff
- 005766cc ["COPY", "tmp:0:8", ["const:280:8"]]
- 005766cc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005766cc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005766cc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005766dc ["COPY", "tmp:0:8", ["const:500:8"]]
+ 005766dc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005766dc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005766dc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005766cc bytes 21000a91
+ 005766dc bytes 21001491
- 005766e0 ["INT_ADD", "register:40f0:8", ["const:5766e0:8", "const:4:8"]]
- 005766e0 ["CALL", null, ["callee:00c59160:8"]]
+ 005766f0 ["INT_ADD", "register:40f0:8", ["const:5766f0:8", "const:4:8"]]
+ 005766f0 ["CALL", null, ["callee:00c59160:8"]]
- 005766e0 bytes fc891b94
+ 005766f0 bytes 9c8a1b94
- 005766e8 ["COPY", "tmp:0:8", ["const:2b0:8"]]
- 005766e8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 005766e8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 005766e8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 005766f8 ["COPY", "tmp:0:8", ["const:530:8"]]
+ 005766f8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 005766f8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 005766f8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 005766e8 bytes 21c00a91
+ 005766f8 bytes 21c01491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8df24533d2b7a7ab2fd8096298ad0f8"></a>

### [`0057670c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057670c.md) → [`0057671c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md) FUN_0057671c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d28.md) · 呼出先 4件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00550d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d38.md) · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00576760",
      "incomplete_value": false,
      "site": "00576778",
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
            "const:29a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576750",
      "incomplete_value": false,
      "site": "00576768",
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
            "const:325:8"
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
      "definition_site": "00576768",
      "incomplete_value": false,
      "site": "00576778",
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
            "const:2aa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576758",
      "incomplete_value": false,
      "site": "00576768",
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
            "const:335:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00576760",
      "PARAM",
      [
        "storage",
        "002a3325",
        null,
        "string"
      ]
    ],
    [
      "00576768",
      "PARAM",
      [
        "storage",
        "002a3335",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00576760",
      "PARAM",
      [
        "storage",
        "002a329a",
        null,
        "string"
      ]
    ],
    [
      "00576768",
      "PARAM",
      [
        "storage",
        "002a32aa",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057670c.md#insn-00576758) · [`00576768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057670c.md#insn-00576768) · [`0057671c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057670c.md#insn-0057671c)
- 新版 [`00576768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-00576768) · [`00576778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-00576778) · [`0057672c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057671c.md#insn-0057672c)

~~~diff
- 00576758 ["COPY", "tmp:0:8", ["const:335:8"]]
- 00576758 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00576758 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00576758 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00576768 ["COPY", "tmp:0:8", ["const:2aa:8"]]
+ 00576768 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00576768 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00576768 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00576758 bytes 63d40c91
+ 00576768 bytes 63a80a91
- 00576768 ["COPY", "register:0:8", ["register:4040:8"]]
- 00576768 ["INT_ADD", "register:40f0:8", ["const:576768:8", "const:4:8"]]
- 00576768 ["CALLIND", null, ["register:0:8"]]
+ 00576778 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00576778 ["INT_ADD", "register:40f0:8", ["const:576778:8", "const:4:8"]]
+ 00576778 ["CALLIND", null, ["register:0:8"]]
- 00576768 bytes 00013fd6
+ 00576778 bytes 00013fd6
- 0057671c ["INT_ADD", "register:40f0:8", ["const:57671c:8", "const:4:8"]]
- 0057671c ["CALL", null, ["callee:005891dc:8"]]
+ 0057672c ["INT_ADD", "register:40f0:8", ["const:57672c:8", "const:4:8"]]
+ 0057672c ["CALL", null, ["callee:005891dc:8"]]
- 0057671c bytes ac4a0094
+ 0057672c bytes ac4a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f53a987489d18f95c8816aee67e9df4a"></a>

### [`005767a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005767a0.md) → [`005767b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md) FUN_005767b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d2c.md) · 呼出先 4件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00550d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md) · 呼出先 4件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00576800",
      "incomplete_value": false,
      "site": "00576818",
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
            "const:d42:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005767f0",
      "incomplete_value": false,
      "site": "00576808",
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
            "const:dcd:8"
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
      "definition_site": "00576808",
      "incomplete_value": false,
      "site": "00576818",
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
            "const:896:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005767f8",
      "incomplete_value": false,
      "site": "00576808",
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
            "const:921:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00576800",
      "PARAM",
      [
        "storage",
        "002b0dcd",
        null,
        "string"
      ]
    ],
    [
      "00576808",
      "PARAM",
      [
        "storage",
        "002ad921",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00576800",
      "PARAM",
      [
        "storage",
        "002b0d42",
        null,
        "string"
      ]
    ],
    [
      "00576808",
      "PARAM",
      [
        "storage",
        "002ad896",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005767f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005767a0.md#insn-005767f8) · [`00576808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005767a0.md#insn-00576808) · [`005767bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005767a0.md#insn-005767bc)
- 新版 [`00576808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-00576808) · [`00576818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-00576818) · [`005767cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md#insn-005767cc)

~~~diff
- 005767f8 ["COPY", "tmp:0:8", ["const:921:8"]]
- 005767f8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 005767f8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 005767f8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00576808 ["COPY", "tmp:0:8", ["const:896:8"]]
+ 00576808 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00576808 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00576808 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 005767f8 bytes 63842491
+ 00576808 bytes 63582291
- 00576808 ["COPY", "register:0:8", ["register:4040:8"]]
- 00576808 ["INT_ADD", "register:40f0:8", ["const:576808:8", "const:4:8"]]
- 00576808 ["CALLIND", null, ["register:0:8"]]
+ 00576818 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00576818 ["INT_ADD", "register:40f0:8", ["const:576818:8", "const:4:8"]]
+ 00576818 ["CALLIND", null, ["register:0:8"]]
- 00576808 bytes 00013fd6
+ 00576818 bytes 00013fd6
- 005767bc ["INT_ADD", "register:40f0:8", ["const:5767bc:8", "const:4:8"]]
- 005767bc ["CALL", null, ["callee:005891dc:8"]]
+ 005767cc ["INT_ADD", "register:40f0:8", ["const:5767cc:8", "const:4:8"]]
+ 005767cc ["CALL", null, ["callee:005891dc:8"]]
- 005767bc bytes 844a0094
+ 005767cc bytes 844a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b7b384db1dc7f1956cb053614618009"></a>

### [`00576860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576860.md) → [`00576870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md) FUN_00576870

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d58.md) · 呼出先 4件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00550d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d68.md) · 呼出先 4件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005768b4",
      "incomplete_value": false,
      "site": "005768cc",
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
            "const:412:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005768a4",
      "incomplete_value": false,
      "site": "005768bc",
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
            "const:4b5:8"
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
      "definition_site": "005768bc",
      "incomplete_value": false,
      "site": "005768cc",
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
            "const:a75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005768ac",
      "incomplete_value": false,
      "site": "005768bc",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005768b4",
      "PARAM",
      [
        "storage",
        "002ba4b5",
        null,
        "string"
      ]
    ],
    [
      "005768bc",
      "PARAM",
      [
        "storage",
        "002aeb00",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005768b4",
      "PARAM",
      [
        "storage",
        "002ba412",
        null,
        "string"
      ]
    ],
    [
      "005768bc",
      "PARAM",
      [
        "storage",
        "002aea75",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005768ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576860.md#insn-005768ac) · [`005768bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576860.md#insn-005768bc) · [`00576870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576860.md#insn-00576870)
- 新版 [`005768bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-005768bc) · [`005768cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-005768cc) · [`00576880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576870.md#insn-00576880)

~~~diff
- 005768ac ["COPY", "tmp:0:8", ["const:b00:8"]]
- 005768ac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 005768ac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 005768ac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 005768bc ["COPY", "tmp:0:8", ["const:a75:8"]]
+ 005768bc ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 005768bc ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 005768bc ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 005768ac bytes 63002c91
+ 005768bc bytes 63d42991
- 005768bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005768bc ["INT_ADD", "register:40f0:8", ["const:5768bc:8", "const:4:8"]]
- 005768bc ["CALLIND", null, ["register:0:8"]]
+ 005768cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005768cc ["INT_ADD", "register:40f0:8", ["const:5768cc:8", "const:4:8"]]
+ 005768cc ["CALLIND", null, ["register:0:8"]]
- 005768bc bytes 00013fd6
+ 005768cc bytes 00013fd6
- 00576870 ["INT_ADD", "register:40f0:8", ["const:576870:8", "const:4:8"]]
- 00576870 ["CALL", null, ["callee:005891dc:8"]]
+ 00576880 ["INT_ADD", "register:40f0:8", ["const:576880:8", "const:4:8"]]
+ 00576880 ["CALL", null, ["callee:005891dc:8"]]
- 00576870 bytes 574a0094
+ 00576880 bytes 574a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f5046867a03d719e03ad63db55c65e8"></a>

### [`0057691c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057691c.md) → [`0057692c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md) FUN_0057692c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00550d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d5c.md) · 呼出先 8件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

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
      "definition_site": "00576968",
      "incomplete_value": true,
      "site": "00576980",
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
                "const:efb:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576958",
      "incomplete_value": true,
      "site": "00576970",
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
                "const:1a:8"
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
      "00576968",
      "READ",
      [
        "storage",
        "002b501a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00576968",
      "READ",
      [
        "storage",
        "002b4efb",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057691c.md#insn-00576938) · [`00576940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057691c.md#insn-00576940) · [`00576948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057691c.md#insn-00576948)
- 新版 [`00576948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576948) · [`00576950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576950) · [`00576958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057692c.md#insn-00576958)

~~~diff
- 00576938 ["INT_ADD", "register:40f0:8", ["const:576938:8", "const:4:8"]]
- 00576938 ["CALL", null, ["callee:005891dc:8"]]
+ 00576948 ["INT_ADD", "register:40f0:8", ["const:576948:8", "const:4:8"]]
+ 00576948 ["CALL", null, ["callee:005891dc:8"]]
- 00576938 bytes 254a0094
+ 00576948 bytes 254a0094
- 00576940 ["INT_ADD", "register:40f0:8", ["const:576940:8", "const:4:8"]]
- 00576940 ["CALL", null, ["callee:005894cc:8"]]
+ 00576950 ["INT_ADD", "register:40f0:8", ["const:576950:8", "const:4:8"]]
+ 00576950 ["CALL", null, ["callee:005894cc:8"]]
- 00576940 bytes df4a0094
+ 00576950 bytes df4a0094
- 00576948 ["COPY", "register:4048:8", ["const:2b5000:8"]]
+ 00576958 ["COPY", "register:4048:8", ["const:2b4000:8"]]
- 00576948 bytes e9e9fff0
+ 00576958 bytes e9e9ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5197eba901dba03bf6c12965afebd078"></a>

### [`00576a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a60.md) → [`00576a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md) FUN_00576a70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00576b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576b88.md) · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00576b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md) · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.89% / 新版 95.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00576a98",
      "incomplete_value": true,
      "site": "00576a9c",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576a88",
      "incomplete_value": true,
      "site": "00576a8c",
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
            "const:c00:8"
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
      "00576a9c",
      "DATA",
      [
        "storage",
        "00c6cc00",
        null,
        "undefined *"
      ]
    ],
    [
      "00576ac0",
      "READ",
      [
        "storage",
        "002a3339",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00576a9c",
      "DATA",
      [
        "storage",
        "00c6ce90",
        null,
        "undefined *"
      ]
    ],
    [
      "00576ac0",
      "READ",
      [
        "storage",
        "002a32ae",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a60.md#insn-00576a88) · [`00576a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a60.md#insn-00576a90) · [`00576a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a60.md#insn-00576a98)
- 新版 [`00576a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576a98) · [`00576aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576aa0) · [`00576aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md#insn-00576aa8)

~~~diff
- 00576a88 ["COPY", "tmp:0:8", ["const:c00:8"]]
- 00576a88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00576a88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00576a88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00576a98 ["COPY", "tmp:0:8", ["const:e90:8"]]
+ 00576a98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00576a98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00576a98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00576a88 bytes 08013091
+ 00576a98 bytes 08413a91
- 00576a90 ["INT_ADD", "register:40f0:8", ["const:576a90:8", "const:4:8"]]
- 00576a90 ["CALL", null, ["callee:005891dc:8"]]
+ 00576aa0 ["INT_ADD", "register:40f0:8", ["const:576aa0:8", "const:4:8"]]
+ 00576aa0 ["CALL", null, ["callee:005891dc:8"]]
- 00576a90 bytes cf490094
+ 00576aa0 bytes cf490094
- 00576a98 ["INT_ADD", "register:40f0:8", ["const:576a98:8", "const:4:8"]]
- 00576a98 ["CALL", null, ["callee:005894cc:8"]]
+ 00576aa8 ["INT_ADD", "register:40f0:8", ["const:576aa8:8", "const:4:8"]]
+ 00576aa8 ["CALL", null, ["callee:005894cc:8"]]
- 00576a98 bytes 894a0094
+ 00576aa8 bytes 894a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6ea4be3b6b5d580252a24bb0f230088"></a>

### [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) → [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) FUN_00576d0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00577678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md) [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md)
- 新版 呼出元 3件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.01% / 新版 98.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00576d80",
      "incomplete_value": true,
      "site": "00576d80",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:4fc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00576d70",
      "incomplete_value": true,
      "site": "00576d70",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:59f:8"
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
      "definition_site": "00576d84",
      "incomplete_value": true,
      "site": "00576d84",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00576d74",
      "incomplete_value": true,
      "site": "00576d74",
      "value": [
        "LOAD",
        "8",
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
      "00576d70",
      "READ",
      [
        "storage",
        "002bb59f",
        null,
        "string"
      ]
    ],
    [
      "00576d78",
      "READ",
      [
        "storage",
        "002bb5a5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00576d70",
      "READ",
      [
        "storage",
        "002bb4fc",
        null,
        "string"
      ]
    ],
    [
      "00576d78",
      "READ",
      [
        "storage",
        "002bb502",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00576d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md#insn-00576d40) · [`00576d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md#insn-00576d50) · [`00576d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md#insn-00576d5c)
- 新版 [`00576d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d50) · [`00576d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d60) · [`00576d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md#insn-00576d6c)

~~~diff
- 00576d40 ["INT_ADD", "register:40f0:8", ["const:576d40:8", "const:4:8"]]
- 00576d40 ["CALL", null, ["callee:005891dc:8"]]
+ 00576d50 ["INT_ADD", "register:40f0:8", ["const:576d50:8", "const:4:8"]]
+ 00576d50 ["CALL", null, ["callee:005891dc:8"]]
- 00576d40 bytes 23490094
+ 00576d50 bytes 23490094
- 00576d50 ["INT_ADD", "register:40f0:8", ["const:576d50:8", "const:4:8"]]
- 00576d50 ["CALL", null, ["callee:005894cc:8"]]
+ 00576d60 ["INT_ADD", "register:40f0:8", ["const:576d60:8", "const:4:8"]]
+ 00576d60 ["CALL", null, ["callee:005894cc:8"]]
- 00576d50 bytes db490094
+ 00576d60 bytes db490094
- 00576d5c ["COPY", "tmp:0:8", ["const:59f:8"]]
- 00576d5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00576d5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00576d5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00576d6c ["COPY", "tmp:0:8", ["const:4fc:8"]]
+ 00576d6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00576d6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00576d6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00576d5c bytes 297d1691
+ 00576d6c bytes 29f11391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-939fc0ceee5d0100a22a9d251ea9d7fe"></a>

### [`00577268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md) → [`00577278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md) FUN_00577278

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00577678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md) [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 2件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005772d8",
      "incomplete_value": true,
      "site": "005772ec",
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
                "const:7a7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005772c8",
      "incomplete_value": true,
      "site": "005772dc",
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
                "const:8bf:8"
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
      "definition_site": "005772f0",
      "incomplete_value": true,
      "site": "005772f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005772e0",
      "incomplete_value": true,
      "site": "005772e0",
      "value": [
        "LOAD",
        "8",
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
      "005772bc",
      "READ",
      [
        "storage",
        "002a43f2",
        null,
        "string"
      ]
    ],
    [
      "005772c4",
      "READ",
      [
        "storage",
        "002a43f8",
        null,
        "string"
      ]
    ],
    [
      "005772d8",
      "READ",
      [
        "storage",
        "002a68bf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005772bc",
      "READ",
      [
        "storage",
        "002a4367",
        null,
        "string"
      ]
    ],
    [
      "005772c4",
      "READ",
      [
        "storage",
        "002a436d",
        null,
        "string"
      ]
    ],
    [
      "005772d8",
      "READ",
      [
        "storage",
        "002a67a7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00577294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md#insn-00577294) · [`0057729c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md#insn-0057729c) · [`005772a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md#insn-005772a8)
- 新版 [`005772a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772a4) · [`005772ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772ac) · [`005772b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md#insn-005772b8)

~~~diff
- 00577294 ["INT_ADD", "register:40f0:8", ["const:577294:8", "const:4:8"]]
- 00577294 ["CALL", null, ["callee:005891dc:8"]]
+ 005772a4 ["INT_ADD", "register:40f0:8", ["const:5772a4:8", "const:4:8"]]
+ 005772a4 ["CALL", null, ["callee:005891dc:8"]]
- 00577294 bytes ce470094
+ 005772a4 bytes ce470094
- 0057729c ["INT_ADD", "register:40f0:8", ["const:57729c:8", "const:4:8"]]
- 0057729c ["CALL", null, ["callee:005894cc:8"]]
+ 005772ac ["INT_ADD", "register:40f0:8", ["const:5772ac:8", "const:4:8"]]
+ 005772ac ["CALL", null, ["callee:005894cc:8"]]
- 0057729c bytes 88480094
+ 005772ac bytes 88480094
- 005772a8 ["COPY", "tmp:0:8", ["const:3f2:8"]]
- 005772a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005772a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005772a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005772b8 ["COPY", "tmp:0:8", ["const:367:8"]]
+ 005772b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005772b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005772b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005772a8 bytes 29c90f91
+ 005772b8 bytes 299d0d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84da4d4abcfce9e0c6515b81c0d41595"></a>

### [`005774ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005774ac.md) → [`005774bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005774bc.md) FUN_005774bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.33% / 新版 89.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00577518",
      "incomplete_value": true,
      "site": "00577518",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:73c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00577508",
      "incomplete_value": true,
      "site": "00577508",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7df:8"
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
      "definition_site": "00577520",
      "incomplete_value": true,
      "site": "00577520",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00577510",
      "incomplete_value": true,
      "site": "00577510",
      "value": [
        "LOAD",
        "8",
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
      "00577500",
      "READ",
      [
        "storage",
        "002bc7df",
        null,
        "string"
      ]
    ],
    [
      "00577508",
      "READ",
      [
        "storage",
        "002bc7e4",
        null,
        "string"
      ]
    ],
    [
      "0057751c",
      "READ",
      [
        "storage",
        "002a68bf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00577500",
      "READ",
      [
        "storage",
        "002bc73c",
        null,
        "string"
      ]
    ],
    [
      "00577508",
      "READ",
      [
        "storage",
        "002bc741",
        null,
        "string"
      ]
    ],
    [
      "0057751c",
      "READ",
      [
        "storage",
        "002a67a7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00577500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005774ac.md#insn-00577500) · [`005774d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005774ac.md#insn-005774d8) · [`005774e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005774ac.md#insn-005774e0)
- 新版 [`00577510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005774bc.md#insn-00577510) · [`005774e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005774bc.md#insn-005774e8) · [`005774f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005774bc.md#insn-005774f0)

~~~diff
- 00577500 ["COPY", "tmp:0:8", ["const:8bf:8"]]
- 00577500 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00577500 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00577500 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00577510 ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 00577510 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00577510 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00577510 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00577500 bytes 29fd2291
+ 00577510 bytes 299d1e91
- 005774d8 ["INT_ADD", "register:40f0:8", ["const:5774d8:8", "const:4:8"]]
- 005774d8 ["CALL", null, ["callee:005891dc:8"]]
+ 005774e8 ["INT_ADD", "register:40f0:8", ["const:5774e8:8", "const:4:8"]]
+ 005774e8 ["CALL", null, ["callee:005891dc:8"]]
- 005774d8 bytes 3d470094
+ 005774e8 bytes 3d470094
- 005774e0 ["INT_ADD", "register:40f0:8", ["const:5774e0:8", "const:4:8"]]
- 005774e0 ["CALL", null, ["callee:005894cc:8"]]
+ 005774f0 ["INT_ADD", "register:40f0:8", ["const:5774f0:8", "const:4:8"]]
+ 005774f0 ["CALL", null, ["callee:005894cc:8"]]
- 005774e0 bytes f7470094
+ 005774f0 bytes f7470094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed0d3b915ab24ed33d5d97106cca951d"></a>

### [`00577678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md) → [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) FUN_00577688

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d64.md) · 呼出先 15件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) [`00577268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md) [`005773e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md)
- 新版 呼出元 1件 [`00550d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d74.md) · 呼出先 15件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`00577278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md) [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005777c4",
      "incomplete_value": false,
      "site": "005777cc",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005777b4",
      "incomplete_value": false,
      "site": "005777bc",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005777dc",
      "incomplete_value": false,
      "site": "005777dc",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005777cc",
      "incomplete_value": false,
      "site": "005777cc",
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
            "const:c00:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00577888",
      "incomplete_value": true,
      "site": "00577888",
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
            "const:5b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00577878",
      "incomplete_value": true,
      "site": "00577878",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005776f0",
      "READ",
      [
        "storage",
        "002ba4c1",
        null,
        "string"
      ]
    ],
    [
      "005777cc",
      "DATA",
      [
        "storage",
        "00c6cf20",
        null,
        "undefined *"
      ]
    ],
    [
      "005777dc",
      "DATA",
      [
        "storage",
        "00c6cc00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005776f0",
      "READ",
      [
        "storage",
        "002ba41e",
        null,
        "string"
      ]
    ],
    [
      "005777cc",
      "DATA",
      [
        "storage",
        "00c6d1b0",
        null,
        "undefined *"
      ]
    ],
    [
      "005777dc",
      "DATA",
      [
        "storage",
        "00c6ce90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005777ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md#insn-005777ac) · [`005777f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md#insn-005777f4) · [`00577878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md#insn-00577878)
- 新版 [`005777bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md#insn-005777bc) · [`00577804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md#insn-00577804) · [`00577888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md#insn-00577888)

~~~diff
- 005777ac ["INT_ADD", "register:40f0:8", ["const:5777ac:8", "const:4:8"]]
- 005777ac ["CALL", null, ["callee:00c591c0:8"]]
+ 005777bc ["INT_ADD", "register:40f0:8", ["const:5777bc:8", "const:4:8"]]
+ 005777bc ["CALL", null, ["callee:00c591c0:8"]]
- 005777ac bytes e1851b94
+ 005777bc bytes 81861b94
- 005777f4 ["COPY", "tmp:0:8", ["const:338:8"]]
- 005777f4 ["INT_CARRY", "register:105:1", ["register:40b8:8", "tmp:0:8"]]
- 005777f4 ["INT_SCARRY", "register:106:1", ["register:40b8:8", "tmp:0:8"]]
- 005777f4 ["INT_ADD", "tmp:1:8", ["register:40b8:8", "tmp:0:8"]]
+ 00577804 ["COPY", "tmp:0:8", ["const:5b8:8"]]
+ 00577804 ["INT_CARRY", "register:105:1", ["register:40b8:8", "tmp:0:8"]]
+ 00577804 ["INT_SCARRY", "register:106:1", ["register:40b8:8", "tmp:0:8"]]
+ 00577804 ["INT_ADD", "tmp:1:8", ["register:40b8:8", "tmp:0:8"]]
- 005777f4 bytes f7e20c91
+ 00577804 bytes f7e21691
- 00577878 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:330:8"]]
- 00577878 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00577888 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5b0:8"]]
+ 00577888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00577878 bytes 099901f9
+ 00577888 bytes 09d902f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13754c4a62ddfa6993b988ee48827407"></a>

### [`005779d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005779d8.md) → [`005779e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005779e8.md) FUN_005779e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00577b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577b4c.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00577b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577b5c.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.31% / 新版 95.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00577a08",
      "incomplete_value": false,
      "site": "00577a08",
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
            "const:f18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005779f8",
      "incomplete_value": false,
      "site": "005779f8",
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
            "const:c88:8"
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
      "00577a08",
      "DATA",
      [
        "storage",
        "00c6cc88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00577a08",
      "DATA",
      [
        "storage",
        "00c6cf18",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005779f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005779d8.md#insn-005779f0) · [`005779f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005779d8.md#insn-005779f4)
- 新版 [`00577a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005779e8.md#insn-00577a00) · [`00577a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005779e8.md#insn-00577a04)

~~~diff
- 005779f0 ["COPY", "tmp:0:8", ["const:c88:8"]]
- 005779f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005779f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005779f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00577a00 ["COPY", "tmp:0:8", ["const:f18:8"]]
+ 00577a00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00577a00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00577a00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005779f0 bytes 08213291
+ 00577a00 bytes 08613c91
- 005779f4 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 005779f4 bytes f40300aa
+ 00577a04 ["COPY", "register:40a0:8", ["register:4000:8"]]
+ 00577a04 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce8db8a120930569555b6575fe6d84fe"></a>

### [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) → [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) FUN_00577c50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 16件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) [`005773e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md) [`005774ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005774ac.md)
- 新版 呼出元 0件  · 呼出先 16件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md) [`005774bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005774bc.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 95.67% / 新版 95.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00577d90",
      "incomplete_value": false,
      "site": "00577d98",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00577d80",
      "incomplete_value": false,
      "site": "00577d88",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00577e54",
      "incomplete_value": true,
      "site": "00577e54",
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
            "const:5b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00577e44",
      "incomplete_value": true,
      "site": "00577e44",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00577e50",
      "incomplete_value": true,
      "site": "00577e50",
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
      "definition_site": "00577e40",
      "incomplete_value": true,
      "site": "00577e40",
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
      "00577cbc",
      "READ",
      [
        "storage",
        "002ba4c1",
        null,
        "string"
      ]
    ],
    [
      "00577d98",
      "DATA",
      [
        "storage",
        "00c6cf20",
        null,
        "undefined *"
      ]
    ],
    [
      "00577da8",
      "DATA",
      [
        "storage",
        "00c6cc00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00577cbc",
      "READ",
      [
        "storage",
        "002ba41e",
        null,
        "string"
      ]
    ],
    [
      "00577d98",
      "DATA",
      [
        "storage",
        "00c6d1b0",
        null,
        "undefined *"
      ]
    ],
    [
      "00577da8",
      "DATA",
      [
        "storage",
        "00c6ce90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00577d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md#insn-00577d78) · [`00577e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md#insn-00577e44) · [`00577e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md#insn-00577e50)
- 新版 [`00577d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md#insn-00577d88) · [`00577e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md#insn-00577e54) · [`00577e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md#insn-00577e60)

~~~diff
- 00577d78 ["INT_ADD", "register:40f0:8", ["const:577d78:8", "const:4:8"]]
- 00577d78 ["CALL", null, ["callee:00c591c0:8"]]
+ 00577d88 ["INT_ADD", "register:40f0:8", ["const:577d88:8", "const:4:8"]]
+ 00577d88 ["CALL", null, ["callee:00c591c0:8"]]
- 00577d78 bytes 6e841b94
+ 00577d88 bytes 0e851b94
- 00577e44 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:330:8"]]
- 00577e44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00577e54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5b0:8"]]
+ 00577e54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00577e44 bytes 099901f9
+ 00577e54 bytes 09d902f9
- 00577e50 ["INT_ADD", "register:40f0:8", ["const:577e50:8", "const:4:8"]]
- 00577e50 ["CALL", null, ["callee:0043bf14:8"]]
+ 00577e60 ["INT_ADD", "register:40f0:8", ["const:577e60:8", "const:4:8"]]
+ 00577e60 ["CALL", null, ["callee:0043bf14:8"]]
- 00577e50 bytes 2d10fb97
+ 00577e60 bytes 2d10fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11603f424b5e0fad19429f25536a9daa"></a>

### [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) → [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) FUN_00577ff0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 16件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) [`00577268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577268.md) [`005773e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md)
- 新版 呼出元 0件  · 呼出先 16件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`00577278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577278.md) [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 94.71% / 新版 94.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00578148",
      "incomplete_value": false,
      "site": "00578148",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578138",
      "incomplete_value": false,
      "site": "00578138",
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
            "const:c00:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "005781f4",
      "incomplete_value": true,
      "site": "005781f4",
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
            "const:5b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005781e4",
      "incomplete_value": true,
      "site": "005781e4",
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
            "const:330:8"
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005781f0",
      "incomplete_value": true,
      "site": "005781f0",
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
      "definition_site": "005781e0",
      "incomplete_value": true,
      "site": "005781e0",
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
      "0057805c",
      "READ",
      [
        "storage",
        "002ba4c1",
        null,
        "string"
      ]
    ],
    [
      "00578138",
      "DATA",
      [
        "storage",
        "00c6cf20",
        null,
        "undefined *"
      ]
    ],
    [
      "00578148",
      "DATA",
      [
        "storage",
        "00c6cc00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057805c",
      "READ",
      [
        "storage",
        "002ba41e",
        null,
        "string"
      ]
    ],
    [
      "00578138",
      "DATA",
      [
        "storage",
        "00c6d1b0",
        null,
        "undefined *"
      ]
    ],
    [
      "00578148",
      "DATA",
      [
        "storage",
        "00c6ce90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005781e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md#insn-005781e4) · [`005781f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md#insn-005781f0) · [`0057802c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md#insn-0057802c)
- 新版 [`005781f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md#insn-005781f4) · [`00578200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md#insn-00578200) · [`0057803c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md#insn-0057803c)

~~~diff
- 005781e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:330:8"]]
- 005781e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 005781f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5b0:8"]]
+ 005781f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 005781e4 bytes 099901f9
+ 005781f4 bytes 09d902f9
- 005781f0 ["INT_ADD", "register:40f0:8", ["const:5781f0:8", "const:4:8"]]
- 005781f0 ["CALL", null, ["callee:0043bf14:8"]]
+ 00578200 ["INT_ADD", "register:40f0:8", ["const:578200:8", "const:4:8"]]
+ 00578200 ["CALL", null, ["callee:0043bf14:8"]]
- 005781f0 bytes 450ffb97
+ 00578200 bytes 450ffb97
- 0057802c ["INT_ADD", "register:40f0:8", ["const:57802c:8", "const:4:8"]]
- 0057802c ["CALL", null, ["callee:005891dc:8"]]
+ 0057803c ["INT_ADD", "register:40f0:8", ["const:57803c:8", "const:4:8"]]
+ 0057803c ["CALL", null, ["callee:005891dc:8"]]
- 0057802c bytes 68440094
+ 0057803c bytes 68440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-619cec934754368ddec635314c7dcc41"></a>

### [`00578380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md) → [`00578390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md) FUN_00578390

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00578524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578524.md) · 呼出先 10件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`0057c580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c580.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00578534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578534.md) · 呼出先 10件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`0057c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.15% / 新版 95.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005783bc",
      "incomplete_value": false,
      "site": "005783c0",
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
            "const:f38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005783ac",
      "incomplete_value": false,
      "site": "005783b0",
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
            "const:ca8:8"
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
      "005783c0",
      "DATA",
      [
        "storage",
        "00c6cca8",
        null,
        "undefined *"
      ]
    ],
    [
      "005783e4",
      "READ",
      [
        "storage",
        "002a3339",
        null,
        "string"
      ]
    ],
    [
      "00578484",
      "PARAM",
      [
        "storage",
        "00ca7330",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005783c0",
      "DATA",
      [
        "storage",
        "00c6cf38",
        null,
        "undefined *"
      ]
    ],
    [
      "005783e4",
      "READ",
      [
        "storage",
        "002a32ae",
        null,
        "string"
      ]
    ],
    [
      "00578484",
      "PARAM",
      [
        "storage",
        "00ca75b0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005783ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md#insn-005783ac) · [`005783b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md#insn-005783b4) · [`005783bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md#insn-005783bc)
- 新版 [`005783bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md#insn-005783bc) · [`005783c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md#insn-005783c4) · [`005783cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md#insn-005783cc)

~~~diff
- 005783ac ["COPY", "tmp:0:8", ["const:ca8:8"]]
- 005783ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005783ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005783ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005783bc ["COPY", "tmp:0:8", ["const:f38:8"]]
+ 005783bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005783bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005783bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005783ac bytes 08a13291
+ 005783bc bytes 08e13c91
- 005783b4 ["INT_ADD", "register:40f0:8", ["const:5783b4:8", "const:4:8"]]
- 005783b4 ["CALL", null, ["callee:005891dc:8"]]
+ 005783c4 ["INT_ADD", "register:40f0:8", ["const:5783c4:8", "const:4:8"]]
+ 005783c4 ["CALL", null, ["callee:005891dc:8"]]
- 005783b4 bytes 86430094
+ 005783c4 bytes 86430094
- 005783bc ["INT_ADD", "register:40f0:8", ["const:5783bc:8", "const:4:8"]]
- 005783bc ["CALL", null, ["callee:005894cc:8"]]
+ 005783cc ["INT_ADD", "register:40f0:8", ["const:5783cc:8", "const:4:8"]]
+ 005783cc ["CALL", null, ["callee:005894cc:8"]]
- 005783bc bytes 40440094
+ 005783cc bytes 40440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4448d2ed386016ea5639058dfda43cf6"></a>

### [`005786bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/005786bc.md) → [`005786cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/005786cc.md) FUN_005786cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 92.54% / 新版 92.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578738",
      "incomplete_value": true,
      "site": "00578738",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:89c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578728",
      "incomplete_value": true,
      "site": "00578728",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:927:8"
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
      "definition_site": "00578750",
      "incomplete_value": true,
      "site": "00578760",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:1c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578740",
      "incomplete_value": true,
      "site": "00578750",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:2e7:8"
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
      "definition_site": "00578764",
      "incomplete_value": true,
      "site": "00578764",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00578754",
      "incomplete_value": true,
      "site": "00578754",
      "value": [
        "LOAD",
        "8",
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
      "00578724",
      "READ",
      [
        "storage",
        "002ad927",
        null,
        "string"
      ]
    ],
    [
      "00578750",
      "READ",
      [
        "storage",
        "002b62e7",
        null,
        "string"
      ]
    ],
    [
      "00578754",
      "READ",
      [
        "storage",
        "002b62f6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578724",
      "READ",
      [
        "storage",
        "002ad89c",
        null,
        "string"
      ]
    ],
    [
      "00578750",
      "READ",
      [
        "storage",
        "002b61c8",
        null,
        "string"
      ]
    ],
    [
      "00578754",
      "READ",
      [
        "storage",
        "002b61d7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00578738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/005786bc.md#insn-00578738) · [`005787b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/005786bc.md#insn-005787b4) · [`005788e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/005786bc.md#insn-005788e4)
- 新版 [`00578748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/005786cc.md#insn-00578748) · [`005787c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/005786cc.md#insn-005787c4) · [`005788f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/005786cc.md#insn-005788f4)

~~~diff
- 00578738 ["COPY", "tmp:0:8", ["const:2e7:8"]]
- 00578738 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00578738 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00578738 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00578748 ["COPY", "tmp:0:8", ["const:1c8:8"]]
+ 00578748 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00578748 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00578748 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00578738 bytes 089d0b91
+ 00578748 bytes 08210791
- 005787b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:328:8"]]
- 005787b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:4"]]
+ 005787c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5a8:8"]]
+ 005787c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:4"]]
- 005787b4 bytes 162903b9
+ 005787c4 bytes 16a905b9
- 005788e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:310:8"]]
- 005788e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 005788f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:590:8"]]
+ 005788f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 005788e4 bytes 098901f9
+ 005788f4 bytes 09c902f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-235bf1fdd000255811f4dafa35c5232a"></a>

### [`00578af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578af0.md) → [`00578b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578b00.md) FUN_00578b00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 11件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.61% / 新版 89.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578b5c",
      "incomplete_value": true,
      "site": "00578b5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578b4c",
      "incomplete_value": true,
      "site": "00578b4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:927:8"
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
      "definition_site": "00578b70",
      "incomplete_value": true,
      "site": "00578b78",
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
                "const:7a7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578b60",
      "incomplete_value": true,
      "site": "00578b68",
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
                "const:8bf:8"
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
      "definition_site": "00578b7c",
      "incomplete_value": true,
      "site": "00578b7c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00578b6c",
      "incomplete_value": true,
      "site": "00578b6c",
      "value": [
        "LOAD",
        "8",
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
      "00578b4c",
      "READ",
      [
        "storage",
        "002ad927",
        null,
        "string"
      ]
    ],
    [
      "00578b70",
      "READ",
      [
        "storage",
        "002a68bf",
        null,
        "string"
      ]
    ],
    [
      "00578b74",
      "READ",
      [
        "storage",
        "002a68cd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578b4c",
      "READ",
      [
        "storage",
        "002ad89c",
        null,
        "string"
      ]
    ],
    [
      "00578b70",
      "READ",
      [
        "storage",
        "002a67a7",
        null,
        "string"
      ]
    ],
    [
      "00578b74",
      "READ",
      [
        "storage",
        "002a67b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00578b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578af0.md#insn-00578b5c) · [`00578b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578af0.md#insn-00578b7c) · [`00578b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578af0.md#insn-00578b18)
- 新版 [`00578b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578b00.md#insn-00578b6c) · [`00578b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578b00.md#insn-00578b8c) · [`00578b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578b00.md#insn-00578b28)

~~~diff
- 00578b5c ["COPY", "tmp:0:8", ["const:8bf:8"]]
- 00578b5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00578b5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00578b5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00578b6c ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 00578b6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00578b6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00578b6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00578b5c bytes 08fd2291
+ 00578b6c bytes 089d1e91
- 00578b7c ["INT_ADD", "register:40f0:8", ["const:578b7c:8", "const:4:8"]]
- 00578b7c ["CALL", null, ["callee:00589690:8"]]
+ 00578b8c ["INT_ADD", "register:40f0:8", ["const:578b8c:8", "const:4:8"]]
+ 00578b8c ["CALL", null, ["callee:00589690:8"]]
- 00578b7c bytes c1420094
+ 00578b8c bytes c1420094
- 00578b18 ["INT_ADD", "register:40f0:8", ["const:578b18:8", "const:4:8"]]
- 00578b18 ["CALL", null, ["callee:005891dc:8"]]
+ 00578b28 ["INT_ADD", "register:40f0:8", ["const:578b28:8", "const:4:8"]]
+ 00578b28 ["CALL", null, ["callee:005891dc:8"]]
- 00578b18 bytes ad410094
+ 00578b28 bytes ad410094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f932df42dfc98e488e0c704d14cb7488"></a>

### [`00578c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578c70.md) → [`00578c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md) FUN_00578c80

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578cd8",
      "incomplete_value": true,
      "site": "00578cd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5ba:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578cc8",
      "incomplete_value": true,
      "site": "00578cc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:645:8"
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
      "definition_site": "00578ce0",
      "incomplete_value": true,
      "site": "00578ce0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00578cd0",
      "incomplete_value": true,
      "site": "00578cd0",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578cdc",
      "incomplete_value": true,
      "site": "00578cf0",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:1e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578ccc",
      "incomplete_value": true,
      "site": "00578ce0",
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
                "const:2b6000:8"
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
      "00578cc0",
      "READ",
      [
        "storage",
        "002ab645",
        null,
        "string"
      ]
    ],
    [
      "00578cc8",
      "READ",
      [
        "storage",
        "002ab64a",
        null,
        "string"
      ]
    ],
    [
      "00578cdc",
      "READ",
      [
        "storage",
        "002b62ff",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578cc0",
      "READ",
      [
        "storage",
        "002ab5ba",
        null,
        "string"
      ]
    ],
    [
      "00578cc8",
      "READ",
      [
        "storage",
        "002ab5bf",
        null,
        "string"
      ]
    ],
    [
      "00578cdc",
      "READ",
      [
        "storage",
        "002b61e0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00578cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578c70.md#insn-00578cc0) · [`00578c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578c70.md#insn-00578c98) · [`00578ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578c70.md#insn-00578ca0)
- 新版 [`00578cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md#insn-00578cd0) · [`00578ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md#insn-00578ca8) · [`00578cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md#insn-00578cb0)

~~~diff
- 00578cc0 ["COPY", "tmp:0:8", ["const:2ff:8"]]
- 00578cc0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00578cc0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00578cc0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00578cd0 ["COPY", "tmp:0:8", ["const:1e0:8"]]
+ 00578cd0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00578cd0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00578cd0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00578cc0 bytes 29fd0b91
+ 00578cd0 bytes 29810791
- 00578c98 ["INT_ADD", "register:40f0:8", ["const:578c98:8", "const:4:8"]]
- 00578c98 ["CALL", null, ["callee:005891dc:8"]]
+ 00578ca8 ["INT_ADD", "register:40f0:8", ["const:578ca8:8", "const:4:8"]]
+ 00578ca8 ["CALL", null, ["callee:005891dc:8"]]
- 00578c98 bytes 4d410094
+ 00578ca8 bytes 4d410094
- 00578ca0 ["INT_ADD", "register:40f0:8", ["const:578ca0:8", "const:4:8"]]
- 00578ca0 ["CALL", null, ["callee:005894cc:8"]]
+ 00578cb0 ["INT_ADD", "register:40f0:8", ["const:578cb0:8", "const:4:8"]]
+ 00578cb0 ["CALL", null, ["callee:005894cc:8"]]
- 00578ca0 bytes 07420094
+ 00578cb0 bytes 07420094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-757f50df2b8041c93f1dcf9c635bb9a6"></a>

### [`00578e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578e0c.md) → [`00578e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578e1c.md) FUN_00578e1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.80% / 新版 91.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578e68",
      "incomplete_value": true,
      "site": "00578e68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:df3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578e58",
      "incomplete_value": true,
      "site": "00578e58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e7e:8"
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
      "definition_site": "00578e6c",
      "incomplete_value": true,
      "site": "00578e6c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00578e5c",
      "incomplete_value": true,
      "site": "00578e5c",
      "value": [
        "LOAD",
        "8",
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
      "00578e58",
      "READ",
      [
        "storage",
        "002a8e7e",
        null,
        "string"
      ]
    ],
    [
      "00578e60",
      "READ",
      [
        "storage",
        "002a8e83",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578e58",
      "READ",
      [
        "storage",
        "002a8df3",
        null,
        "string"
      ]
    ],
    [
      "00578e60",
      "READ",
      [
        "storage",
        "002a8df8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00578e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578e0c.md#insn-00578e30) · [`00578e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578e0c.md#insn-00578e38) · [`00578e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578e0c.md#insn-00578e44)
- 新版 [`00578e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578e1c.md#insn-00578e40) · [`00578e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578e1c.md#insn-00578e48) · [`00578e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578e1c.md#insn-00578e54)

~~~diff
- 00578e30 ["INT_ADD", "register:40f0:8", ["const:578e30:8", "const:4:8"]]
- 00578e30 ["CALL", null, ["callee:005891dc:8"]]
+ 00578e40 ["INT_ADD", "register:40f0:8", ["const:578e40:8", "const:4:8"]]
+ 00578e40 ["CALL", null, ["callee:005891dc:8"]]
- 00578e30 bytes e7400094
+ 00578e40 bytes e7400094
- 00578e38 ["INT_ADD", "register:40f0:8", ["const:578e38:8", "const:4:8"]]
- 00578e38 ["CALL", null, ["callee:005894cc:8"]]
+ 00578e48 ["INT_ADD", "register:40f0:8", ["const:578e48:8", "const:4:8"]]
+ 00578e48 ["CALL", null, ["callee:005894cc:8"]]
- 00578e38 bytes a1410094
+ 00578e48 bytes a1410094
- 00578e44 ["COPY", "tmp:0:8", ["const:e7e:8"]]
- 00578e44 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00578e44 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00578e44 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00578e54 ["COPY", "tmp:0:8", ["const:df3:8"]]
+ 00578e54 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00578e54 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00578e54 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00578e44 bytes 29f93991
+ 00578e54 bytes 29cd3791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b49bc941e7f3009c6a26f3e098bb7e48"></a>

### [`00578f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578f3c.md) → [`00578f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578f4c.md) FUN_00578f4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00578f98",
      "incomplete_value": true,
      "site": "00578f98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00578f88",
      "incomplete_value": true,
      "site": "00578f88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ddb:8"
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
      "definition_site": "00578f9c",
      "incomplete_value": true,
      "site": "00578f9c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00578f8c",
      "incomplete_value": true,
      "site": "00578f8c",
      "value": [
        "LOAD",
        "8",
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
      "00578f88",
      "READ",
      [
        "storage",
        "002b0ddb",
        null,
        "string"
      ]
    ],
    [
      "00578f90",
      "READ",
      [
        "storage",
        "002b0de0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00578f88",
      "READ",
      [
        "storage",
        "002b0d50",
        null,
        "string"
      ]
    ],
    [
      "00578f90",
      "READ",
      [
        "storage",
        "002b0d55",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00578f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578f3c.md#insn-00578f60) · [`00578f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578f3c.md#insn-00578f68) · [`00578f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578f3c.md#insn-00578f74)
- 新版 [`00578f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578f4c.md#insn-00578f70) · [`00578f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578f4c.md#insn-00578f78) · [`00578f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578f4c.md#insn-00578f84)

~~~diff
- 00578f60 ["INT_ADD", "register:40f0:8", ["const:578f60:8", "const:4:8"]]
- 00578f60 ["CALL", null, ["callee:005891dc:8"]]
+ 00578f70 ["INT_ADD", "register:40f0:8", ["const:578f70:8", "const:4:8"]]
+ 00578f70 ["CALL", null, ["callee:005891dc:8"]]
- 00578f60 bytes 9b400094
+ 00578f70 bytes 9b400094
- 00578f68 ["INT_ADD", "register:40f0:8", ["const:578f68:8", "const:4:8"]]
- 00578f68 ["CALL", null, ["callee:005894cc:8"]]
+ 00578f78 ["INT_ADD", "register:40f0:8", ["const:578f78:8", "const:4:8"]]
+ 00578f78 ["CALL", null, ["callee:005894cc:8"]]
- 00578f68 bytes 55410094
+ 00578f78 bytes 55410094
- 00578f74 ["COPY", "tmp:0:8", ["const:ddb:8"]]
- 00578f74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00578f74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00578f74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00578f84 ["COPY", "tmp:0:8", ["const:d50:8"]]
+ 00578f84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00578f84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00578f84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00578f74 bytes 296d3791
+ 00578f84 bytes 29413591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c89d9253e6f0ac39fa4b11e65a30b8b"></a>

### [`005790ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/005790ac.md) → [`005790bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/005790bc.md) FUN_005790bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00579108",
      "incomplete_value": true,
      "site": "00579108",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cce:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005790f8",
      "incomplete_value": true,
      "site": "005790f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ded:8"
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
      "definition_site": "0057910c",
      "incomplete_value": true,
      "site": "0057910c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005790fc",
      "incomplete_value": true,
      "site": "005790fc",
      "value": [
        "LOAD",
        "8",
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
      "005790f8",
      "READ",
      [
        "storage",
        "002b3ded",
        null,
        "string"
      ]
    ],
    [
      "00579100",
      "READ",
      [
        "storage",
        "002b3df2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005790f8",
      "READ",
      [
        "storage",
        "002b3cce",
        null,
        "string"
      ]
    ],
    [
      "00579100",
      "READ",
      [
        "storage",
        "002b3cd3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005790d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/005790ac.md#insn-005790d0) · [`005790d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/005790ac.md#insn-005790d8) · [`005790e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/005790ac.md#insn-005790e4)
- 新版 [`005790e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/005790bc.md#insn-005790e0) · [`005790e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/005790bc.md#insn-005790e8) · [`005790f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/005790bc.md#insn-005790f4)

~~~diff
- 005790d0 ["INT_ADD", "register:40f0:8", ["const:5790d0:8", "const:4:8"]]
- 005790d0 ["CALL", null, ["callee:005891dc:8"]]
+ 005790e0 ["INT_ADD", "register:40f0:8", ["const:5790e0:8", "const:4:8"]]
+ 005790e0 ["CALL", null, ["callee:005891dc:8"]]
- 005790d0 bytes 3f400094
+ 005790e0 bytes 3f400094
- 005790d8 ["INT_ADD", "register:40f0:8", ["const:5790d8:8", "const:4:8"]]
- 005790d8 ["CALL", null, ["callee:005894cc:8"]]
+ 005790e8 ["INT_ADD", "register:40f0:8", ["const:5790e8:8", "const:4:8"]]
+ 005790e8 ["CALL", null, ["callee:005894cc:8"]]
- 005790d8 bytes f9400094
+ 005790e8 bytes f9400094
- 005790e4 ["COPY", "tmp:0:8", ["const:ded:8"]]
- 005790e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005790e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005790e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005790f4 ["COPY", "tmp:0:8", ["const:cce:8"]]
+ 005790f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005790f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005790f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005790e4 bytes 29b53791
+ 005790f4 bytes 29393391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbb828a7a9f04d104df3196ad38a3d2b"></a>

### [`0057921c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md) → [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) FUN_0057922c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 19件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`00579884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 0件  · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`00579894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 93.12% / 新版 93.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057938c",
      "incomplete_value": true,
      "site": "0057938c",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057937c",
      "incomplete_value": true,
      "site": "0057937c",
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
    "ordinal": 31,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00579600",
      "incomplete_value": true,
      "site": "00579600",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005795f0",
      "incomplete_value": true,
      "site": "005795f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:933:8"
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00579604",
      "incomplete_value": true,
      "site": "00579604",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005795f4",
      "incomplete_value": true,
      "site": "005795f4",
      "value": [
        "LOAD",
        "8",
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
      "00579308",
      "READ",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "0057936c",
      "DATA",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "0057937c",
      "WRITE",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00579308",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0057936c",
      "DATA",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0057937c",
      "WRITE",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057937c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md#insn-0057937c) · [`00579388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md#insn-00579388) · [`00579600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md#insn-00579600)
- 新版 [`0057938c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md#insn-0057938c) · [`00579398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md#insn-00579398) · [`00579610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md#insn-00579610)

~~~diff
- 0057937c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2f8:8"]]
- 0057937c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 0057938c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:578:8"]]
+ 0057938c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0057937c bytes 097d01f9
+ 0057938c bytes 09bd02f9
- 00579388 ["INT_ADD", "register:40f0:8", ["const:579388:8", "const:4:8"]]
- 00579388 ["CALL", null, ["callee:0043bf14:8"]]
+ 00579398 ["INT_ADD", "register:40f0:8", ["const:579398:8", "const:4:8"]]
+ 00579398 ["CALL", null, ["callee:0043bf14:8"]]
- 00579388 bytes df0afb97
+ 00579398 bytes df0afb97
- 00579600 ["INT_ADD", "register:40f0:8", ["const:579600:8", "const:4:8"]]
- 00579600 ["CALL", null, ["callee:00c591c0:8"]]
+ 00579610 ["INT_ADD", "register:40f0:8", ["const:579610:8", "const:4:8"]]
+ 00579610 ["CALL", null, ["callee:00c591c0:8"]]
- 00579600 bytes 4c7e1b94
+ 00579610 bytes ec7e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-269d4785158b46ee655d8ea2ade5fa47"></a>

### [`00579884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md) → [`00579894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md) FUN_00579894

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0057921c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/0057921c.md) · 呼出先 11件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md) [`00597dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dec.md) [`00597df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597df4.md)
- 新版 呼出元 1件 [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) · 呼出先 11件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00597e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597e04.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00579a34",
      "incomplete_value": false,
      "site": "00579a3c",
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
            "const:d5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00579a24",
      "incomplete_value": false,
      "site": "00579a2c",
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
            "const:de9:8"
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
      "definition_site": "00579a98",
      "incomplete_value": false,
      "site": "00579aa0",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00579a88",
      "incomplete_value": false,
      "site": "00579a90",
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
            "const:653:8"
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
      "definition_site": "00579af8",
      "incomplete_value": false,
      "site": "00579b08",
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
            "const:376:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00579ae8",
      "incomplete_value": false,
      "site": "00579af8",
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
            "const:401:8"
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
      "00579a34",
      "PARAM",
      [
        "storage",
        "002b0de9",
        null,
        "string"
      ]
    ],
    [
      "00579a98",
      "PARAM",
      [
        "storage",
        "002ab653",
        null,
        "string"
      ]
    ],
    [
      "00579af8",
      "PARAM",
      [
        "storage",
        "002a4401",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00579a34",
      "PARAM",
      [
        "storage",
        "002b0d5e",
        null,
        "string"
      ]
    ],
    [
      "00579a98",
      "PARAM",
      [
        "storage",
        "002ab5c8",
        null,
        "string"
      ]
    ],
    [
      "00579af8",
      "PARAM",
      [
        "storage",
        "002a4376",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00579a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md#insn-00579a2c) · [`00579a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md#insn-00579a90) · [`00579ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579884.md#insn-00579ae8)
- 新版 [`00579a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md#insn-00579a3c) · [`00579aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md#insn-00579aa0) · [`00579af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md#insn-00579af8)

~~~diff
- 00579a2c ["INT_ADD", "register:40f0:8", ["const:579a2c:8", "const:4:8"]]
- 00579a2c ["CALL", null, ["callee:00c592a0:8"]]
+ 00579a3c ["INT_ADD", "register:40f0:8", ["const:579a3c:8", "const:4:8"]]
+ 00579a3c ["CALL", null, ["callee:00c592a0:8"]]
- 00579a2c bytes 797d1b94
+ 00579a3c bytes 197e1b94
- 00579a90 ["INT_ADD", "register:40f0:8", ["const:579a90:8", "const:4:8"]]
- 00579a90 ["CALL", null, ["callee:00c592a0:8"]]
+ 00579aa0 ["INT_ADD", "register:40f0:8", ["const:579aa0:8", "const:4:8"]]
+ 00579aa0 ["CALL", null, ["callee:00c592a0:8"]]
- 00579a90 bytes 607d1b94
+ 00579aa0 bytes 007e1b94
- 00579ae8 ["COPY", "tmp:0:8", ["const:401:8"]]
- 00579ae8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00579ae8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00579ae8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00579af8 ["COPY", "tmp:0:8", ["const:376:8"]]
+ 00579af8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00579af8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00579af8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00579ae8 bytes 21041091
+ 00579af8 bytes 21d80d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-861927ee8eff06b0463b090508dfff57"></a>

### [`00579e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579e2c.md) → [`00579e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579e3c.md) FUN_00579e3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 0件  · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 94.49% / 新版 94.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00579f98",
      "incomplete_value": true,
      "site": "00579f98",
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
            "const:578:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00579f88",
      "incomplete_value": true,
      "site": "00579f88",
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
    "ordinal": 29,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057a138",
      "incomplete_value": true,
      "site": "0057a138",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a128",
      "incomplete_value": true,
      "site": "0057a128",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:933:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057a140",
      "incomplete_value": true,
      "site": "0057a140",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057a130",
      "incomplete_value": true,
      "site": "0057a130",
      "value": [
        "LOAD",
        "8",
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
      "00579f14",
      "READ",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "00579f78",
      "DATA",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "00579f88",
      "WRITE",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00579f14",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "00579f78",
      "DATA",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "00579f88",
      "WRITE",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00579f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579e2c.md#insn-00579f88) · [`0057a120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579e2c.md#insn-0057a120) · [`00579e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00579/00579e2c.md#insn-00579e84)
- 新版 [`00579f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579e3c.md#insn-00579f98) · [`0057a130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579e3c.md#insn-0057a130) · [`00579e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579e3c.md#insn-00579e94)

~~~diff
- 00579f88 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2f8:8"]]
- 00579f88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00579f98 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:578:8"]]
+ 00579f98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00579f88 bytes 097d01f9
+ 00579f98 bytes 09bd02f9
- 0057a120 ["COPY", "tmp:0:8", ["const:8bf:8"]]
- 0057a120 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057a120 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057a120 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057a130 ["COPY", "tmp:0:8", ["const:7a7:8"]]
+ 0057a130 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a130 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a130 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057a120 bytes 29fd2291
+ 0057a130 bytes 299d1e91
- 00579e84 ["COPY", "register:0:8", ["register:4048:8"]]
- 00579e84 ["INT_ADD", "register:40f0:8", ["const:579e84:8", "const:4:8"]]
- 00579e84 ["CALLIND", null, ["register:0:8"]]
+ 00579e94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00579e94 ["INT_ADD", "register:40f0:8", ["const:579e94:8", "const:4:8"]]
+ 00579e94 ["CALLIND", null, ["register:0:8"]]
- 00579e84 bytes 20013fd6
+ 00579e94 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a4746a4ecf7aacecfbfda66260bf573"></a>

### [`0057a49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a49c.md) → [`0057a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a4ac.md) FUN_0057a4ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057a510",
      "incomplete_value": true,
      "site": "0057a510",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cdc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a500",
      "incomplete_value": true,
      "site": "0057a500",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dfb:8"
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
      "definition_site": "0057a514",
      "incomplete_value": true,
      "site": "0057a514",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057a504",
      "incomplete_value": true,
      "site": "0057a504",
      "value": [
        "LOAD",
        "8",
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
      "0057a500",
      "READ",
      [
        "storage",
        "002b3dfb",
        null,
        "string"
      ]
    ],
    [
      "0057a508",
      "READ",
      [
        "storage",
        "002b3e00",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057a500",
      "READ",
      [
        "storage",
        "002b3cdc",
        null,
        "string"
      ]
    ],
    [
      "0057a508",
      "READ",
      [
        "storage",
        "002b3ce1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057a4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a49c.md#insn-0057a4d8) · [`0057a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a49c.md#insn-0057a4e0) · [`0057a4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a49c.md#insn-0057a4ec)
- 新版 [`0057a4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a4ac.md#insn-0057a4e8) · [`0057a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a4ac.md#insn-0057a4f0) · [`0057a4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a4ac.md#insn-0057a4fc)

~~~diff
- 0057a4d8 ["INT_ADD", "register:40f0:8", ["const:57a4d8:8", "const:4:8"]]
- 0057a4d8 ["CALL", null, ["callee:005891dc:8"]]
+ 0057a4e8 ["INT_ADD", "register:40f0:8", ["const:57a4e8:8", "const:4:8"]]
+ 0057a4e8 ["CALL", null, ["callee:005891dc:8"]]
- 0057a4d8 bytes 3d3b0094
+ 0057a4e8 bytes 3d3b0094
- 0057a4e0 ["INT_ADD", "register:40f0:8", ["const:57a4e0:8", "const:4:8"]]
- 0057a4e0 ["CALL", null, ["callee:005894cc:8"]]
+ 0057a4f0 ["INT_ADD", "register:40f0:8", ["const:57a4f0:8", "const:4:8"]]
+ 0057a4f0 ["CALL", null, ["callee:005894cc:8"]]
- 0057a4e0 bytes f73b0094
+ 0057a4f0 bytes f73b0094
- 0057a4ec ["COPY", "tmp:0:8", ["const:dfb:8"]]
- 0057a4ec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057a4ec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057a4ec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057a4fc ["COPY", "tmp:0:8", ["const:cdc:8"]]
+ 0057a4fc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a4fc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a4fc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057a4ec bytes 29ed3791
+ 0057a4fc bytes 29713391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afe2205f66e3cd4be3f7a0cc9ae08757"></a>

### [`0057a6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6ec.md) → [`0057a6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6fc.md) FUN_0057a6fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057a750",
      "incomplete_value": true,
      "site": "0057a750",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:428:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a740",
      "incomplete_value": true,
      "site": "0057a740",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4cb:8"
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
      "definition_site": "0057a754",
      "incomplete_value": true,
      "site": "0057a754",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057a744",
      "incomplete_value": true,
      "site": "0057a744",
      "value": [
        "LOAD",
        "8",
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
      "0057a740",
      "READ",
      [
        "storage",
        "002ba4cb",
        null,
        "string"
      ]
    ],
    [
      "0057a748",
      "READ",
      [
        "storage",
        "002ba4d1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057a740",
      "READ",
      [
        "storage",
        "002ba428",
        null,
        "string"
      ]
    ],
    [
      "0057a748",
      "READ",
      [
        "storage",
        "002ba42e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057a718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6ec.md#insn-0057a718) · [`0057a720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6ec.md#insn-0057a720) · [`0057a72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6ec.md#insn-0057a72c)
- 新版 [`0057a728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6fc.md#insn-0057a728) · [`0057a730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6fc.md#insn-0057a730) · [`0057a73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6fc.md#insn-0057a73c)

~~~diff
- 0057a718 ["INT_ADD", "register:40f0:8", ["const:57a718:8", "const:4:8"]]
- 0057a718 ["CALL", null, ["callee:005891dc:8"]]
+ 0057a728 ["INT_ADD", "register:40f0:8", ["const:57a728:8", "const:4:8"]]
+ 0057a728 ["CALL", null, ["callee:005891dc:8"]]
- 0057a718 bytes ad3a0094
+ 0057a728 bytes ad3a0094
- 0057a720 ["INT_ADD", "register:40f0:8", ["const:57a720:8", "const:4:8"]]
- 0057a720 ["CALL", null, ["callee:005894cc:8"]]
+ 0057a730 ["INT_ADD", "register:40f0:8", ["const:57a730:8", "const:4:8"]]
+ 0057a730 ["CALL", null, ["callee:005894cc:8"]]
- 0057a720 bytes 673b0094
+ 0057a730 bytes 673b0094
- 0057a72c ["COPY", "tmp:0:8", ["const:4cb:8"]]
- 0057a72c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057a72c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057a72c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057a73c ["COPY", "tmp:0:8", ["const:428:8"]]
+ 0057a73c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a73c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a73c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057a72c bytes 292d1391
+ 0057a73c bytes 29a11091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5254a8c5b841721f7861af047b1d00a0"></a>

### [`0057a824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a824.md) → [`0057a834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a834.md) FUN_0057a834

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057a888",
      "incomplete_value": true,
      "site": "0057a888",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4d6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a878",
      "incomplete_value": true,
      "site": "0057a878",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:56a:8"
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
      "definition_site": "0057a88c",
      "incomplete_value": true,
      "site": "0057a88c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057a87c",
      "incomplete_value": true,
      "site": "0057a87c",
      "value": [
        "LOAD",
        "8",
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
      "0057a878",
      "READ",
      [
        "storage",
        "002b756a",
        null,
        "string"
      ]
    ],
    [
      "0057a880",
      "READ",
      [
        "storage",
        "002b7570",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057a878",
      "READ",
      [
        "storage",
        "002b74d6",
        null,
        "string"
      ]
    ],
    [
      "0057a880",
      "READ",
      [
        "storage",
        "002b74dc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a824.md#insn-0057a850) · [`0057a858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a824.md#insn-0057a858) · [`0057a864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a824.md#insn-0057a864)
- 新版 [`0057a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a834.md#insn-0057a860) · [`0057a868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a834.md#insn-0057a868) · [`0057a874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a834.md#insn-0057a874)

~~~diff
- 0057a850 ["INT_ADD", "register:40f0:8", ["const:57a850:8", "const:4:8"]]
- 0057a850 ["CALL", null, ["callee:005891dc:8"]]
+ 0057a860 ["INT_ADD", "register:40f0:8", ["const:57a860:8", "const:4:8"]]
+ 0057a860 ["CALL", null, ["callee:005891dc:8"]]
- 0057a850 bytes 5f3a0094
+ 0057a860 bytes 5f3a0094
- 0057a858 ["INT_ADD", "register:40f0:8", ["const:57a858:8", "const:4:8"]]
- 0057a858 ["CALL", null, ["callee:005894cc:8"]]
+ 0057a868 ["INT_ADD", "register:40f0:8", ["const:57a868:8", "const:4:8"]]
+ 0057a868 ["CALL", null, ["callee:005894cc:8"]]
- 0057a858 bytes 193b0094
+ 0057a868 bytes 193b0094
- 0057a864 ["COPY", "tmp:0:8", ["const:56a:8"]]
- 0057a864 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057a864 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057a864 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057a874 ["COPY", "tmp:0:8", ["const:4d6:8"]]
+ 0057a874 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a874 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057a874 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057a864 bytes 29a91591
+ 0057a874 bytes 29591391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8682cb36beb77a7d6b1501dffb498bcb"></a>

### [`0057a95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a95c.md) → [`0057a96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md) FUN_0057a96c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0057c690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0057c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.18% / 新版 97.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0057a9a4",
      "incomplete_value": false,
      "site": "0057a9b8",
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
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a994",
      "incomplete_value": false,
      "site": "0057a9a8",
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
            "const:e28:8"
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
      "definition_site": "0057a9ac",
      "incomplete_value": false,
      "site": "0057a9b8",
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
            "const:d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057a99c",
      "incomplete_value": false,
      "site": "0057a9a8",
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
            "const:e40:8"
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
      "0057a9a4",
      "PARAM",
      [
        "storage",
        "00c6ce28",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0057a9ac",
      "PARAM",
      [
        "storage",
        "00c6ce40",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0057a9a4",
      "PARAM",
      [
        "storage",
        "00c6d0b8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0057a9ac",
      "PARAM",
      [
        "storage",
        "00c6d0d0",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057a998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a95c.md#insn-0057a998) · [`0057a9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a95c.md#insn-0057a9a8) · [`0057a990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a95c.md#insn-0057a990)
- 新版 [`0057a9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md#insn-0057a9a8) · [`0057a9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md#insn-0057a9b8) · [`0057a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md#insn-0057a9a0)

~~~diff
- 0057a998 ["COPY", "register:4010:8", ["const:c6c000:8"]]
+ 0057a9a8 ["COPY", "register:4010:8", ["const:c6d000:8"]]
- 0057a998 bytes 823700d0
+ 0057a9a8 bytes 823700f0
- 0057a9a8 ["INT_ADD", "register:40f0:8", ["const:57a9a8:8", "const:4:8"]]
- 0057a9a8 ["CALL", null, ["callee:00c59940:8"]]
+ 0057a9b8 ["INT_ADD", "register:40f0:8", ["const:57a9b8:8", "const:4:8"]]
+ 0057a9b8 ["CALL", null, ["callee:00c59940:8"]]
- 0057a9a8 bytes 427b1b94
+ 0057a9b8 bytes e27b1b94
- 0057a990 ["COPY", "register:4008:8", ["const:c6c000:8"]]
+ 0057a9a0 ["COPY", "register:4008:8", ["const:c6d000:8"]]
- 0057a990 bytes 813700d0
+ 0057a9a0 bytes 813700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e328943fde864512ac8ee7ff58e17ea7"></a>

### [`0057aa9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057aa9c.md) → [`0057aaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md) FUN_0057aaac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d6c.md) · 呼出先 8件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00550d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d7c.md) · 呼出先 8件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.35% / 新版 90.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057ab28",
      "incomplete_value": true,
      "site": "0057ab28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:50b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ab18",
      "incomplete_value": true,
      "site": "0057ab18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5ae:8"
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
      "definition_site": "0057ab4c",
      "incomplete_value": true,
      "site": "0057ab4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ab3c",
      "incomplete_value": true,
      "site": "0057ab3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e73:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057ac0c",
      "incomplete_value": false,
      "site": "0057ac14",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057abfc",
      "incomplete_value": false,
      "site": "0057ac04",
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
            "const:fc0:8"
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
      "0057ab1c",
      "READ",
      [
        "storage",
        "002bb5ae",
        null,
        "string"
      ]
    ],
    [
      "0057ab48",
      "READ",
      [
        "storage",
        "002b1e73",
        null,
        "string"
      ]
    ],
    [
      "0057ac14",
      "DATA",
      [
        "storage",
        "00c6cfc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057ab1c",
      "READ",
      [
        "storage",
        "002bb50b",
        null,
        "string"
      ]
    ],
    [
      "0057ab48",
      "READ",
      [
        "storage",
        "002b1de8",
        null,
        "string"
      ]
    ],
    [
      "0057ac14",
      "DATA",
      [
        "storage",
        "00c6d250",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057ab08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057aa9c.md#insn-0057ab08) · [`0057ab4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057aa9c.md#insn-0057ab4c) · [`0057abf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057aa9c.md#insn-0057abf4)
- 新版 [`0057ab18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md#insn-0057ab18) · [`0057ab5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md#insn-0057ab5c) · [`0057ac04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md#insn-0057ac04)

~~~diff
- 0057ab08 ["COPY", "tmp:0:8", ["const:5ae:8"]]
- 0057ab08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057ab08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057ab08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057ab18 ["COPY", "tmp:0:8", ["const:50b:8"]]
+ 0057ab18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ab18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ab18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057ab08 bytes 08b91691
+ 0057ab18 bytes 082d1491
- 0057ab4c ["INT_ADD", "register:40f0:8", ["const:57ab4c:8", "const:4:8"]]
- 0057ab4c ["CALL", null, ["callee:00589690:8"]]
+ 0057ab5c ["INT_ADD", "register:40f0:8", ["const:57ab5c:8", "const:4:8"]]
+ 0057ab5c ["CALL", null, ["callee:00589690:8"]]
- 0057ab4c bytes cd3a0094
+ 0057ab5c bytes cd3a0094
- 0057abf4 ["INT_ADD", "register:40f0:8", ["const:57abf4:8", "const:4:8"]]
- 0057abf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057ac04 ["INT_ADD", "register:40f0:8", ["const:57ac04:8", "const:4:8"]]
+ 0057ac04 ["CALL", null, ["callee:00c591c0:8"]]
- 0057abf4 bytes cf781b94
+ 0057ac04 bytes 6f791b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32d599a401fbc31908f8ad0bb06da919"></a>

### [`0057acc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acc8.md) → [`0057acd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acd8.md) FUN_0057acd8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 73.68% / 新版 73.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057acf4",
      "incomplete_value": false,
      "site": "0057acfc",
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
            "const:2a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ace4",
      "incomplete_value": false,
      "site": "0057acec",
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
            "const:10:8"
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
      "definition_site": "0057ad10",
      "incomplete_value": false,
      "site": "0057ad10",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ad00",
      "incomplete_value": false,
      "site": "0057ad00",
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
            "const:d78:8"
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
      "0057acfc",
      "DATA",
      [
        "storage",
        "00c6d010",
        null,
        "undefined *"
      ]
    ],
    [
      "0057ad10",
      "DATA",
      [
        "storage",
        "00c6cd78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057acfc",
      "DATA",
      [
        "storage",
        "00c6d2a0",
        null,
        "undefined *"
      ]
    ],
    [
      "0057ad10",
      "DATA",
      [
        "storage",
        "00c6d008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057acdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acc8.md#insn-0057acdc) · [`0057ace4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acc8.md#insn-0057ace4)
- 新版 [`0057acec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acd8.md#insn-0057acec) · [`0057ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acd8.md#insn-0057ad00) · [`0057acf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acd8.md#insn-0057acf4)

~~~diff
- 0057acdc ["INT_ADD", "register:40f0:8", ["const:57acdc:8", "const:4:8"]]
- 0057acdc ["CALL", null, ["callee:00c591c0:8"]]
+ 0057acec ["INT_ADD", "register:40f0:8", ["const:57acec:8", "const:4:8"]]
+ 0057acec ["CALL", null, ["callee:00c591c0:8"]]
- 0057acdc bytes 95781b94
+ 0057acec bytes 35791b94
+ 0057ad00 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0057ad00 bytes 883700f0
- 0057ace4 ["COPY", "tmp:0:8", ["const:10:8"]]
- 0057ace4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057ace4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057ace4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057acf4 ["COPY", "tmp:0:8", ["const:2a0:8"]]
+ 0057acf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057acf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057acf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057ace4 bytes 08410091
+ 0057acf4 bytes 08810a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21b556cbf56bdb7c1c9472574e454420"></a>

### [`0057ad14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057ad14.md) → [`0057ad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md) FUN_0057ad24

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`0057c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 0件  · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057ad9c",
      "incomplete_value": true,
      "site": "0057adb0",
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
                "const:7a7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ad8c",
      "incomplete_value": true,
      "site": "0057ada0",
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
                "const:8bf:8"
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
      "definition_site": "0057adb4",
      "incomplete_value": true,
      "site": "0057adb4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057ada4",
      "incomplete_value": true,
      "site": "0057ada4",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057aea8",
      "incomplete_value": true,
      "site": "0057aea8",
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
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057ae98",
      "incomplete_value": true,
      "site": "0057ae98",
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
            "const:360:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0057ad9c",
      "READ",
      [
        "storage",
        "002a68bf",
        null,
        "string"
      ]
    ],
    [
      "0057adac",
      "READ",
      [
        "storage",
        "002a68cd",
        null,
        "string"
      ]
    ],
    [
      "0057ae30",
      "READ",
      [
        "storage",
        "00ca7368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057ad9c",
      "READ",
      [
        "storage",
        "002a67a7",
        null,
        "string"
      ]
    ],
    [
      "0057adac",
      "READ",
      [
        "storage",
        "002a67b5",
        null,
        "string"
      ]
    ],
    [
      "0057ae30",
      "READ",
      [
        "storage",
        "00ca75e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057ae98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057ad14.md#insn-0057ae98) · [`0057aea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057ad14.md#insn-0057aea4) · [`0057ad48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057ad14.md#insn-0057ad48)
- 新版 [`0057aea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md#insn-0057aea8) · [`0057aeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md#insn-0057aeb4) · [`0057ad58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md#insn-0057ad58)

~~~diff
- 0057ae98 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:360:8"]]
- 0057ae98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 0057aea8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5e0:8"]]
+ 0057aea8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0057ae98 bytes 09b101f9
+ 0057aea8 bytes 09f102f9
- 0057aea4 ["INT_ADD", "register:40f0:8", ["const:57aea4:8", "const:4:8"]]
- 0057aea4 ["CALL", null, ["callee:0043bf14:8"]]
+ 0057aeb4 ["INT_ADD", "register:40f0:8", ["const:57aeb4:8", "const:4:8"]]
+ 0057aeb4 ["CALL", null, ["callee:0043bf14:8"]]
- 0057aea4 bytes 1804fb97
+ 0057aeb4 bytes 1804fb97
- 0057ad48 ["INT_ADD", "register:40f0:8", ["const:57ad48:8", "const:4:8"]]
- 0057ad48 ["CALL", null, ["callee:005891dc:8"]]
+ 0057ad58 ["INT_ADD", "register:40f0:8", ["const:57ad58:8", "const:4:8"]]
+ 0057ad58 ["CALL", null, ["callee:005891dc:8"]]
- 0057ad48 bytes 21390094
+ 0057ad58 bytes 21390094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7b20b2ef6d1720feac253819db7f4ad"></a>

### [`0057afc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057afc4.md) → [`0057afd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057afd4.md) FUN_0057afd4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b034",
      "incomplete_value": true,
      "site": "0057b034",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9e7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b024",
      "incomplete_value": true,
      "site": "0057b024",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a72:8"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "0057b0b0",
      "incomplete_value": true,
      "site": "0057b0b0",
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
      "definition_site": "0057b0a0",
      "incomplete_value": true,
      "site": "0057b0a0",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0057b024",
      "READ",
      [
        "storage",
        "002a7a72",
        null,
        "string"
      ]
    ],
    [
      "0057b0ac",
      "READ",
      [
        "storage",
        "00ca7350",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b108",
      "READ",
      [
        "storage",
        "00ca73a0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057b024",
      "READ",
      [
        "storage",
        "002a79e7",
        null,
        "string"
      ]
    ],
    [
      "0057b0ac",
      "READ",
      [
        "storage",
        "00ca75d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b108",
      "READ",
      [
        "storage",
        "00ca7620",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057b090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057afc4.md#insn-0057b090) · [`0057aff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057afc4.md#insn-0057aff4) · [`0057affc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057afc4.md#insn-0057affc)
- 新版 [`0057b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057afd4.md#insn-0057b0a0) · [`0057b004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057afd4.md#insn-0057b004) · [`0057b00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057afd4.md#insn-0057b00c)

~~~diff
- 0057b090 ["INT_ADD", "register:40f0:8", ["const:57b090:8", "const:4:8"]]
- 0057b090 ["CALL", null, ["callee:0057505c:8"]]
+ 0057b0a0 ["INT_ADD", "register:40f0:8", ["const:57b0a0:8", "const:4:8"]]
+ 0057b0a0 ["CALL", null, ["callee:0057505c:8"]]
- 0057b090 bytes efe7ff97
+ 0057b0a0 bytes efe7ff97
- 0057aff4 ["INT_ADD", "register:40f0:8", ["const:57aff4:8", "const:4:8"]]
- 0057aff4 ["CALL", null, ["callee:005891dc:8"]]
+ 0057b004 ["INT_ADD", "register:40f0:8", ["const:57b004:8", "const:4:8"]]
+ 0057b004 ["CALL", null, ["callee:005891dc:8"]]
- 0057aff4 bytes 76380094
+ 0057b004 bytes 76380094
- 0057affc ["INT_ADD", "register:40f0:8", ["const:57affc:8", "const:4:8"]]
- 0057affc ["CALL", null, ["callee:005894cc:8"]]
+ 0057b00c ["INT_ADD", "register:40f0:8", ["const:57b00c:8", "const:4:8"]]
+ 0057b00c ["CALL", null, ["callee:005894cc:8"]]
- 0057affc bytes 30390094
+ 0057b00c bytes 30390094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-045e7daec9ab71598602aff692d2f20e"></a>

### [`0057b1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b1bc.md) → [`0057b1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b1cc.md) FUN_0057b1cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b228",
      "incomplete_value": true,
      "site": "0057b228",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4e5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b218",
      "incomplete_value": true,
      "site": "0057b218",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:579:8"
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
      "0057b210",
      "READ",
      [
        "storage",
        "002b7579",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057b210",
      "READ",
      [
        "storage",
        "002b74e5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057b1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b1bc.md#insn-0057b1e0) · [`0057b1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b1bc.md#insn-0057b1e8) · [`0057b1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b1bc.md#insn-0057b1f4)
- 新版 [`0057b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b1cc.md#insn-0057b1f0) · [`0057b1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b1cc.md#insn-0057b1f8) · [`0057b204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b1cc.md#insn-0057b204)

~~~diff
- 0057b1e0 ["INT_ADD", "register:40f0:8", ["const:57b1e0:8", "const:4:8"]]
- 0057b1e0 ["CALL", null, ["callee:005891dc:8"]]
+ 0057b1f0 ["INT_ADD", "register:40f0:8", ["const:57b1f0:8", "const:4:8"]]
+ 0057b1f0 ["CALL", null, ["callee:005891dc:8"]]
- 0057b1e0 bytes fb370094
+ 0057b1f0 bytes fb370094
- 0057b1e8 ["INT_ADD", "register:40f0:8", ["const:57b1e8:8", "const:4:8"]]
- 0057b1e8 ["CALL", null, ["callee:005894cc:8"]]
+ 0057b1f8 ["INT_ADD", "register:40f0:8", ["const:57b1f8:8", "const:4:8"]]
+ 0057b1f8 ["CALL", null, ["callee:005894cc:8"]]
- 0057b1e8 bytes b5380094
+ 0057b1f8 bytes b5380094
- 0057b1f4 ["COPY", "tmp:0:8", ["const:579:8"]]
- 0057b1f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057b1f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057b1f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057b204 ["COPY", "tmp:0:8", ["const:4e5:8"]]
+ 0057b204 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b204 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b204 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057b1f4 bytes 29e51591
+ 0057b204 bytes 29951391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a7d3dc72ce2c370e64cd438f3c30f0c"></a>

### [`0057b2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b2dc.md) → [`0057b2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b2ec.md) FUN_0057b2ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d74.md) · 呼出先 11件 [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00550d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d84.md) · 呼出先 11件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.20% / 新版 90.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b358",
      "incomplete_value": true,
      "site": "0057b360",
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
                "const:114:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b348",
      "incomplete_value": true,
      "site": "0057b350",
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
                "const:19f:8"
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
      "definition_site": "0057b364",
      "incomplete_value": true,
      "site": "0057b364",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0057b354",
      "incomplete_value": true,
      "site": "0057b354",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b424",
      "incomplete_value": false,
      "site": "0057b42c",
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
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b414",
      "incomplete_value": false,
      "site": "0057b41c",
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
            "const:60:8"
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
      "0057b358",
      "READ",
      [
        "storage",
        "002a219f",
        null,
        "string"
      ]
    ],
    [
      "0057b35c",
      "READ",
      [
        "storage",
        "002a21ac",
        null,
        "string"
      ]
    ],
    [
      "0057b42c",
      "DATA",
      [
        "storage",
        "00c6d060",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057b358",
      "READ",
      [
        "storage",
        "002a2114",
        null,
        "string"
      ]
    ],
    [
      "0057b35c",
      "READ",
      [
        "storage",
        "002a2121",
        null,
        "string"
      ]
    ],
    [
      "0057b42c",
      "DATA",
      [
        "storage",
        "00c6d2f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057b344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b2dc.md#insn-0057b344) · [`0057b364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b2dc.md#insn-0057b364) · [`0057b40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b2dc.md#insn-0057b40c)
- 新版 [`0057b354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b2ec.md#insn-0057b354) · [`0057b374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b2ec.md#insn-0057b374) · [`0057b41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b2ec.md#insn-0057b41c)

~~~diff
- 0057b344 ["COPY", "tmp:0:8", ["const:19f:8"]]
- 0057b344 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057b344 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057b344 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057b354 ["COPY", "tmp:0:8", ["const:114:8"]]
+ 0057b354 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b354 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b354 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057b344 bytes 297d0691
+ 0057b354 bytes 29510491
- 0057b364 ["INT_ADD", "register:40f0:8", ["const:57b364:8", "const:4:8"]]
- 0057b364 ["CALL", null, ["callee:00589690:8"]]
+ 0057b374 ["INT_ADD", "register:40f0:8", ["const:57b374:8", "const:4:8"]]
+ 0057b374 ["CALL", null, ["callee:00589690:8"]]
- 0057b364 bytes c7380094
+ 0057b374 bytes c7380094
- 0057b40c ["INT_ADD", "register:40f0:8", ["const:57b40c:8", "const:4:8"]]
- 0057b40c ["CALL", null, ["callee:00c591c0:8"]]
+ 0057b41c ["INT_ADD", "register:40f0:8", ["const:57b41c:8", "const:4:8"]]
+ 0057b41c ["CALL", null, ["callee:00c591c0:8"]]
- 0057b40c bytes c9761b94
+ 0057b41c bytes 69771b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb5ae14456f1141aea0b37f4515f5659"></a>

### [`0057b4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md) → [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) FUN_0057b4d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00550d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d70.md) · 呼出先 15件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) [`0057c9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md)
- 新版 呼出元 1件 [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md) · 呼出先 15件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`0057c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_destination, store_value

命令の説明率　旧版 92.38% / 新版 92.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 1件, `store_destination` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057b6fc",
      "incomplete_value": true,
      "site": "0057b6fc",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b6ec",
      "incomplete_value": true,
      "site": "0057b6ec",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b7b8",
      "incomplete_value": false,
      "site": "0057b7c0",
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
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b7a8",
      "incomplete_value": false,
      "site": "0057b7b0",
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
            "const:60:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0057b7d0",
      "incomplete_value": false,
      "site": "0057b7d0",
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
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b7c0",
      "incomplete_value": false,
      "site": "0057b7c0",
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
            "const:dc0:8"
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
      "0057b554",
      "READ",
      [
        "storage",
        "002a9e02",
        null,
        "string"
      ]
    ],
    [
      "0057b554",
      "READ",
      [
        "storage",
        "002a9e12",
        null,
        "string"
      ]
    ],
    [
      "0057b55c",
      "READ",
      [
        "storage",
        "002a9e22",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0057b554",
      "READ",
      [
        "storage",
        "002a9d77",
        null,
        "string"
      ]
    ],
    [
      "0057b554",
      "READ",
      [
        "storage",
        "002a9d87",
        null,
        "string"
      ]
    ],
    [
      "0057b55c",
      "READ",
      [
        "storage",
        "002a9d97",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057b6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md#insn-0057b6ec) · [`0057b6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md#insn-0057b6f8) · [`0057b7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md#insn-0057b7a0)
- 新版 [`0057b6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md#insn-0057b6fc) · [`0057b708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md#insn-0057b708) · [`0057b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md#insn-0057b7b0)

~~~diff
- 0057b6ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:348:8"]]
- 0057b6ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 0057b6fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c8:8"]]
+ 0057b6fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0057b6ec bytes 09a501f9
+ 0057b6fc bytes 09e502f9
- 0057b6f8 ["INT_ADD", "register:40f0:8", ["const:57b6f8:8", "const:4:8"]]
- 0057b6f8 ["CALL", null, ["callee:0043bf14:8"]]
+ 0057b708 ["INT_ADD", "register:40f0:8", ["const:57b708:8", "const:4:8"]]
+ 0057b708 ["CALL", null, ["callee:0043bf14:8"]]
- 0057b6f8 bytes 0302fb97
+ 0057b708 bytes 0302fb97
- 0057b7a0 ["INT_ADD", "register:40f0:8", ["const:57b7a0:8", "const:4:8"]]
- 0057b7a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057b7b0 ["INT_ADD", "register:40f0:8", ["const:57b7b0:8", "const:4:8"]]
+ 0057b7b0 ["CALL", null, ["callee:00c591c0:8"]]
- 0057b7a0 bytes e4751b94
+ 0057b7b0 bytes 84761b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a19a6e993876a0d71b99214f7baec89a"></a>

### [`0057b878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b878.md) → [`0057b888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b888.md) Java_jp_co_ponos_battlecats_MyActivity_onAlertClick

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 92.56% / 新版 92.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0057b9f8",
      "incomplete_value": true,
      "site": "0057b9f8",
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
            "const:5e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057b9e8",
      "incomplete_value": true,
      "site": "0057b9e8",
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
            "const:360:8"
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
      "definition_site": "0057b8b4",
      "incomplete_value": true,
      "site": "0057b8b4",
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
      "definition_site": "0057b8a4",
      "incomplete_value": true,
      "site": "0057b8a4",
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
      "definition_site": "0057b9f4",
      "incomplete_value": true,
      "site": "0057b9f4",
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
      "definition_site": "0057b9e4",
      "incomplete_value": true,
      "site": "0057b9e4",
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
      "0057b8b0",
      "READ",
      [
        "storage",
        "00ca7350",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b8f8",
      "READ",
      [
        "storage",
        "00ca73a0",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b92c",
      "READ",
      [
        "storage",
        "00ca7368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057b8b0",
      "READ",
      [
        "storage",
        "00ca75d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b8f8",
      "READ",
      [
        "storage",
        "00ca7620",
        null,
        "undefined8"
      ]
    ],
    [
      "0057b92c",
      "READ",
      [
        "storage",
        "00ca75e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057b9e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b878.md#insn-0057b9e8) · [`0057b89c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b878.md#insn-0057b89c) · [`0057b8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b878.md#insn-0057b8ac)
- 新版 [`0057b9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b888.md#insn-0057b9f8) · [`0057b8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b888.md#insn-0057b8ac) · [`0057b8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b888.md#insn-0057b8bc)

~~~diff
- 0057b9e8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:360:8"]]
- 0057b9e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0057b9f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:5e0:8"]]
+ 0057b9f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0057b9e8 bytes 28b101f9
+ 0057b9f8 bytes 28f102f9
- 0057b89c ["COPY", "tmp:0:8", ["const:350:8"]]
- 0057b89c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057b89c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057b89c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057b8ac ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0057b8ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057b8ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057b8ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057b89c bytes 08410d91
+ 0057b8ac bytes 08411791
- 0057b8ac ["COPY", "tmp:0:8", ["const:350:8"]]
- 0057b8ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057b8ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057b8ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057b8bc ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0057b8bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b8bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057b8bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057b8ac bytes 29410d91
+ 0057b8bc bytes 29411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20268f1781fa634f2fbf7b69c652f19c"></a>

### [`0057ba5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057ba5c.md) → [`0057ba6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057ba6c.md) Java_jp_co_ponos_battlecats_MyActivity_onButtonClick

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 83.87% / 新版 83.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057ba78",
      "incomplete_value": true,
      "site": "0057ba78",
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
      "definition_site": "0057ba68",
      "incomplete_value": true,
      "site": "0057ba68",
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
      "0057ba74",
      "READ",
      [
        "storage",
        "00ca7338",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bacc",
      "READ",
      [
        "storage",
        "00ca7360",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057ba74",
      "READ",
      [
        "storage",
        "00ca75b8",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bacc",
      "READ",
      [
        "storage",
        "00ca75e0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057ba60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057ba5c.md#insn-0057ba60) · [`0057ba70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057ba5c.md#insn-0057ba70)
- 新版 [`0057ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057ba6c.md#insn-0057ba70) · [`0057ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057ba6c.md#insn-0057ba80)

~~~diff
- 0057ba60 ["COPY", "tmp:0:8", ["const:338:8"]]
- 0057ba60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057ba60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057ba60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057ba70 ["COPY", "tmp:0:8", ["const:5b8:8"]]
+ 0057ba70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ba70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057ba70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057ba60 bytes 08e10c91
+ 0057ba70 bytes 08e11691
- 0057ba70 ["COPY", "tmp:0:8", ["const:338:8"]]
- 0057ba70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057ba70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057ba70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057ba80 ["COPY", "tmp:0:8", ["const:5b8:8"]]
+ 0057ba80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057ba80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057ba80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057ba70 bytes 29e10c91
+ 0057ba80 bytes 29e11691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-096a810caa0b2f368e9eaeef282417d4"></a>

### [`0057bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bad8.md) → [`0057bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bae8.md) Java_jp_co_ponos_battlecats_MyActivity_onWebViewFilter

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 92.54% / 新版 92.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057bb10",
      "incomplete_value": true,
      "site": "0057bb10",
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
      "definition_site": "0057bb00",
      "incomplete_value": true,
      "site": "0057bb00",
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
      "0057bb0c",
      "READ",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bb64",
      "READ",
      [
        "storage",
        "00ca7380",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057bb0c",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bb64",
      "READ",
      [
        "storage",
        "00ca7600",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057baf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bad8.md#insn-0057baf8) · [`0057bb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bad8.md#insn-0057bb08) · [`0057bb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bad8.md#insn-0057bb64)
- 新版 [`0057bb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bae8.md#insn-0057bb08) · [`0057bb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bae8.md#insn-0057bb18) · [`0057bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bae8.md#insn-0057bb74)

~~~diff
- 0057baf8 ["COPY", "tmp:0:8", ["const:300:8"]]
- 0057baf8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057baf8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057baf8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057bb08 ["COPY", "tmp:0:8", ["const:580:8"]]
+ 0057bb08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bb08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bb08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057baf8 bytes 08010c91
+ 0057bb08 bytes 08011691
- 0057bb08 ["COPY", "tmp:0:8", ["const:300:8"]]
- 0057bb08 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0057bb08 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0057bb08 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 0057bb18 ["COPY", "tmp:0:8", ["const:580:8"]]
+ 0057bb18 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 0057bb18 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 0057bb18 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0057bb08 bytes 73020c91
+ 0057bb18 bytes 73021691
- 0057bb64 ["INT_ADD", "register:40f0:8", ["const:57bb64:8", "const:4:8"]]
- 0057bb64 ["CALL", null, ["callee:00589cc4:8"]]
+ 0057bb74 ["INT_ADD", "register:40f0:8", ["const:57bb74:8", "const:4:8"]]
+ 0057bb74 ["CALL", null, ["callee:00589cc4:8"]]
- 0057bb64 bytes 54380094
+ 0057bb74 bytes 54380094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0956d7820357fc3f0e377500e44c62d4"></a>

### [`0057bc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bc10.md) → [`0057bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bc20.md) Java_jp_co_ponos_battlecats_MyActivity_onWebViewResult

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 92.54% / 新版 92.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057bc50",
      "incomplete_value": true,
      "site": "0057bc50",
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
      "definition_site": "0057bc40",
      "incomplete_value": true,
      "site": "0057bc40",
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
      "0057bc4c",
      "READ",
      [
        "storage",
        "00ca7300",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bca4",
      "READ",
      [
        "storage",
        "00ca7350",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057bc4c",
      "READ",
      [
        "storage",
        "00ca7580",
        null,
        "undefined8"
      ]
    ],
    [
      "0057bca4",
      "READ",
      [
        "storage",
        "00ca75d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057bc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bc10.md#insn-0057bc38) · [`0057bc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bc10.md#insn-0057bc48) · [`0057bca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bc10.md#insn-0057bca4)
- 新版 [`0057bc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bc20.md#insn-0057bc48) · [`0057bc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bc20.md#insn-0057bc58) · [`0057bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bc20.md#insn-0057bcb4)

~~~diff
- 0057bc38 ["COPY", "tmp:0:8", ["const:300:8"]]
- 0057bc38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057bc38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057bc38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057bc48 ["COPY", "tmp:0:8", ["const:580:8"]]
+ 0057bc48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bc48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bc48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057bc38 bytes 08010c91
+ 0057bc48 bytes 08011691
- 0057bc48 ["COPY", "tmp:0:8", ["const:300:8"]]
- 0057bc48 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 0057bc48 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 0057bc48 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 0057bc58 ["COPY", "tmp:0:8", ["const:580:8"]]
+ 0057bc58 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 0057bc58 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 0057bc58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 0057bc48 bytes b5020c91
+ 0057bc58 bytes b5021691
- 0057bca4 ["INT_ADD", "register:40f0:8", ["const:57bca4:8", "const:4:8"]]
- 0057bca4 ["CALL", null, ["callee:00589cc4:8"]]
+ 0057bcb4 ["INT_ADD", "register:40f0:8", ["const:57bcb4:8", "const:4:8"]]
+ 0057bcb4 ["CALL", null, ["callee:00589cc4:8"]]
- 0057bca4 bytes 04380094
+ 0057bcb4 bytes 04380094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cee7c1d1dda0c2641d9f1cb95243f766"></a>

### [`0057bd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bd48.md) → [`0057bd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bd58.md) Java_jp_co_ponos_battlecats_MyActivity_onWebViewEvalResult

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00589cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589cb4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0057bd88",
      "incomplete_value": true,
      "site": "0057bd88",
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
      "definition_site": "0057bd78",
      "incomplete_value": true,
      "site": "0057bd78",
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
      "0057bd84",
      "READ",
      [
        "storage",
        "00ca7318",
        null,
        "undefined8"
      ]
    ],
    [
      "0057be20",
      "READ",
      [
        "storage",
        "00ca7368",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0057bd84",
      "READ",
      [
        "storage",
        "00ca7598",
        null,
        "undefined8"
      ]
    ],
    [
      "0057be20",
      "READ",
      [
        "storage",
        "00ca75e8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057bd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bd48.md#insn-0057bd70) · [`0057bd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bd48.md#insn-0057bd80) · [`0057bde0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bd48.md#insn-0057bde0)
- 新版 [`0057bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bd58.md#insn-0057bd80) · [`0057bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bd58.md#insn-0057bd90) · [`0057bdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bd58.md#insn-0057bdf0)

~~~diff
- 0057bd70 ["COPY", "tmp:0:8", ["const:318:8"]]
- 0057bd70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057bd70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057bd70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057bd80 ["COPY", "tmp:0:8", ["const:598:8"]]
+ 0057bd80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bd80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057bd80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057bd70 bytes 08610c91
+ 0057bd80 bytes 08611691
- 0057bd80 ["COPY", "tmp:0:8", ["const:318:8"]]
- 0057bd80 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 0057bd80 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 0057bd80 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 0057bd90 ["COPY", "tmp:0:8", ["const:598:8"]]
+ 0057bd90 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 0057bd90 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 0057bd90 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 0057bd80 bytes b5620c91
+ 0057bd90 bytes b5621691
- 0057bde0 ["COPY", "tmp:0:8", ["const:318:8"]]
- 0057bde0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0057bde0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0057bde0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0057bdf0 ["COPY", "tmp:0:8", ["const:598:8"]]
+ 0057bdf0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0057bdf0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0057bdf0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0057bde0 bytes 4a610c91
+ 0057bdf0 bytes 4a611691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba73998a91ab6839bcf043fcd4ccab28"></a>

### [`0057bedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bedc.md) → [`0057beec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057beec.md) FUN_0057beec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "0057bf04",
      "incomplete_value": false,
      "site": "0057bf08",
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
            "const:f18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057bef4",
      "incomplete_value": false,
      "site": "0057bef8",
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
            "const:c88:8"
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
      "0057bf08",
      "DATA",
      [
        "storage",
        "00c6cc88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0057bf08",
      "DATA",
      [
        "storage",
        "00c6cf18",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057bef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bedc.md#insn-0057bef4) · [`0057bf28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bedc.md#insn-0057bf28) · [`0057bf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bedc.md#insn-0057bf38)
- 新版 [`0057bf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057beec.md#insn-0057bf04) · [`0057bf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057beec.md#insn-0057bf38) · [`0057bf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057beec.md#insn-0057bf48)

~~~diff
- 0057bef4 ["COPY", "tmp:0:8", ["const:c88:8"]]
- 0057bef4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0057bef4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0057bef4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0057bf04 ["COPY", "tmp:0:8", ["const:f18:8"]]
+ 0057bf04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0057bf04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0057bf04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0057bef4 bytes 29213291
+ 0057bf04 bytes 29613c91
- 0057bf28 ["INT_ADD", "register:40f0:8", ["const:57bf28:8", "const:4:8"]]
- 0057bf28 ["CALL", null, ["callee:00c591e0:8"]]
+ 0057bf38 ["INT_ADD", "register:40f0:8", ["const:57bf38:8", "const:4:8"]]
+ 0057bf38 ["CALL", null, ["callee:00c591e0:8"]]
- 0057bf28 bytes 0a741b94
+ 0057bf38 bytes aa741b94
- 0057bf38 ["INT_ADD", "register:40f0:8", ["const:57bf38:8", "const:4:8"]]
- 0057bf38 ["CALL", null, ["callee:00c591e0:8"]]
+ 0057bf48 ["INT_ADD", "register:40f0:8", ["const:57bf48:8", "const:4:8"]]
+ 0057bf48 ["CALL", null, ["callee:00c591e0:8"]]
- 0057bf38 bytes 06741b94
+ 0057bf48 bytes a6741b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6305cbfda56013e69a9d87ade0ff800"></a>

### [`0057c370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c370.md) → [`0057c380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c380.md) FUN_0057c380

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
      "definition_site": "0057c384",
      "incomplete_value": false,
      "site": "0057c388",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c374",
      "incomplete_value": false,
      "site": "0057c378",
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
            "const:f20:8"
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
      "0057c388",
      "DATA",
      [
        "storage",
        "00c6cf20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c388",
      "DATA",
      [
        "storage",
        "00c6d1b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c370.md#insn-0057c370) · [`0057c374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c370.md#insn-0057c374)
- 新版 [`0057c380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c380.md#insn-0057c380) · [`0057c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c380.md#insn-0057c384)

~~~diff
- 0057c370 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c380 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c370 bytes 88370090
+ 0057c380 bytes 883700b0
- 0057c374 ["COPY", "tmp:0:8", ["const:f20:8"]]
- 0057c374 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c374 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c374 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c384 ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 0057c384 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c384 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c384 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c374 bytes 08813c91
+ 0057c384 bytes 08c10691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-caf330faec993d7dc5984bdfa98a92fb"></a>

### [`0057c380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c380.md) → [`0057c390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c390.md) FUN_0057c390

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
      "definition_site": "0057c3a0",
      "incomplete_value": false,
      "site": "0057c3a8",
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
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c390",
      "incomplete_value": false,
      "site": "0057c398",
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
            "const:f20:8"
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
      "0057c3a8",
      "DATA",
      [
        "storage",
        "00c6cf20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c3a8",
      "DATA",
      [
        "storage",
        "00c6d1b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c38c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c380.md#insn-0057c38c) · [`0057c390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c380.md#insn-0057c390) · [`0057c39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c380.md#insn-0057c39c)
- 新版 [`0057c39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c390.md#insn-0057c39c) · [`0057c3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c390.md#insn-0057c3a0) · [`0057c3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c390.md#insn-0057c3ac)

~~~diff
- 0057c38c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c39c ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c38c bytes 88370090
+ 0057c39c bytes 883700b0
- 0057c390 ["COPY", "tmp:0:8", ["const:f20:8"]]
- 0057c390 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c390 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c390 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c3a0 ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 0057c3a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c390 bytes 08813c91
+ 0057c3a0 bytes 08c10691
- 0057c39c ["INT_ADD", "register:40f0:8", ["const:57c39c:8", "const:4:8"]]
- 0057c39c ["CALL", null, ["callee:00c591d0:8"]]
+ 0057c3ac ["INT_ADD", "register:40f0:8", ["const:57c3ac:8", "const:4:8"]]
+ 0057c3ac ["CALL", null, ["callee:00c591d0:8"]]
- 0057c39c bytes e9721b94
+ 0057c3ac bytes 89731b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da2dd629e89994a315d11994779a27e1"></a>

### [`0057c3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3c0.md) → [`0057c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3d0.md) FUN_0057c3d0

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
      "definition_site": "0057c3d4",
      "incomplete_value": false,
      "site": "0057c3d8",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c3c4",
      "incomplete_value": false,
      "site": "0057c3c8",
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
            "const:f70:8"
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
      "0057c3d8",
      "DATA",
      [
        "storage",
        "00c6cf70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c3d8",
      "DATA",
      [
        "storage",
        "00c6d200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3c0.md#insn-0057c3c0) · [`0057c3c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3c0.md#insn-0057c3c4)
- 新版 [`0057c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3d0.md#insn-0057c3d0) · [`0057c3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3d0.md#insn-0057c3d4)

~~~diff
- 0057c3c0 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c3d0 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c3c0 bytes 88370090
+ 0057c3d0 bytes 883700b0
- 0057c3c4 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 0057c3c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c3c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c3c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c3d4 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 0057c3d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c3c4 bytes 08c13d91
+ 0057c3d4 bytes 08010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-962129db872ed4fb82aefc613c6511b8"></a>

### [`0057c3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3d0.md) → [`0057c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3e0.md) FUN_0057c3e0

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
      "definition_site": "0057c3f0",
      "incomplete_value": false,
      "site": "0057c3f8",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c3e0",
      "incomplete_value": false,
      "site": "0057c3e8",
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
            "const:f70:8"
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
      "0057c3f8",
      "DATA",
      [
        "storage",
        "00c6cf70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c3f8",
      "DATA",
      [
        "storage",
        "00c6d200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3d0.md#insn-0057c3dc) · [`0057c3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3d0.md#insn-0057c3e0) · [`0057c3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c3d0.md#insn-0057c3ec)
- 新版 [`0057c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3e0.md#insn-0057c3ec) · [`0057c3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3e0.md#insn-0057c3f0) · [`0057c3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c3e0.md#insn-0057c3fc)

~~~diff
- 0057c3dc ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c3ec ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c3dc bytes 88370090
+ 0057c3ec bytes 883700b0
- 0057c3e0 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 0057c3e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c3e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c3e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c3f0 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 0057c3f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c3f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c3e0 bytes 08c13d91
+ 0057c3f0 bytes 08010891
- 0057c3ec ["INT_ADD", "register:40f0:8", ["const:57c3ec:8", "const:4:8"]]
- 0057c3ec ["CALL", null, ["callee:00c591d0:8"]]
+ 0057c3fc ["INT_ADD", "register:40f0:8", ["const:57c3fc:8", "const:4:8"]]
+ 0057c3fc ["CALL", null, ["callee:00c591d0:8"]]
- 0057c3ec bytes d5721b94
+ 0057c3fc bytes 75731b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87363792ac787453a33279cc2f7fd3dd"></a>

### [`0057c56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md) → [`0057c57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md) FUN_0057c57c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0057c410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c410.md) [`0057c690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 2件 [`0057c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md) [`0057c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0057c588",
      "incomplete_value": false,
      "site": "0057c58c",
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
      "definition_site": "0057c578",
      "incomplete_value": false,
      "site": "0057c57c",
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
      "0057c588",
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
      "0057c588",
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

- 旧版 [`0057c57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md#insn-0057c57c) · [`0057c574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md#insn-0057c574) · [`0057c578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md#insn-0057c578)
- 新版 [`0057c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md#insn-0057c58c) · [`0057c584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md#insn-0057c584) · [`0057c588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md#insn-0057c588)

~~~diff
- 0057c57c ["INT_ADD", "register:40f0:8", ["const:57c57c:8", "const:4:8"]]
- 0057c57c ["CALL", null, ["callee:0043bae8:8"]]
+ 0057c58c ["INT_ADD", "register:40f0:8", ["const:57c58c:8", "const:4:8"]]
+ 0057c58c ["CALL", null, ["callee:0043bae8:8"]]
- 0057c57c bytes 57fdfa97
+ 0057c58c bytes 57fdfa97
- 0057c574 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0057c584 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0057c574 bytes e0e9ff90
+ 0057c584 bytes c0e9fff0
- 0057c578 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0057c578 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0057c578 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0057c578 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0057c588 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0057c588 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0057c588 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0057c588 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0057c578 bytes 006c0191
+ 0057c588 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06621522ac84520b4a7d7b68103f2f4b"></a>

### [`0057c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md) → [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md) FUN_0057c68c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0057a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a604.md) [`0057a65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a65c.md) [`0057a6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6a4.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 3件 [`0057a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a614.md) [`0057a66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a66c.md) [`0057a6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6b4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0057c698",
      "incomplete_value": false,
      "site": "0057c69c",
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
      "definition_site": "0057c688",
      "incomplete_value": false,
      "site": "0057c68c",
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
      "0057c698",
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
      "0057c698",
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

- 旧版 [`0057c68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md#insn-0057c68c) · [`0057c684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md#insn-0057c684) · [`0057c688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md#insn-0057c688)
- 新版 [`0057c69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md#insn-0057c69c) · [`0057c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md#insn-0057c694) · [`0057c698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md#insn-0057c698)

~~~diff
- 0057c68c ["INT_ADD", "register:40f0:8", ["const:57c68c:8", "const:4:8"]]
- 0057c68c ["CALL", null, ["callee:00442ca0:8"]]
+ 0057c69c ["INT_ADD", "register:40f0:8", ["const:57c69c:8", "const:4:8"]]
+ 0057c69c ["CALL", null, ["callee:00442ca0:8"]]
- 0057c68c bytes 8119fb97
+ 0057c69c bytes 8119fb97
- 0057c684 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0057c694 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0057c684 bytes e0e9ff90
+ 0057c694 bytes c0e9fff0
- 0057c688 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0057c688 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0057c688 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0057c688 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0057c698 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0057c698 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0057c698 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0057c698 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0057c688 bytes 006c0191
+ 0057c698 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3d907d8fb32dd3a70b21dfdd46d50b6"></a>

### [`0057c7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7ec.md) → [`0057c7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c7fc.md) FUN_0057c7fc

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
      "definition_site": "0057c800",
      "incomplete_value": false,
      "site": "0057c804",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0057c7f0",
      "incomplete_value": false,
      "site": "0057c7f4",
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
            "const:fc0:8"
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
      "0057c804",
      "DATA",
      [
        "storage",
        "00c6cfc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0057c804",
      "DATA",
      [
        "storage",
        "00c6d250",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0057c7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7ec.md#insn-0057c7ec) · [`0057c7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c7ec.md#insn-0057c7f0)
- 新版 [`0057c7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c7fc.md#insn-0057c7fc) · [`0057c800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c7fc.md#insn-0057c800)

~~~diff
- 0057c7ec ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0057c7fc ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 0057c7ec bytes 88370090
+ 0057c7fc bytes 883700b0
- 0057c7f0 ["COPY", "tmp:0:8", ["const:fc0:8"]]
- 0057c7f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0057c7f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0057c7f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0057c800 ["COPY", "tmp:0:8", ["const:250:8"]]
+ 0057c800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0057c800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0057c7f0 bytes 08013f91
+ 0057c800 bytes 08410991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

