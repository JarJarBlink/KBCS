# v16.0.3 → v16.0.4 · 最優先の変更候補 (8)

[一覧の目次](README.md)

<a id="compare-b67e926b46fcf98a17f83def4880da81"></a>

### [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) → [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) FUN_004bcd70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`004bcd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd58.md) [`004bf7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf7a4.md) [`004c43c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c43c8.md) [`004c4808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4808.md) [`004c506c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c506c.md) · 呼出先 5件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e20.md)
- 新版 呼出元 10件 [`004bcd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd68.md) [`004bf7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7b4.md) [`004c43d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md) [`004c4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md) [`004c507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md) · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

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
      "definition_site": "004bce68",
      "incomplete_value": true,
      "site": "004bce74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:168:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bce58",
      "incomplete_value": true,
      "site": "004bce64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bce64",
      "incomplete_value": false,
      "site": "004bce74",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004bce54",
      "incomplete_value": false,
      "site": "004bce64",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004bce64",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004bce68",
      "READ",
      [
        "storage",
        "00c9bed8",
        null,
        "pointer"
      ]
    ],
    [
      "004bce68",
      "PARAM",
      [
        "storage",
        "00c67ec8",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bce64",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bce68",
      "READ",
      [
        "storage",
        "00c9c168",
        null,
        "pointer"
      ]
    ],
    [
      "004bce68",
      "PARAM",
      [
        "storage",
        "00c68158",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bce54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md#insn-004bce54) · [`004bce64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md#insn-004bce64) · [`004bcd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md#insn-004bcd98)
- 新版 [`004bce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bce64) · [`004bce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bce74) · [`004bcda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bcda8)

~~~diff
- 004bce54 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004bce64 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004bce54 bytes a26b3c10
+ 004bce64 bytes a26b3c10
- 004bce64 ["INT_ADD", "register:40f0:8", ["const:4bce64:8", "const:4:8"]]
- 004bce64 ["CALL", null, ["callee:00c59240:8"]]
+ 004bce74 ["INT_ADD", "register:40f0:8", ["const:4bce74:8", "const:4:8"]]
+ 004bce74 ["CALL", null, ["callee:00c59240:8"]]
- 004bce64 bytes 53701e94
+ 004bce74 bytes f3701e94
- 004bcd98 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bcd98 ["INT_ADD", "register:40f0:8", ["const:4bcd98:8", "const:4:8"]]
- 004bcd98 ["CALLIND", null, ["register:0:8"]]
+ 004bcda8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bcda8 ["INT_ADD", "register:40f0:8", ["const:4bcda8:8", "const:4:8"]]
+ 004bcda8 ["CALLIND", null, ["register:0:8"]]
- 004bcd98 bytes 20013fd6
+ 004bcda8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a875088557a3d0bb2d57cdd23891ced3"></a>

### [`004bceb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bceb4.md) → [`004bcec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md) _ZN5Botan8CBC_Mode9start_msgEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00543720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543720.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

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
      "definition_site": "004bcfb4",
      "incomplete_value": true,
      "site": "004bcfc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bcfa4",
      "incomplete_value": true,
      "site": "004bcfb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ee0:8"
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
      "definition_site": "004bcfb0",
      "incomplete_value": false,
      "site": "004bcfc0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004bcfa0",
      "incomplete_value": false,
      "site": "004bcfb0",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004bcfb0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004bcfb4",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ],
    [
      "004bcfb4",
      "PARAM",
      [
        "storage",
        "00c67550",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bcfb0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bcfb4",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004bcfb4",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bcfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bceb4.md#insn-004bcfa0) · [`004bcfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bceb4.md#insn-004bcfb0) · [`004bceec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bceb4.md#insn-004bceec)
- 新版 [`004bcfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcfb0) · [`004bcfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcfc0) · [`004bcefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcefc)

~~~diff
- 004bcfa0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004bcfb0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004bcfa0 bytes 42613c10
+ 004bcfb0 bytes 42613c10
- 004bcfb0 ["INT_ADD", "register:40f0:8", ["const:4bcfb0:8", "const:4:8"]]
- 004bcfb0 ["CALL", null, ["callee:00c59240:8"]]
+ 004bcfc0 ["INT_ADD", "register:40f0:8", ["const:4bcfc0:8", "const:4:8"]]
+ 004bcfc0 ["CALL", null, ["callee:00c59240:8"]]
- 004bcfb0 bytes 00701e94
+ 004bcfc0 bytes a0701e94
- 004bceec ["COPY", "register:0:8", ["register:4040:8"]]
- 004bceec ["INT_ADD", "register:40f0:8", ["const:4bceec:8", "const:4:8"]]
- 004bceec ["CALLIND", null, ["register:0:8"]]
+ 004bcefc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bcefc ["INT_ADD", "register:40f0:8", ["const:4bcefc:8", "const:4:8"]]
+ 004bcefc ["CALLIND", null, ["register:0:8"]]
- 004bceec bytes 00013fd6
+ 004bcefc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ec624cd3f8bb406c32337cbd6e22045"></a>

### [`004bd008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd008.md) → [`004bd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md) _ZNK5Botan14CBC_Encryption13output_lengthEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bd060",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:5a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd050",
      "incomplete_value": false,
      "site": "004bd068",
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
            "const:62e:8"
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
      "definition_site": "004bd068",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:320:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd058",
      "incomplete_value": false,
      "site": "004bd068",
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
            "const:3b4:8"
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
      "definition_site": "004bd070",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:9f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd060",
      "incomplete_value": false,
      "site": "004bd068",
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
            "const:c99:8"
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
      "004bd060",
      "PARAM",
      [
        "storage",
        "002ab62e",
        null,
        "string"
      ]
    ],
    [
      "004bd068",
      "PARAM",
      [
        "storage",
        "002b83b4",
        null,
        "string"
      ]
    ],
    [
      "004bd070",
      "PARAM",
      [
        "storage",
        "002b3c99",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bd060",
      "PARAM",
      [
        "storage",
        "002ab5a3",
        null,
        "string"
      ]
    ],
    [
      "004bd068",
      "PARAM",
      [
        "storage",
        "002b8320",
        null,
        "string"
      ]
    ],
    [
      "004bd070",
      "PARAM",
      [
        "storage",
        "002bd9f7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd008.md#insn-004bd058) · [`004bd068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd008.md#insn-004bd068) · [`004bd050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd008.md#insn-004bd050)
- 新版 [`004bd068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd068) · [`004bd078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd078) · [`004bd060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd060)

~~~diff
- 004bd058 ["COPY", "tmp:0:8", ["const:3b4:8"]]
- 004bd058 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bd058 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bd058 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bd068 ["COPY", "tmp:0:8", ["const:320:8"]]
+ 004bd068 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd068 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd068 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bd058 bytes 42d00e91
+ 004bd068 bytes 42800c91
- 004bd068 ["INT_ADD", "register:40f0:8", ["const:4bd068:8", "const:4:8"]]
- 004bd068 ["CALL", null, ["callee:00c59980:8"]]
+ 004bd078 ["INT_ADD", "register:40f0:8", ["const:4bd078:8", "const:4:8"]]
+ 004bd078 ["CALL", null, ["callee:00c59980:8"]]
- 004bd068 bytes a2711e94
+ 004bd078 bytes 42721e94
- 004bd050 ["COPY", "tmp:0:8", ["const:62e:8"]]
- 004bd050 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004bd050 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004bd050 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004bd060 ["COPY", "tmp:0:8", ["const:5a3:8"]]
+ 004bd060 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004bd060 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004bd060 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004bd050 bytes 21b81891
+ 004bd060 bytes 218c1691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e1933b5e56184dca3e216ac4006f78d"></a>

### [`004bd06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd06c.md) → [`004bd07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md) _ZN5Botan14CBC_Encryption7processEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00543bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543bb8.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00543bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543bc8.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.06% / 新版 98.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bd2c4",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:c91:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2b4",
      "incomplete_value": false,
      "site": "004bd2d4",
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
            "const:d1c:8"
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
      "definition_site": "004bd2d4",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:113:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2c4",
      "incomplete_value": false,
      "site": "004bd2d4",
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
            "const:19e:8"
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
      "definition_site": "004bd2dc",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:6a2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2cc",
      "incomplete_value": false,
      "site": "004bd2d4",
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
            "const:42a:8"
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
      "004bd2c4",
      "PARAM",
      [
        "storage",
        "002a8d1c",
        null,
        "string"
      ]
    ],
    [
      "004bd2d4",
      "PARAM",
      [
        "storage",
        "002a419e",
        null,
        "string"
      ]
    ],
    [
      "004bd2dc",
      "PARAM",
      [
        "storage",
        "002a542a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bd2c4",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bd2d4",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ],
    [
      "004bd2dc",
      "PARAM",
      [
        "storage",
        "002a76a2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd06c.md#insn-004bd2c4) · [`004bd2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd06c.md#insn-004bd2d4) · [`004bd14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd06c.md#insn-004bd14c)
- 新版 [`004bd2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd2d4) · [`004bd2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd2e4) · [`004bd15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd15c)

~~~diff
- 004bd2c4 ["COPY", "tmp:0:8", ["const:19e:8"]]
- 004bd2c4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bd2c4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bd2c4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bd2d4 ["COPY", "tmp:0:8", ["const:113:8"]]
+ 004bd2d4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd2d4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd2d4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bd2c4 bytes 42780691
+ 004bd2d4 bytes 424c0491
- 004bd2d4 ["INT_ADD", "register:40f0:8", ["const:4bd2d4:8", "const:4:8"]]
- 004bd2d4 ["CALL", null, ["callee:00c59980:8"]]
+ 004bd2e4 ["INT_ADD", "register:40f0:8", ["const:4bd2e4:8", "const:4:8"]]
+ 004bd2e4 ["CALL", null, ["callee:00c59980:8"]]
- 004bd2d4 bytes 07711e94
+ 004bd2e4 bytes a7711e94
- 004bd14c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bd14c ["INT_ADD", "register:40f0:8", ["const:4bd14c:8", "const:4:8"]]
- 004bd14c ["CALLIND", null, ["register:0:8"]]
+ 004bd15c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bd15c ["INT_ADD", "register:40f0:8", ["const:4bd15c:8", "const:4:8"]]
+ 004bd15c ["CALLIND", null, ["register:0:8"]]
- 004bd14c bytes 00013fd6
+ 004bd15c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4c3fd84396e3abb41a0c184b01fa03a"></a>

### [`004bd2d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd2d8.md) → [`004bd2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md) _ZN5Botan14CBC_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.34% / 新版 90.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bd40c",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd3fc",
      "incomplete_value": false,
      "site": "004bd41c",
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
            "const:7d6:8"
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
      "definition_site": "004bd414",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:d0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd404",
      "incomplete_value": false,
      "site": "004bd41c",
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
            "const:e2c:8"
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
      "definition_site": "004bd41c",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:234:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd40c",
      "incomplete_value": false,
      "site": "004bd41c",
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
            "const:2d7:8"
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
      "004bd40c",
      "PARAM",
      [
        "storage",
        "002ad7d6",
        null,
        "string"
      ]
    ],
    [
      "004bd414",
      "PARAM",
      [
        "storage",
        "002b4e2c",
        null,
        "string"
      ]
    ],
    [
      "004bd41c",
      "PARAM",
      [
        "storage",
        "002ba2d7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bd40c",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004bd414",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ],
    [
      "004bd41c",
      "PARAM",
      [
        "storage",
        "002ba234",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd2d8.md#insn-004bd40c) · [`004bd41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd2d8.md#insn-004bd41c) · [`004bd444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd2d8.md#insn-004bd444)
- 新版 [`004bd41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd41c) · [`004bd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd42c) · [`004bd454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd454)

~~~diff
- 004bd40c ["COPY", "tmp:0:8", ["const:2d7:8"]]
- 004bd40c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bd40c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bd40c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bd41c ["COPY", "tmp:0:8", ["const:234:8"]]
+ 004bd41c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd41c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd41c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bd40c bytes 425c0b91
+ 004bd41c bytes 42d00891
- 004bd41c ["INT_ADD", "register:40f0:8", ["const:4bd41c:8", "const:4:8"]]
- 004bd41c ["CALL", null, ["callee:00c59980:8"]]
+ 004bd42c ["INT_ADD", "register:40f0:8", ["const:4bd42c:8", "const:4:8"]]
+ 004bd42c ["CALL", null, ["callee:00c59980:8"]]
- 004bd41c bytes b5701e94
+ 004bd42c bytes 55711e94
- 004bd444 ["COPY", "tmp:0:8", ["const:d07:8"]]
- 004bd444 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bd444 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bd444 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bd454 ["COPY", "tmp:0:8", ["const:c7c:8"]]
+ 004bd454 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd454 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd454 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bd444 bytes 421c3491
+ 004bd454 bytes 42f03191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2578d75813b9631d2b2c5f2346182b33"></a>

### [`004bd5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd5b8.md) → [`004bd5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md) _ZN5Botan14CTS_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.19% / 新版 95.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004bd880",
      "incomplete_value": true,
      "site": "004bd880",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004bd870",
      "incomplete_value": true,
      "site": "004bd870",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bd940",
      "incomplete_value": false,
      "site": "004bd960",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd930",
      "incomplete_value": false,
      "site": "004bd950",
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
            "const:7d6:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bd948",
      "incomplete_value": false,
      "site": "004bd960",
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
            "const:d0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd938",
      "incomplete_value": false,
      "site": "004bd950",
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
            "const:e2c:8"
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
      "004bd870",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004bd940",
      "PARAM",
      [
        "storage",
        "002ad7d6",
        null,
        "string"
      ]
    ],
    [
      "004bd948",
      "PARAM",
      [
        "storage",
        "002b4e2c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bd870",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004bd940",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004bd948",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd5b8.md#insn-004bd860) · [`004bd870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd5b8.md#insn-004bd870) · [`004bd940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bd5b8.md#insn-004bd940)
- 新版 [`004bd870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd870) · [`004bd880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd880) · [`004bd950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd950)

~~~diff
- 004bd860 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004bd860 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004bd870 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004bd870 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004bd860 bytes 29ed43f9
+ 004bd870 bytes 293545f9
- 004bd870 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bd870 ["INT_ADD", "register:40f0:8", ["const:4bd870:8", "const:4:8"]]
- 004bd870 ["CALLIND", null, ["register:0:8"]]
+ 004bd880 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bd880 ["INT_ADD", "register:40f0:8", ["const:4bd880:8", "const:4:8"]]
+ 004bd880 ["CALLIND", null, ["register:0:8"]]
- 004bd870 bytes 20013fd6
+ 004bd880 bytes 20013fd6
- 004bd940 ["COPY", "tmp:0:8", ["const:2d7:8"]]
- 004bd940 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bd940 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bd940 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bd950 ["COPY", "tmp:0:8", ["const:234:8"]]
+ 004bd950 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd950 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bd950 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bd940 bytes 425c0b91
+ 004bd950 bytes 42d00891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d60b44825162ff551bdb276165a1d9f"></a>

### [`004bdadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdadc.md) → [`004bdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md) _ZN5Botan14CBC_Decryption7processEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.32% / 新版 97.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bdd1c",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:c91:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd0c",
      "incomplete_value": false,
      "site": "004bdd2c",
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
            "const:d1c:8"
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
      "definition_site": "004bdd24",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:b17:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd14",
      "incomplete_value": false,
      "site": "004bdd2c",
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
            "const:ba2:8"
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
      "definition_site": "004bdd2c",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:113:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd1c",
      "incomplete_value": false,
      "site": "004bdd2c",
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
            "const:19e:8"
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
      "004bdd1c",
      "PARAM",
      [
        "storage",
        "002a8d1c",
        null,
        "string"
      ]
    ],
    [
      "004bdd24",
      "PARAM",
      [
        "storage",
        "002b0ba2",
        null,
        "string"
      ]
    ],
    [
      "004bdd2c",
      "PARAM",
      [
        "storage",
        "002a419e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bdd1c",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bdd24",
      "PARAM",
      [
        "storage",
        "002b0b17",
        null,
        "string"
      ]
    ],
    [
      "004bdd2c",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bdd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdadc.md#insn-004bdd1c) · [`004bdd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdadc.md#insn-004bdd2c) · [`004bdb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdadc.md#insn-004bdb74)
- 新版 [`004bdd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdd2c) · [`004bdd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdd3c) · [`004bdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdb84)

~~~diff
- 004bdd1c ["COPY", "tmp:0:8", ["const:19e:8"]]
- 004bdd1c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bdd1c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bdd1c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bdd2c ["COPY", "tmp:0:8", ["const:113:8"]]
+ 004bdd2c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bdd2c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bdd2c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bdd1c bytes 42780691
+ 004bdd2c bytes 424c0491
- 004bdd2c ["INT_ADD", "register:40f0:8", ["const:4bdd2c:8", "const:4:8"]]
- 004bdd2c ["CALL", null, ["callee:00c59980:8"]]
+ 004bdd3c ["INT_ADD", "register:40f0:8", ["const:4bdd3c:8", "const:4:8"]]
+ 004bdd3c ["CALL", null, ["callee:00c59980:8"]]
- 004bdd2c bytes 716e1e94
+ 004bdd3c bytes 116f1e94
- 004bdb74 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bdb74 ["INT_ADD", "register:40f0:8", ["const:4bdb74:8", "const:4:8"]]
- 004bdb74 ["CALLIND", null, ["register:0:8"]]
+ 004bdb84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bdb84 ["INT_ADD", "register:40f0:8", ["const:4bdb84:8", "const:4:8"]]
+ 004bdb84 ["CALLIND", null, ["register:0:8"]]
- 004bdb74 bytes 00013fd6
+ 004bdb84 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45e0d3e3a258fe5fb2307e442f10bb69"></a>

### [`004bdd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdd30.md) → [`004bdd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md) _ZN5Botan14CBC_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.82% / 新版 94.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bdf60",
      "incomplete_value": true,
      "site": "004bdf6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdf50",
      "incomplete_value": true,
      "site": "004bdf5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:df0:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bdf5c",
      "incomplete_value": false,
      "site": "004bdf6c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004bdf4c",
      "incomplete_value": false,
      "site": "004bdf5c",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 10,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bdf88",
      "incomplete_value": false,
      "site": "004bdfa8",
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
            "const:888:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdf78",
      "incomplete_value": false,
      "site": "004bdf98",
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
            "const:913:8"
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
      "004bdf5c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004bdf60",
      "READ",
      [
        "storage",
        "00c9bdf0",
        null,
        "pointer"
      ]
    ],
    [
      "004bdf60",
      "PARAM",
      [
        "storage",
        "00c67360",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bdf5c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bdf60",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004bdf60",
      "PARAM",
      [
        "storage",
        "00c675f0",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bdf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdd30.md#insn-004bdf4c) · [`004bdf5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdd30.md#insn-004bdf5c) · [`004bdf88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bd/004bdd30.md#insn-004bdf88)
- 新版 [`004bdf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdf5c) · [`004bdf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdf6c) · [`004bdf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdf98)

~~~diff
- 004bdf4c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004bdf5c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004bdf4c bytes e2e33b10
+ 004bdf5c bytes e2e33b10
- 004bdf5c ["INT_ADD", "register:40f0:8", ["const:4bdf5c:8", "const:4:8"]]
- 004bdf5c ["CALL", null, ["callee:00c59240:8"]]
+ 004bdf6c ["INT_ADD", "register:40f0:8", ["const:4bdf6c:8", "const:4:8"]]
+ 004bdf6c ["CALL", null, ["callee:00c59240:8"]]
- 004bdf5c bytes 156c1e94
+ 004bdf6c bytes b56c1e94
- 004bdf88 ["COPY", "tmp:0:8", ["const:d07:8"]]
- 004bdf88 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bdf88 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bdf88 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bdf98 ["COPY", "tmp:0:8", ["const:c7c:8"]]
+ 004bdf98 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bdf98 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bdf98 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bdf88 bytes 421c3491
+ 004bdf98 bytes 42f03191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8f206e427b7abd349767d0d5a054301"></a>

### [`004be13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be13c.md) → [`004be14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md) _ZN5Botan14CTS_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.99% / 新版 94.99%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004be4d0",
      "incomplete_value": true,
      "site": "004be4d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004be4c0",
      "incomplete_value": true,
      "site": "004be4c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004be59c",
      "incomplete_value": false,
      "site": "004be5bc",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004be58c",
      "incomplete_value": false,
      "site": "004be5ac",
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
            "const:7d6:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004be5a4",
      "incomplete_value": false,
      "site": "004be5bc",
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
            "const:d0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004be594",
      "incomplete_value": false,
      "site": "004be5ac",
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
            "const:e2c:8"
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
      "004be4c0",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004be59c",
      "PARAM",
      [
        "storage",
        "002ad7d6",
        null,
        "string"
      ]
    ],
    [
      "004be5a4",
      "PARAM",
      [
        "storage",
        "002b4e2c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004be4c0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004be59c",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004be5a4",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004be4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be13c.md#insn-004be4b0) · [`004be4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be13c.md#insn-004be4c0) · [`004be59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be13c.md#insn-004be59c)
- 新版 [`004be4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be4c0) · [`004be4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be4d0) · [`004be5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be5ac)

~~~diff
- 004be4b0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004be4b0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004be4c0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004be4c0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004be4b0 bytes 29ed43f9
+ 004be4c0 bytes 293545f9
- 004be4c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004be4c0 ["INT_ADD", "register:40f0:8", ["const:4be4c0:8", "const:4:8"]]
- 004be4c0 ["CALLIND", null, ["register:0:8"]]
+ 004be4d0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004be4d0 ["INT_ADD", "register:40f0:8", ["const:4be4d0:8", "const:4:8"]]
+ 004be4d0 ["CALLIND", null, ["register:0:8"]]
- 004be4c0 bytes 20013fd6
+ 004be4d0 bytes 20013fd6
- 004be59c ["COPY", "tmp:0:8", ["const:2d7:8"]]
- 004be59c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004be59c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004be59c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004be5ac ["COPY", "tmp:0:8", ["const:234:8"]]
+ 004be5ac ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004be5ac ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004be5ac ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004be59c bytes 425c0b91
+ 004be5ac bytes 42d00891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-827269d4d8cb7f41b33ee1da32333b91"></a>

### [`004be784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be784.md) → [`004be794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md) _ZN5Botan5CPUID9to_stringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e40.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0d0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 99.27% / 新版 99.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004be7d8",
      "incomplete_value": true,
      "site": "004be7d8",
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
      "definition_site": "004be7c8",
      "incomplete_value": true,
      "site": "004be7c8",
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
      "004be7c4",
      "READ",
      [
        "storage",
        "00c9bdb8",
        null,
        "pointer"
      ]
    ],
    [
      "004be7cc",
      "READ",
      [
        "storage",
        "00ca62f8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004be8e4",
      "READ",
      [
        "storage",
        "00ca62f8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004be7c4",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004be7cc",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004be8e4",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004be7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be784.md#insn-004be7ac) · [`004be7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be784.md#insn-004be7b4) · [`004be7e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be784.md#insn-004be7e8)
- 新版 [`004be7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7bc) · [`004be7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7c4) · [`004be7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7f8)

~~~diff
- 004be7ac ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 004be7bc ["COPY", "register:40c0:8", ["const:c9c000:8"]]
- 004be7ac bytes f83e00b0
+ 004be7bc bytes f83e00d0
- 004be7b4 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:db8:8"]]
- 004be7b4 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
+ 004be7c4 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:48:8"]]
+ 004be7c4 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
- 004be7b4 bytes 18df46f9
+ 004be7c4 bytes 182740f9
- 004be7e8 ["INT_ADD", "register:40f0:8", ["const:4be7e8:8", "const:4:8"]]
- 004be7e8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004be7f8 ["INT_ADD", "register:40f0:8", ["const:4be7f8:8", "const:4:8"]]
+ 004be7f8 ["CALL", null, ["callee:00c591c0:8"]]
- 004be7e8 bytes d2691e94
+ 004be7f8 bytes 726a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9c1b985576838f44b491ab56f44a398"></a>

### [`004beefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beefc.md) → [`004bef0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md) _ZN5Botan5CPUID5printERNSt6__ndk113basic_ostreamIcNS1_11char_traitsIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e40.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bef28",
      "incomplete_value": false,
      "site": "004bef38",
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
            "const:5ac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bef18",
      "incomplete_value": false,
      "site": "004bef28",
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
            "const:6c4:8"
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
      "definition_site": "004bef70",
      "incomplete_value": false,
      "site": "004bef78",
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
            "const:bd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bef60",
      "incomplete_value": false,
      "site": "004bef68",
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
            "const:cef:8"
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
      "004bef28",
      "PARAM",
      [
        "storage",
        "002a66c4",
        null,
        "string"
      ]
    ],
    [
      "004bef70",
      "PARAM",
      [
        "storage",
        "002b4cef",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004bef28",
      "PARAM",
      [
        "storage",
        "002a65ac",
        null,
        "string"
      ]
    ],
    [
      "004bef70",
      "PARAM",
      [
        "storage",
        "002b4bd0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bef18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beefc.md#insn-004bef18) · [`004bef28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beefc.md#insn-004bef28) · [`004bef38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beefc.md#insn-004bef38)
- 新版 [`004bef28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef28) · [`004bef38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef38) · [`004bef48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef48)

~~~diff
- 004bef18 ["COPY", "tmp:0:8", ["const:6c4:8"]]
- 004bef18 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004bef18 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004bef18 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004bef28 ["COPY", "tmp:0:8", ["const:5ac:8"]]
+ 004bef28 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004bef28 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004bef28 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004bef18 bytes 21101b91
+ 004bef28 bytes 21b01691
- 004bef28 ["INT_ADD", "register:40f0:8", ["const:4bef28:8", "const:4:8"]]
- 004bef28 ["CALL", null, ["callee:00459840:8"]]
+ 004bef38 ["INT_ADD", "register:40f0:8", ["const:4bef38:8", "const:4:8"]]
+ 004bef38 ["CALL", null, ["callee:00459840:8"]]
- 004bef28 bytes 426afe97
+ 004bef38 bytes 426afe97
- 004bef38 ["INT_ADD", "register:40f0:8", ["const:4bef38:8", "const:4:8"]]
- 004bef38 ["CALL", null, ["callee:00c5a0d0:8"]]
+ 004bef48 ["INT_ADD", "register:40f0:8", ["const:4bef48:8", "const:4:8"]]
+ 004bef48 ["CALL", null, ["callee:00c5a0d0:8"]]
- 004bef38 bytes c26b1e94
+ 004bef48 bytes 626c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-085dd8e03394f292396d1d4beb090b2a"></a>

### [`004befd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004befd0.md) → [`004befe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md) _ZN5Botan5CPUID10initializeEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004befec",
      "incomplete_value": true,
      "site": "004befec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004befdc",
      "incomplete_value": true,
      "site": "004befdc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db8:8"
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
      "004befe8",
      "READ",
      [
        "storage",
        "00c9bdb8",
        null,
        "pointer"
      ]
    ],
    [
      "004befec",
      "WRITE",
      [
        "storage",
        "00ca62f8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004befe8",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004befec",
      "WRITE",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004befd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004befd0.md#insn-004befd0) · [`004befd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004befd0.md#insn-004befd8)
- 新版 [`004befe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md#insn-004befe0) · [`004befe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md#insn-004befe8)

~~~diff
- 004befd0 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004befe0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004befd0 bytes e83e00b0
+ 004befe0 bytes e83e00d0
- 004befd8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:db8:8"]]
- 004befd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004befe8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:48:8"]]
+ 004befe8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004befd8 bytes 08dd46f9
+ 004befe8 bytes 082540f9
~~~


<a id="compare-95213cbe94547048f2ace05824d864dc"></a>

### [`004bf28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf28c.md) → [`004bf29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md) _ZN5Botan8ECB_ModeC2EPNS_11BlockCipherEPNS_28BlockCipherModePaddingMethodE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e50.md) · 呼出先 8件 [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0e0.md) · 呼出先 8件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.14% / 新版 93.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004bf2d8",
      "incomplete_value": true,
      "site": "004bf2d8",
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
      "definition_site": "004bf2c8",
      "incomplete_value": true,
      "site": "004bf2c8",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf358",
      "incomplete_value": false,
      "site": "004bf364",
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
            "const:36e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf348",
      "incomplete_value": false,
      "site": "004bf354",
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
            "const:411:8"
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
      "definition_site": "004bf384",
      "incomplete_value": false,
      "site": "004bf38c",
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
            "const:bfc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf374",
      "incomplete_value": false,
      "site": "004bf37c",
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
            "const:c87:8"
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
      "004bf2c4",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "004bf2d8",
      "DATA",
      [
        "storage",
        "00c67578",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004bf358",
      "PARAM",
      [
        "storage",
        "002bb411",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf2c4",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "004bf2d8",
      "DATA",
      [
        "storage",
        "00c67808",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004bf358",
      "PARAM",
      [
        "storage",
        "002bb36e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf28c.md#insn-004bf354) · [`004bf37c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf28c.md#insn-004bf37c) · [`004bf3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf28c.md#insn-004bf3b8)
- 新版 [`004bf364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf364) · [`004bf38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf38c) · [`004bf3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf3c8)

~~~diff
- 004bf354 ["INT_ADD", "register:40f0:8", ["const:4bf354:8", "const:4:8"]]
- 004bf354 ["CALL", null, ["callee:00c59290:8"]]
+ 004bf364 ["INT_ADD", "register:40f0:8", ["const:4bf364:8", "const:4:8"]]
+ 004bf364 ["CALL", null, ["callee:00c59290:8"]]
- 004bf354 bytes 2b671e94
+ 004bf364 bytes cb671e94
- 004bf37c ["INT_ADD", "register:40f0:8", ["const:4bf37c:8", "const:4:8"]]
- 004bf37c ["CALL", null, ["callee:00c592a0:8"]]
+ 004bf38c ["INT_ADD", "register:40f0:8", ["const:4bf38c:8", "const:4:8"]]
+ 004bf38c ["CALL", null, ["callee:00c592a0:8"]]
- 004bf37c bytes 25671e94
+ 004bf38c bytes c5671e94
- 004bf3b8 ["INT_ADD", "register:40f0:8", ["const:4bf3b8:8", "const:4:8"]]
- 004bf3b8 ["CALL", null, ["callee:004a6bbc:8"]]
+ 004bf3c8 ["INT_ADD", "register:40f0:8", ["const:4bf3c8:8", "const:4:8"]]
+ 004bf3c8 ["CALL", null, ["callee:004a6bbc:8"]]
- 004bf3b8 bytes fd9dff97
+ 004bf3c8 bytes fd9dff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32481630830b26a59117b0f6ea45106c"></a>

### [`004bf598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf598.md) → [`004bf5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md) _ZNK5Botan8ECB_Mode4nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e60.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 1件 [`00c5a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf5e8",
      "incomplete_value": false,
      "site": "004bf5f0",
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
            "const:5ba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf5d8",
      "incomplete_value": false,
      "site": "004bf5e0",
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
            "const:6d2:8"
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
      "004bf5e8",
      "PARAM",
      [
        "storage",
        "002a66d2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf5e8",
      "PARAM",
      [
        "storage",
        "002a65ba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf598.md#insn-004bf5d0) · [`004bf5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf598.md#insn-004bf5e0) · [`004bf5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf598.md#insn-004bf5d8)
- 新版 [`004bf5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5e0) · [`004bf5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5f0) · [`004bf5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5e8)

~~~diff
- 004bf5d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bf5d0 ["INT_ADD", "register:40f0:8", ["const:4bf5d0:8", "const:4:8"]]
- 004bf5d0 ["CALLIND", null, ["register:0:8"]]
+ 004bf5e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bf5e0 ["INT_ADD", "register:40f0:8", ["const:4bf5e0:8", "const:4:8"]]
+ 004bf5e0 ["CALLIND", null, ["register:0:8"]]
- 004bf5d0 bytes 20013fd6
+ 004bf5e0 bytes 20013fd6
- 004bf5e0 ["INT_ADD", "register:40f0:8", ["const:4bf5e0:8", "const:4:8"]]
- 004bf5e0 ["CALL", null, ["callee:00c592a0:8"]]
+ 004bf5f0 ["INT_ADD", "register:40f0:8", ["const:4bf5f0:8", "const:4:8"]]
+ 004bf5f0 ["CALL", null, ["callee:00c592a0:8"]]
- 004bf5e0 bytes 8c661e94
+ 004bf5f0 bytes 2c671e94
- 004bf5d8 ["COPY", "tmp:0:8", ["const:6d2:8"]]
- 004bf5d8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004bf5d8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004bf5d8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004bf5e8 ["COPY", "tmp:0:8", ["const:5ba:8"]]
+ 004bf5e8 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004bf5e8 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004bf5e8 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004bf5d8 bytes 21481b91
+ 004bf5e8 bytes 21e81691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2ad1b757c1c2d29c781f878bcbf3487"></a>

### [`004bf7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf7ac.md) → [`004bf7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md) _ZN5Botan8ECB_Mode9start_msgEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "004bf864",
      "incomplete_value": true,
      "site": "004bf870",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf854",
      "incomplete_value": true,
      "site": "004bf860",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ee0:8"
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
      "definition_site": "004bf860",
      "incomplete_value": false,
      "site": "004bf870",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004bf850",
      "incomplete_value": false,
      "site": "004bf860",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004bf860",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004bf864",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ],
    [
      "004bf864",
      "PARAM",
      [
        "storage",
        "00c67550",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bf860",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bf864",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004bf864",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf7ac.md#insn-004bf850) · [`004bf860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf7ac.md#insn-004bf860) · [`004bf804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf7ac.md#insn-004bf804)
- 新版 [`004bf860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf860) · [`004bf870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf870) · [`004bf814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf814)

~~~diff
- 004bf850 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004bf860 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004bf850 bytes c21b3b10
+ 004bf860 bytes c21b3b10
- 004bf860 ["INT_ADD", "register:40f0:8", ["const:4bf860:8", "const:4:8"]]
- 004bf860 ["CALL", null, ["callee:00c59240:8"]]
+ 004bf870 ["INT_ADD", "register:40f0:8", ["const:4bf870:8", "const:4:8"]]
+ 004bf870 ["CALL", null, ["callee:00c59240:8"]]
- 004bf860 bytes d4651e94
+ 004bf870 bytes 74661e94
- 004bf804 ["INT_ADD", "register:40f0:8", ["const:4bf804:8", "const:4:8"]]
- 004bf804 ["CALL", null, ["callee:00c59220:8"]]
+ 004bf814 ["INT_ADD", "register:40f0:8", ["const:4bf814:8", "const:4:8"]]
+ 004bf814 ["CALL", null, ["callee:00c59220:8"]]
- 004bf804 bytes e3651e94
+ 004bf814 bytes 83661e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-400c1e86c711fdb3ed4467554c7a9fc5"></a>

### [`004bf8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf8bc.md) → [`004bf8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md) _ZNK5Botan14ECB_Encryption13output_lengthEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf924",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:5a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf914",
      "incomplete_value": false,
      "site": "004bf92c",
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
            "const:62e:8"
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
      "definition_site": "004bf92c",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:320:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf91c",
      "incomplete_value": false,
      "site": "004bf92c",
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
            "const:3b4:8"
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
      "definition_site": "004bf934",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:9f7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf924",
      "incomplete_value": false,
      "site": "004bf92c",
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
            "const:c99:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004bf924",
      "PARAM",
      [
        "storage",
        "002ab62e",
        null,
        "string"
      ]
    ],
    [
      "004bf92c",
      "PARAM",
      [
        "storage",
        "002b83b4",
        null,
        "string"
      ]
    ],
    [
      "004bf934",
      "PARAM",
      [
        "storage",
        "002b3c99",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf924",
      "PARAM",
      [
        "storage",
        "002ab5a3",
        null,
        "string"
      ]
    ],
    [
      "004bf92c",
      "PARAM",
      [
        "storage",
        "002b8320",
        null,
        "string"
      ]
    ],
    [
      "004bf934",
      "PARAM",
      [
        "storage",
        "002bd9f7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf91c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf8bc.md#insn-004bf91c) · [`004bf92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf8bc.md#insn-004bf92c) · [`004bf8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf8bc.md#insn-004bf8d8)
- 新版 [`004bf92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf92c) · [`004bf93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf93c) · [`004bf8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf8e8)

~~~diff
- 004bf91c ["COPY", "tmp:0:8", ["const:3b4:8"]]
- 004bf91c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bf91c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bf91c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bf92c ["COPY", "tmp:0:8", ["const:320:8"]]
+ 004bf92c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bf92c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bf92c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bf91c bytes 42d00e91
+ 004bf92c bytes 42800c91
- 004bf92c ["INT_ADD", "register:40f0:8", ["const:4bf92c:8", "const:4:8"]]
- 004bf92c ["CALL", null, ["callee:00c59980:8"]]
+ 004bf93c ["INT_ADD", "register:40f0:8", ["const:4bf93c:8", "const:4:8"]]
+ 004bf93c ["CALL", null, ["callee:00c59980:8"]]
- 004bf92c bytes 71671e94
+ 004bf93c bytes 11681e94
- 004bf8d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf8d8 ["INT_ADD", "register:40f0:8", ["const:4bf8d8:8", "const:4:8"]]
- 004bf8d8 ["CALLIND", null, ["register:0:8"]]
+ 004bf8e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf8e8 ["INT_ADD", "register:40f0:8", ["const:4bf8e8:8", "const:4:8"]]
+ 004bf8e8 ["CALLIND", null, ["register:0:8"]]
- 004bf8d8 bytes 00013fd6
+ 004bf8e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c57e478e3bbbb359d0eb64a77d10358"></a>

### [`004bf930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf930.md) → [`004bf940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md) _ZN5Botan14ECB_Encryption7processEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf9a8",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:c91:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf998",
      "incomplete_value": false,
      "site": "004bf9b8",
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
            "const:d1c:8"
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
      "definition_site": "004bf9b0",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf9a0",
      "incomplete_value": false,
      "site": "004bf9b8",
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
            "const:173:8"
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
      "definition_site": "004bf9b8",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:113:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf9a8",
      "incomplete_value": false,
      "site": "004bf9b8",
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
            "const:19e:8"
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
      "004bf9a8",
      "PARAM",
      [
        "storage",
        "002a8d1c",
        null,
        "string"
      ]
    ],
    [
      "004bf9b0",
      "PARAM",
      [
        "storage",
        "002a3173",
        null,
        "string"
      ]
    ],
    [
      "004bf9b8",
      "PARAM",
      [
        "storage",
        "002a419e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf9a8",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bf9b0",
      "PARAM",
      [
        "storage",
        "002a30e8",
        null,
        "string"
      ]
    ],
    [
      "004bf9b8",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf930.md#insn-004bf9a8) · [`004bf9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf930.md#insn-004bf9b8) · [`004bf958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf930.md#insn-004bf958)
- 新版 [`004bf9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf9b8) · [`004bf9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf9c8) · [`004bf968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf968)

~~~diff
- 004bf9a8 ["COPY", "tmp:0:8", ["const:19e:8"]]
- 004bf9a8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bf9a8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bf9a8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bf9b8 ["COPY", "tmp:0:8", ["const:113:8"]]
+ 004bf9b8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bf9b8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bf9b8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bf9a8 bytes 42780691
+ 004bf9b8 bytes 424c0491
- 004bf9b8 ["INT_ADD", "register:40f0:8", ["const:4bf9b8:8", "const:4:8"]]
- 004bf9b8 ["CALL", null, ["callee:00c59980:8"]]
+ 004bf9c8 ["INT_ADD", "register:40f0:8", ["const:4bf9c8:8", "const:4:8"]]
+ 004bf9c8 ["CALL", null, ["callee:00c59980:8"]]
- 004bf9b8 bytes 4e671e94
+ 004bf9c8 bytes ee671e94
- 004bf958 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf958 ["INT_ADD", "register:40f0:8", ["const:4bf958:8", "const:4:8"]]
- 004bf958 ["CALLIND", null, ["register:0:8"]]
+ 004bf968 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf968 ["INT_ADD", "register:40f0:8", ["const:4bf968:8", "const:4:8"]]
+ 004bf968 ["CALLIND", null, ["register:0:8"]]
- 004bf958 bytes 00013fd6
+ 004bf968 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-099847eeaac8da81d0e508f8508c111e"></a>

### [`004bf9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf9bc.md) → [`004bf9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md) _ZN5Botan14ECB_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.37% / 新版 92.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfaf8",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfae8",
      "incomplete_value": false,
      "site": "004bfb08",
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
            "const:7d6:8"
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
      "definition_site": "004bfb00",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:d0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfaf0",
      "incomplete_value": false,
      "site": "004bfb08",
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
            "const:e2c:8"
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
      "definition_site": "004bfb08",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:234:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfaf8",
      "incomplete_value": false,
      "site": "004bfb08",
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
            "const:2d7:8"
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
      "004bfaf8",
      "PARAM",
      [
        "storage",
        "002ad7d6",
        null,
        "string"
      ]
    ],
    [
      "004bfb00",
      "PARAM",
      [
        "storage",
        "002b4e2c",
        null,
        "string"
      ]
    ],
    [
      "004bfb08",
      "PARAM",
      [
        "storage",
        "002ba2d7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bfaf8",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004bfb00",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ],
    [
      "004bfb08",
      "PARAM",
      [
        "storage",
        "002ba234",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bfaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf9bc.md#insn-004bfaf8) · [`004bfb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf9bc.md#insn-004bfb08) · [`004bfb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf9bc.md#insn-004bfb34)
- 新版 [`004bfb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb08) · [`004bfb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb18) · [`004bfb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb44)

~~~diff
- 004bfaf8 ["COPY", "tmp:0:8", ["const:2d7:8"]]
- 004bfaf8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bfaf8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bfaf8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bfb08 ["COPY", "tmp:0:8", ["const:234:8"]]
+ 004bfb08 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfb08 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfb08 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bfaf8 bytes 425c0b91
+ 004bfb08 bytes 42d00891
- 004bfb08 ["INT_ADD", "register:40f0:8", ["const:4bfb08:8", "const:4:8"]]
- 004bfb08 ["CALL", null, ["callee:00c59980:8"]]
+ 004bfb18 ["INT_ADD", "register:40f0:8", ["const:4bfb18:8", "const:4:8"]]
+ 004bfb18 ["CALL", null, ["callee:00c59980:8"]]
- 004bfb08 bytes fa661e94
+ 004bfb18 bytes 9a671e94
- 004bfb34 ["INT_ADD", "register:40f0:8", ["const:4bfb34:8", "const:4:8"]]
- 004bfb34 ["CALL", null, ["callee:00c59290:8"]]
+ 004bfb44 ["INT_ADD", "register:40f0:8", ["const:4bfb44:8", "const:4:8"]]
+ 004bfb44 ["CALL", null, ["callee:00c59290:8"]]
- 004bfb34 bytes 33651e94
+ 004bfb44 bytes d3651e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3368b879e0d8e009b9d4dc78245094d3"></a>

### [`004bfc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfc50.md) → [`004bfc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md) _ZN5Botan14ECB_Decryption7processEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfcc8",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:c91:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcb8",
      "incomplete_value": false,
      "site": "004bfcd8",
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
            "const:d1c:8"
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
      "definition_site": "004bfcd0",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:b17:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcc0",
      "incomplete_value": false,
      "site": "004bfcd8",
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
            "const:ba2:8"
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
      "definition_site": "004bfcd8",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:113:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcc8",
      "incomplete_value": false,
      "site": "004bfcd8",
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
            "const:19e:8"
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
      "004bfcc8",
      "PARAM",
      [
        "storage",
        "002a8d1c",
        null,
        "string"
      ]
    ],
    [
      "004bfcd0",
      "PARAM",
      [
        "storage",
        "002b0ba2",
        null,
        "string"
      ]
    ],
    [
      "004bfcd8",
      "PARAM",
      [
        "storage",
        "002a419e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bfcc8",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bfcd0",
      "PARAM",
      [
        "storage",
        "002b0b17",
        null,
        "string"
      ]
    ],
    [
      "004bfcd8",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bfcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfc50.md#insn-004bfcc8) · [`004bfcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfc50.md#insn-004bfcd8) · [`004bfc78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfc50.md#insn-004bfc78)
- 新版 [`004bfcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfcd8) · [`004bfce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfce8) · [`004bfc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfc88)

~~~diff
- 004bfcc8 ["COPY", "tmp:0:8", ["const:19e:8"]]
- 004bfcc8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bfcc8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bfcc8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bfcd8 ["COPY", "tmp:0:8", ["const:113:8"]]
+ 004bfcd8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfcd8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfcd8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bfcc8 bytes 42780691
+ 004bfcd8 bytes 424c0491
- 004bfcd8 ["INT_ADD", "register:40f0:8", ["const:4bfcd8:8", "const:4:8"]]
- 004bfcd8 ["CALL", null, ["callee:00c59980:8"]]
+ 004bfce8 ["INT_ADD", "register:40f0:8", ["const:4bfce8:8", "const:4:8"]]
+ 004bfce8 ["CALL", null, ["callee:00c59980:8"]]
- 004bfcd8 bytes 86661e94
+ 004bfce8 bytes 26671e94
- 004bfc78 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bfc78 ["INT_ADD", "register:40f0:8", ["const:4bfc78:8", "const:4:8"]]
- 004bfc78 ["CALLIND", null, ["register:0:8"]]
+ 004bfc88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bfc88 ["INT_ADD", "register:40f0:8", ["const:4bfc88:8", "const:4:8"]]
+ 004bfc88 ["CALLIND", null, ["register:0:8"]]
- 004bfc78 bytes 00013fd6
+ 004bfc88 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b836d85af803785694d41598f251a38"></a>

### [`004bfcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfcdc.md) → [`004bfcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md) _ZN5Botan14ECB_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.79% / 新版 93.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfeac",
      "incomplete_value": true,
      "site": "004bfeb8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfe9c",
      "incomplete_value": true,
      "site": "004bfea8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfea8",
      "incomplete_value": false,
      "site": "004bfeb8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004bfe98",
      "incomplete_value": false,
      "site": "004bfea8",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 8,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfed0",
      "incomplete_value": false,
      "site": "004bfef0",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfec0",
      "incomplete_value": false,
      "site": "004bfee0",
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
            "const:7d6:8"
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
      "004bfea8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004bfeac",
      "READ",
      [
        "storage",
        "00c9bdf0",
        null,
        "pointer"
      ]
    ],
    [
      "004bfeac",
      "PARAM",
      [
        "storage",
        "00c67360",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bfea8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bfeac",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "004bfeac",
      "PARAM",
      [
        "storage",
        "00c675f0",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bfe98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfcdc.md#insn-004bfe98) · [`004bfea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfcdc.md#insn-004bfea8) · [`004bfed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bfcdc.md#insn-004bfed0)
- 新版 [`004bfea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfea8) · [`004bfeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfeb8) · [`004bfee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfee0)

~~~diff
- 004bfe98 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004bfea8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004bfe98 bytes 82e93a10
+ 004bfea8 bytes 82e93a10
- 004bfea8 ["INT_ADD", "register:40f0:8", ["const:4bfea8:8", "const:4:8"]]
- 004bfea8 ["CALL", null, ["callee:00c59240:8"]]
+ 004bfeb8 ["INT_ADD", "register:40f0:8", ["const:4bfeb8:8", "const:4:8"]]
+ 004bfeb8 ["CALL", null, ["callee:00c59240:8"]]
- 004bfea8 bytes 42641e94
+ 004bfeb8 bytes e2641e94
- 004bfed0 ["COPY", "tmp:0:8", ["const:2d7:8"]]
- 004bfed0 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004bfed0 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004bfed0 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004bfee0 ["COPY", "tmp:0:8", ["const:234:8"]]
+ 004bfee0 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfee0 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004bfee0 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004bfed0 bytes 425c0b91
+ 004bfee0 bytes 42d00891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56206f40eef9dc5d1e51d1db3487b844"></a>

### [`004c0064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0064.md) → [`004c0074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md) _ZN5Botan13EMSA_PKCS1v1511encoding_ofERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmRNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004c0198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.61% / 新版 96.61%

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
      "definition_site": "004c0114",
      "incomplete_value": false,
      "site": "004c011c",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0104",
      "incomplete_value": false,
      "site": "004c010c",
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
            "const:e3b:8"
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
      "definition_site": "004c014c",
      "incomplete_value": true,
      "site": "004c0158",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c013c",
      "incomplete_value": true,
      "site": "004c0148",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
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
      "definition_site": "004c0148",
      "incomplete_value": false,
      "site": "004c0158",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c0138",
      "incomplete_value": false,
      "site": "004c0148",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c0114",
      "PARAM",
      [
        "storage",
        "002b4e3b",
        null,
        "string"
      ]
    ],
    [
      "004c0148",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c014c",
      "READ",
      [
        "storage",
        "00c9be38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c0114",
      "PARAM",
      [
        "storage",
        "002b4d1c",
        null,
        "string"
      ]
    ],
    [
      "004c0148",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c014c",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c010c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0064.md#insn-004c010c) · [`004c011c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0064.md#insn-004c011c) · [`004c0138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0064.md#insn-004c0138)
- 新版 [`004c011c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c011c) · [`004c012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c012c) · [`004c0148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c0148)

~~~diff
- 004c010c ["INT_ADD", "register:40f0:8", ["const:4c010c:8", "const:4:8"]]
- 004c010c ["CALL", null, ["callee:0043e148:8"]]
+ 004c011c ["INT_ADD", "register:40f0:8", ["const:4c011c:8", "const:4:8"]]
+ 004c011c ["CALL", null, ["callee:0043e148:8"]]
- 004c010c bytes 0bf8fd97
+ 004c011c bytes 0bf8fd97
- 004c011c ["INT_ADD", "register:40f0:8", ["const:4c011c:8", "const:4:8"]]
- 004c011c ["CALL", null, ["callee:00c59b60:8"]]
+ 004c012c ["INT_ADD", "register:40f0:8", ["const:4c012c:8", "const:4:8"]]
+ 004c012c ["CALL", null, ["callee:00c59b60:8"]]
- 004c011c bytes ed651e94
+ 004c012c bytes 8d661e94
- 004c0138 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c0148 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c0138 bytes 82d43a10
+ 004c0148 bytes 82d43a10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c523a895b5571ac7dff2c5de4d891fe7"></a>

### [`004c0198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md) → [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) FUN_004c01a8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004c0064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0064.md) [`004c03d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c03d4.md) [`004c1a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1a6c.md) [`004c1a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1a84.md) · 呼出先 10件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 4件 [`004c0074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md) [`004c03e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md) [`004c1a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1a7c.md) [`004c1a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1a94.md) · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.04% / 新版 95.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c0308",
      "incomplete_value": false,
      "site": "004c0310",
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
            "const:d8f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c02f8",
      "incomplete_value": false,
      "site": "004c0300",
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
            "const:e1a:8"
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
      "definition_site": "004c0340",
      "incomplete_value": true,
      "site": "004c034c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0330",
      "incomplete_value": true,
      "site": "004c033c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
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
      "definition_site": "004c033c",
      "incomplete_value": false,
      "site": "004c034c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c032c",
      "incomplete_value": false,
      "site": "004c033c",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c0308",
      "PARAM",
      [
        "storage",
        "002a8e1a",
        null,
        "string"
      ]
    ],
    [
      "004c033c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c0340",
      "READ",
      [
        "storage",
        "00c9be38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c0308",
      "PARAM",
      [
        "storage",
        "002a8d8f",
        null,
        "string"
      ]
    ],
    [
      "004c033c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c0340",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md#insn-004c0300) · [`004c0310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md#insn-004c0310) · [`004c032c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md#insn-004c032c)
- 新版 [`004c0310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c0310) · [`004c0320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c0320) · [`004c033c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c033c)

~~~diff
- 004c0300 ["INT_ADD", "register:40f0:8", ["const:4c0300:8", "const:4:8"]]
- 004c0300 ["CALL", null, ["callee:0043e148:8"]]
+ 004c0310 ["INT_ADD", "register:40f0:8", ["const:4c0310:8", "const:4:8"]]
+ 004c0310 ["CALL", null, ["callee:0043e148:8"]]
- 004c0300 bytes 8ef7fd97
+ 004c0310 bytes 8ef7fd97
- 004c0310 ["INT_ADD", "register:40f0:8", ["const:4c0310:8", "const:4:8"]]
- 004c0310 ["CALL", null, ["callee:00c59b60:8"]]
+ 004c0320 ["INT_ADD", "register:40f0:8", ["const:4c0320:8", "const:4:8"]]
+ 004c0320 ["CALL", null, ["callee:00c59b60:8"]]
- 004c0310 bytes 70651e94
+ 004c0320 bytes 10661e94
- 004c032c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c033c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c032c bytes e2c43a10
+ 004c033c bytes e2c43a10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6ede6f952687e48ad4d3558f0f04425"></a>

### [`004c03d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c03d4.md) → [`004c03e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md) _ZN5Botan13EMSA_PKCS1v156verifyERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEES7_m

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004c0198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0198.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c04a8",
      "incomplete_value": true,
      "site": "004c04a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c0498",
      "incomplete_value": true,
      "site": "004c0498",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "004c0498",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c0498",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c03d4.md#insn-004c0488) · [`004c0498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c03d4.md#insn-004c0498) · [`004c041c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c03d4.md#insn-004c041c)
- 新版 [`004c0498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c0498) · [`004c04a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c04a8) · [`004c042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c042c)

~~~diff
- 004c0488 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c0488 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c0498 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c0498 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c0488 bytes 29ed43f9
+ 004c0498 bytes 293545f9
- 004c0498 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c0498 ["INT_ADD", "register:40f0:8", ["const:4c0498:8", "const:4:8"]]
- 004c0498 ["CALLIND", null, ["register:0:8"]]
+ 004c04a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c04a8 ["INT_ADD", "register:40f0:8", ["const:4c04a8:8", "const:4:8"]]
+ 004c04a8 ["CALLIND", null, ["register:0:8"]]
- 004c0498 bytes 20013fd6
+ 004c04a8 bytes 20013fd6
- 004c041c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c041c ["INT_ADD", "register:40f0:8", ["const:4c041c:8", "const:4:8"]]
- 004c041c ["CALLIND", null, ["register:0:8"]]
+ 004c042c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c042c ["INT_ADD", "register:40f0:8", ["const:4c042c:8", "const:4:8"]]
+ 004c042c ["CALLIND", null, ["register:0:8"]]
- 004c041c bytes 00013fd6
+ 004c042c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3d03ecf4fdbd0005fd80891f395b46d"></a>

### [`004c04e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md) → [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) _ZNK5Botan13EMSA_PKCS1v1515config_for_x509ERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 15件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004c0b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md) [`004c0cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0cc8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 15件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) [`004c0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.96% / 新版 96.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c0634",
      "incomplete_value": true,
      "site": "004c0634",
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
      "definition_site": "004c0624",
      "incomplete_value": true,
      "site": "004c0624",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c067c",
      "incomplete_value": false,
      "site": "004c0684",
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
            "const:336:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c066c",
      "incomplete_value": false,
      "site": "004c0674",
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
            "const:3c1:8"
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
      "definition_site": "004c0838",
      "incomplete_value": false,
      "site": "004c0840",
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
            "const:11b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0828",
      "incomplete_value": false,
      "site": "004c0830",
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
            "const:1a6:8"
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
      "004c0628",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004c0634",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c067c",
      "PARAM",
      [
        "storage",
        "002a53c1",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c0628",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004c0634",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c067c",
      "PARAM",
      [
        "storage",
        "002a5336",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md#insn-004c0664) · [`004c0674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md#insn-004c0674) · [`004c0830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md#insn-004c0830)
- 新版 [`004c0674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c0674) · [`004c0684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c0684) · [`004c0840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c0840)

~~~diff
- 004c0664 ["COPY", "register:0:8", ["register:4050:8"]]
- 004c0664 ["INT_ADD", "register:40f0:8", ["const:4c0664:8", "const:4:8"]]
- 004c0664 ["CALLIND", null, ["register:0:8"]]
+ 004c0674 ["COPY", "register:0:8", ["register:4050:8"]]
+ 004c0674 ["INT_ADD", "register:40f0:8", ["const:4c0674:8", "const:4:8"]]
+ 004c0674 ["CALLIND", null, ["register:0:8"]]
- 004c0664 bytes 40013fd6
+ 004c0674 bytes 40013fd6
- 004c0674 ["INT_ADD", "register:40f0:8", ["const:4c0674:8", "const:4:8"]]
- 004c0674 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c0684 ["INT_ADD", "register:40f0:8", ["const:4c0684:8", "const:4:8"]]
+ 004c0684 ["CALL", null, ["callee:00c592a0:8"]]
- 004c0674 bytes 67621e94
+ 004c0684 bytes 07631e94
- 004c0830 ["INT_ADD", "register:40f0:8", ["const:4c0830:8", "const:4:8"]]
- 004c0830 ["CALL", null, ["callee:0043e148:8"]]
+ 004c0840 ["INT_ADD", "register:40f0:8", ["const:4c0840:8", "const:4:8"]]
+ 004c0840 ["CALL", null, ["callee:0043e148:8"]]
- 004c0830 bytes 42f6fd97
+ 004c0840 bytes 42f6fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b2a961b0c128d0b8692a1d8d19dc3b4"></a>

### [`004c0cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0cc8.md) → [`004c0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md) FUN_004c0cd8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c04e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md)
- 新版 呼出元 1件 [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.04% / 新版 98.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c0d3c",
      "incomplete_value": false,
      "site": "004c0d44",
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
            "const:318:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0d2c",
      "incomplete_value": false,
      "site": "004c0d34",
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
            "const:3a3:8"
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
      "004c0d3c",
      "PARAM",
      [
        "storage",
        "002ab3a3",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c0d3c",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0cc8.md#insn-004c0d34) · [`004c0cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0cc8.md#insn-004c0cf8) · [`004c0d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0cc8.md#insn-004c0d0c)
- 新版 [`004c0d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d44) · [`004c0d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d08) · [`004c0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d1c)

~~~diff
- 004c0d34 ["INT_ADD", "register:40f0:8", ["const:4c0d34:8", "const:4:8"]]
- 004c0d34 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c0d44 ["INT_ADD", "register:40f0:8", ["const:4c0d44:8", "const:4:8"]]
+ 004c0d44 ["CALL", null, ["callee:00c592a0:8"]]
- 004c0d34 bytes b7601e94
+ 004c0d44 bytes 57611e94
- 004c0cf8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c0cf8 ["INT_ADD", "register:40f0:8", ["const:4c0cf8:8", "const:4:8"]]
- 004c0cf8 ["CALLIND", null, ["register:0:8"]]
+ 004c0d08 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c0d08 ["INT_ADD", "register:40f0:8", ["const:4c0d08:8", "const:4:8"]]
+ 004c0d08 ["CALLIND", null, ["register:0:8"]]
- 004c0cf8 bytes 20013fd6
+ 004c0d08 bytes 20013fd6
- 004c0d0c ["INT_ADD", "register:40f0:8", ["const:4c0d0c:8", "const:4:8"]]
- 004c0d0c ["CALL", null, ["callee:00c59290:8"]]
+ 004c0d1c ["INT_ADD", "register:40f0:8", ["const:4c0d1c:8", "const:4:8"]]
+ 004c0d1c ["CALL", null, ["callee:00c59290:8"]]
- 004c0d0c bytes bd601e94
+ 004c0d1c bytes 5d611e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bd4f6c9eaf6c06f654a29d1931fd32a"></a>

### [`004c0e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0e1c.md) → [`004c0e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md) _ZN5Botan13EMSA_PKCS1v15C2EPNS_12HashFunctionE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5b0.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e80.md)
- 新版 呼出元 1件 [`00c5a840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a840.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c0e5c",
      "incomplete_value": true,
      "site": "004c0e68",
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
      "definition_site": "004c0e4c",
      "incomplete_value": true,
      "site": "004c0e58",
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
      "004c0e50",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "004c0e68",
      "DATA",
      [
        "storage",
        "00c67618",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c0e50",
      "READ",
      [
        "storage",
        "00c9c180",
        null,
        "pointer"
      ]
    ],
    [
      "004c0e68",
      "DATA",
      [
        "storage",
        "00c678a8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0e1c.md#insn-004c0e34) · [`004c0e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0e1c.md#insn-004c0e40) · [`004c0e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0e1c.md#insn-004c0e44)
- 新版 [`004c0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md#insn-004c0e44) · [`004c0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md#insn-004c0e50)

~~~diff
- 004c0e34 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004c0e44 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004c0e34 bytes c93e00f0
+ 004c0e44 bytes e93e0090
- 004c0e40 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ef0:8"]]
- 004c0e40 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c0e50 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:180:8"]]
+ 004c0e50 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c0e40 bytes 297947f9
+ 004c0e50 bytes 29c140f9
- 004c0e44 ["COPY", "register:4098:8", ["register:4000:8"]]
- 004c0e44 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b42bef04e9876580f7ac3476aebf822c"></a>

### [`004c0f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0f44.md) → [`004c0f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md) _ZN5Botan12pkcs_hash_idERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e80.md) · 呼出先 9件 [`004421f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/004421f4.md) [`004cc4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cc/004cc4ec.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md) · 呼出先 9件 [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md) [`004cc4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.54% / 新版 96.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c116c",
      "incomplete_value": false,
      "site": "004c1174",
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
            "const:7a4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c115c",
      "incomplete_value": false,
      "site": "004c1164",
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
            "const:82f:8"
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
      "definition_site": "004c119c",
      "incomplete_value": false,
      "site": "004c11a4",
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
            "const:b94:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c118c",
      "incomplete_value": false,
      "site": "004c1194",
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
            "const:c1f:8"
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
      "definition_site": "004c11cc",
      "incomplete_value": false,
      "site": "004c11d4",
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
            "const:c10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c11bc",
      "incomplete_value": false,
      "site": "004c11c4",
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
            "const:c9b:8"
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
      "004c116c",
      "PARAM",
      [
        "storage",
        "002ae82f",
        null,
        "string"
      ]
    ],
    [
      "004c119c",
      "PARAM",
      [
        "storage",
        "002a9c1f",
        null,
        "string"
      ]
    ],
    [
      "004c11cc",
      "PARAM",
      [
        "storage",
        "002a8c9b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c116c",
      "PARAM",
      [
        "storage",
        "002ae7a4",
        null,
        "string"
      ]
    ],
    [
      "004c119c",
      "PARAM",
      [
        "storage",
        "002a9b94",
        null,
        "string"
      ]
    ],
    [
      "004c11cc",
      "PARAM",
      [
        "storage",
        "002a8c10",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c1164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0f44.md#insn-004c1164) · [`004c1194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0f44.md#insn-004c1194) · [`004c11c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0f44.md#insn-004c11c4)
- 新版 [`004c1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c1174) · [`004c11a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c11a4) · [`004c11d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c11d4)

~~~diff
- 004c1164 ["INT_ADD", "register:40f0:8", ["const:4c1164:8", "const:4:8"]]
- 004c1164 ["CALL", null, ["callee:00442204:8"]]
+ 004c1174 ["INT_ADD", "register:40f0:8", ["const:4c1174:8", "const:4:8"]]
+ 004c1174 ["CALL", null, ["callee:00442204:8"]]
- 004c1164 bytes 2404fe97
+ 004c1174 bytes 2404fe97
- 004c1194 ["INT_ADD", "register:40f0:8", ["const:4c1194:8", "const:4:8"]]
- 004c1194 ["CALL", null, ["callee:00442204:8"]]
+ 004c11a4 ["INT_ADD", "register:40f0:8", ["const:4c11a4:8", "const:4:8"]]
+ 004c11a4 ["CALL", null, ["callee:00442204:8"]]
- 004c1194 bytes 1804fe97
+ 004c11a4 bytes 1804fe97
- 004c11c4 ["INT_ADD", "register:40f0:8", ["const:4c11c4:8", "const:4:8"]]
- 004c11c4 ["CALL", null, ["callee:00442204:8"]]
+ 004c11d4 ["INT_ADD", "register:40f0:8", ["const:4c11d4:8", "const:4:8"]]
+ 004c11d4 ["CALL", null, ["callee:00442204:8"]]
- 004c11c4 bytes 0c04fe97
+ 004c11d4 bytes 0c04fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-536d4445a0e7e5ae98368e323a532a7a"></a>

### [`004c1484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1484.md) → [`004c1494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md) _ZN5Botan17EMSA_PKCS1v15_RawC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5a0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e80.md) [`00c59e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e90.md)
- 新版 呼出元 1件 [`00c5a830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a830.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c14c8",
      "incomplete_value": true,
      "site": "004c14d0",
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
      "definition_site": "004c14b8",
      "incomplete_value": true,
      "site": "004c14c0",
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
      "004c14b8",
      "READ",
      [
        "storage",
        "00c9bef8",
        null,
        "pointer"
      ]
    ],
    [
      "004c14d0",
      "DATA",
      [
        "storage",
        "00c67670",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c14b8",
      "READ",
      [
        "storage",
        "00c9c188",
        null,
        "pointer"
      ]
    ],
    [
      "004c14d0",
      "DATA",
      [
        "storage",
        "00c67900",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c149c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1484.md#insn-004c149c) · [`004c14a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1484.md#insn-004c14a8) · [`004c1500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1484.md#insn-004c1500)
- 新版 [`004c14ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c14ac) · [`004c14b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c14b8) · [`004c1510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c1510)

~~~diff
- 004c149c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c14ac ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c149c bytes c83e00d0
+ 004c14ac bytes c83e00f0
- 004c14a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ef8:8"]]
- 004c14a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c14b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:188:8"]]
+ 004c14b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c14a8 bytes 087d47f9
+ 004c14b8 bytes 08c540f9
- 004c1500 ["INT_ADD", "register:40f0:8", ["const:4c1500:8", "const:4:8"]]
- 004c1500 ["CALL", null, ["callee:00c5a110:8"]]
+ 004c1510 ["INT_ADD", "register:40f0:8", ["const:4c1510:8", "const:4:8"]]
+ 004c1510 ["CALL", null, ["callee:00c5a110:8"]]
- 004c1500 bytes 60621e94
+ 004c1510 bytes 00631e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06be08d15aa1940bf723897bb7bc5889"></a>

### [`004c1940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1940.md) → [`004c1950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md) _ZN5Botan17EMSA_PKCS1v15_Raw8raw_dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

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
      "definition_site": "004c19d8",
      "incomplete_value": false,
      "site": "004c19e0",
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
            "const:fb4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c19c8",
      "incomplete_value": false,
      "site": "004c19d0",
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
            "const:d3:8"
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
      "definition_site": "004c1a14",
      "incomplete_value": true,
      "site": "004c1a20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c1a04",
      "incomplete_value": true,
      "site": "004c1a10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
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
      "definition_site": "004c1a10",
      "incomplete_value": false,
      "site": "004c1a20",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c1a00",
      "incomplete_value": false,
      "site": "004c1a10",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c19d8",
      "PARAM",
      [
        "storage",
        "002b60d3",
        null,
        "string"
      ]
    ],
    [
      "004c1a10",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c1a14",
      "READ",
      [
        "storage",
        "00c9be38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c19d8",
      "PARAM",
      [
        "storage",
        "002b5fb4",
        null,
        "string"
      ]
    ],
    [
      "004c1a10",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c1a14",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c19d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1940.md#insn-004c19d0) · [`004c19e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1940.md#insn-004c19e0) · [`004c1a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1940.md#insn-004c1a00)
- 新版 [`004c19e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c19e0) · [`004c19f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c19f0) · [`004c1a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c1a10)

~~~diff
- 004c19d0 ["INT_ADD", "register:40f0:8", ["const:4c19d0:8", "const:4:8"]]
- 004c19d0 ["CALL", null, ["callee:0043e148:8"]]
+ 004c19e0 ["INT_ADD", "register:40f0:8", ["const:4c19e0:8", "const:4:8"]]
+ 004c19e0 ["CALL", null, ["callee:0043e148:8"]]
- 004c19d0 bytes daf1fd97
+ 004c19e0 bytes daf1fd97
- 004c19e0 ["INT_ADD", "register:40f0:8", ["const:4c19e0:8", "const:4:8"]]
- 004c19e0 ["CALL", null, ["callee:00c59b60:8"]]
+ 004c19f0 ["INT_ADD", "register:40f0:8", ["const:4c19f0:8", "const:4:8"]]
+ 004c19f0 ["CALL", null, ["callee:00c59b60:8"]]
- 004c19e0 bytes bc5f1e94
+ 004c19f0 bytes 5c601e94
- 004c1a00 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c1a10 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c1a00 bytes 420e3a10
+ 004c1a10 bytes 420e3a10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4f47bccae702028334f0a3d87989a2e"></a>

### [`004c1b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1b80.md) → [`004c1b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md) _ZN5Botan4PSSRC2EPNS_12HashFunctionE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "004c1bb0",
      "incomplete_value": true,
      "site": "004c1bb4",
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
      "definition_site": "004c1ba0",
      "incomplete_value": true,
      "site": "004c1ba4",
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
      "004c1ba8",
      "READ",
      [
        "storage",
        "00c9bf00",
        null,
        "pointer"
      ]
    ],
    [
      "004c1bb4",
      "DATA",
      [
        "storage",
        "00c676c8",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c1ba8",
      "READ",
      [
        "storage",
        "00c9c190",
        null,
        "pointer"
      ]
    ],
    [
      "004c1bb4",
      "DATA",
      [
        "storage",
        "00c67958",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1b80.md#insn-004c1b8c) · [`004c1b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1b80.md#insn-004c1b98) · [`004c1bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1b80.md#insn-004c1bb0)
- 新版 [`004c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1b9c) · [`004c1ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1ba8) · [`004c1bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1bc0)

~~~diff
- 004c1b8c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c1b9c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c1b8c bytes c83e00d0
+ 004c1b9c bytes c83e00f0
- 004c1b98 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f00:8"]]
- 004c1b98 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c1ba8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:190:8"]]
+ 004c1ba8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c1b98 bytes 088147f9
+ 004c1ba8 bytes 08c940f9
- 004c1bb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c1bb0 ["INT_ADD", "register:40f0:8", ["const:4c1bb0:8", "const:4:8"]]
- 004c1bb0 ["CALLIND", null, ["register:0:8"]]
+ 004c1bc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1bc0 ["INT_ADD", "register:40f0:8", ["const:4c1bc0:8", "const:4:8"]]
+ 004c1bc0 ["CALLIND", null, ["register:0:8"]]
- 004c1bb0 bytes 00013fd6
+ 004c1bc0 bytes 00013fd6
~~~


<a id="compare-f4bcbebf355c2ba49e9d9c25e060b86b"></a>

### [`004c1d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1d70.md) → [`004c1d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md) FUN_004c1d80

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004c1c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1c74.md) [`004c31fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c31fc.md) · 呼出先 11件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 2件 [`004c1c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c84.md) [`004c320c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c320c.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.72% / 新版 98.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c2030",
      "incomplete_value": true,
      "site": "004c2030",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c2020",
      "incomplete_value": true,
      "site": "004c2020",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 18,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c2080",
      "incomplete_value": false,
      "site": "004c2088",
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
            "const:689:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c2070",
      "incomplete_value": false,
      "site": "004c2078",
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
            "const:72c:8"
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
      "definition_site": "004c20bc",
      "incomplete_value": true,
      "site": "004c20c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c20ac",
      "incomplete_value": true,
      "site": "004c20b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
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
      "004c2020",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004c2080",
      "PARAM",
      [
        "storage",
        "002bc72c",
        null,
        "string"
      ]
    ],
    [
      "004c20b8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c2020",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c2080",
      "PARAM",
      [
        "storage",
        "002bc689",
        null,
        "string"
      ]
    ],
    [
      "004c20b8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c2010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1d70.md#insn-004c2010) · [`004c2020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1d70.md#insn-004c2020) · [`004c2078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1d70.md#insn-004c2078)
- 新版 [`004c2020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c2020) · [`004c2030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c2030) · [`004c2088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c2088)

~~~diff
- 004c2010 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c2010 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c2020 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c2020 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c2010 bytes 29ed43f9
+ 004c2020 bytes 293545f9
- 004c2020 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2020 ["INT_ADD", "register:40f0:8", ["const:4c2020:8", "const:4:8"]]
- 004c2020 ["CALLIND", null, ["register:0:8"]]
+ 004c2030 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c2030 ["INT_ADD", "register:40f0:8", ["const:4c2030:8", "const:4:8"]]
+ 004c2030 ["CALLIND", null, ["register:0:8"]]
- 004c2020 bytes 20013fd6
+ 004c2030 bytes 20013fd6
- 004c2078 ["INT_ADD", "register:40f0:8", ["const:4c2078:8", "const:4:8"]]
- 004c2078 ["CALL", null, ["callee:0043e148:8"]]
+ 004c2088 ["INT_ADD", "register:40f0:8", ["const:4c2088:8", "const:4:8"]]
+ 004c2088 ["CALL", null, ["callee:0043e148:8"]]
- 004c2078 bytes 30f0fd97
+ 004c2088 bytes 30f0fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cdaf12b5d69a145b5d9c56648d8a12a"></a>

### [`004c21a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c21a4.md) → [`004c21b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md) FUN_004c21b4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004c219c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c219c.md) [`004c32f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c32f8.md) · 呼出先 10件 [`004b1754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b1/004b1754.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`004c0004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0004.md) [`00540604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540604.md) [`00543bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543bb8.md)
- 新版 呼出元 2件 [`004c21ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21ac.md) [`004c3308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3308.md) · 呼出先 10件 [`004b1764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b1764.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`004c0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00543bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543bc8.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c25a0",
      "incomplete_value": true,
      "site": "004c25a0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c2590",
      "incomplete_value": true,
      "site": "004c2590",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 19,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c2590",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c2590",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c2580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c21a4.md#insn-004c2580) · [`004c2590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c21a4.md#insn-004c2590) · [`004c21e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c21a4.md#insn-004c21e4)
- 新版 [`004c2590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c2590) · [`004c25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c25a0) · [`004c21f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c21f4)

~~~diff
- 004c2580 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c2580 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c2590 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c2590 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c2580 bytes 29ed43f9
+ 004c2590 bytes 293545f9
- 004c2590 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2590 ["INT_ADD", "register:40f0:8", ["const:4c2590:8", "const:4:8"]]
- 004c2590 ["CALLIND", null, ["register:0:8"]]
+ 004c25a0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c25a0 ["INT_ADD", "register:40f0:8", ["const:4c25a0:8", "const:4:8"]]
+ 004c25a0 ["CALLIND", null, ["register:0:8"]]
- 004c2590 bytes 20013fd6
+ 004c25a0 bytes 20013fd6
- 004c21e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c21e4 ["INT_ADD", "register:40f0:8", ["const:4c21e4:8", "const:4:8"]]
- 004c21e4 ["CALLIND", null, ["register:0:8"]]
+ 004c21f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c21f4 ["INT_ADD", "register:40f0:8", ["const:4c21f4:8", "const:4:8"]]
+ 004c21f4 ["CALLIND", null, ["register:0:8"]]
- 004c21e4 bytes 00013fd6
+ 004c21f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b9d79841a765f8220698cee3df3d26f"></a>

### [`004c25f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c25f0.md) → [`004c2600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md) _ZNK5Botan4PSSR4nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c2640",
      "incomplete_value": false,
      "site": "004c264c",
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
            "const:f48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c2630",
      "incomplete_value": false,
      "site": "004c263c",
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
            "const:fdc:8"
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
      "definition_site": "004c266c",
      "incomplete_value": false,
      "site": "004c2674",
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
            "const:784:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c265c",
      "incomplete_value": false,
      "site": "004c2664",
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
            "const:80f:8"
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
      "definition_site": "004c26dc",
      "incomplete_value": false,
      "site": "004c26e4",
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
            "const:318:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c26cc",
      "incomplete_value": false,
      "site": "004c26d4",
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
            "const:3a3:8"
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
      "004c2640",
      "PARAM",
      [
        "storage",
        "002b8fdc",
        null,
        "string"
      ]
    ],
    [
      "004c266c",
      "PARAM",
      [
        "storage",
        "002ad80f",
        null,
        "string"
      ]
    ],
    [
      "004c26dc",
      "PARAM",
      [
        "storage",
        "002ab3a3",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c2640",
      "PARAM",
      [
        "storage",
        "002b8f48",
        null,
        "string"
      ]
    ],
    [
      "004c266c",
      "PARAM",
      [
        "storage",
        "002ad784",
        null,
        "string"
      ]
    ],
    [
      "004c26dc",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c263c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c25f0.md#insn-004c263c) · [`004c2664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c25f0.md#insn-004c2664) · [`004c26d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c25f0.md#insn-004c26d4)
- 新版 [`004c264c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c264c) · [`004c2674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c2674) · [`004c26e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c26e4)

~~~diff
- 004c263c ["INT_ADD", "register:40f0:8", ["const:4c263c:8", "const:4:8"]]
- 004c263c ["CALL", null, ["callee:00c59290:8"]]
+ 004c264c ["INT_ADD", "register:40f0:8", ["const:4c264c:8", "const:4:8"]]
+ 004c264c ["CALL", null, ["callee:00c59290:8"]]
- 004c263c bytes 715a1e94
+ 004c264c bytes 115b1e94
- 004c2664 ["INT_ADD", "register:40f0:8", ["const:4c2664:8", "const:4:8"]]
- 004c2664 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c2674 ["INT_ADD", "register:40f0:8", ["const:4c2674:8", "const:4:8"]]
+ 004c2674 ["CALL", null, ["callee:00c592a0:8"]]
- 004c2664 bytes 6b5a1e94
+ 004c2674 bytes 0b5b1e94
- 004c26d4 ["INT_ADD", "register:40f0:8", ["const:4c26d4:8", "const:4:8"]]
- 004c26d4 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c26e4 ["INT_ADD", "register:40f0:8", ["const:4c26e4:8", "const:4:8"]]
+ 004c26e4 ["CALL", null, ["callee:00c592a0:8"]]
- 004c26d4 bytes 4f5a1e94
+ 004c26e4 bytes ef5a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf633ec52590a18b08cefe5c23f8e5ef"></a>

### [`004c285c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c285c.md) → [`004c286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md) _ZNK5Botan4PSSR15config_for_x509ERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 22件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004a7110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7110.md) [`004c0b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ee0.md)
- 新版 呼出元 0件  · 呼出先 22件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.99% / 新版 94.99%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 4件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c29a8",
      "incomplete_value": true,
      "site": "004c29a8",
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
      "definition_site": "004c2998",
      "incomplete_value": true,
      "site": "004c2998",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c29e8",
      "incomplete_value": true,
      "site": "004c29e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a2e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c29d8",
      "incomplete_value": true,
      "site": "004c29d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ab9:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "004c2b64",
      "incomplete_value": true,
      "site": "004c2b64",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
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
      "definition_site": "004c2b54",
      "incomplete_value": true,
      "site": "004c2b54",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a8:8"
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
    "ordinal": 26,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c299c",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004c29a8",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c29d0",
      "READ",
      [
        "storage",
        "002b1ab9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c299c",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004c29a8",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c29d0",
      "READ",
      [
        "storage",
        "002b1a2e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c29e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c285c.md#insn-004c29e8) · [`004c2b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c285c.md#insn-004c2b44) · [`004c2b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c285c.md#insn-004c2b54)
- 新版 [`004c29f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c29f8) · [`004c2b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c2b54) · [`004c2b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c2b64)

~~~diff
- 004c29e8 ["INT_ADD", "register:40f0:8", ["const:4c29e8:8", "const:4:8"]]
- 004c29e8 ["CALL", null, ["callee:00c599b0:8"]]
+ 004c29f8 ["INT_ADD", "register:40f0:8", ["const:4c29f8:8", "const:4:8"]]
+ 004c29f8 ["CALL", null, ["callee:00c599b0:8"]]
- 004c29e8 bytes 4e5b1e94
+ 004c29f8 bytes ee5b1e94
- 004c2b44 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7d8:8"]]
- 004c2b44 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c2b54 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:a68:8"]]
+ 004c2b54 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c2b44 bytes a9ee43f9
+ 004c2b54 bytes a93645f9
- 004c2b54 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2b54 ["INT_ADD", "register:40f0:8", ["const:4c2b54:8", "const:4:8"]]
- 004c2b54 ["CALLIND", null, ["register:0:8"]]
+ 004c2b64 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c2b64 ["INT_ADD", "register:40f0:8", ["const:4c2b64:8", "const:4:8"]]
+ 004c2b64 ["CALLIND", null, ["register:0:8"]]
- 004c2b54 bytes 20013fd6
+ 004c2b64 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb97f324be3fe7e4923e61bcf4e218ce"></a>

### [`004c3014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3014.md) → [`004c3024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md) _ZN5Botan8PSSR_RawC1EPNS_12HashFunctionE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "004c3044",
      "incomplete_value": true,
      "site": "004c3048",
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
      "definition_site": "004c3034",
      "incomplete_value": true,
      "site": "004c3038",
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
      "004c303c",
      "READ",
      [
        "storage",
        "00c9bf08",
        null,
        "pointer"
      ]
    ],
    [
      "004c3048",
      "DATA",
      [
        "storage",
        "00c67720",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c303c",
      "READ",
      [
        "storage",
        "00c9c198",
        null,
        "pointer"
      ]
    ],
    [
      "004c3048",
      "DATA",
      [
        "storage",
        "00c679b0",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3014.md#insn-004c3020) · [`004c302c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3014.md#insn-004c302c) · [`004c3044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3014.md#insn-004c3044)
- 新版 [`004c3030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c3030) · [`004c303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c303c) · [`004c3054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c3054)

~~~diff
- 004c3020 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c3030 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c3020 bytes c83e0090
+ 004c3030 bytes c83e00b0
- 004c302c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f08:8"]]
- 004c302c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c303c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:198:8"]]
+ 004c303c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c302c bytes 088547f9
+ 004c303c bytes 08cd40f9
- 004c3044 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c3044 ["INT_ADD", "register:40f0:8", ["const:4c3044:8", "const:4:8"]]
- 004c3044 ["CALLIND", null, ["register:0:8"]]
+ 004c3054 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c3054 ["INT_ADD", "register:40f0:8", ["const:4c3054:8", "const:4:8"]]
+ 004c3054 ["CALLIND", null, ["register:0:8"]]
- 004c3044 bytes 00013fd6
+ 004c3054 bytes 00013fd6
~~~


<a id="compare-42872c8e8ee52b4f3737775cb1ab8339"></a>

### [`004c30b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c30b4.md) → [`004c30c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md) _ZN5Botan8PSSR_Raw8raw_dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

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
      "definition_site": "004c3168",
      "incomplete_value": false,
      "site": "004c3170",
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
            "const:101:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3158",
      "incomplete_value": false,
      "site": "004c3160",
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
            "const:18c:8"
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
      "definition_site": "004c31a0",
      "incomplete_value": true,
      "site": "004c31ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3190",
      "incomplete_value": true,
      "site": "004c319c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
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
      "definition_site": "004c319c",
      "incomplete_value": false,
      "site": "004c31ac",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c318c",
      "incomplete_value": false,
      "site": "004c319c",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c3168",
      "PARAM",
      [
        "storage",
        "002a318c",
        null,
        "string"
      ]
    ],
    [
      "004c319c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c31a0",
      "READ",
      [
        "storage",
        "00c9be38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c3168",
      "PARAM",
      [
        "storage",
        "002a3101",
        null,
        "string"
      ]
    ],
    [
      "004c319c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c31a0",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c30b4.md#insn-004c3160) · [`004c3170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c30b4.md#insn-004c3170) · [`004c318c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c30b4.md#insn-004c318c)
- 新版 [`004c3170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c3170) · [`004c3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c3180) · [`004c319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c319c)

~~~diff
- 004c3160 ["INT_ADD", "register:40f0:8", ["const:4c3160:8", "const:4:8"]]
- 004c3160 ["CALL", null, ["callee:0043e148:8"]]
+ 004c3170 ["INT_ADD", "register:40f0:8", ["const:4c3170:8", "const:4:8"]]
+ 004c3170 ["CALL", null, ["callee:0043e148:8"]]
- 004c3160 bytes f6ebfd97
+ 004c3170 bytes f6ebfd97
- 004c3170 ["INT_ADD", "register:40f0:8", ["const:4c3170:8", "const:4:8"]]
- 004c3170 ["CALL", null, ["callee:00c59b60:8"]]
+ 004c3180 ["INT_ADD", "register:40f0:8", ["const:4c3180:8", "const:4:8"]]
+ 004c3180 ["CALL", null, ["callee:00c59b60:8"]]
- 004c3170 bytes d8591e94
+ 004c3180 bytes 785a1e94
- 004c318c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c319c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c318c bytes e2513910
+ 004c319c bytes e2513910
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0afa9d1f9dd6d43495072aac73195e7e"></a>

### [`004c3300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3300.md) → [`004c3310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md) _ZNK5Botan8PSSR_Raw4nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59000.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.06% / 新版 98.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c337c",
      "incomplete_value": false,
      "site": "004c3384",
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
            "const:784:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c336c",
      "incomplete_value": false,
      "site": "004c3374",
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
            "const:80f:8"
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
      "definition_site": "004c33ec",
      "incomplete_value": false,
      "site": "004c33f4",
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
            "const:318:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c33dc",
      "incomplete_value": false,
      "site": "004c33e4",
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
            "const:3a3:8"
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
      "004c337c",
      "PARAM",
      [
        "storage",
        "002ad80f",
        null,
        "string"
      ]
    ],
    [
      "004c33ec",
      "PARAM",
      [
        "storage",
        "002ab3a3",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c337c",
      "PARAM",
      [
        "storage",
        "002ad784",
        null,
        "string"
      ]
    ],
    [
      "004c33ec",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3300.md#insn-004c3374) · [`004c33e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3300.md#insn-004c33e4) · [`004c3338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3300.md#insn-004c3338)
- 新版 [`004c3384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c3384) · [`004c33f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c33f4) · [`004c3348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c3348)

~~~diff
- 004c3374 ["INT_ADD", "register:40f0:8", ["const:4c3374:8", "const:4:8"]]
- 004c3374 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c3384 ["INT_ADD", "register:40f0:8", ["const:4c3384:8", "const:4:8"]]
+ 004c3384 ["CALL", null, ["callee:00c592a0:8"]]
- 004c3374 bytes 27571e94
+ 004c3384 bytes c7571e94
- 004c33e4 ["INT_ADD", "register:40f0:8", ["const:4c33e4:8", "const:4:8"]]
- 004c33e4 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c33f4 ["INT_ADD", "register:40f0:8", ["const:4c33f4:8", "const:4:8"]]
+ 004c33f4 ["CALL", null, ["callee:00c592a0:8"]]
- 004c33e4 bytes 0b571e94
+ 004c33f4 bytes ab571e94
- 004c3338 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c3338 ["INT_ADD", "register:40f0:8", ["const:4c3338:8", "const:4:8"]]
- 004c3338 ["CALLIND", null, ["register:0:8"]]
+ 004c3348 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c3348 ["INT_ADD", "register:40f0:8", ["const:4c3348:8", "const:4:8"]]
+ 004c3348 ["CALLIND", null, ["register:0:8"]]
- 004c3338 bytes 20013fd6
+ 004c3348 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b2bf717a3e5804174bddeadf6359cf4"></a>

### [`004c356c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c356c.md) → [`004c357c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md) _ZN5Botan14Entropy_Source6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "004c3640",
      "incomplete_value": false,
      "site": "004c3648",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3630",
      "incomplete_value": false,
      "site": "004c3638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:d28:8"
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
      "004c3648",
      "DATA",
      [
        "storage",
        "00c6ad28",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004c3648",
      "DATA",
      [
        "storage",
        "00c6afb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c356c.md#insn-004c3628) · [`004c3630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c356c.md#insn-004c3630)
- 新版 [`004c3638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md#insn-004c3638) · [`004c3640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md#insn-004c3640)

~~~diff
- 004c3628 ["INT_ADD", "register:40f0:8", ["const:4c3628:8", "const:4:8"]]
- 004c3628 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c3638 ["INT_ADD", "register:40f0:8", ["const:4c3638:8", "const:4:8"]]
+ 004c3638 ["CALL", null, ["callee:00c591c0:8"]]
- 004c3628 bytes 42561e94
+ 004c3638 bytes e2561e94
- 004c3630 ["COPY", "tmp:0:8", ["const:d28:8"]]
- 004c3630 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004c3630 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004c3630 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004c3640 ["COPY", "tmp:0:8", ["const:fb8:8"]]
+ 004c3640 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004c3640 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004c3640 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004c3630 bytes 29a13491
+ 004c3640 bytes 29e13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44fd72419d8a3ab235c84a3c46bf8cc0"></a>

### [`004c3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md) → [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) _ZN5Botan15Entropy_Sources14global_sourcesEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00440e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440e60.md) [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004c41fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c41fc.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004c420c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 88.65% / 新版 88.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c3f14",
      "incomplete_value": false,
      "site": "004c3f18",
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
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f04",
      "incomplete_value": false,
      "site": "004c3f08",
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
            "const:320:8"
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
      "definition_site": "004c3f24",
      "incomplete_value": false,
      "site": "004c3f30",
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
            "const:d49:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f14",
      "incomplete_value": false,
      "site": "004c3f20",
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
            "const:e68:8"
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
      "definition_site": "004c3f3c",
      "incomplete_value": false,
      "site": "004c3f44",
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
            "const:c12:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f2c",
      "incomplete_value": false,
      "site": "004c3f34",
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
            "const:c9d:8"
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
      "004c3ed8",
      "READ",
      [
        "storage",
        "00ca6320",
        null,
        "undefined1"
      ]
    ],
    [
      "004c3ef4",
      "DATA",
      [
        "storage",
        "00ca6308",
        null,
        null
      ]
    ],
    [
      "004c3f14",
      "PARAM",
      [
        "storage",
        "00ca6320",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004c3ed8",
      "READ",
      [
        "storage",
        "00ca65a0",
        null,
        "undefined1"
      ]
    ],
    [
      "004c3ef4",
      "DATA",
      [
        "storage",
        "00ca6588",
        null,
        null
      ]
    ],
    [
      "004c3f14",
      "PARAM",
      [
        "storage",
        "00ca65a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md#insn-004c3f08) · [`004c3f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3e9c.md#insn-004c3f20)
- 新版 [`004c3f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f18) · [`004c3f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f30) · [`004c3f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f20)

~~~diff
- 004c3f08 ["INT_ADD", "register:40f0:8", ["const:4c3f08:8", "const:4:8"]]
- 004c3f08 ["CALL", null, ["callee:00c59180:8"]]
+ 004c3f18 ["INT_ADD", "register:40f0:8", ["const:4c3f18:8", "const:4:8"]]
+ 004c3f18 ["CALL", null, ["callee:00c59180:8"]]
- 004c3f08 bytes fa531e94
+ 004c3f18 bytes 9a541e94
- 004c3f20 ["INT_ADD", "register:40f0:8", ["const:4c3f20:8", "const:4:8"]]
- 004c3f20 ["CALL", null, ["callee:0043e148:8"]]
+ 004c3f30 ["INT_ADD", "register:40f0:8", ["const:4c3f30:8", "const:4:8"]]
+ 004c3f30 ["CALL", null, ["callee:0043e148:8"]]
- 004c3f20 bytes 86e8fd97
+ 004c3f30 bytes 86e8fd97
+ 004c3f20 ["COPY", "register:4008:8", ["const:2b4000:8"]]
+ 004c3f20 bytes 81efffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49baf996b70b3f4cd4d02f8c067cdcc8"></a>

### [`004c4278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4278.md) → [`004c4288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md) _ZN5Botan19StreamCipher_FilterC1EPNS_12StreamCipherE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c42bc",
      "incomplete_value": true,
      "site": "004c42c4",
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
      "definition_site": "004c42ac",
      "incomplete_value": true,
      "site": "004c42b4",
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
      "definition_site": "004c42f8",
      "incomplete_value": true,
      "site": "004c4300",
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
      "definition_site": "004c42e8",
      "incomplete_value": true,
      "site": "004c42f0",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c4378",
      "incomplete_value": true,
      "site": "004c4380",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4368",
      "incomplete_value": true,
      "site": "004c4370",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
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
      "004c42a8",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c42c4",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c42ec",
      "READ",
      [
        "storage",
        "00c9bf18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c42a8",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c42c4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c42ec",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4278.md#insn-004c4360) · [`004c4370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4278.md#insn-004c4370) · [`004c428c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4278.md#insn-004c428c)
- 新版 [`004c4370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c4370) · [`004c4380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c4380) · [`004c429c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c429c)

~~~diff
- 004c4360 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c4370 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c4360 bytes a23e00f0
+ 004c4370 bytes c23e0090
- 004c4370 ["INT_ADD", "register:40f0:8", ["const:4c4370:8", "const:4:8"]]
- 004c4370 ["CALL", null, ["callee:00c59240:8"]]
+ 004c4380 ["INT_ADD", "register:40f0:8", ["const:4c4380:8", "const:4:8"]]
+ 004c4380 ["CALL", null, ["callee:00c59240:8"]]
- 004c4370 bytes 10531e94
+ 004c4380 bytes b0531e94
- 004c428c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c429c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c428c bytes a83e00f0
+ 004c429c bytes c83e0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ca37b68b6d02011c646571763213b64"></a>

### [`004c43c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c43c8.md) → [`004c43d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md) _ZN5Botan19StreamCipher_FilterC1EPNS_12StreamCipherERKNS_11OctetStringE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4414",
      "incomplete_value": true,
      "site": "004c441c",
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
      "definition_site": "004c4404",
      "incomplete_value": true,
      "site": "004c440c",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4454",
      "incomplete_value": true,
      "site": "004c445c",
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
      "definition_site": "004c4444",
      "incomplete_value": true,
      "site": "004c444c",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c44e8",
      "incomplete_value": true,
      "site": "004c44f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c44d8",
      "incomplete_value": true,
      "site": "004c44e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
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
      "004c4400",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c441c",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4444",
      "READ",
      [
        "storage",
        "00c9bf18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4400",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c441c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4444",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c445c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c43c8.md#insn-004c445c) · [`004c44d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c43c8.md#insn-004c44d0) · [`004c44e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c43c8.md#insn-004c44e0)
- 新版 [`004c446c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c446c) · [`004c44e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c44e0) · [`004c44f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c44f0)

~~~diff
- 004c445c ["INT_ADD", "register:40f0:8", ["const:4c445c:8", "const:4:8"]]
- 004c445c ["CALL", null, ["callee:00c59d60:8"]]
+ 004c446c ["INT_ADD", "register:40f0:8", ["const:4c446c:8", "const:4:8"]]
+ 004c446c ["CALL", null, ["callee:00c59d60:8"]]
- 004c445c bytes 9d551e94
+ 004c446c bytes 3d561e94
- 004c44d0 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c44e0 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c44d0 bytes a23e00f0
+ 004c44e0 bytes c23e0090
- 004c44e0 ["INT_ADD", "register:40f0:8", ["const:4c44e0:8", "const:4:8"]]
- 004c44e0 ["CALL", null, ["callee:00c59240:8"]]
+ 004c44f0 ["INT_ADD", "register:40f0:8", ["const:4c44f0:8", "const:4:8"]]
+ 004c44f0 ["CALL", null, ["callee:00c59240:8"]]
- 004c44e0 bytes b4521e94
+ 004c44f0 bytes 54531e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d98254677f1a3852979f90d5d83cc29"></a>

### [`004c4560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4560.md) → [`004c4570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md) _ZN5Botan19StreamCipher_FilterC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.04% / 新版 89.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c45a4",
      "incomplete_value": true,
      "site": "004c45ac",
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
      "definition_site": "004c4594",
      "incomplete_value": true,
      "site": "004c459c",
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
      "definition_site": "004c45e4",
      "incomplete_value": true,
      "site": "004c45ec",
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
      "definition_site": "004c45d4",
      "incomplete_value": true,
      "site": "004c45dc",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c4684",
      "incomplete_value": true,
      "site": "004c468c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4674",
      "incomplete_value": true,
      "site": "004c467c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "004c4590",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c45ac",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c45d4",
      "READ",
      [
        "storage",
        "00c9bf18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4590",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c45ac",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c45d4",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c45ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4560.md#insn-004c45ec) · [`004c466c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4560.md#insn-004c466c) · [`004c467c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4560.md#insn-004c467c)
- 新版 [`004c45fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c45fc) · [`004c467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c467c) · [`004c468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c468c)

~~~diff
- 004c45ec ["INT_ADD", "register:40f0:8", ["const:4c45ec:8", "const:4:8"]]
- 004c45ec ["CALL", null, ["callee:00c59d60:8"]]
+ 004c45fc ["INT_ADD", "register:40f0:8", ["const:4c45fc:8", "const:4:8"]]
+ 004c45fc ["CALL", null, ["callee:00c59d60:8"]]
- 004c45ec bytes 39551e94
+ 004c45fc bytes d9551e94
- 004c466c ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c467c ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c466c bytes a23e00f0
+ 004c467c bytes c23e0090
- 004c467c ["INT_ADD", "register:40f0:8", ["const:4c467c:8", "const:4:8"]]
- 004c467c ["CALL", null, ["callee:00c59240:8"]]
+ 004c468c ["INT_ADD", "register:40f0:8", ["const:4c468c:8", "const:4:8"]]
+ 004c468c ["CALL", null, ["callee:00c59240:8"]]
- 004c467c bytes 4d521e94
+ 004c468c bytes ed521e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f17255c41ab1a5b4d710d94a69033ee4"></a>

### [`004c46f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c46f4.md) → [`004c4704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md) _ZN5Botan12StreamCipher15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ef0.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a180.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004c477c",
      "incomplete_value": false,
      "site": "004c4784",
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
            "const:29b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c476c",
      "incomplete_value": false,
      "site": "004c4774",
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
            "const:33e:8"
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
      "definition_site": "004c47bc",
      "incomplete_value": true,
      "site": "004c47c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c47ac",
      "incomplete_value": true,
      "site": "004c47b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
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
      "definition_site": "004c47b8",
      "incomplete_value": false,
      "site": "004c47c8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c47a8",
      "incomplete_value": false,
      "site": "004c47b8",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c477c",
      "PARAM",
      [
        "storage",
        "002ba33e",
        null,
        "string"
      ]
    ],
    [
      "004c47b8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c47bc",
      "READ",
      [
        "storage",
        "00c9bec8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c477c",
      "PARAM",
      [
        "storage",
        "002ba29b",
        null,
        "string"
      ]
    ],
    [
      "004c47b8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c47bc",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c46f4.md#insn-004c4774) · [`004c47a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c46f4.md#insn-004c47a8) · [`004c47b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c46f4.md#insn-004c47b8)
- 新版 [`004c4784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c4784) · [`004c47b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c47b8) · [`004c47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c47c8)

~~~diff
- 004c4774 ["INT_ADD", "register:40f0:8", ["const:4c4774:8", "const:4:8"]]
- 004c4774 ["CALL", null, ["callee:0043e148:8"]]
+ 004c4784 ["INT_ADD", "register:40f0:8", ["const:4c4784:8", "const:4:8"]]
+ 004c4784 ["CALL", null, ["callee:0043e148:8"]]
- 004c4774 bytes 71e6fd97
+ 004c4784 bytes 71e6fd97
- 004c47a8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c47b8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c47a8 bytes 02a13810
+ 004c47b8 bytes 02a13810
- 004c47b8 ["INT_ADD", "register:40f0:8", ["const:4c47b8:8", "const:4:8"]]
- 004c47b8 ["CALL", null, ["callee:00c59240:8"]]
+ 004c47c8 ["INT_ADD", "register:40f0:8", ["const:4c47c8:8", "const:4:8"]]
+ 004c47c8 ["CALL", null, ["callee:00c59240:8"]]
- 004c47b8 bytes fe511e94
+ 004c47c8 bytes 9e521e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8679af7062a01a9375f4f7e7dfafa5d"></a>

### [`004c4808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4808.md) → [`004c4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md) _ZN5Botan19StreamCipher_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS_11OctetStringE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 10件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4854",
      "incomplete_value": true,
      "site": "004c485c",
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
      "definition_site": "004c4844",
      "incomplete_value": true,
      "site": "004c484c",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4894",
      "incomplete_value": true,
      "site": "004c489c",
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
      "definition_site": "004c4884",
      "incomplete_value": true,
      "site": "004c488c",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c4948",
      "incomplete_value": true,
      "site": "004c4950",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4938",
      "incomplete_value": true,
      "site": "004c4940",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "004c4840",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c485c",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4884",
      "READ",
      [
        "storage",
        "00c9bf18",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4840",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c485c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4884",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c489c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4808.md#insn-004c489c) · [`004c4930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4808.md#insn-004c4930) · [`004c4940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4808.md#insn-004c4940)
- 新版 [`004c48ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c48ac) · [`004c4940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c4940) · [`004c4950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c4950)

~~~diff
- 004c489c ["INT_ADD", "register:40f0:8", ["const:4c489c:8", "const:4:8"]]
- 004c489c ["CALL", null, ["callee:00c59d60:8"]]
+ 004c48ac ["INT_ADD", "register:40f0:8", ["const:4c48ac:8", "const:4:8"]]
+ 004c48ac ["CALL", null, ["callee:00c59d60:8"]]
- 004c489c bytes 8d541e94
+ 004c48ac bytes 2d551e94
- 004c4930 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c4940 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c4930 bytes a23e00f0
+ 004c4940 bytes c23e0090
- 004c4940 ["INT_ADD", "register:40f0:8", ["const:4c4940:8", "const:4:8"]]
- 004c4940 ["CALL", null, ["callee:00c59240:8"]]
+ 004c4950 ["INT_ADD", "register:40f0:8", ["const:4c4950:8", "const:4:8"]]
+ 004c4950 ["CALL", null, ["callee:00c59240:8"]]
- 004c4940 bytes 9c511e94
+ 004c4950 bytes 3c521e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86cb6d4f02494b22add2963b2601f567"></a>

### [`004c4a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4a54.md) → [`004c4a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md) _ZN5Botan11Hash_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c4aa0",
      "incomplete_value": true,
      "site": "004c4aa8",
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
      "definition_site": "004c4a90",
      "incomplete_value": true,
      "site": "004c4a98",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4ad4",
      "incomplete_value": true,
      "site": "004c4adc",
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
      "definition_site": "004c4ac4",
      "incomplete_value": true,
      "site": "004c4acc",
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
      "004c4a8c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c4aa8",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4ac8",
      "READ",
      [
        "storage",
        "00c9bf20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4a8c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c4aa8",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4ac8",
      "READ",
      [
        "storage",
        "00c9c1b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4a54.md#insn-004c4adc) · [`004c4a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4a54.md#insn-004c4a70) · [`004c4a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4a54.md#insn-004c4a7c)
- 新版 [`004c4aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4aec) · [`004c4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4a80) · [`004c4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4a8c)

~~~diff
- 004c4adc ["INT_ADD", "register:40f0:8", ["const:4c4adc:8", "const:4:8"]]
- 004c4adc ["CALL", null, ["callee:00c5a1a0:8"]]
+ 004c4aec ["INT_ADD", "register:40f0:8", ["const:4c4aec:8", "const:4:8"]]
+ 004c4aec ["CALL", null, ["callee:00c5a1a0:8"]]
- 004c4adc bytes 0d551e94
+ 004c4aec bytes ad551e94
- 004c4a70 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004c4a80 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004c4a70 bytes a93e00f0
+ 004c4a80 bytes c93e0090
- 004c4a7c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f10:8"]]
- 004c4a7c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c4a8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 004c4a8c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4a7c bytes 298947f9
+ 004c4a8c bytes 29d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ae9077e585d14eb26e85646a187b042"></a>

### [`004c4b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4b78.md) → [`004c4b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md) _ZN5Botan6FilterC2Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.61% / 新版 82.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4bac",
      "incomplete_value": true,
      "site": "004c4bb0",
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
      "definition_site": "004c4b9c",
      "incomplete_value": true,
      "site": "004c4ba0",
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
      "004c4ba4",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c4bb0",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004c4ba4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c4bb0",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4b78.md#insn-004c4b88) · [`004c4b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4b78.md#insn-004c4b94) · [`004c4b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4b78.md#insn-004c4b98)
- 新版 [`004c4b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md#insn-004c4b98) · [`004c4ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md#insn-004c4ba4)

~~~diff
- 004c4b88 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c4b98 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c4b88 bytes a83e00f0
+ 004c4b98 bytes c83e0090
- 004c4b94 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c4b94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c4ba4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c4ba4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4b94 bytes 088947f9
+ 004c4ba4 bytes 08d140f9
- 004c4b98 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 004c4b98 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dda883e183df526b398e37ce4e18159"></a>

### [`004c4bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4bfc.md) → [`004c4c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md) _ZN5Botan12HashFunction15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f10.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1a0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.04% / 新版 98.04%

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
      "definition_site": "004c4cc4",
      "incomplete_value": true,
      "site": "004c4cd0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4cb4",
      "incomplete_value": true,
      "site": "004c4cc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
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
      "definition_site": "004c4cc0",
      "incomplete_value": false,
      "site": "004c4cd0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c4cb0",
      "incomplete_value": false,
      "site": "004c4cc0",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c4cc0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c4cc4",
      "READ",
      [
        "storage",
        "00c9bec8",
        null,
        "pointer"
      ]
    ],
    [
      "004c4cc4",
      "PARAM",
      [
        "storage",
        "00c67498",
        "_ZTIN5Botan12Lookup_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c4cc0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c4cc4",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ],
    [
      "004c4cc4",
      "PARAM",
      [
        "storage",
        "00c67728",
        "_ZTIN5Botan12Lookup_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4bfc.md#insn-004c4cb0) · [`004c4cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4bfc.md#insn-004c4cc0) · [`004c4c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4bfc.md#insn-004c4c30)
- 新版 [`004c4cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4cc0) · [`004c4cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4cd0) · [`004c4c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4c40)

~~~diff
- 004c4cb0 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c4cc0 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c4cb0 bytes c2783810
+ 004c4cc0 bytes c2783810
- 004c4cc0 ["INT_ADD", "register:40f0:8", ["const:4c4cc0:8", "const:4:8"]]
- 004c4cc0 ["CALL", null, ["callee:00c59240:8"]]
+ 004c4cd0 ["INT_ADD", "register:40f0:8", ["const:4c4cd0:8", "const:4:8"]]
+ 004c4cd0 ["CALL", null, ["callee:00c59240:8"]]
- 004c4cc0 bytes bc501e94
+ 004c4cd0 bytes 5c511e94
- 004c4c30 ["INT_ADD", "register:40f0:8", ["const:4c4c30:8", "const:4:8"]]
- 004c4c30 ["CALL", null, ["callee:00c5a120:8"]]
+ 004c4c40 ["INT_ADD", "register:40f0:8", ["const:4c4c40:8", "const:4:8"]]
+ 004c4c40 ["CALL", null, ["callee:00c5a120:8"]]
- 004c4c30 bytes 98541e94
+ 004c4c40 bytes 38551e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45399ccec4c58efa2cc78be20a65b328"></a>

### [`004c4e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4e34.md) → [`004c4e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md) _ZN5Botan10MAC_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c4e80",
      "incomplete_value": true,
      "site": "004c4e88",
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
      "definition_site": "004c4e70",
      "incomplete_value": true,
      "site": "004c4e78",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4eb4",
      "incomplete_value": true,
      "site": "004c4ebc",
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
      "definition_site": "004c4ea4",
      "incomplete_value": true,
      "site": "004c4eac",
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
      "004c4e6c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c4e88",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4ea8",
      "READ",
      [
        "storage",
        "00c9bf28",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4e6c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c4e88",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c4ea8",
      "READ",
      [
        "storage",
        "00c9c1b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4e34.md#insn-004c4ebc) · [`004c4e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4e34.md#insn-004c4e50) · [`004c4e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4e34.md#insn-004c4e5c)
- 新版 [`004c4ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4ecc) · [`004c4e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4e60) · [`004c4e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4e6c)

~~~diff
- 004c4ebc ["INT_ADD", "register:40f0:8", ["const:4c4ebc:8", "const:4:8"]]
- 004c4ebc ["CALL", null, ["callee:00c5a1b0:8"]]
+ 004c4ecc ["INT_ADD", "register:40f0:8", ["const:4c4ecc:8", "const:4:8"]]
+ 004c4ecc ["CALL", null, ["callee:00c5a1b0:8"]]
- 004c4ebc bytes 19541e94
+ 004c4ecc bytes b9541e94
- 004c4e50 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004c4e60 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004c4e50 bytes a93e00f0
+ 004c4e60 bytes c93e0090
- 004c4e5c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f10:8"]]
- 004c4e5c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c4e6c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 004c4e6c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4e5c bytes 298947f9
+ 004c4e6c bytes 29d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd1ecf4fb76a13109c06ccca37df4a9c"></a>

### [`004c4f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4f58.md) → [`004c4f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md) _ZN5Botan25MessageAuthenticationCode15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f20.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004c4fe0",
      "incomplete_value": false,
      "site": "004c4fe8",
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
            "const:749:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4fd0",
      "incomplete_value": false,
      "site": "004c4fd8",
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
            "const:7d4:8"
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
      "definition_site": "004c5020",
      "incomplete_value": true,
      "site": "004c502c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5010",
      "incomplete_value": true,
      "site": "004c501c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec8:8"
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
      "definition_site": "004c501c",
      "incomplete_value": false,
      "site": "004c502c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c500c",
      "incomplete_value": false,
      "site": "004c501c",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c4fe0",
      "PARAM",
      [
        "storage",
        "002ac7d4",
        null,
        null
      ]
    ],
    [
      "004c501c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c5020",
      "READ",
      [
        "storage",
        "00c9bec8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c4fe0",
      "PARAM",
      [
        "storage",
        "002ac749",
        null,
        null
      ]
    ],
    [
      "004c501c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c5020",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4f58.md#insn-004c4fd8) · [`004c500c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4f58.md#insn-004c500c) · [`004c501c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c4/004c4f58.md#insn-004c501c)
- 新版 [`004c4fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c4fe8) · [`004c501c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c501c) · [`004c502c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c502c)

~~~diff
- 004c4fd8 ["INT_ADD", "register:40f0:8", ["const:4c4fd8:8", "const:4:8"]]
- 004c4fd8 ["CALL", null, ["callee:0043e148:8"]]
+ 004c4fe8 ["INT_ADD", "register:40f0:8", ["const:4c4fe8:8", "const:4:8"]]
+ 004c4fe8 ["CALL", null, ["callee:0043e148:8"]]
- 004c4fd8 bytes 58e4fd97
+ 004c4fe8 bytes 58e4fd97
- 004c500c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c501c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c500c bytes e25d3810
+ 004c501c bytes e25d3810
- 004c501c ["INT_ADD", "register:40f0:8", ["const:4c501c:8", "const:4:8"]]
- 004c501c ["CALL", null, ["callee:00c59240:8"]]
+ 004c502c ["INT_ADD", "register:40f0:8", ["const:4c502c:8", "const:4:8"]]
+ 004c502c ["CALL", null, ["callee:00c59240:8"]]
- 004c501c bytes e54f1e94
+ 004c502c bytes 85501e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d190f47a1a2045679fd48f66df3f67f5"></a>

### [`004c506c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c506c.md) → [`004c507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md) _ZN5Botan10MAC_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS_11OctetStringEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`004bcd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bcd60.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f20.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.98% / 新版 92.98%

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
      "definition_site": "004c50bc",
      "incomplete_value": true,
      "site": "004c50c4",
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
      "definition_site": "004c50ac",
      "incomplete_value": true,
      "site": "004c50b4",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c50f0",
      "incomplete_value": true,
      "site": "004c50f8",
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
      "definition_site": "004c50e0",
      "incomplete_value": true,
      "site": "004c50e8",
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
      "004c50a4",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c50c4",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c50e4",
      "READ",
      [
        "storage",
        "00c9bf28",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c50a4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c50c4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c50e4",
      "READ",
      [
        "storage",
        "00c9c1b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c50f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c506c.md#insn-004c50f8) · [`004c5088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c506c.md#insn-004c5088) · [`004c5094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c506c.md#insn-004c5094)
- 新版 [`004c5108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c5108) · [`004c5098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c5098) · [`004c50a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c50a4)

~~~diff
- 004c50f8 ["INT_ADD", "register:40f0:8", ["const:4c50f8:8", "const:4:8"]]
- 004c50f8 ["CALL", null, ["callee:00c5a1b0:8"]]
+ 004c5108 ["INT_ADD", "register:40f0:8", ["const:4c5108:8", "const:4:8"]]
+ 004c5108 ["CALL", null, ["callee:00c5a1b0:8"]]
- 004c50f8 bytes 8a531e94
+ 004c5108 bytes 2a541e94
- 004c5088 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004c5098 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004c5088 bytes a93e00d0
+ 004c5098 bytes a93e00f0
- 004c5094 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f10:8"]]
- 004c5094 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c50a4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 004c50a4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5094 bytes 298947f9
+ 004c50a4 bytes 29d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cee43e7b96bebc6e04dd487e0cb4abef"></a>

### [`004c52ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c52ec.md) → [`004c52fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md) _ZN5Botan12Keyed_Filter6set_ivERKNS_11OctetStringE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.00% / 新版 98.00%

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
      "definition_site": "004c53b0",
      "incomplete_value": true,
      "site": "004c53bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c53a0",
      "incomplete_value": true,
      "site": "004c53ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ee0:8"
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
      "definition_site": "004c53ac",
      "incomplete_value": false,
      "site": "004c53bc",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c539c",
      "incomplete_value": false,
      "site": "004c53ac",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c53ac",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c53b0",
      "READ",
      [
        "storage",
        "00c9bee0",
        null,
        "pointer"
      ]
    ],
    [
      "004c53b0",
      "PARAM",
      [
        "storage",
        "00c67550",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c53ac",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c53b0",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004c53b0",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c539c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c52ec.md#insn-004c539c) · [`004c53ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c52ec.md#insn-004c53ac) · [`004c534c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c52ec.md#insn-004c534c)
- 新版 [`004c53ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c53ac) · [`004c53bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c53bc) · [`004c535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c535c)

~~~diff
- 004c539c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c53ac ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c539c bytes 62413810
+ 004c53ac bytes 62413810
- 004c53ac ["INT_ADD", "register:40f0:8", ["const:4c53ac:8", "const:4:8"]]
- 004c53ac ["CALL", null, ["callee:00c59240:8"]]
+ 004c53bc ["INT_ADD", "register:40f0:8", ["const:4c53bc:8", "const:4:8"]]
+ 004c53bc ["CALL", null, ["callee:00c59240:8"]]
- 004c53ac bytes 014f1e94
+ 004c53bc bytes a14f1e94
- 004c534c ["INT_ADD", "register:40f0:8", ["const:4c534c:8", "const:4:8"]]
- 004c534c ["CALL", null, ["callee:00c59220:8"]]
+ 004c535c ["INT_ADD", "register:40f0:8", ["const:4c535c:8", "const:4:8"]]
+ 004c535c ["CALL", null, ["callee:00c59220:8"]]
- 004c534c bytes 114f1e94
+ 004c535c bytes b14f1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe25a8603076f72613482c0f79720295"></a>

### [`004c5400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5400.md) → [`004c5410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md) _ZN5Botan5ChainC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.12% / 新版 97.12%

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
      "definition_site": "004c5448",
      "incomplete_value": true,
      "site": "004c544c",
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
      "definition_site": "004c5438",
      "incomplete_value": true,
      "site": "004c543c",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5478",
      "incomplete_value": true,
      "site": "004c547c",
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
      "definition_site": "004c5468",
      "incomplete_value": true,
      "site": "004c546c",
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
      "004c5430",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c544c",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c546c",
      "READ",
      [
        "storage",
        "00c9bf30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c5430",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c544c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c546c",
      "READ",
      [
        "storage",
        "00c9c1c0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c545c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5400.md#insn-004c545c) · [`004c5418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5400.md#insn-004c5418) · [`004c5420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5400.md#insn-004c5420)
- 新版 [`004c546c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c546c) · [`004c5428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c5428) · [`004c5430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c5430)

~~~diff
- 004c545c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f30:8"]]
- 004c545c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c546c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1c0:8"]]
+ 004c546c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c545c bytes 089947f9
+ 004c546c bytes 08e140f9
- 004c5418 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c5428 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c5418 bytes a83e00d0
+ 004c5428 bytes a83e00f0
- 004c5420 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c5420 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c5430 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c5430 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5420 bytes 088947f9
+ 004c5430 bytes 08d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81771aa7ef72bd2545513aa1d87d0045"></a>

### [`004c55c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c55c8.md) → [`004c55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md) _ZN5Botan5ChainC1EPPNS_6FilterEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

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
      "definition_site": "004c5604",
      "incomplete_value": true,
      "site": "004c5608",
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
      "definition_site": "004c55f4",
      "incomplete_value": true,
      "site": "004c55f8",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5634",
      "incomplete_value": true,
      "site": "004c5638",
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
      "definition_site": "004c5624",
      "incomplete_value": true,
      "site": "004c5628",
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
      "004c55f4",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c5608",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c5628",
      "READ",
      [
        "storage",
        "00c9bf30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c55f4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c5608",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c5628",
      "READ",
      [
        "storage",
        "00c9c1c0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c55c8.md#insn-004c5618) · [`004c55d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c55c8.md#insn-004c55d8) · [`004c55e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c55c8.md#insn-004c55e4)
- 新版 [`004c5628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c5628) · [`004c55e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c55e8) · [`004c55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c55f4)

~~~diff
- 004c5618 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f30:8"]]
- 004c5618 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c5628 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1c0:8"]]
+ 004c5628 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5618 bytes 089947f9
+ 004c5628 bytes 08e140f9
- 004c55d8 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c55e8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c55d8 bytes a83e00d0
+ 004c55e8 bytes a83e00f0
- 004c55e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c55e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c55f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c55f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c55e4 bytes 088947f9
+ 004c55f4 bytes 08d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7e24deb3bea7ba9337d44a9085a6bfa"></a>

### [`004c56e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c56e8.md) → [`004c56f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md) _ZN5Botan4ForkC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`005440fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/005440fc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`0054410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c5740",
      "incomplete_value": true,
      "site": "004c5748",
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
      "definition_site": "004c5730",
      "incomplete_value": true,
      "site": "004c5738",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5778",
      "incomplete_value": true,
      "site": "004c5780",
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
      "definition_site": "004c5768",
      "incomplete_value": true,
      "site": "004c5770",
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
      "004c5724",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c5748",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c576c",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c5724",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c5748",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c576c",
      "READ",
      [
        "storage",
        "00c9c1c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c56e8.md#insn-004c5708) · [`004c5714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c56e8.md#insn-004c5714) · [`004c5734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c56e8.md#insn-004c5734)
- 新版 [`004c5718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md#insn-004c5718) · [`004c5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md#insn-004c5724)

~~~diff
- 004c5708 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004c5718 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004c5708 bytes a93e00d0
+ 004c5718 bytes a93e00f0
- 004c5714 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f10:8"]]
- 004c5714 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c5724 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 004c5724 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5714 bytes 298947f9
+ 004c5724 bytes 29d140f9
- 004c5734 ["COPY", "register:40c0:8", ["register:4000:8"]]
- 004c5734 bytes f80300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fce6ba7c99673e7c3f69591dbde3d82"></a>

### [`004c5840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5840.md) → [`004c5850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md) _ZN5Botan4ForkC1EPPNS_6FilterEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`005440fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/005440fc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`0054410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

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
      "definition_site": "004c587c",
      "incomplete_value": true,
      "site": "004c5880",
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
      "definition_site": "004c586c",
      "incomplete_value": true,
      "site": "004c5870",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c58b0",
      "incomplete_value": true,
      "site": "004c58b8",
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
      "definition_site": "004c58a0",
      "incomplete_value": true,
      "site": "004c58a8",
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
      "004c586c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c5880",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c58a0",
      "READ",
      [
        "storage",
        "00c9bf38",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c586c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c5880",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c58a0",
      "READ",
      [
        "storage",
        "00c9c1c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5840.md#insn-004c5850) · [`004c585c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5840.md#insn-004c585c) · [`004c5888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5840.md#insn-004c5888)
- 新版 [`004c5860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c5860) · [`004c586c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c586c) · [`004c5898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c5898)

~~~diff
- 004c5850 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c5860 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c5850 bytes a83e00d0
+ 004c5860 bytes a83e00f0
- 004c585c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c585c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c586c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c586c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c585c bytes 088947f9
+ 004c586c bytes 08d140f9
- 004c5888 ["INT_ADD", "register:40f0:8", ["const:4c5888:8", "const:4:8"]]
- 004c5888 ["CALL", null, ["callee:00543fcc:8"]]
+ 004c5898 ["INT_ADD", "register:40f0:8", ["const:4c5898:8", "const:4:8"]]
+ 004c5898 ["CALL", null, ["callee:00543fcc:8"]]
- 004c5888 bytes cdf90194
+ 004c5898 bytes cdf90194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-870057742635eb84859781d769dea4cc"></a>

### [`004c5948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5948.md) → [`004c5958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md) _ZN5Botan15Buffered_FilterC2Emm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f40.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1d0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.36% / 新版 91.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c598c",
      "incomplete_value": true,
      "site": "004c598c",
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
      "definition_site": "004c597c",
      "incomplete_value": true,
      "site": "004c597c",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c59f8",
      "incomplete_value": false,
      "site": "004c5a00",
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
            "const:15d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c59e8",
      "incomplete_value": false,
      "site": "004c59f0",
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
      "definition_site": "004c5a30",
      "incomplete_value": true,
      "site": "004c5a3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5a20",
      "incomplete_value": true,
      "site": "004c5a2c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
              ]
            ]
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
      "004c5980",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "004c598c",
      "DATA",
      [
        "storage",
        "00c67948",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c59f8",
      "PARAM",
      [
        "storage",
        "002a41e8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c5980",
      "READ",
      [
        "storage",
        "00c9c1d0",
        null,
        "pointer"
      ]
    ],
    [
      "004c598c",
      "DATA",
      [
        "storage",
        "00c67bd8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c59f8",
      "PARAM",
      [
        "storage",
        "002a415d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c59f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5948.md#insn-004c59f0) · [`004c5a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5948.md#insn-004c5a00) · [`004c5a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5948.md#insn-004c5a1c)
- 新版 [`004c5a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a00) · [`004c5a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a10) · [`004c5a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a2c)

~~~diff
- 004c59f0 ["INT_ADD", "register:40f0:8", ["const:4c59f0:8", "const:4:8"]]
- 004c59f0 ["CALL", null, ["callee:0043e148:8"]]
+ 004c5a00 ["INT_ADD", "register:40f0:8", ["const:4c5a00:8", "const:4:8"]]
+ 004c5a00 ["CALL", null, ["callee:0043e148:8"]]
- 004c59f0 bytes d2e1fd97
+ 004c5a00 bytes d2e1fd97
- 004c5a00 ["INT_ADD", "register:40f0:8", ["const:4c5a00:8", "const:4:8"]]
- 004c5a00 ["CALL", null, ["callee:00c599a0:8"]]
+ 004c5a10 ["INT_ADD", "register:40f0:8", ["const:4c5a10:8", "const:4:8"]]
+ 004c5a10 ["CALL", null, ["callee:00c599a0:8"]]
- 004c5a00 bytes 444f1e94
+ 004c5a10 bytes e44f1e94
- 004c5a1c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c5a2c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c5a1c bytes 620d3810
+ 004c5a2c bytes 620d3810
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31474c3a227c661d94a9084cb9ef46c5"></a>

### [`004c5c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5c34.md) → [`004c5c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md) _ZN5Botan15Buffered_Filter7end_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f60.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1f0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.10% / 新版 97.10%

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
      "definition_site": "004c5d0c",
      "incomplete_value": false,
      "site": "004c5d14",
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
            "const:12f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5cfc",
      "incomplete_value": false,
      "site": "004c5d04",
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
            "const:1ba:8"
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
      "definition_site": "004c5d44",
      "incomplete_value": true,
      "site": "004c5d50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5d34",
      "incomplete_value": true,
      "site": "004c5d40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c5d40",
      "incomplete_value": false,
      "site": "004c5d50",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c5d30",
      "incomplete_value": false,
      "site": "004c5d40",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c5d0c",
      "PARAM",
      [
        "storage",
        "002a31ba",
        null,
        "string"
      ]
    ],
    [
      "004c5d40",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c5d44",
      "READ",
      [
        "storage",
        "00c9be28",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c5d0c",
      "PARAM",
      [
        "storage",
        "002a312f",
        null,
        "string"
      ]
    ],
    [
      "004c5d40",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c5d44",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5c34.md#insn-004c5d04) · [`004c5d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5c34.md#insn-004c5d14) · [`004c5d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5c34.md#insn-004c5d30)
- 新版 [`004c5d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5d14) · [`004c5d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5d24) · [`004c5d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5d40)

~~~diff
- 004c5d04 ["INT_ADD", "register:40f0:8", ["const:4c5d04:8", "const:4:8"]]
- 004c5d04 ["CALL", null, ["callee:0043e148:8"]]
+ 004c5d14 ["INT_ADD", "register:40f0:8", ["const:4c5d14:8", "const:4:8"]]
+ 004c5d14 ["CALL", null, ["callee:0043e148:8"]]
- 004c5d04 bytes 0de1fd97
+ 004c5d14 bytes 0de1fd97
- 004c5d14 ["INT_ADD", "register:40f0:8", ["const:4c5d14:8", "const:4:8"]]
- 004c5d14 ["CALL", null, ["callee:00c59af0:8"]]
+ 004c5d24 ["INT_ADD", "register:40f0:8", ["const:4c5d24:8", "const:4:8"]]
+ 004c5d24 ["CALL", null, ["callee:00c59af0:8"]]
- 004c5d14 bytes d34e1e94
+ 004c5d24 bytes 734f1e94
- 004c5d30 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c5d40 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c5d30 bytes c2f43710
+ 004c5d40 bytes c2f43710
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1f78ef07b58cc283ae8027998f36199"></a>

### [`004c5d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5d90.md) → [`004c5da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md) _ZN5Botan18Cipher_Mode_FilterC1EPNS_11Cipher_ModeE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a030.md) · 呼出先 7件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c5a2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2c0.md) · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5dc8",
      "incomplete_value": true,
      "site": "004c5dcc",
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
      "definition_site": "004c5db8",
      "incomplete_value": true,
      "site": "004c5dbc",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5df8",
      "incomplete_value": true,
      "site": "004c5dfc",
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
      "definition_site": "004c5de8",
      "incomplete_value": true,
      "site": "004c5dec",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c5e6c",
      "incomplete_value": true,
      "site": "004c5e74",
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
      "definition_site": "004c5e5c",
      "incomplete_value": true,
      "site": "004c5e64",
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
      "004c5dbc",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c5dcc",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c5dec",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c5dbc",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c5dcc",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c5dec",
      "READ",
      [
        "storage",
        "00c9c1d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5d90.md#insn-004c5dac) · [`004c5ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5d90.md#insn-004c5ddc) · [`004c5dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c5/004c5d90.md#insn-004c5dfc)
- 新版 [`004c5dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5dbc) · [`004c5dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5dec) · [`004c5e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5e0c)

~~~diff
- 004c5dac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c5dac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c5dbc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c5dbc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5dac bytes 088947f9
+ 004c5dbc bytes 08d140f9
- 004c5ddc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
- 004c5ddc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c5dec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1d8:8"]]
+ 004c5dec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5ddc bytes 08a547f9
+ 004c5dec bytes 08ed40f9
- 004c5dfc ["COPY", "register:0:8", ["register:4040:8"]]
- 004c5dfc ["INT_ADD", "register:40f0:8", ["const:4c5dfc:8", "const:4:8"]]
- 004c5dfc ["CALLIND", null, ["register:0:8"]]
+ 004c5e0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c5e0c ["INT_ADD", "register:40f0:8", ["const:4c5e0c:8", "const:4:8"]]
+ 004c5e0c ["CALLIND", null, ["register:0:8"]]
- 004c5dfc bytes 00013fd6
+ 004c5e0c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-877a0161e608b95edb2396f112a723a6"></a>

### [`004c6158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6158.md) → [`004c6168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md) _ZN5Botan18Cipher_Mode_Filter9start_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.39% / 新版 96.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6220",
      "incomplete_value": false,
      "site": "004c622c",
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
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6210",
      "incomplete_value": false,
      "site": "004c621c",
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
            "const:3df:8"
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
      "definition_site": "004c624c",
      "incomplete_value": false,
      "site": "004c6254",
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
            "const:712:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c623c",
      "incomplete_value": false,
      "site": "004c6244",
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
            "const:79d:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c62a0",
      "incomplete_value": true,
      "site": "004c62ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6290",
      "incomplete_value": true,
      "site": "004c629c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "004c6220",
      "PARAM",
      [
        "storage",
        "002b73df",
        null,
        "string"
      ]
    ],
    [
      "004c624c",
      "PARAM",
      [
        "storage",
        "002ac79d",
        null,
        "string"
      ]
    ],
    [
      "004c629c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c6220",
      "PARAM",
      [
        "storage",
        "002b72c0",
        null,
        "string"
      ]
    ],
    [
      "004c624c",
      "PARAM",
      [
        "storage",
        "002ac712",
        null,
        "string"
      ]
    ],
    [
      "004c629c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c621c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6158.md#insn-004c621c) · [`004c6244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6158.md#insn-004c6244) · [`004c628c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6158.md#insn-004c628c)
- 新版 [`004c622c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c622c) · [`004c6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c6254) · [`004c629c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c629c)

~~~diff
- 004c621c ["INT_ADD", "register:40f0:8", ["const:4c621c:8", "const:4:8"]]
- 004c621c ["CALL", null, ["callee:00c59290:8"]]
+ 004c622c ["INT_ADD", "register:40f0:8", ["const:4c622c:8", "const:4:8"]]
+ 004c622c ["CALL", null, ["callee:00c59290:8"]]
- 004c621c bytes 794b1e94
+ 004c622c bytes 194c1e94
- 004c6244 ["INT_ADD", "register:40f0:8", ["const:4c6244:8", "const:4:8"]]
- 004c6244 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c6254 ["INT_ADD", "register:40f0:8", ["const:4c6254:8", "const:4:8"]]
+ 004c6254 ["CALL", null, ["callee:00c592a0:8"]]
- 004c6244 bytes 734b1e94
+ 004c6254 bytes 134c1e94
- 004c628c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c629c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c628c bytes e2c93710
+ 004c629c bytes e2c93710
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a19e6116c2da739ac1558a7d1a4df1cf"></a>

### [`004c6514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6514.md) → [`004c6524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md) _ZN5Botan15DataSink_Stream5writeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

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
      "definition_site": "004c65a0",
      "incomplete_value": false,
      "site": "004c65ac",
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
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6590",
      "incomplete_value": false,
      "site": "004c659c",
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
            "const:3e7:8"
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
      "definition_site": "004c65e0",
      "incomplete_value": true,
      "site": "004c65ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c65d0",
      "incomplete_value": true,
      "site": "004c65dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e20:8"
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
      "definition_site": "004c65dc",
      "incomplete_value": false,
      "site": "004c65ec",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c65cc",
      "incomplete_value": false,
      "site": "004c65dc",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c65a0",
      "PARAM",
      [
        "storage",
        "002b73e7",
        null,
        "string"
      ]
    ],
    [
      "004c65dc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c65e0",
      "READ",
      [
        "storage",
        "00c9be20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c65a0",
      "PARAM",
      [
        "storage",
        "002b72c8",
        null,
        "string"
      ]
    ],
    [
      "004c65dc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c65e0",
      "READ",
      [
        "storage",
        "00c9c0b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c659c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6514.md#insn-004c659c) · [`004c65ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6514.md#insn-004c65ac) · [`004c65cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6514.md#insn-004c65cc)
- 新版 [`004c65ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c65ac) · [`004c65bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c65bc) · [`004c65dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c65dc)

~~~diff
- 004c659c ["INT_ADD", "register:40f0:8", ["const:4c659c:8", "const:4:8"]]
- 004c659c ["CALL", null, ["callee:00c593e0:8"]]
+ 004c65ac ["INT_ADD", "register:40f0:8", ["const:4c65ac:8", "const:4:8"]]
+ 004c65ac ["CALL", null, ["callee:00c593e0:8"]]
- 004c659c bytes ed4a1e94
+ 004c65ac bytes 8d4b1e94
- 004c65ac ["INT_ADD", "register:40f0:8", ["const:4c65ac:8", "const:4:8"]]
- 004c65ac ["CALL", null, ["callee:00c59ae0:8"]]
+ 004c65bc ["INT_ADD", "register:40f0:8", ["const:4c65bc:8", "const:4:8"]]
+ 004c65bc ["CALL", null, ["callee:00c59ae0:8"]]
- 004c65ac bytes a94c1e94
+ 004c65bc bytes 494d1e94
- 004c65cc ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c65dc ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c65cc bytes e2af3710
+ 004c65dc bytes e2af3710
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0c902edbba18a4bb9ccfacf27292585"></a>

### [`004c6638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6638.md) → [`004c6648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md) _ZN5Botan15DataSink_StreamC2ERNSt6__ndk113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "004c6674",
      "incomplete_value": true,
      "site": "004c6678",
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
      "definition_site": "004c6664",
      "incomplete_value": true,
      "site": "004c6668",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c66a4",
      "incomplete_value": true,
      "site": "004c66a8",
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
      "definition_site": "004c6694",
      "incomplete_value": true,
      "site": "004c6698",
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
      "004c6664",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c6678",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6698",
      "READ",
      [
        "storage",
        "00c9bf58",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c6664",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6678",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6698",
      "READ",
      [
        "storage",
        "00c9c1e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6638.md#insn-004c6688) · [`004c6648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6638.md#insn-004c6648) · [`004c6654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6638.md#insn-004c6654)
- 新版 [`004c6698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6698) · [`004c6658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6658) · [`004c6664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6664)

~~~diff
- 004c6688 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f58:8"]]
- 004c6688 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6698 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e8:8"]]
+ 004c6698 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6688 bytes 08ad47f9
+ 004c6698 bytes 08f540f9
- 004c6648 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c6658 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c6648 bytes a83e00b0
+ 004c6658 bytes a83e00d0
- 004c6654 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004c6654 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6664 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004c6664 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6654 bytes 088947f9
+ 004c6664 bytes 08d140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1cb1700b598d801009edcbf0c650efbf"></a>

### [`004c6714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6714.md) → [`004c6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md) _ZN5Botan15DataSink_StreamC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004c6934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6934.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004c6944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.38% / 新版 94.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6760",
      "incomplete_value": true,
      "site": "004c6768",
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
      "definition_site": "004c6750",
      "incomplete_value": true,
      "site": "004c6758",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6794",
      "incomplete_value": true,
      "site": "004c6798",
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
      "definition_site": "004c6784",
      "incomplete_value": true,
      "site": "004c6788",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6838",
      "incomplete_value": false,
      "site": "004c6844",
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
            "const:b2c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6828",
      "incomplete_value": false,
      "site": "004c6834",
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
            "const:bb7:8"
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
      "004c674c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c6768",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6788",
      "READ",
      [
        "storage",
        "00c9bf58",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c674c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6768",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6788",
      "READ",
      [
        "storage",
        "00c9c1e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6714.md#insn-004c6778) · [`004c6834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6714.md#insn-004c6834) · [`004c6844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6714.md#insn-004c6844)
- 新版 [`004c6788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6788) · [`004c6844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6844) · [`004c6854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6854)

~~~diff
- 004c6778 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f58:8"]]
- 004c6778 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6788 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e8:8"]]
+ 004c6788 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6778 bytes 08ad47f9
+ 004c6788 bytes 08f540f9
- 004c6834 ["INT_ADD", "register:40f0:8", ["const:4c6834:8", "const:4:8"]]
- 004c6834 ["CALL", null, ["callee:00c593e0:8"]]
+ 004c6844 ["INT_ADD", "register:40f0:8", ["const:4c6844:8", "const:4:8"]]
+ 004c6844 ["CALL", null, ["callee:00c593e0:8"]]
- 004c6834 bytes 474a1e94
+ 004c6844 bytes e74a1e94
- 004c6844 ["INT_ADD", "register:40f0:8", ["const:4c6844:8", "const:4:8"]]
- 004c6844 ["CALL", null, ["callee:00c59ae0:8"]]
+ 004c6854 ["INT_ADD", "register:40f0:8", ["const:4c6854:8", "const:4:8"]]
+ 004c6854 ["CALL", null, ["callee:00c59ae0:8"]]
- 004c6844 bytes 034c1e94
+ 004c6854 bytes a34c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-119e044fffecba10cc9127897769c604"></a>

### [`004c6934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6934.md) → [`004c6944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md) FUN_004c6944

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004c6714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6714.md) · 呼出先 4件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fa0.md) [`00c59fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fb0.md)
- 新版 呼出元 1件 [`004c6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md) · 呼出先 4件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a230.md) [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 85.45% / 新版 85.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6988",
      "incomplete_value": true,
      "site": "004c6988",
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
      "definition_site": "004c6978",
      "incomplete_value": true,
      "site": "004c6978",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6980",
      "incomplete_value": true,
      "site": "004c698c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004c6970",
      "incomplete_value": true,
      "site": "004c697c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004c6994",
      "incomplete_value": true,
      "site": "004c6994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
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
      "definition_site": "004c6984",
      "incomplete_value": true,
      "site": "004c6984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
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
      "004c6968",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "004c696c",
      "READ",
      [
        "storage",
        "00c9bf68",
        null,
        "pointer"
      ]
    ],
    [
      "004c6980",
      "READ",
      [
        "storage",
        "00c94170",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "004c6968",
      "READ",
      [
        "storage",
        "00c9c1f0",
        null,
        "pointer"
      ]
    ],
    [
      "004c696c",
      "READ",
      [
        "storage",
        "00c9c1f8",
        null,
        "pointer"
      ]
    ],
    [
      "004c6980",
      "READ",
      [
        "storage",
        "00c94400",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c694c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6934.md#insn-004c694c) · [`004c6950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6934.md#insn-004c6950) · [`004c6958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6934.md#insn-004c6958)
- 新版 [`004c695c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c695c) · [`004c6960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c6960) · [`004c6968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c6968)

~~~diff
- 004c694c ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 004c695c ["COPY", "register:40c8:8", ["const:c9c000:8"]]
- 004c694c bytes b93e00b0
+ 004c695c bytes b93e00d0
- 004c6950 ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 004c6960 ["COPY", "register:40c0:8", ["const:c9c000:8"]]
- 004c6950 bytes b83e00b0
+ 004c6960 bytes b83e00d0
- 004c6958 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:f60:8"]]
- 004c6958 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6968 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:1f0:8"]]
+ 004c6968 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6958 bytes 39b347f9
+ 004c6968 bytes 39fb40f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2acad43f5fd242c10dcb84eab1b4c96e"></a>

### [`004c6d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6d64.md) → [`004c6d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md) _ZN5Botan6Filter8set_portEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "004c6e1c",
      "incomplete_value": true,
      "site": "004c6e28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6e0c",
      "incomplete_value": true,
      "site": "004c6e18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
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
      "definition_site": "004c6e18",
      "incomplete_value": false,
      "site": "004c6e28",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c6e08",
      "incomplete_value": false,
      "site": "004c6e18",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c6e18",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c6e1c",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6e1c",
      "PARAM",
      [
        "storage",
        "00c67348",
        "_ZTIN5Botan16Invalid_ArgumentE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c6e18",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c6e1c",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ],
    [
      "004c6e1c",
      "PARAM",
      [
        "storage",
        "00c675d8",
        "_ZTIN5Botan16Invalid_ArgumentE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6d64.md#insn-004c6e08) · [`004c6e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6d64.md#insn-004c6e18) · [`004c6dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6d64.md#insn-004c6dc4)
- 新版 [`004c6e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6e18) · [`004c6e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6e28) · [`004c6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6dd4)

~~~diff
- 004c6e08 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c6e18 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c6e08 bytes 026e3710
+ 004c6e18 bytes 026e3710
- 004c6e18 ["INT_ADD", "register:40f0:8", ["const:4c6e18:8", "const:4:8"]]
- 004c6e18 ["CALL", null, ["callee:00c59240:8"]]
+ 004c6e28 ["INT_ADD", "register:40f0:8", ["const:4c6e28:8", "const:4:8"]]
+ 004c6e28 ["CALL", null, ["callee:00c59240:8"]]
- 004c6e18 bytes 66481e94
+ 004c6e28 bytes 06491e94
- 004c6dc4 ["INT_ADD", "register:40f0:8", ["const:4c6dc4:8", "const:4:8"]]
- 004c6dc4 ["CALL", null, ["callee:00c59220:8"]]
+ 004c6dd4 ["INT_ADD", "register:40f0:8", ["const:4c6dd4:8", "const:4:8"]]
+ 004c6dd4 ["CALL", null, ["callee:00c59220:8"]]
- 004c6dc4 bytes 73481e94
+ 004c6dd4 bytes 13491e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed7183811876fdfb43c4eaf838cc4677"></a>

### [`004c6ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ea4.md) → [`004c6eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10Cipher_DirE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a010.md) · 呼出先 8件 [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md) · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.78% / 新版 97.78%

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
      "definition_site": "004c6f58",
      "incomplete_value": true,
      "site": "004c6f60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:200:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6f48",
      "incomplete_value": true,
      "site": "004c6f50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6f54",
      "incomplete_value": false,
      "site": "004c6f60",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c6f44",
      "incomplete_value": false,
      "site": "004c6f50",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c6f54",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c6f58",
      "READ",
      [
        "storage",
        "00c9bf70",
        null,
        "pointer"
      ]
    ],
    [
      "004c6f58",
      "PARAM",
      [
        "storage",
        "00c67ab8",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c6f54",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c6f58",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004c6f58",
      "PARAM",
      [
        "storage",
        "00c67d48",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ea4.md#insn-004c6f50) · [`004c6ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ea4.md#insn-004c6ed0) · [`004c6ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6ea4.md#insn-004c6ee0)
- 新版 [`004c6f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6f60) · [`004c6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6ee0) · [`004c6ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6ef0)

~~~diff
- 004c6f50 ["INT_ADD", "register:40f0:8", ["const:4c6f50:8", "const:4:8"]]
- 004c6f50 ["CALL", null, ["callee:00c59240:8"]]
+ 004c6f60 ["INT_ADD", "register:40f0:8", ["const:4c6f60:8", "const:4:8"]]
+ 004c6f60 ["CALL", null, ["callee:00c59240:8"]]
- 004c6f50 bytes 18481e94
+ 004c6f60 bytes b8481e94
- 004c6ed0 ["INT_ADD", "register:40f0:8", ["const:4c6ed0:8", "const:4:8"]]
- 004c6ed0 ["CALL", null, ["callee:00c5a2b0:8"]]
+ 004c6ee0 ["INT_ADD", "register:40f0:8", ["const:4c6ee0:8", "const:4:8"]]
+ 004c6ee0 ["CALL", null, ["callee:00c5a2b0:8"]]
- 004c6ed0 bytes 544c1e94
+ 004c6ee0 bytes f44c1e94
- 004c6ee0 ["INT_ADD", "register:40f0:8", ["const:4c6ee0:8", "const:4:8"]]
- 004c6ee0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c6ef0 ["INT_ADD", "register:40f0:8", ["const:4c6ef0:8", "const:4:8"]]
+ 004c6ef0 ["CALL", null, ["callee:00c591c0:8"]]
- 004c6ee0 bytes 14481e94
+ 004c6ef0 bytes b4481e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a627da8b15b8bb97e562f6771fa1a082"></a>

### [`004c6fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6fa8.md) → [`004c6fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md) _ZN5Botan15get_cipher_modeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10Cipher_DirES8_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a020.md) · 呼出先 27件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00459830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459830.md) [`004d1e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1e84.md) [`004d1f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d1/004d1f1c.md) [`00547ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547ecc.md)
- 新版 呼出元 1件 [`00c5a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2b0.md) · 呼出先 27件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`004d1e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1e94.md) [`004d1f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1f2c.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 97.00% / 新版 97.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c7018",
      "incomplete_value": true,
      "site": "004c7018",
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
      "definition_site": "004c7008",
      "incomplete_value": true,
      "site": "004c7008",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004c7074",
      "incomplete_value": false,
      "site": "004c7080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7064",
      "incomplete_value": false,
      "site": "004c7070",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:750:8"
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
      "definition_site": "004c7144",
      "incomplete_value": true,
      "site": "004c7148",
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
      "definition_site": "004c7134",
      "incomplete_value": true,
      "site": "004c7138",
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
      "004c7010",
      "READ",
      [
        "storage",
        "00c9bf78",
        null,
        "pointer"
      ]
    ],
    [
      "004c7018",
      "DATA",
      [
        "storage",
        "00c6ae00",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c7080",
      "DATA",
      [
        "storage",
        "00c6b750",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004c7010",
      "READ",
      [
        "storage",
        "00c9c208",
        null,
        "pointer"
      ]
    ],
    [
      "004c7018",
      "DATA",
      [
        "storage",
        "00c6b090",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c7080",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6fa8.md#insn-004c6ff8) · [`004c7128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6fa8.md#insn-004c7128) · [`004c6fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c6/004c6fa8.md#insn-004c6fe4)
- 新版 [`004c7008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c7008) · [`004c7138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c7138) · [`004c6ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c6ff4)

~~~diff
- 004c6ff8 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c7008 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c6ff8 bytes a83e00b0
+ 004c7008 bytes a83e00b0
- 004c7128 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:c58:8"]]
- 004c7128 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7138 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:ee8:8"]]
+ 004c7138 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004c7128 bytes 392f46f9
+ 004c7138 bytes 397747f9
- 004c6fe4 ["INT_ADD", "register:40f0:8", ["const:4c6fe4:8", "const:4:8"]]
- 004c6fe4 ["CALL", null, ["callee:00c5a190:8"]]
+ 004c6ff4 ["INT_ADD", "register:40f0:8", ["const:4c6ff4:8", "const:4:8"]]
+ 004c6ff4 ["CALL", null, ["callee:00c5a190:8"]]
- 004c6fe4 bytes c74b1e94
+ 004c6ff4 bytes 674c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0890c81fccfae6469c0a6d5513470df0"></a>

### [`004c7bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7bac.md) → [`004c7bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md) _ZN5Botan11SecureQueue4readEPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a090.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5a320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a320.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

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
      "definition_site": "004c7c90",
      "incomplete_value": true,
      "site": "004c7c90",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7c80",
      "incomplete_value": true,
      "site": "004c7c80",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "004c7c80",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7c80",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c7c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7bac.md#insn-004c7c70) · [`004c7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7bac.md#insn-004c7c80) · [`004c7c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7bac.md#insn-004c7c90)
- 新版 [`004c7c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7c80) · [`004c7c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7c90) · [`004c7ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7ca0)

~~~diff
- 004c7c70 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:7d8:8"]]
- 004c7c70 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7c80 ["INT_ADD", "tmp:0:8", ["register:40d0:8", "const:a68:8"]]
+ 004c7c80 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c7c70 bytes 49ef43f9
+ 004c7c80 bytes 493745f9
- 004c7c80 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c7c80 ["INT_ADD", "register:40f0:8", ["const:4c7c80:8", "const:4:8"]]
- 004c7c80 ["CALLIND", null, ["register:0:8"]]
+ 004c7c90 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c7c90 ["INT_ADD", "register:40f0:8", ["const:4c7c90:8", "const:4:8"]]
+ 004c7c90 ["CALLIND", null, ["register:0:8"]]
- 004c7c80 bytes 20013fd6
+ 004c7c90 bytes 20013fd6
- 004c7c90 ["INT_ADD", "register:40f0:8", ["const:4c7c90:8", "const:4:8"]]
- 004c7c90 ["CALL", null, ["callee:00c591e0:8"]]
+ 004c7ca0 ["INT_ADD", "register:40f0:8", ["const:4c7ca0:8", "const:4:8"]]
+ 004c7ca0 ["CALL", null, ["callee:00c591e0:8"]]
- 004c7c90 bytes b0441e94
+ 004c7ca0 bytes 50451e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d05fbe4a600081c91f2f0f7746fa03b"></a>

### [`004c7e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7e28.md) → [`004c7e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md) FUN_004c7e38

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004c8f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8f78.md) · 呼出先 3件 [`0054422c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/0054422c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 1件 [`004c8f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8f88.md) · 呼出先 3件 [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c7f10",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:c19:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f00",
      "incomplete_value": false,
      "site": "004c7f20",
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
            "const:ca4:8"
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
      "definition_site": "004c7f18",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:c1f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f08",
      "incomplete_value": false,
      "site": "004c7f20",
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
            "const:caa:8"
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
      "definition_site": "004c7f20",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f10",
      "incomplete_value": false,
      "site": "004c7f20",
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
            "const:6d8:8"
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
      "004c7f10",
      "PARAM",
      [
        "storage",
        "002a9ca4",
        null,
        "string"
      ]
    ],
    [
      "004c7f18",
      "PARAM",
      [
        "storage",
        "002a9caa",
        null,
        "string"
      ]
    ],
    [
      "004c7f20",
      "PARAM",
      [
        "storage",
        "002a66d8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c7f10",
      "PARAM",
      [
        "storage",
        "002a9c19",
        null,
        "string"
      ]
    ],
    [
      "004c7f18",
      "PARAM",
      [
        "storage",
        "002a9c1f",
        null,
        "string"
      ]
    ],
    [
      "004c7f20",
      "PARAM",
      [
        "storage",
        "002a65c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c7f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7e28.md#insn-004c7f10) · [`004c7f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7e28.md#insn-004c7f20) · [`004c7f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7e28.md#insn-004c7f48)
- 新版 [`004c7f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7f20) · [`004c7f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7f30) · [`004c7f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7f58)

~~~diff
- 004c7f10 ["COPY", "tmp:0:8", ["const:6d8:8"]]
- 004c7f10 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004c7f10 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004c7f10 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004c7f20 ["COPY", "tmp:0:8", ["const:5c0:8"]]
+ 004c7f20 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004c7f20 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004c7f20 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004c7f10 bytes 42601b91
+ 004c7f20 bytes 42001791
- 004c7f20 ["INT_ADD", "register:40f0:8", ["const:4c7f20:8", "const:4:8"]]
- 004c7f20 ["CALL", null, ["callee:00c59980:8"]]
+ 004c7f30 ["INT_ADD", "register:40f0:8", ["const:4c7f30:8", "const:4:8"]]
+ 004c7f30 ["CALL", null, ["callee:00c59980:8"]]
- 004c7f20 bytes f4451e94
+ 004c7f30 bytes 94461e94
- 004c7f48 ["COPY", "tmp:0:8", ["const:6d8:8"]]
- 004c7f48 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004c7f48 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004c7f48 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004c7f58 ["COPY", "tmp:0:8", ["const:5c0:8"]]
+ 004c7f58 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004c7f58 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004c7f58 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004c7f48 bytes 42601b91
+ 004c7f58 bytes 42001791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d3b8ec30521139cdcbeb3b4636ca42d"></a>

### [`004c80d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c80d8.md) → [`004c80e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md) _ZN5Botan4PipeC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md)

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
      "definition_site": "004c811c",
      "incomplete_value": true,
      "site": "004c8124",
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
      "definition_site": "004c810c",
      "incomplete_value": true,
      "site": "004c8114",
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
      "004c8108",
      "READ",
      [
        "storage",
        "00c9bfa0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8124",
      "DATA",
      [
        "storage",
        "00c67ae0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004c8108",
      "READ",
      [
        "storage",
        "00c9c230",
        null,
        "pointer"
      ]
    ],
    [
      "004c8124",
      "DATA",
      [
        "storage",
        "00c67d70",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c80ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c80d8.md#insn-004c80ec) · [`004c80f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c80d8.md#insn-004c80f8) · [`004c811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c80d8.md#insn-004c811c)
- 新版 [`004c80fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c80fc) · [`004c8108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c8108) · [`004c812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c812c)

~~~diff
- 004c80ec ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c80fc ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c80ec bytes 883e00f0
+ 004c80fc bytes a83e0090
- 004c80f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fa0:8"]]
- 004c80f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8108 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
+ 004c8108 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c80f8 bytes 08d147f9
+ 004c8108 bytes 081941f9
- 004c811c ["INT_ADD", "register:40f0:8", ["const:4c811c:8", "const:4:8"]]
- 004c811c ["CALL", null, ["callee:00c591c0:8"]]
+ 004c812c ["INT_ADD", "register:40f0:8", ["const:4c812c:8", "const:4:8"]]
+ 004c812c ["CALL", null, ["callee:00c591c0:8"]]
- 004c811c bytes 85431e94
+ 004c812c bytes 25441e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ed1c896fff1468570ad033dfe9d5c9e"></a>

### [`004c8198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8198.md) → [`004c81a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md) _ZN5Botan4PipeC2ESt16initializer_listIPNS_6FilterEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.18% / 新版 91.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c81d4",
      "incomplete_value": true,
      "site": "004c81d8",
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
      "definition_site": "004c81c4",
      "incomplete_value": true,
      "site": "004c81c8",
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
      "004c81c4",
      "READ",
      [
        "storage",
        "00c9bfa0",
        null,
        "pointer"
      ]
    ],
    [
      "004c81d8",
      "DATA",
      [
        "storage",
        "00c67ae0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004c81c4",
      "READ",
      [
        "storage",
        "00c9c230",
        null,
        "pointer"
      ]
    ],
    [
      "004c81d8",
      "DATA",
      [
        "storage",
        "00c67d70",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c81a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8198.md#insn-004c81a8) · [`004c81b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8198.md#insn-004c81b4) · [`004c81d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8198.md#insn-004c81d0)
- 新版 [`004c81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81b8) · [`004c81c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81c4) · [`004c81e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81e0)

~~~diff
- 004c81a8 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c81b8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c81a8 bytes 883e00f0
+ 004c81b8 bytes a83e0090
- 004c81b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fa0:8"]]
- 004c81b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c81c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
+ 004c81c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c81b4 bytes 08d147f9
+ 004c81c4 bytes 081941f9
- 004c81d0 ["INT_ADD", "register:40f0:8", ["const:4c81d0:8", "const:4:8"]]
- 004c81d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c81e0 ["INT_ADD", "register:40f0:8", ["const:4c81e0:8", "const:4:8"]]
+ 004c81e0 ["CALL", null, ["callee:00c591c0:8"]]
- 004c81d0 bytes 58431e94
+ 004c81e0 bytes f8431e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-413dee03c94e7e4bd278438d384580cc"></a>

### [`004c8238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8238.md) → [`004c8248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md) _ZN5Botan4Pipe9do_appendEPNS_6FilterE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0b0.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.96% / 新版 94.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004c827c",
      "incomplete_value": true,
      "site": "004c8280",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
      "definition_site": "004c826c",
      "incomplete_value": true,
      "site": "004c8270",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
      "definition_site": "004c8314",
      "incomplete_value": false,
      "site": "004c831c",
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
            "const:a90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8304",
      "incomplete_value": false,
      "site": "004c830c",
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
            "const:b1b:8"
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
      "definition_site": "004c8350",
      "incomplete_value": true,
      "site": "004c835c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8340",
      "incomplete_value": true,
      "site": "004c834c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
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
      "004c8270",
      "READ",
      [
        "storage",
        "00c9bfa8",
        null,
        "pointer"
      ]
    ],
    [
      "004c8314",
      "PARAM",
      [
        "storage",
        "002b2b1b",
        null,
        "string"
      ]
    ],
    [
      "004c834c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c8270",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ],
    [
      "004c8314",
      "PARAM",
      [
        "storage",
        "002b2a90",
        null,
        "string"
      ]
    ],
    [
      "004c834c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8238.md#insn-004c8260) · [`004c8304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8238.md#insn-004c8304) · [`004c830c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8238.md#insn-004c830c)
- 新版 [`004c8270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c8270) · [`004c8314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c8314) · [`004c831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c831c)

~~~diff
- 004c8260 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:fa8:8"]]
- 004c8260 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8270 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:238:8"]]
+ 004c8270 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c8260 bytes 29d547f9
+ 004c8270 bytes 291d41f9
- 004c8304 ["COPY", "tmp:0:8", ["const:b1b:8"]]
- 004c8304 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004c8304 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004c8304 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004c8314 ["COPY", "tmp:0:8", ["const:a90:8"]]
+ 004c8314 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004c8314 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004c8314 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004c8304 bytes 216c2c91
+ 004c8314 bytes 21402a91
- 004c830c ["INT_ADD", "register:40f0:8", ["const:4c830c:8", "const:4:8"]]
- 004c830c ["CALL", null, ["callee:0043e148:8"]]
+ 004c831c ["INT_ADD", "register:40f0:8", ["const:4c831c:8", "const:4:8"]]
+ 004c831c ["CALL", null, ["callee:0043e148:8"]]
- 004c830c bytes 8bd7fd97
+ 004c831c bytes 8bd7fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d31e3ad92c8f92ab76054ae243a4df2b"></a>

### [`004c84f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84f8.md) → [`004c8508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md) _ZN5Botan4Pipe8destructEPNS_6FilterE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0c0.md) · 呼出先 1件 [`00c5a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md) · 呼出先 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004c8530",
      "incomplete_value": true,
      "site": "004c8534",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
      "definition_site": "004c8520",
      "incomplete_value": true,
      "site": "004c8524",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
      "004c8524",
      "READ",
      [
        "storage",
        "00c9bfa8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c8524",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84f8.md#insn-004c8514) · [`004c850c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84f8.md#insn-004c850c) · [`004c8544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c84f8.md#insn-004c8544)
- 新版 [`004c8524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c8524) · [`004c851c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c851c) · [`004c8554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c8554)

~~~diff
- 004c8514 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fa8:8"]]
- 004c8514 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8524 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:238:8"]]
+ 004c8524 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c8514 bytes 08d547f9
+ 004c8524 bytes 081d41f9
- 004c850c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c851c ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c850c bytes 883e00f0
+ 004c851c bytes a83e0090
- 004c8544 ["INT_ADD", "register:40f0:8", ["const:4c8544:8", "const:4:8"]]
- 004c8544 ["CALL", null, ["callee:00c5a350:8"]]
+ 004c8554 ["INT_ADD", "register:40f0:8", ["const:4c8554:8", "const:4:8"]]
+ 004c8554 ["CALL", null, ["callee:00c5a350:8"]]
- 004c8544 bytes df461e94
+ 004c8554 bytes 7f471e94
~~~


<a id="compare-d491f8c2cd0a1201b77b4a2de5661ac1"></a>

### [`004c85f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85f8.md) → [`004c8608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md) _ZNK5Botan4Pipe9remainingEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0e0.md) · 呼出先 5件 [`004c9a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md) · 呼出先 5件 [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c863c",
      "incomplete_value": true,
      "site": "004c863c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c862c",
      "incomplete_value": true,
      "site": "004c862c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e6f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c8730",
      "incomplete_value": true,
      "site": "004c8738",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:240:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8720",
      "incomplete_value": true,
      "site": "004c8728",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb0:8"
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
      "definition_site": "004c872c",
      "incomplete_value": false,
      "site": "004c8738",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c871c",
      "incomplete_value": false,
      "site": "004c8728",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c8628",
      "READ",
      [
        "storage",
        "002b4e6f",
        null,
        "string"
      ]
    ],
    [
      "004c872c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c8730",
      "READ",
      [
        "storage",
        "00c9bfb0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c8628",
      "READ",
      [
        "storage",
        "002b4d50",
        null,
        "string"
      ]
    ],
    [
      "004c872c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c8730",
      "READ",
      [
        "storage",
        "00c9c240",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85f8.md#insn-004c8728) · [`004c8610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85f8.md#insn-004c8610) · [`004c86ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85f8.md#insn-004c86ec)
- 新版 [`004c8738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c8738) · [`004c8620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c8620) · [`004c86fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c86fc)

~~~diff
- 004c8728 ["INT_ADD", "register:40f0:8", ["const:4c8728:8", "const:4:8"]]
- 004c8728 ["CALL", null, ["callee:00c59240:8"]]
+ 004c8738 ["INT_ADD", "register:40f0:8", ["const:4c8738:8", "const:4:8"]]
+ 004c8738 ["CALL", null, ["callee:00c59240:8"]]
- 004c8728 bytes 22421e94
+ 004c8738 bytes c2421e94
- 004c8610 ["COPY", "tmp:0:8", ["const:e6f:8"]]
- 004c8610 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004c8610 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004c8610 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004c8620 ["COPY", "tmp:0:8", ["const:d50:8"]]
+ 004c8620 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004c8620 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004c8620 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004c8610 bytes 4abd3991
+ 004c8620 bytes 4a413591
- 004c86ec ["INT_ADD", "register:40f0:8", ["const:4c86ec:8", "const:4:8"]]
- 004c86ec ["CALL", null, ["callee:00c59220:8"]]
+ 004c86fc ["INT_ADD", "register:40f0:8", ["const:4c86fc:8", "const:4:8"]]
+ 004c86fc ["CALL", null, ["callee:00c59220:8"]]
- 004c86ec bytes 29421e94
+ 004c86fc bytes c9421e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a13041ac9ebb45bb07e7c6a0a53848e"></a>

### [`004c8770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8770.md) → [`004c8780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md) _ZN5Botan4Pipe15set_default_msgEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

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
      "definition_site": "004c87f0",
      "incomplete_value": false,
      "site": "004c87f8",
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
            "const:bc2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c87e0",
      "incomplete_value": false,
      "site": "004c87e8",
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
            "const:c4d:8"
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
      "definition_site": "004c882c",
      "incomplete_value": true,
      "site": "004c8838",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c881c",
      "incomplete_value": true,
      "site": "004c8828",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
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
      "definition_site": "004c8828",
      "incomplete_value": false,
      "site": "004c8838",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c8818",
      "incomplete_value": false,
      "site": "004c8828",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c87f0",
      "PARAM",
      [
        "storage",
        "002b1c4d",
        null,
        "string"
      ]
    ],
    [
      "004c8828",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c882c",
      "READ",
      [
        "storage",
        "00c9bdd0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c87f0",
      "PARAM",
      [
        "storage",
        "002b1bc2",
        null,
        "string"
      ]
    ],
    [
      "004c8828",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c882c",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c87e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8770.md#insn-004c87e8) · [`004c87f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8770.md#insn-004c87f8) · [`004c8818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8770.md#insn-004c8818)
- 新版 [`004c87f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c87f8) · [`004c8808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c8808) · [`004c8828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c8828)

~~~diff
- 004c87e8 ["INT_ADD", "register:40f0:8", ["const:4c87e8:8", "const:4:8"]]
- 004c87e8 ["CALL", null, ["callee:0043e148:8"]]
+ 004c87f8 ["INT_ADD", "register:40f0:8", ["const:4c87f8:8", "const:4:8"]]
+ 004c87f8 ["CALL", null, ["callee:0043e148:8"]]
- 004c87e8 bytes 54d6fd97
+ 004c87f8 bytes 54d6fd97
- 004c87f8 ["INT_ADD", "register:40f0:8", ["const:4c87f8:8", "const:4:8"]]
- 004c87f8 ["CALL", null, ["callee:00c599a0:8"]]
+ 004c8808 ["INT_ADD", "register:40f0:8", ["const:4c8808:8", "const:4:8"]]
+ 004c8808 ["CALL", null, ["callee:00c599a0:8"]]
- 004c87f8 bytes c6431e94
+ 004c8808 bytes 66441e94
- 004c8818 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c8828 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c8818 bytes 829d3610
+ 004c8828 bytes 829d3610
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ef078b1183a8b9da31c17b865d7a6a5"></a>

### [`004c88d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c88d0.md) → [`004c88e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md) _ZN5Botan4Pipe9start_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a0f0.md) · 呼出先 10件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.33% / 新版 89.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c8934",
      "incomplete_value": true,
      "site": "004c8938",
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
      "definition_site": "004c8924",
      "incomplete_value": true,
      "site": "004c8928",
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
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004c8958",
      "incomplete_value": false,
      "site": "004c8964",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8948",
      "incomplete_value": false,
      "site": "004c8954",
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
            "const:bf8:8"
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
      "definition_site": "004c89c0",
      "incomplete_value": false,
      "site": "004c89c8",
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
            "const:85d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c89b0",
      "incomplete_value": false,
      "site": "004c89b8",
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
            "const:8e8:8"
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
      "004c892c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c8938",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c8964",
      "DATA",
      [
        "storage",
        "00c67bf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004c892c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8938",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c8964",
      "DATA",
      [
        "storage",
        "00c67e88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c88d0.md#insn-004c8964) · [`004c89b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c88d0.md#insn-004c89b8) · [`004c89c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c88d0.md#insn-004c89c8)
- 新版 [`004c8974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c8974) · [`004c89c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c89c8) · [`004c89d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c89d8)

~~~diff
- 004c8964 ["INT_ADD", "register:40f0:8", ["const:4c8964:8", "const:4:8"]]
- 004c8964 ["CALL", null, ["callee:00c5a3b0:8"]]
+ 004c8974 ["INT_ADD", "register:40f0:8", ["const:4c8974:8", "const:4:8"]]
+ 004c8974 ["CALL", null, ["callee:00c5a3b0:8"]]
- 004c8964 bytes ef451e94
+ 004c8974 bytes 8f461e94
- 004c89b8 ["INT_ADD", "register:40f0:8", ["const:4c89b8:8", "const:4:8"]]
- 004c89b8 ["CALL", null, ["callee:0043e148:8"]]
+ 004c89c8 ["INT_ADD", "register:40f0:8", ["const:4c89c8:8", "const:4:8"]]
+ 004c89c8 ["CALL", null, ["callee:0043e148:8"]]
- 004c89b8 bytes e0d5fd97
+ 004c89c8 bytes e0d5fd97
- 004c89c8 ["INT_ADD", "register:40f0:8", ["const:4c89c8:8", "const:4:8"]]
- 004c89c8 ["CALL", null, ["callee:004aefd4:8"]]
+ 004c89d8 ["INT_ADD", "register:40f0:8", ["const:4c89d8:8", "const:4:8"]]
+ 004c89d8 ["CALL", null, ["callee:004aefd4:8"]]
- 004c89c8 bytes 7f99ff97
+ 004c89d8 bytes 7f99ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e7fa3398947a18262fbcfdf62285b9a"></a>

### [`004c8a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8a70.md) → [`004c8a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md) _ZN5Botan4Pipe5writeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a100.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "004c8b28",
      "incomplete_value": true,
      "site": "004c8b34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8b18",
      "incomplete_value": true,
      "site": "004c8b24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "definition_site": "004c8b24",
      "incomplete_value": false,
      "site": "004c8b34",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c8b14",
      "incomplete_value": false,
      "site": "004c8b24",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c8b24",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c8b28",
      "READ",
      [
        "storage",
        "00c9bde8",
        null,
        "pointer"
      ]
    ],
    [
      "004c8b28",
      "PARAM",
      [
        "storage",
        "00c67438",
        "_ZTIN5Botan13Invalid_StateE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c8b24",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c8b28",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ],
    [
      "004c8b28",
      "PARAM",
      [
        "storage",
        "00c676c8",
        "_ZTIN5Botan13Invalid_StateE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8a70.md#insn-004c8b14) · [`004c8b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8a70.md#insn-004c8b24) · [`004c8ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8a70.md#insn-004c8ad0)
- 新版 [`004c8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8b24) · [`004c8b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8b34) · [`004c8ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8ae0)

~~~diff
- 004c8b14 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c8b24 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c8b14 bytes a2853610
+ 004c8b24 bytes a2853610
- 004c8b24 ["INT_ADD", "register:40f0:8", ["const:4c8b24:8", "const:4:8"]]
- 004c8b24 ["CALL", null, ["callee:00c59240:8"]]
+ 004c8b34 ["INT_ADD", "register:40f0:8", ["const:4c8b34:8", "const:4:8"]]
+ 004c8b34 ["CALL", null, ["callee:00c59240:8"]]
- 004c8b24 bytes 23411e94
+ 004c8b34 bytes c3411e94
- 004c8ad0 ["INT_ADD", "register:40f0:8", ["const:4c8ad0:8", "const:4:8"]]
- 004c8ad0 ["CALL", null, ["callee:00c59220:8"]]
+ 004c8ae0 ["INT_ADD", "register:40f0:8", ["const:4c8ae0:8", "const:4:8"]]
+ 004c8ae0 ["CALL", null, ["callee:00c59220:8"]]
- 004c8ad0 bytes 30411e94
+ 004c8ae0 bytes d0411e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53befe192fa8141eac23a1368b7dcf0b"></a>

### [`004c8b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8b78.md) → [`004c8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md) _ZN5Botan4Pipe7end_msgEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a110.md) · 呼出先 12件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`004c7fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c7/004c7fc0.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md) · 呼出先 12件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`004c7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_condition` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c8bf0",
      "incomplete_value": true,
      "site": "004c8bf4",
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
      "definition_site": "004c8be0",
      "incomplete_value": true,
      "site": "004c8be4",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "004c8be0",
      "incomplete_value": true,
      "site": "004c8be0",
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
      "definition_site": "004c8bd0",
      "incomplete_value": true,
      "site": "004c8bd0",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c8c28",
      "incomplete_value": true,
      "site": "004c8c28",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c8c18",
      "incomplete_value": true,
      "site": "004c8c18",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "004c8be8",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004c8bf4",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c8c18",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c8be8",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8bf4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c8c18",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8b78.md#insn-004c8bd4) · [`004c8c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8b78.md#insn-004c8c08) · [`004c8c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8b78.md#insn-004c8c18)
- 新版 [`004c8be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8be4) · [`004c8c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8c18) · [`004c8c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8c28)

~~~diff
- 004c8bd4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004c8be4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004c8bd4 bytes 883e00f0
+ 004c8be4 bytes a83e0090
- 004c8c08 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c8c08 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8c18 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c8c18 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c8c08 bytes 29ed43f9
+ 004c8c18 bytes 293545f9
- 004c8c18 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c8c18 ["INT_ADD", "register:40f0:8", ["const:4c8c18:8", "const:4:8"]]
- 004c8c18 ["CALLIND", null, ["register:0:8"]]
+ 004c8c28 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c8c28 ["INT_ADD", "register:40f0:8", ["const:4c8c28:8", "const:4:8"]]
+ 004c8c28 ["CALLIND", null, ["register:0:8"]]
- 004c8c18 bytes 20013fd6
+ 004c8c28 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8f352cc8296d03c88642a46a8e69b46"></a>

### [`004c8e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8e14.md) → [`004c8e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md) _ZN5Botan4Pipe5writeERNS_10DataSourceE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a140.md) · 呼出先 9件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 1件 [`00c5a3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3d0.md) · 呼出先 9件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c8ee0",
      "incomplete_value": true,
      "site": "004c8ee0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c8ed0",
      "incomplete_value": true,
      "site": "004c8ed0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c8f3c",
      "incomplete_value": true,
      "site": "004c8f44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8f2c",
      "incomplete_value": true,
      "site": "004c8f34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c8f40",
      "incomplete_value": true,
      "site": "004c8f44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8f30",
      "incomplete_value": true,
      "site": "004c8f34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "004c8ecc",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004c8f3c",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004c8f3c",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c8ecc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c8f3c",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004c8f3c",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8e14.md#insn-004c8ed0) · [`004c8f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8e14.md#insn-004c8f24) · [`004c8f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c8e14.md#insn-004c8f34)
- 新版 [`004c8ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8ee0) · [`004c8f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8f34) · [`004c8f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8f44)

~~~diff
- 004c8ed0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c8ed0 ["INT_ADD", "register:40f0:8", ["const:4c8ed0:8", "const:4:8"]]
- 004c8ed0 ["CALLIND", null, ["register:0:8"]]
+ 004c8ee0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c8ee0 ["INT_ADD", "register:40f0:8", ["const:4c8ee0:8", "const:4:8"]]
+ 004c8ee0 ["CALLIND", null, ["register:0:8"]]
- 004c8ed0 bytes 20013fd6
+ 004c8ee0 bytes 20013fd6
- 004c8f24 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c8f34 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c8f24 bytes 823e00f0
+ 004c8f34 bytes a23e0090
- 004c8f34 ["INT_ADD", "register:40f0:8", ["const:4c8f34:8", "const:4:8"]]
- 004c8f34 ["CALL", null, ["callee:00c59240:8"]]
+ 004c8f44 ["INT_ADD", "register:40f0:8", ["const:4c8f44:8", "const:4:8"]]
+ 004c8f44 ["CALL", null, ["callee:00c59240:8"]]
- 004c8f34 bytes 1f401e94
+ 004c8f44 bytes bf401e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a0503bc78553d2bc5b6e4e8f8cd1bdb"></a>

### [`004c90c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c90c8.md) → [`004c90d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md) _ZN5Botan4Pipe13append_filterEPNS_6FilterE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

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
      "definition_site": "004c9140",
      "incomplete_value": false,
      "site": "004c9148",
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
            "const:4ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9130",
      "incomplete_value": false,
      "site": "004c9138",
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
            "const:5c3:8"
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
      "definition_site": "004c917c",
      "incomplete_value": true,
      "site": "004c9188",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c916c",
      "incomplete_value": true,
      "site": "004c9178",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "definition_site": "004c9178",
      "incomplete_value": false,
      "site": "004c9188",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c9168",
      "incomplete_value": false,
      "site": "004c9178",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c9140",
      "PARAM",
      [
        "storage",
        "002a55c3",
        null,
        "string"
      ]
    ],
    [
      "004c9178",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c917c",
      "READ",
      [
        "storage",
        "00c9bde8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c9140",
      "PARAM",
      [
        "storage",
        "002a54ab",
        null,
        "string"
      ]
    ],
    [
      "004c9178",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c917c",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c90c8.md#insn-004c9138) · [`004c9148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c90c8.md#insn-004c9148) · [`004c9168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c90c8.md#insn-004c9168)
- 新版 [`004c9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9148) · [`004c9158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9158) · [`004c9178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9178)

~~~diff
- 004c9138 ["INT_ADD", "register:40f0:8", ["const:4c9138:8", "const:4:8"]]
- 004c9138 ["CALL", null, ["callee:0043e148:8"]]
+ 004c9148 ["INT_ADD", "register:40f0:8", ["const:4c9148:8", "const:4:8"]]
+ 004c9148 ["CALL", null, ["callee:0043e148:8"]]
- 004c9138 bytes 00d4fd97
+ 004c9148 bytes 00d4fd97
- 004c9148 ["INT_ADD", "register:40f0:8", ["const:4c9148:8", "const:4:8"]]
- 004c9148 ["CALL", null, ["callee:004aefd4:8"]]
+ 004c9158 ["INT_ADD", "register:40f0:8", ["const:4c9158:8", "const:4:8"]]
+ 004c9158 ["CALL", null, ["callee:004aefd4:8"]]
- 004c9148 bytes 9f97ff97
+ 004c9158 bytes 9f97ff97
- 004c9168 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c9178 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c9168 bytes 02533610
+ 004c9178 bytes 02533610
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a577862694f685269ea120d975acdc79"></a>

### [`004c91cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c91cc.md) → [`004c91dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md) _ZN5Botan4Pipe7prependEPNS_6FilterE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 95.80% / 新版 95.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004c9218",
      "incomplete_value": true,
      "site": "004c921c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
      "definition_site": "004c9208",
      "incomplete_value": true,
      "site": "004c920c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c92a8",
      "incomplete_value": false,
      "site": "004c92b0",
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
            "const:43:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9298",
      "incomplete_value": false,
      "site": "004c92a0",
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
            "const:162:8"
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
      "definition_site": "004c92e4",
      "incomplete_value": true,
      "site": "004c92f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c92d4",
      "incomplete_value": true,
      "site": "004c92e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "004c920c",
      "READ",
      [
        "storage",
        "00c9bfa8",
        null,
        "pointer"
      ]
    ],
    [
      "004c92a8",
      "PARAM",
      [
        "storage",
        "002b6162",
        null,
        "string"
      ]
    ],
    [
      "004c92e0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c920c",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ],
    [
      "004c92a8",
      "PARAM",
      [
        "storage",
        "002b6043",
        null,
        "string"
      ]
    ],
    [
      "004c92e0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c91fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c91cc.md#insn-004c91fc) · [`004c92a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c91cc.md#insn-004c92a0) · [`004c92b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c91cc.md#insn-004c92b0)
- 新版 [`004c920c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c920c) · [`004c92b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c92b0) · [`004c92c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c92c0)

~~~diff
- 004c91fc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:fa8:8"]]
- 004c91fc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c920c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:238:8"]]
+ 004c920c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c91fc bytes 29d547f9
+ 004c920c bytes 291d41f9
- 004c92a0 ["INT_ADD", "register:40f0:8", ["const:4c92a0:8", "const:4:8"]]
- 004c92a0 ["CALL", null, ["callee:0043e148:8"]]
+ 004c92b0 ["INT_ADD", "register:40f0:8", ["const:4c92b0:8", "const:4:8"]]
+ 004c92b0 ["CALL", null, ["callee:0043e148:8"]]
- 004c92a0 bytes a6d3fd97
+ 004c92b0 bytes a6d3fd97
- 004c92b0 ["INT_ADD", "register:40f0:8", ["const:4c92b0:8", "const:4:8"]]
- 004c92b0 ["CALL", null, ["callee:004aefd4:8"]]
+ 004c92c0 ["INT_ADD", "register:40f0:8", ["const:4c92c0:8", "const:4:8"]]
+ 004c92c0 ["CALL", null, ["callee:004aefd4:8"]]
- 004c92b0 bytes 4597ff97
+ 004c92c0 bytes 4597ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dfba7eaba73be9f7f2decd0aae6e30f"></a>

### [`004c9404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9404.md) → [`004c9414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md) _ZN5Botan4Pipe3popEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004aefc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004aefc4.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c94c0",
      "incomplete_value": false,
      "site": "004c94c8",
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
            "const:50a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c94b0",
      "incomplete_value": false,
      "site": "004c94b8",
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
            "const:622:8"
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
      "definition_site": "004c94fc",
      "incomplete_value": true,
      "site": "004c9508",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c94ec",
      "incomplete_value": true,
      "site": "004c94f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de8:8"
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
      "definition_site": "004c94f8",
      "incomplete_value": false,
      "site": "004c9508",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c94e8",
      "incomplete_value": false,
      "site": "004c94f8",
      "value": [
        "leaf",
        "const:535bc8:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c94c0",
      "PARAM",
      [
        "storage",
        "002a5622",
        null,
        "string"
      ]
    ],
    [
      "004c94f8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c94fc",
      "READ",
      [
        "storage",
        "00c9bde8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c94c0",
      "PARAM",
      [
        "storage",
        "002a550a",
        null,
        "string"
      ]
    ],
    [
      "004c94f8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c94fc",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c94b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9404.md#insn-004c94b8) · [`004c94c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9404.md#insn-004c94c8) · [`004c94e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9404.md#insn-004c94e8)
- 新版 [`004c94c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c94c8) · [`004c94d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c94d8) · [`004c94f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c94f8)

~~~diff
- 004c94b8 ["INT_ADD", "register:40f0:8", ["const:4c94b8:8", "const:4:8"]]
- 004c94b8 ["CALL", null, ["callee:0043e148:8"]]
+ 004c94c8 ["INT_ADD", "register:40f0:8", ["const:4c94c8:8", "const:4:8"]]
+ 004c94c8 ["CALL", null, ["callee:0043e148:8"]]
- 004c94b8 bytes 20d3fd97
+ 004c94c8 bytes 20d3fd97
- 004c94c8 ["INT_ADD", "register:40f0:8", ["const:4c94c8:8", "const:4:8"]]
- 004c94c8 ["CALL", null, ["callee:004aefd4:8"]]
+ 004c94d8 ["INT_ADD", "register:40f0:8", ["const:4c94d8:8", "const:4:8"]]
+ 004c94d8 ["CALL", null, ["callee:004aefd4:8"]]
- 004c94c8 bytes bf96ff97
+ 004c94d8 bytes bf96ff97
- 004c94e8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004c94f8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004c94e8 bytes 02373610
+ 004c94f8 bytes 02373610
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72f5f2d1177d3ddbdb41db3148ffd311"></a>

### [`004c95b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c95b0.md) → [`004c95c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c95c0.md) _ZN5BotanlsERNSt6__ndk113basic_ostreamIcNS0_11char_traitsIcEEEERNS_4PipeE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c9698",
      "incomplete_value": true,
      "site": "004c9698",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c9688",
      "incomplete_value": true,
      "site": "004c9688",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c96f8",
      "incomplete_value": true,
      "site": "004c9700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c96e8",
      "incomplete_value": true,
      "site": "004c96f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c96fc",
      "incomplete_value": true,
      "site": "004c9700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c96ec",
      "incomplete_value": true,
      "site": "004c96f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "004c9688",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004c96f8",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004c96f8",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c9688",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c96f8",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004c96f8",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c95b0.md#insn-004c9678) · [`004c9688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c95b0.md#insn-004c9688) · [`004c96e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c95b0.md#insn-004c96e0)
- 新版 [`004c9688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c95c0.md#insn-004c9688) · [`004c9698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c95c0.md#insn-004c9698) · [`004c96f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c95c0.md#insn-004c96f0)

~~~diff
- 004c9678 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c9678 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c9688 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c9688 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c9678 bytes 29ed43f9
+ 004c9688 bytes 293545f9
- 004c9688 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c9688 ["INT_ADD", "register:40f0:8", ["const:4c9688:8", "const:4:8"]]
- 004c9688 ["CALLIND", null, ["register:0:8"]]
+ 004c9698 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c9698 ["INT_ADD", "register:40f0:8", ["const:4c9698:8", "const:4:8"]]
+ 004c9698 ["CALLIND", null, ["register:0:8"]]
- 004c9688 bytes 20013fd6
+ 004c9698 bytes 20013fd6
- 004c96e0 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c96f0 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c96e0 bytes 823e00d0
+ 004c96f0 bytes 823e00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c214a2321ac1f9694425f0d5ab365015"></a>

### [`004c97c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c97c8.md) → [`004c97d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c97d8.md) _ZN5BotanrsERNSt6__ndk113basic_istreamIcNS0_11char_traitsIcEEEERNS_4PipeE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 13件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c9898",
      "incomplete_value": true,
      "site": "004c9898",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c9888",
      "incomplete_value": true,
      "site": "004c9888",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c98f8",
      "incomplete_value": true,
      "site": "004c9900",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c98e8",
      "incomplete_value": true,
      "site": "004c98f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "004c98fc",
      "incomplete_value": true,
      "site": "004c9900",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c98ec",
      "incomplete_value": true,
      "site": "004c98f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "004c9888",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004c98f8",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004c98f8",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c9888",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c98f8",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004c98f8",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c97c8.md#insn-004c9878) · [`004c9888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c97c8.md#insn-004c9888) · [`004c98e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c97c8.md#insn-004c98e0)
- 新版 [`004c9888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c97d8.md#insn-004c9888) · [`004c9898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c97d8.md#insn-004c9898) · [`004c98f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c97d8.md#insn-004c98f0)

~~~diff
- 004c9878 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:7d8:8"]]
- 004c9878 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c9888 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
+ 004c9888 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c9878 bytes 29ed43f9
+ 004c9888 bytes 293545f9
- 004c9888 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c9888 ["INT_ADD", "register:40f0:8", ["const:4c9888:8", "const:4:8"]]
- 004c9888 ["CALLIND", null, ["register:0:8"]]
+ 004c9898 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c9898 ["INT_ADD", "register:40f0:8", ["const:4c9898:8", "const:4:8"]]
+ 004c9898 ["CALLIND", null, ["register:0:8"]]
- 004c9888 bytes 20013fd6
+ 004c9898 bytes 20013fd6
- 004c98e0 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004c98f0 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c98e0 bytes 823e00d0
+ 004c98f0 bytes 823e00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-172523b3e6a3088577c329e4cee50ad6"></a>

### [`004c99c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c99c0.md) → [`004c99d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c99d0.md) _ZNK5Botan4Pipe14get_message_noERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004c9a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.37% / 新版 97.37%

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
      "definition_site": "004c9a5c",
      "incomplete_value": true,
      "site": "004c9a64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:240:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9a4c",
      "incomplete_value": true,
      "site": "004c9a54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb0:8"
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
      "definition_site": "004c9a58",
      "incomplete_value": false,
      "site": "004c9a64",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c9a48",
      "incomplete_value": false,
      "site": "004c9a54",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c9a58",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c9a5c",
      "READ",
      [
        "storage",
        "00c9bfb0",
        null,
        "pointer"
      ]
    ],
    [
      "004c9a5c",
      "PARAM",
      [
        "storage",
        "00c67c38",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c9a58",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c9a5c",
      "READ",
      [
        "storage",
        "00c9c240",
        null,
        "pointer"
      ]
    ],
    [
      "004c9a5c",
      "PARAM",
      [
        "storage",
        "00c67ec8",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c99c0.md#insn-004c9a54) · [`004c9a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c99c0.md#insn-004c9a2c) · [`004c9a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c99c0.md#insn-004c9a3c)
- 新版 [`004c9a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c99d0.md#insn-004c9a64) · [`004c9a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c99d0.md#insn-004c9a3c) · [`004c9a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c99d0.md#insn-004c9a4c)

~~~diff
- 004c9a54 ["INT_ADD", "register:40f0:8", ["const:4c9a54:8", "const:4:8"]]
- 004c9a54 ["CALL", null, ["callee:00c59240:8"]]
+ 004c9a64 ["INT_ADD", "register:40f0:8", ["const:4c9a64:8", "const:4:8"]]
+ 004c9a64 ["CALL", null, ["callee:00c59240:8"]]
- 004c9a54 bytes 573d1e94
+ 004c9a64 bytes f73d1e94
- 004c9a2c ["INT_ADD", "register:40f0:8", ["const:4c9a2c:8", "const:4:8"]]
- 004c9a2c ["CALL", null, ["callee:00c59220:8"]]
+ 004c9a3c ["INT_ADD", "register:40f0:8", ["const:4c9a3c:8", "const:4:8"]]
+ 004c9a3c ["CALL", null, ["callee:00c59220:8"]]
- 004c9a2c bytes 593d1e94
+ 004c9a3c bytes f93d1e94
- 004c9a3c ["INT_ADD", "register:40f0:8", ["const:4c9a3c:8", "const:4:8"]]
- 004c9a3c ["CALL", null, ["callee:004c9a7c:8"]]
+ 004c9a4c ["INT_ADD", "register:40f0:8", ["const:4c9a4c:8", "const:4:8"]]
+ 004c9a4c ["CALL", null, ["callee:004c9a7c:8"]]
- 004c9a3c bytes 0c000094
+ 004c9a4c bytes 0c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e85f87c902ba0c13c2ecd924a747238d"></a>

### [`004c9a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md) → [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) FUN_004c9a7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004c85f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c8/004c85f8.md) [`004c99c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c99c0.md) [`004c9ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ce0.md) [`004ca05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca05c.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59010.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md)
- 新版 呼出元 4件 [`004c8608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md) [`004c99d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c99d0.md) [`004c9cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9cf0.md) [`004ca06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca06c.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.73% / 新版 97.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c9b44",
      "incomplete_value": true,
      "site": "004c9b48",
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
      "definition_site": "004c9b34",
      "incomplete_value": true,
      "site": "004c9b38",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c9b78",
      "incomplete_value": true,
      "site": "004c9b7c",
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
      "definition_site": "004c9b68",
      "incomplete_value": true,
      "site": "004c9b6c",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c9ab8",
      "incomplete_value": false,
      "site": "004c9ac0",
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
            "const:48f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9aa8",
      "incomplete_value": false,
      "site": "004c9ab0",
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
            "const:532:8"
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
      "004c9ab8",
      "PARAM",
      [
        "storage",
        "002bb532",
        null,
        "string"
      ]
    ],
    [
      "004c9b28",
      "PARAM",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "004c9b3c",
      "READ",
      [
        "storage",
        "00c9be00",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c9ab8",
      "PARAM",
      [
        "storage",
        "002bb48f",
        null,
        "string"
      ]
    ],
    [
      "004c9b28",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004c9b3c",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md#insn-004c9aa0) · [`004c9ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md#insn-004c9ab0) · [`004c9b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md#insn-004c9b24)
- 新版 [`004c9ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md#insn-004c9ab0) · [`004c9ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md#insn-004c9ac0) · [`004c9b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md#insn-004c9b34)

~~~diff
- 004c9aa0 ["INT_ADD", "register:40f0:8", ["const:4c9aa0:8", "const:4:8"]]
- 004c9aa0 ["CALL", null, ["callee:00c593e0:8"]]
+ 004c9ab0 ["INT_ADD", "register:40f0:8", ["const:4c9ab0:8", "const:4:8"]]
+ 004c9ab0 ["CALL", null, ["callee:00c593e0:8"]]
- 004c9aa0 bytes ac3d1e94
+ 004c9ab0 bytes 4c3e1e94
- 004c9ab0 ["INT_ADD", "register:40f0:8", ["const:4c9ab0:8", "const:4:8"]]
- 004c9ab0 ["CALL", null, ["callee:00c592a0:8"]]
+ 004c9ac0 ["INT_ADD", "register:40f0:8", ["const:4c9ac0:8", "const:4:8"]]
+ 004c9ac0 ["CALL", null, ["callee:00c592a0:8"]]
- 004c9ab0 bytes 583d1e94
+ 004c9ac0 bytes f83d1e94
- 004c9b24 ["INT_ADD", "register:40f0:8", ["const:4c9b24:8", "const:4:8"]]
- 004c9b24 ["CALL", null, ["callee:00c59ab0:8"]]
+ 004c9b34 ["INT_ADD", "register:40f0:8", ["const:4c9b34:8", "const:4:8"]]
+ 004c9b34 ["CALL", null, ["callee:00c59ab0:8"]]
- 004c9b24 bytes 3f3f1e94
+ 004c9b34 bytes df3f1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-120da6eee2ac78482a8a3497ed67b3b7"></a>

### [`004c9ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ce0.md) → [`004c9cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9cf0.md) _ZN5Botan4Pipe4readEPhmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a160.md) · 呼出先 6件 [`004c9a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3f0.md) · 呼出先 6件 [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.55% / 新版 98.55%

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
      "definition_site": "004c9df4",
      "incomplete_value": true,
      "site": "004c9dfc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:240:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9de4",
      "incomplete_value": true,
      "site": "004c9dec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb0:8"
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
      "definition_site": "004c9df0",
      "incomplete_value": false,
      "site": "004c9dfc",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004c9de0",
      "incomplete_value": false,
      "site": "004c9dec",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004c9df0",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004c9df4",
      "READ",
      [
        "storage",
        "00c9bfb0",
        null,
        "pointer"
      ]
    ],
    [
      "004c9df4",
      "PARAM",
      [
        "storage",
        "00c67c38",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c9df0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c9df4",
      "READ",
      [
        "storage",
        "00c9c240",
        null,
        "pointer"
      ]
    ],
    [
      "004c9df4",
      "PARAM",
      [
        "storage",
        "00c67ec8",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ce0.md#insn-004c9dec) · [`004c9d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ce0.md#insn-004c9d84) · [`004c9db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ce0.md#insn-004c9db4)
- 新版 [`004c9dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9cf0.md#insn-004c9dfc) · [`004c9d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9cf0.md#insn-004c9d94) · [`004c9dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9cf0.md#insn-004c9dc4)

~~~diff
- 004c9dec ["INT_ADD", "register:40f0:8", ["const:4c9dec:8", "const:4:8"]]
- 004c9dec ["CALL", null, ["callee:00c59240:8"]]
+ 004c9dfc ["INT_ADD", "register:40f0:8", ["const:4c9dfc:8", "const:4:8"]]
+ 004c9dfc ["CALL", null, ["callee:00c59240:8"]]
- 004c9dec bytes 713c1e94
+ 004c9dfc bytes 113d1e94
- 004c9d84 ["INT_ADD", "register:40f0:8", ["const:4c9d84:8", "const:4:8"]]
- 004c9d84 ["CALL", null, ["callee:00c5a320:8"]]
+ 004c9d94 ["INT_ADD", "register:40f0:8", ["const:4c9d94:8", "const:4:8"]]
+ 004c9d94 ["CALL", null, ["callee:00c5a320:8"]]
- 004c9d84 bytes c3401e94
+ 004c9d94 bytes 63411e94
- 004c9db4 ["INT_ADD", "register:40f0:8", ["const:4c9db4:8", "const:4:8"]]
- 004c9db4 ["CALL", null, ["callee:00c59220:8"]]
+ 004c9dc4 ["INT_ADD", "register:40f0:8", ["const:4c9dc4:8", "const:4:8"]]
+ 004c9dc4 ["CALL", null, ["callee:00c59220:8"]]
- 004c9db4 bytes 773c1e94
+ 004c9dc4 bytes 173d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90a6c4cdd726111353913fdd52e002dd"></a>

### [`004c9ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ed4.md) → [`004c9ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ee4.md) _ZN5Botan4Pipe18read_all_as_stringEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 12件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.47% / 新版 97.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c9fb4",
      "incomplete_value": true,
      "site": "004c9fb4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
      "definition_site": "004c9fa4",
      "incomplete_value": true,
      "site": "004c9fa4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c68000:8"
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca010",
      "incomplete_value": true,
      "site": "004ca018",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca000",
      "incomplete_value": true,
      "site": "004ca008",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "004ca014",
      "incomplete_value": true,
      "site": "004ca018",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca004",
      "incomplete_value": true,
      "site": "004ca008",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "004c9fa0",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004ca010",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004ca010",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c9fa0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ca010",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004ca010",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c9fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ed4.md#insn-004c9fa4) · [`004c9ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ed4.md#insn-004c9ff8) · [`004ca008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9ed4.md#insn-004ca008)
- 新版 [`004c9fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ee4.md#insn-004c9fb4) · [`004ca008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ee4.md#insn-004ca008) · [`004ca018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ee4.md#insn-004ca018)

~~~diff
- 004c9fa4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c9fa4 ["INT_ADD", "register:40f0:8", ["const:4c9fa4:8", "const:4:8"]]
- 004c9fa4 ["CALLIND", null, ["register:0:8"]]
+ 004c9fb4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c9fb4 ["INT_ADD", "register:40f0:8", ["const:4c9fb4:8", "const:4:8"]]
+ 004c9fb4 ["CALLIND", null, ["register:0:8"]]
- 004c9fa4 bytes 20013fd6
+ 004c9fb4 bytes 20013fd6
- 004c9ff8 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004ca008 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004c9ff8 bytes 823e00d0
+ 004ca008 bytes 823e00d0
- 004ca008 ["INT_ADD", "register:40f0:8", ["const:4ca008:8", "const:4:8"]]
- 004ca008 ["CALL", null, ["callee:00c59240:8"]]
+ 004ca018 ["INT_ADD", "register:40f0:8", ["const:4ca018:8", "const:4:8"]]
+ 004ca018 ["CALL", null, ["callee:00c59240:8"]]
- 004ca008 bytes ea3b1e94
+ 004ca018 bytes 8a3c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14bf35cc7107ca84a7b05f7514c1ce9f"></a>

### [`004ca05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca05c.md) → [`004ca06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca06c.md) _ZNK5Botan4Pipe4peekEPhmmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a180.md) · 呼出先 6件 [`004c9a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c9/004c9a6c.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a410.md) · 呼出先 6件 [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.67% / 新版 98.67%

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
      "definition_site": "004ca188",
      "incomplete_value": true,
      "site": "004ca190",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:240:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca178",
      "incomplete_value": true,
      "site": "004ca180",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:fb0:8"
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
      "definition_site": "004ca184",
      "incomplete_value": false,
      "site": "004ca190",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004ca174",
      "incomplete_value": false,
      "site": "004ca180",
      "value": [
        "leaf",
        "const:535bc8:8"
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
      "004ca184",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004ca188",
      "READ",
      [
        "storage",
        "00c9bfb0",
        null,
        "pointer"
      ]
    ],
    [
      "004ca188",
      "PARAM",
      [
        "storage",
        "00c67c38",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004ca184",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ca188",
      "READ",
      [
        "storage",
        "00c9c240",
        null,
        "pointer"
      ]
    ],
    [
      "004ca188",
      "PARAM",
      [
        "storage",
        "00c67ec8",
        "_ZTIN5Botan4Pipe22Invalid_Message_NumberE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca05c.md#insn-004ca180) · [`004ca144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca05c.md#insn-004ca144) · [`004ca154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca05c.md#insn-004ca154)
- 新版 [`004ca190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca06c.md#insn-004ca190) · [`004ca154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca06c.md#insn-004ca154) · [`004ca164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca06c.md#insn-004ca164)

~~~diff
- 004ca180 ["INT_ADD", "register:40f0:8", ["const:4ca180:8", "const:4:8"]]
- 004ca180 ["CALL", null, ["callee:00c59240:8"]]
+ 004ca190 ["INT_ADD", "register:40f0:8", ["const:4ca190:8", "const:4:8"]]
+ 004ca190 ["CALL", null, ["callee:00c59240:8"]]
- 004ca180 bytes 8c3b1e94
+ 004ca190 bytes 2c3c1e94
- 004ca144 ["INT_ADD", "register:40f0:8", ["const:4ca144:8", "const:4:8"]]
- 004ca144 ["CALL", null, ["callee:00c59220:8"]]
+ 004ca154 ["INT_ADD", "register:40f0:8", ["const:4ca154:8", "const:4:8"]]
+ 004ca154 ["CALL", null, ["callee:00c59220:8"]]
- 004ca144 bytes 933b1e94
+ 004ca154 bytes 333c1e94
- 004ca154 ["INT_ADD", "register:40f0:8", ["const:4ca154:8", "const:4:8"]]
- 004ca154 ["CALL", null, ["callee:004c9a7c:8"]]
+ 004ca164 ["INT_ADD", "register:40f0:8", ["const:4ca164:8", "const:4:8"]]
+ 004ca164 ["CALL", null, ["callee:004c9a7c:8"]]
- 004ca154 bytes 46feff97
+ 004ca164 bytes 46feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14f8cb960dcfebe0fab637f4eaed919c"></a>

### [`004ca1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca1e0.md) → [`004ca1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca1f0.md) _ZNK5Botan4Pipe14get_bytes_readEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca250",
      "incomplete_value": false,
      "site": "004ca270",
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
            "const:2ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca240",
      "incomplete_value": false,
      "site": "004ca260",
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
            "const:40c:8"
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
      "definition_site": "004ca258",
      "incomplete_value": false,
      "site": "004ca270",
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
            "const:387:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca248",
      "incomplete_value": false,
      "site": "004ca260",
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
            "const:42a:8"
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
      "definition_site": "004ca260",
      "incomplete_value": false,
      "site": "004ca270",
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
            "const:c32:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca250",
      "incomplete_value": false,
      "site": "004ca260",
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
            "const:cbd:8"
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
      "004ca250",
      "PARAM",
      [
        "storage",
        "002b740c",
        null,
        "string"
      ]
    ],
    [
      "004ca258",
      "PARAM",
      [
        "storage",
        "002bb42a",
        null,
        "string"
      ]
    ],
    [
      "004ca260",
      "PARAM",
      [
        "storage",
        "002a9cbd",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004ca250",
      "PARAM",
      [
        "storage",
        "002b72ed",
        null,
        "string"
      ]
    ],
    [
      "004ca258",
      "PARAM",
      [
        "storage",
        "002bb387",
        null,
        "string"
      ]
    ],
    [
      "004ca260",
      "PARAM",
      [
        "storage",
        "002a9c32",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca1e0.md#insn-004ca250) · [`004ca260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca1e0.md#insn-004ca260) · [`004ca240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca1e0.md#insn-004ca240)
- 新版 [`004ca260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca1f0.md#insn-004ca260) · [`004ca270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca1f0.md#insn-004ca270) · [`004ca250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca1f0.md#insn-004ca250)

~~~diff
- 004ca250 ["COPY", "tmp:0:8", ["const:cbd:8"]]
- 004ca250 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004ca250 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004ca250 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004ca260 ["COPY", "tmp:0:8", ["const:c32:8"]]
+ 004ca260 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004ca260 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004ca260 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004ca250 bytes 42f43291
+ 004ca260 bytes 42c83091
- 004ca260 ["INT_ADD", "register:40f0:8", ["const:4ca260:8", "const:4:8"]]
- 004ca260 ["CALL", null, ["callee:00c59980:8"]]
+ 004ca270 ["INT_ADD", "register:40f0:8", ["const:4ca270:8", "const:4:8"]]
+ 004ca270 ["CALL", null, ["callee:00c59980:8"]]
- 004ca260 bytes 243d1e94
+ 004ca270 bytes c43d1e94
- 004ca240 ["COPY", "tmp:0:8", ["const:40c:8"]]
- 004ca240 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004ca240 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004ca240 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004ca250 ["COPY", "tmp:0:8", ["const:2ed:8"]]
+ 004ca250 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004ca250 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004ca250 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004ca240 bytes 00301091
+ 004ca250 bytes 00b40b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9cb8acf9a40a7129bedf9dd2da58a86"></a>

### [`004ca264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca264.md) → [`004ca274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca274.md) _ZNK5Botan4Pipe14get_bytes_readEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca2d4",
      "incomplete_value": false,
      "site": "004ca2f4",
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
            "const:2ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca2c4",
      "incomplete_value": false,
      "site": "004ca2e4",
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
            "const:40c:8"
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
      "definition_site": "004ca2dc",
      "incomplete_value": false,
      "site": "004ca2f4",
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
            "const:387:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca2cc",
      "incomplete_value": false,
      "site": "004ca2e4",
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
            "const:42a:8"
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
      "definition_site": "004ca2e4",
      "incomplete_value": false,
      "site": "004ca2f4",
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
            "const:c32:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca2d4",
      "incomplete_value": false,
      "site": "004ca2e4",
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
            "const:cbd:8"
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
      "004ca2d4",
      "PARAM",
      [
        "storage",
        "002b740c",
        null,
        "string"
      ]
    ],
    [
      "004ca2dc",
      "PARAM",
      [
        "storage",
        "002bb42a",
        null,
        "string"
      ]
    ],
    [
      "004ca2e4",
      "PARAM",
      [
        "storage",
        "002a9cbd",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004ca2d4",
      "PARAM",
      [
        "storage",
        "002b72ed",
        null,
        "string"
      ]
    ],
    [
      "004ca2dc",
      "PARAM",
      [
        "storage",
        "002bb387",
        null,
        "string"
      ]
    ],
    [
      "004ca2e4",
      "PARAM",
      [
        "storage",
        "002a9c32",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca264.md#insn-004ca2d4) · [`004ca2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca264.md#insn-004ca2e4) · [`004ca2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca264.md#insn-004ca2c4)
- 新版 [`004ca2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca274.md#insn-004ca2e4) · [`004ca2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca274.md#insn-004ca2f4) · [`004ca2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca274.md#insn-004ca2d4)

~~~diff
- 004ca2d4 ["COPY", "tmp:0:8", ["const:cbd:8"]]
- 004ca2d4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004ca2d4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004ca2d4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004ca2e4 ["COPY", "tmp:0:8", ["const:c32:8"]]
+ 004ca2e4 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004ca2e4 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004ca2e4 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004ca2d4 bytes 42f43291
+ 004ca2e4 bytes 42c83091
- 004ca2e4 ["INT_ADD", "register:40f0:8", ["const:4ca2e4:8", "const:4:8"]]
- 004ca2e4 ["CALL", null, ["callee:00c59980:8"]]
+ 004ca2f4 ["INT_ADD", "register:40f0:8", ["const:4ca2f4:8", "const:4:8"]]
+ 004ca2f4 ["CALL", null, ["callee:00c59980:8"]]
- 004ca2e4 bytes 033d1e94
+ 004ca2f4 bytes a33d1e94
- 004ca2c4 ["COPY", "tmp:0:8", ["const:40c:8"]]
- 004ca2c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004ca2c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004ca2c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004ca2d4 ["COPY", "tmp:0:8", ["const:2ed:8"]]
+ 004ca2d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004ca2d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004ca2d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004ca2c4 bytes 00301091
+ 004ca2d4 bytes 00b40b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7cd65c789d166c74b8f6c033e3823ea2"></a>

### [`004ca344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca344.md) → [`004ca354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca354.md) _ZN5Botan11SecureQueueC1Ev

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a150.md) · 呼出先 8件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 1件 [`00c5a3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3e0.md) · 呼出先 8件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.06% / 新版 93.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ca384",
      "incomplete_value": true,
      "site": "004ca38c",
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
      "definition_site": "004ca374",
      "incomplete_value": true,
      "site": "004ca37c",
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
      "definition_site": "004ca3b8",
      "incomplete_value": true,
      "site": "004ca3c0",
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
      "definition_site": "004ca3a8",
      "incomplete_value": true,
      "site": "004ca3b0",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ca3c8",
      "incomplete_value": true,
      "site": "004ca3c8",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca3b8",
      "incomplete_value": true,
      "site": "004ca3b8",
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
            "const:88:8"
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
      "004ca374",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004ca38c",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004ca3ac",
      "READ",
      [
        "storage",
        "00c9bfa8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca374",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004ca38c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004ca3ac",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca344.md#insn-004ca44c) · [`004ca45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca344.md#insn-004ca45c) · [`004ca358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca344.md#insn-004ca358)
- 新版 [`004ca45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca354.md#insn-004ca45c) · [`004ca46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca354.md#insn-004ca46c) · [`004ca368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca354.md#insn-004ca368)

~~~diff
- 004ca44c ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004ca45c ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004ca44c bytes 823e00b0
+ 004ca45c bytes 823e00d0
- 004ca45c ["INT_ADD", "register:40f0:8", ["const:4ca45c:8", "const:4:8"]]
- 004ca45c ["CALL", null, ["callee:00c59240:8"]]
+ 004ca46c ["INT_ADD", "register:40f0:8", ["const:4ca46c:8", "const:4:8"]]
+ 004ca46c ["CALL", null, ["callee:00c59240:8"]]
- 004ca45c bytes d53a1e94
+ 004ca46c bytes 753b1e94
- 004ca358 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004ca368 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004ca358 bytes 883e00b0
+ 004ca368 bytes 883e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1b1549101cc2a9885d07cec55455029"></a>

### [`004ca4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca4c4.md) → [`004ca4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca4d4.md) _ZN5Botan11SecureQueueC2ERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ca514",
      "incomplete_value": true,
      "site": "004ca51c",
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
      "definition_site": "004ca504",
      "incomplete_value": true,
      "site": "004ca50c",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ca544",
      "incomplete_value": true,
      "site": "004ca54c",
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
      "definition_site": "004ca534",
      "incomplete_value": true,
      "site": "004ca53c",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ca554",
      "incomplete_value": true,
      "site": "004ca554",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca544",
      "incomplete_value": true,
      "site": "004ca544",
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
            "const:88:8"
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
      "004ca508",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004ca51c",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004ca538",
      "READ",
      [
        "storage",
        "00c9bfa8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca508",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004ca51c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004ca538",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca4c4.md#insn-004ca600) · [`004ca610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca4c4.md#insn-004ca610) · [`004ca4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca4c4.md#insn-004ca4f4)
- 新版 [`004ca610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca4d4.md#insn-004ca610) · [`004ca620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca4d4.md#insn-004ca620) · [`004ca504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca4d4.md#insn-004ca504)

~~~diff
- 004ca600 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004ca610 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004ca600 bytes 823e00b0
+ 004ca610 bytes 823e00d0
- 004ca610 ["INT_ADD", "register:40f0:8", ["const:4ca610:8", "const:4:8"]]
- 004ca610 ["CALL", null, ["callee:00c59240:8"]]
+ 004ca620 ["INT_ADD", "register:40f0:8", ["const:4ca620:8", "const:4:8"]]
+ 004ca620 ["CALL", null, ["callee:00c59240:8"]]
- 004ca610 bytes 683a1e94
+ 004ca620 bytes 083b1e94
- 004ca4f4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004ca504 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004ca4f4 bytes 883e00b0
+ 004ca504 bytes 883e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c3c05c767d7c2701e52aecf0700f566"></a>

### [`004ca67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca67c.md) → [`004ca68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca68c.md) _ZN5Botan11SecureQueue5writeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a190.md) · 呼出先 8件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`00c5a420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a420.md) · 呼出先 8件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca804",
      "incomplete_value": true,
      "site": "004ca80c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca7f4",
      "incomplete_value": true,
      "site": "004ca7fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "004ca808",
      "incomplete_value": true,
      "site": "004ca80c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca7f8",
      "incomplete_value": true,
      "site": "004ca7fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "definition_site": "004ca83c",
      "incomplete_value": true,
      "site": "004ca844",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca82c",
      "incomplete_value": true,
      "site": "004ca834",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "004ca804",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004ca804",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004ca808",
      "READ",
      [
        "storage",
        "00c9be90",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca804",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004ca804",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004ca808",
      "READ",
      [
        "storage",
        "00c9c120",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca67c.md#insn-004ca7ec) · [`004ca7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca67c.md#insn-004ca7fc) · [`004ca824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca67c.md#insn-004ca824)
- 新版 [`004ca7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca68c.md#insn-004ca7fc) · [`004ca80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca68c.md#insn-004ca80c) · [`004ca834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca68c.md#insn-004ca834)

~~~diff
- 004ca7ec ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004ca7fc ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004ca7ec bytes 823e00b0
+ 004ca7fc bytes 823e00d0
- 004ca7fc ["INT_ADD", "register:40f0:8", ["const:4ca7fc:8", "const:4:8"]]
- 004ca7fc ["CALL", null, ["callee:00c59240:8"]]
+ 004ca80c ["INT_ADD", "register:40f0:8", ["const:4ca80c:8", "const:4:8"]]
+ 004ca80c ["CALL", null, ["callee:00c59240:8"]]
- 004ca7fc bytes ed391e94
+ 004ca80c bytes 8d3a1e94
- 004ca824 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004ca834 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004ca824 bytes 823e00b0
+ 004ca834 bytes 823e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39adf568afdfa32dbaecad927c14cb7f"></a>

### [`004ca86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca86c.md) → [`004ca87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca87c.md) _ZN5Botan11SecureQueue7destroyEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`0112b058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)

変更の種類 call_target, constant, operands_and_dependencies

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
      "definition_site": "004ca8dc",
      "incomplete_value": true,
      "site": "004ca8dc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca8cc",
      "incomplete_value": true,
      "site": "004ca8cc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "004ca8cc",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca8cc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca86c.md#insn-004ca8bc) · [`004ca8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca86c.md#insn-004ca8cc) · [`004ca898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca86c.md#insn-004ca898)
- 新版 [`004ca8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca87c.md#insn-004ca8cc) · [`004ca8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca87c.md#insn-004ca8dc) · [`004ca8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca87c.md#insn-004ca8a8)

~~~diff
- 004ca8bc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:7d8:8"]]
- 004ca8bc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ca8cc ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:a68:8"]]
+ 004ca8cc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ca8bc bytes c9ee43f9
+ 004ca8cc bytes c93645f9
- 004ca8cc ["COPY", "register:0:8", ["register:4048:8"]]
- 004ca8cc ["INT_ADD", "register:40f0:8", ["const:4ca8cc:8", "const:4:8"]]
- 004ca8cc ["CALLIND", null, ["register:0:8"]]
+ 004ca8dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ca8dc ["INT_ADD", "register:40f0:8", ["const:4ca8dc:8", "const:4:8"]]
+ 004ca8dc ["CALLIND", null, ["register:0:8"]]
- 004ca8cc bytes 20013fd6
+ 004ca8dc bytes 20013fd6
- 004ca898 ["INT_ADD", "register:40f0:8", ["const:4ca898:8", "const:4:8"]]
- 004ca898 ["CALL", null, ["callee:00c591e0:8"]]
+ 004ca8a8 ["INT_ADD", "register:40f0:8", ["const:4ca8a8:8", "const:4:8"]]
+ 004ca8a8 ["CALL", null, ["callee:00c591e0:8"]]
- 004ca898 bytes ae391e94
+ 004ca8a8 bytes 4e3a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31328330a793241201b4a77c36700f27"></a>

### [`004ca8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca8f8.md) → [`004ca908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca908.md) _ZN5Botan11SecureQueueaSERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ca98c",
      "incomplete_value": true,
      "site": "004ca98c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ca97c",
      "incomplete_value": true,
      "site": "004ca97c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:7d8:8"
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
      "definition_site": "004caa70",
      "incomplete_value": true,
      "site": "004caa78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004caa60",
      "incomplete_value": true,
      "site": "004caa68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004caa74",
      "incomplete_value": true,
      "site": "004caa78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004caa64",
      "incomplete_value": true,
      "site": "004caa68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "004ca97c",
      "READ",
      [
        "storage",
        "00c687d8",
        null,
        "pointer"
      ]
    ],
    [
      "004caa70",
      "READ",
      [
        "storage",
        "00c9be88",
        null,
        "pointer"
      ]
    ],
    [
      "004caa70",
      "PARAM",
      [
        "storage",
        "00c97738",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004ca97c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004caa70",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004caa70",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ca96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca8f8.md#insn-004ca96c) · [`004ca97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca8f8.md#insn-004ca97c) · [`004caa58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004ca8f8.md#insn-004caa58)
- 新版 [`004ca97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca908.md#insn-004ca97c) · [`004ca98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca908.md#insn-004ca98c) · [`004caa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca908.md#insn-004caa68)

~~~diff
- 004ca96c ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:7d8:8"]]
- 004ca96c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ca97c ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:a68:8"]]
+ 004ca97c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ca96c bytes 29ef43f9
+ 004ca97c bytes 293745f9
- 004ca97c ["COPY", "register:0:8", ["register:4048:8"]]
- 004ca97c ["INT_ADD", "register:40f0:8", ["const:4ca97c:8", "const:4:8"]]
- 004ca97c ["CALLIND", null, ["register:0:8"]]
+ 004ca98c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ca98c ["INT_ADD", "register:40f0:8", ["const:4ca98c:8", "const:4:8"]]
+ 004ca98c ["CALLIND", null, ["register:0:8"]]
- 004ca97c bytes 20013fd6
+ 004ca98c bytes 20013fd6
- 004caa58 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004caa68 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004caa58 bytes 823e00b0
+ 004caa68 bytes 823e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78506d3c1ebe693ca2231c345b8d930c"></a>

### [`004cab54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cab54.md) → [`004cab64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cab64.md) _ZN5Botan13Threaded_ForkC2EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a430.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.14% / 新版 90.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cabac",
      "incomplete_value": true,
      "site": "004cabb4",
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
      "definition_site": "004cab9c",
      "incomplete_value": true,
      "site": "004caba4",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cabec",
      "incomplete_value": true,
      "site": "004cabf4",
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
      "definition_site": "004cabdc",
      "incomplete_value": true,
      "site": "004cabe4",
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
      "004cab90",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004cabb4",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cabdc",
      "READ",
      [
        "storage",
        "00c9bfc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cab90",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004cabb4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cabdc",
      "READ",
      [
        "storage",
        "00c9c250",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cab74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cab54.md#insn-004cab74) · [`004cab80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cab54.md#insn-004cab80) · [`004caba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cab54.md#insn-004caba0)
- 新版 [`004cab84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cab64.md#insn-004cab84) · [`004cab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cab64.md#insn-004cab90)

~~~diff
- 004cab74 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004cab84 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004cab74 bytes 893e00b0
+ 004cab84 bytes 893e00d0
- 004cab80 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f10:8"]]
- 004cab80 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004cab90 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
+ 004cab90 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004cab80 bytes 298947f9
+ 004cab90 bytes 29d140f9
- 004caba0 ["COPY", "register:40c0:8", ["register:4000:8"]]
- 004caba0 bytes f80300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bd4eed70b36c91073e633697d6eb80b"></a>

### [`004cafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cafe0.md) → [`004caff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caff0.md) _ZN5Botan13Threaded_ForkC2EPPNS_6FilterEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00543fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fbc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a430.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.68% / 新版 88.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cb01c",
      "incomplete_value": true,
      "site": "004cb020",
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
      "definition_site": "004cb00c",
      "incomplete_value": true,
      "site": "004cb010",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cb058",
      "incomplete_value": true,
      "site": "004cb060",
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
      "definition_site": "004cb048",
      "incomplete_value": true,
      "site": "004cb050",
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
      "004cb00c",
      "READ",
      [
        "storage",
        "00c9bf10",
        null,
        "pointer"
      ]
    ],
    [
      "004cb020",
      "DATA",
      [
        "storage",
        "00c67a78",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cb048",
      "READ",
      [
        "storage",
        "00c9bfc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cb00c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004cb020",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cb048",
      "READ",
      [
        "storage",
        "00c9c250",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004caff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cafe0.md#insn-004caff0) · [`004caffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cafe0.md#insn-004caffc) · [`004cb028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cafe0.md#insn-004cb028)
- 新版 [`004cb000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caff0.md#insn-004cb000) · [`004cb00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caff0.md#insn-004cb00c) · [`004cb038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caff0.md#insn-004cb038)

~~~diff
- 004caff0 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004cb000 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004caff0 bytes 883e00b0
+ 004cb000 bytes 883e00b0
- 004caffc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f10:8"]]
- 004caffc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004cb00c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
+ 004cb00c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004caffc bytes 088947f9
+ 004cb00c bytes 08d140f9
- 004cb028 ["INT_ADD", "register:40f0:8", ["const:4cb028:8", "const:4:8"]]
- 004cb028 ["CALL", null, ["callee:00543fcc:8"]]
+ 004cb038 ["INT_ADD", "register:40f0:8", ["const:4cb038:8", "const:4:8"]]
+ 004cb038 ["CALL", null, ["callee:00543fcc:8"]]
- 004cb028 bytes e5e30194
+ 004cb038 bytes e5e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd63f2e9e57bbba561f7e1466348e4aa"></a>

### [`004cb2d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb2d8.md) → [`004cb2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2e8.md) _ZNK5Botan13Threaded_Fork4nameEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "004cb304",
      "incomplete_value": true,
      "site": "004cb304",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:73b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cb2f4",
      "incomplete_value": true,
      "site": "004cb2f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7c6:8"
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
      "definition_site": "004cb308",
      "incomplete_value": true,
      "site": "004cb308",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004cb2f8",
      "incomplete_value": true,
      "site": "004cb2f8",
      "value": [
        "LOAD",
        "8",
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
      "004cb2f4",
      "READ",
      [
        "storage",
        "002ac7c6",
        null,
        "string"
      ]
    ],
    [
      "004cb2fc",
      "READ",
      [
        "storage",
        "002ac7cb",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004cb2f4",
      "READ",
      [
        "storage",
        "002ac73b",
        null,
        "string"
      ]
    ],
    [
      "004cb2fc",
      "READ",
      [
        "storage",
        "002ac740",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cb2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb2d8.md#insn-004cb2e0)
- 新版 [`004cb2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2e8.md#insn-004cb2f0)

~~~diff
- 004cb2e0 ["COPY", "tmp:0:8", ["const:7c6:8"]]
- 004cb2e0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004cb2e0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004cb2e0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004cb2f0 ["COPY", "tmp:0:8", ["const:73b:8"]]
+ 004cb2f0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004cb2f0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004cb2f0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004cb2e0 bytes 4a191f91
+ 004cb2f0 bytes 4aed1c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5635f6941fe0136a3e7cb33dc96c696"></a>

### [`004cb564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb564.md) → [`004cb574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb574.md) FUN_004cb574

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004cacd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ca/004cacd0.md) · 呼出先 6件 [`00544d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00544/00544d24.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591a0.md) [`00c591b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 6件 [`00544d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d34.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) [`00c59440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59440.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.83% / 新版 97.83%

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
      "definition_site": "004cb5d4",
      "incomplete_value": false,
      "site": "004cb5e0",
      "value": [
        "leaf",
        "const:544d34:8"
      ]
    },
    "old": {
      "definition_site": "004cb5c4",
      "incomplete_value": false,
      "site": "004cb5d0",
      "value": [
        "leaf",
        "const:544d24:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cb620",
      "incomplete_value": false,
      "site": "004cb624",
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
            "const:f1a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cb610",
      "incomplete_value": false,
      "site": "004cb614",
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
            "const:fa5:8"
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
      "004cb5d4",
      "PARAM",
      [
        "storage",
        "00544d24",
        null,
        null
      ]
    ],
    [
      "004cb620",
      "PARAM",
      [
        "storage",
        "002a3fa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004cb5d4",
      "PARAM",
      [
        "storage",
        "00544d34",
        null,
        null
      ]
    ],
    [
      "004cb620",
      "PARAM",
      [
        "storage",
        "002a3f1a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cb5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb564.md#insn-004cb5d0) · [`004cb614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb564.md#insn-004cb614) · [`004cb590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cb564.md#insn-004cb590)
- 新版 [`004cb5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb574.md#insn-004cb5e0) · [`004cb624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb574.md#insn-004cb624) · [`004cb5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb574.md#insn-004cb5a0)

~~~diff
- 004cb5d0 ["INT_ADD", "register:40f0:8", ["const:4cb5d0:8", "const:4:8"]]
- 004cb5d0 ["CALL", null, ["callee:00c59440:8"]]
+ 004cb5e0 ["INT_ADD", "register:40f0:8", ["const:4cb5e0:8", "const:4:8"]]
+ 004cb5e0 ["CALL", null, ["callee:00c59440:8"]]
- 004cb5d0 bytes f8361e94
+ 004cb5e0 bytes 98371e94
- 004cb614 ["INT_ADD", "register:40f0:8", ["const:4cb614:8", "const:4:8"]]
- 004cb614 ["CALL", null, ["callee:00c59450:8"]]
+ 004cb624 ["INT_ADD", "register:40f0:8", ["const:4cb624:8", "const:4:8"]]
+ 004cb624 ["CALL", null, ["callee:00c59450:8"]]
- 004cb614 bytes eb361e94
+ 004cb624 bytes 8b371e94
- 004cb590 ["INT_ADD", "register:40f0:8", ["const:4cb590:8", "const:4:8"]]
- 004cb590 ["CALL", null, ["callee:00c591c0:8"]]
+ 004cb5a0 ["INT_ADD", "register:40f0:8", ["const:4cb5a0:8", "const:4:8"]]
+ 004cb5a0 ["CALL", null, ["callee:00c591c0:8"]]
- 004cb590 bytes 68361e94
+ 004cb5a0 bytes 08371e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3ce515720a6c8d723368cd88d0c9883"></a>

### [`004cba8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md) → [`004cba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) FUN_004cba9c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) [`00530dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530dcc.md) · 呼出先 6件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c59ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ad0.md)
- 新版 呼出元 2件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) [`00530ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md) · 呼出先 6件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.63% / 新版 92.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cbac8",
      "incomplete_value": true,
      "site": "004cbad0",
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
      "definition_site": "004cbab8",
      "incomplete_value": true,
      "site": "004cbac0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cbb30",
      "incomplete_value": true,
      "site": "004cbb30",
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
      "definition_site": "004cbb20",
      "incomplete_value": true,
      "site": "004cbb20",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cbbcc",
      "incomplete_value": true,
      "site": "004cbbd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004cbbbc",
      "incomplete_value": true,
      "site": "004cbbc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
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
      "004cbabc",
      "READ",
      [
        "storage",
        "00c9bfd8",
        null,
        "pointer"
      ]
    ],
    [
      "004cbad0",
      "DATA",
      [
        "storage",
        "00c67d78",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbb1c",
      "READ",
      [
        "storage",
        "00c9bfe0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004cbabc",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004cbad0",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004cbb1c",
      "READ",
      [
        "storage",
        "00c9c270",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004cbbb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md#insn-004cbbb4) · [`004cbbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md#insn-004cbbc4) · [`004cbbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md#insn-004cbbf0)
- 新版 [`004cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md#insn-004cbbc4) · [`004cbbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md#insn-004cbbd4) · [`004cbc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md#insn-004cbc00)

~~~diff
- 004cbbb4 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbbc4 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbbb4 bytes 823e0090
+ 004cbbc4 bytes 823e00b0
- 004cbbc4 ["INT_ADD", "register:40f0:8", ["const:4cbbc4:8", "const:4:8"]]
- 004cbbc4 ["CALL", null, ["callee:00c59240:8"]]
+ 004cbbd4 ["INT_ADD", "register:40f0:8", ["const:4cbbd4:8", "const:4:8"]]
+ 004cbbd4 ["CALL", null, ["callee:00c59240:8"]]
- 004cbbc4 bytes fb341e94
+ 004cbbd4 bytes 9b351e94
- 004cbbf0 ["COPY", "register:4010:8", ["const:c9b000:8"]]
+ 004cbc00 ["COPY", "register:4010:8", ["const:c9c000:8"]]
- 004cbbf0 bytes 823e0090
+ 004cbc00 bytes 823e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

