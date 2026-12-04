# v16.0.3 → v16.0.4 · 最優先の変更候補 (78)

[一覧の目次](README.md)

<a id="compare-38b737eebcc7121a2e0ab361f55e0b93"></a>

### [`00bc2810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2810.md) → [`00bc2a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md) _ZN8firebase13remote_config12RemoteConfigC2EPNS_3AppE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c0a0.md) [`00c5e910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e910.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md) [`00c5eba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eba0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc2ab4",
      "incomplete_value": false,
      "site": "00bc2ab8",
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
            "const:5c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2830",
      "incomplete_value": false,
      "site": "00bc2834",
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
            "const:653:8"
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
      "00bc2ab4",
      "PARAM",
      [
        "storage",
        "002b2653",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc2ab4",
      "PARAM",
      [
        "storage",
        "002b25c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2810.md#insn-00bc2834) · [`00bc2830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2810.md#insn-00bc2830) · [`00bc2840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2810.md#insn-00bc2840)
- 新版 [`00bc2ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ab8) · [`00bc2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ab4) · [`00bc2ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2a94.md#insn-00bc2ac4)

~~~diff
- 00bc2834 ["INT_ADD", "register:40f0:8", ["const:bc2834:8", "const:4:8"]]
- 00bc2834 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc2ab8 ["INT_ADD", "register:40f0:8", ["const:bc2ab8:8", "const:4:8"]]
+ 00bc2ab8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc2834 bytes 1b660294
+ 00bc2ab8 bytes 1e660294
- 00bc2830 ["COPY", "tmp:0:8", ["const:653:8"]]
- 00bc2830 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2830 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2830 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc2ab4 ["COPY", "tmp:0:8", ["const:5c8:8"]]
+ 00bc2ab4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2ab4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2ab4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2830 bytes 004c1991
+ 00bc2ab4 bytes 00201791
- 00bc2840 ["INT_ADD", "register:40f0:8", ["const:bc2840:8", "const:4:8"]]
- 00bc2840 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bc2ac4 ["INT_ADD", "register:40f0:8", ["const:bc2ac4:8", "const:4:8"]]
+ 00bc2ac4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bc2840 bytes bc590294
+ 00bc2ac4 bytes bf590294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f5eb9986d4b9e84edc81a910cc3629e"></a>

### [`00bc2af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2af4.md) → [`00bc2d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md) FUN_00bc2d78

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00bc23dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23dc.md) · 呼出先 2件 [`00c5be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be80.md) [`00c5e750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e750.md)
- 新版 呼出元 1件 [`00bc2660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2660.md) · 呼出先 2件 [`00c5c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c110.md) [`00c5e9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc2d90",
      "incomplete_value": false,
      "site": "00bc2d98",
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
            "const:1b7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2b0c",
      "incomplete_value": false,
      "site": "00bc2b14",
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
            "const:242:8"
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
      "00bc2d90",
      "PARAM",
      [
        "storage",
        "002ac242",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00bc2d90",
      "PARAM",
      [
        "storage",
        "002ac1b7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2af4.md#insn-00bc2b14) · [`00bc2b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2af4.md#insn-00bc2b0c)
- 新版 [`00bc2d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md#insn-00bc2d98) · [`00bc2d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2d78.md#insn-00bc2d90)

~~~diff
- 00bc2b14 ["INT_ADD", "register:40f0:8", ["const:bc2b14:8", "const:4:8"]]
- 00bc2b14 ["CALL", null, ["callee:00c5c110:8"]]
+ 00bc2d98 ["INT_ADD", "register:40f0:8", ["const:bc2d98:8", "const:4:8"]]
+ 00bc2d98 ["CALL", null, ["callee:00c5c110:8"]]
- 00bc2b14 bytes db640294
+ 00bc2d98 bytes de640294
- 00bc2b0c ["COPY", "tmp:0:8", ["const:242:8"]]
- 00bc2b0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2b0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2b0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc2d90 ["COPY", "tmp:0:8", ["const:1b7:8"]]
+ 00bc2d90 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2d90 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc2d90 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2b0c bytes 00080991
+ 00bc2d90 bytes 00dc0691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99ac0acda329fd010ff1915adaa4e474"></a>

### [`00bc2b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b68.md) → [`00bc2dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md) _INIT_288

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00b665a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b66/00b665a0.md) [`00bc23d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc23d4.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c5bd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00b66824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b66/00b66824.md) [`00bc2658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2658.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_destination` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc2e10",
      "incomplete_value": true,
      "site": "00bc2e10",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2b8c",
      "incomplete_value": true,
      "site": "00bc2b8c",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc2e1c",
      "incomplete_value": true,
      "site": "00bc2e1c",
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
      "definition_site": "00bc2b98",
      "incomplete_value": true,
      "site": "00bc2b98",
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
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc2e20",
      "incomplete_value": true,
      "site": "00bc2e20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2b9c",
      "incomplete_value": true,
      "site": "00bc2b9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:9d8:8"
              ]
            ]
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
      "00bc2dfc",
      "READ",
      [
        "storage",
        "00c9c9d8",
        null,
        "pointer"
      ]
    ],
    [
      "00bc2dfc",
      "PARAM",
      [
        "storage",
        "011274f8",
        "_ZN8firebase13remote_config5g_rcsE",
        "undefined8"
      ]
    ],
    [
      "00bc2e10",
      "WRITE",
      [
        "storage",
        "01127500",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc2dfc",
      "READ",
      [
        "storage",
        "00c9cc68",
        null,
        "pointer"
      ]
    ],
    [
      "00bc2dfc",
      "PARAM",
      [
        "storage",
        "01127778",
        "_ZN8firebase13remote_config5g_rcsE",
        "undefined8"
      ]
    ],
    [
      "00bc2e10",
      "WRITE",
      [
        "storage",
        "01127780",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b68.md#insn-00bc2ba0) · [`00bc2bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b68.md#insn-00bc2bb4) · [`00bc2b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b68.md#insn-00bc2b78)
- 新版 [`00bc2e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2e24) · [`00bc2e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2e38) · [`00bc2dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dec.md#insn-00bc2dfc)

~~~diff
- 00bc2ba0 ["INT_ADD", "register:40f0:8", ["const:bc2ba0:8", "const:4:8"]]
- 00bc2ba0 ["CALL", null, ["callee:00c59160:8"]]
+ 00bc2e24 ["INT_ADD", "register:40f0:8", ["const:bc2e24:8", "const:4:8"]]
+ 00bc2e24 ["CALL", null, ["callee:00c59160:8"]]
- 00bc2ba0 bytes cc580294
+ 00bc2e24 bytes cf580294
- 00bc2bb4 ["INT_ADD", "register:40f0:8", ["const:bc2bb4:8", "const:4:8"]]
- 00bc2bb4 ["CALL", null, ["callee:00c5bfb0:8"]]
+ 00bc2e38 ["INT_ADD", "register:40f0:8", ["const:bc2e38:8", "const:4:8"]]
+ 00bc2e38 ["CALL", null, ["callee:00c5bfb0:8"]]
- 00bc2bb4 bytes 5b640294
+ 00bc2e38 bytes 5e640294
- 00bc2b78 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:9d8:8"]]
- 00bc2b78 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2dfc ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:c68:8"]]
+ 00bc2dfc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2b78 bytes 21ec44f9
+ 00bc2dfc bytes 213446f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-308997d8d648e9c3026bcf54a088c35a"></a>

### [`00bc2bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2bd4.md) → [`00bc2e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md) _ZN8firebase13remote_config8internal6config19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allo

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
      "definition_site": "00bc2e84",
      "incomplete_value": true,
      "site": "00bc2e84",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2c00",
      "incomplete_value": true,
      "site": "00bc2c00",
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
            "const:538:8"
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
      "definition_site": "00bc2e6c",
      "incomplete_value": true,
      "site": "00bc2e6c",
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
      "definition_site": "00bc2be8",
      "incomplete_value": true,
      "site": "00bc2be8",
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
      "definition_site": "00bc2e78",
      "incomplete_value": false,
      "site": "00bc2e7c",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2bf4",
      "incomplete_value": false,
      "site": "00bc2bf8",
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
            "const:711:8"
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
      "00bc2e68",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2e78",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc2e84",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc2e68",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2e78",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc2e84",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2bd4.md#insn-00bc2bf8) · [`00bc2c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2bd4.md#insn-00bc2c00) · [`00bc2be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2bd4.md#insn-00bc2be4)
- 新版 [`00bc2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e7c) · [`00bc2e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e84) · [`00bc2e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e58.md#insn-00bc2e68)

~~~diff
- 00bc2bf8 ["INT_ADD", "register:40f0:8", ["const:bc2bf8:8", "const:4:8"]]
- 00bc2bf8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc2e7c ["INT_ADD", "register:40f0:8", ["const:bc2e7c:8", "const:4:8"]]
+ 00bc2e7c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2bf8 bytes ee640294
+ 00bc2e7c bytes f1640294
- 00bc2c00 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2c00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc2e84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2e84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2c00 bytes 609e02f9
+ 00bc2e84 bytes 60de03f9
- 00bc2be4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2be4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2e68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2e68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2be4 bytes 689e42f9
+ 00bc2e68 bytes 68de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d4d88c7e13ff7aa0f2eee98f688d0cd"></a>

### [`00bc2c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c14.md) → [`00bc2e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e98.md) _ZN8firebase13remote_config8internal6config19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7_9allo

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
      "definition_site": "00bc2ec4",
      "incomplete_value": true,
      "site": "00bc2ec4",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2c40",
      "incomplete_value": true,
      "site": "00bc2c40",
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
            "const:538:8"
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
      "definition_site": "00bc2eac",
      "incomplete_value": true,
      "site": "00bc2eac",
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
      "definition_site": "00bc2c28",
      "incomplete_value": true,
      "site": "00bc2c28",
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
      "definition_site": "00bc2eb4",
      "incomplete_value": false,
      "site": "00bc2ebc",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2c30",
      "incomplete_value": false,
      "site": "00bc2c38",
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
            "const:711:8"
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
      "00bc2ea8",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2eb4",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc2ec4",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc2ea8",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2eb4",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc2ec4",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c14.md#insn-00bc2c38) · [`00bc2c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c14.md#insn-00bc2c40) · [`00bc2c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c14.md#insn-00bc2c24)
- 新版 [`00bc2ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e98.md#insn-00bc2ebc) · [`00bc2ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e98.md#insn-00bc2ec4) · [`00bc2ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2e98.md#insn-00bc2ea8)

~~~diff
- 00bc2c38 ["INT_ADD", "register:40f0:8", ["const:bc2c38:8", "const:4:8"]]
- 00bc2c38 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc2ebc ["INT_ADD", "register:40f0:8", ["const:bc2ebc:8", "const:4:8"]]
+ 00bc2ebc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2c38 bytes de640294
+ 00bc2ebc bytes e1640294
- 00bc2c40 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2c40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc2ec4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2ec4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2c40 bytes 609e02f9
+ 00bc2ec4 bytes 60de03f9
- 00bc2c24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2c24 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2ea8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2ea8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2c24 bytes 689e42f9
+ 00bc2ea8 bytes 68de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9dc986ebdf27e7f465a141227796cf7"></a>

### [`00bc2c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c54.md) → [`00bc2ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md) _ZN8firebase13remote_config8internal6config10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc2f08",
      "incomplete_value": true,
      "site": "00bc2f08",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2c84",
      "incomplete_value": true,
      "site": "00bc2c84",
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
            "const:538:8"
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
      "definition_site": "00bc2eec",
      "incomplete_value": true,
      "site": "00bc2eec",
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
      "definition_site": "00bc2c68",
      "incomplete_value": true,
      "site": "00bc2c68",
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
      "definition_site": "00bc2ef8",
      "incomplete_value": false,
      "site": "00bc2f00",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2c74",
      "incomplete_value": false,
      "site": "00bc2c7c",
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
            "const:711:8"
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
      "00bc2ee8",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2ef8",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc2f08",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc2ee8",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2ef8",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc2f08",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c54.md#insn-00bc2c7c) · [`00bc2c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c54.md#insn-00bc2c84) · [`00bc2c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c54.md#insn-00bc2c64)
- 新版 [`00bc2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2f00) · [`00bc2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2f08) · [`00bc2ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2ed8.md#insn-00bc2ee8)

~~~diff
- 00bc2c7c ["INT_ADD", "register:40f0:8", ["const:bc2c7c:8", "const:4:8"]]
- 00bc2c7c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc2f00 ["INT_ADD", "register:40f0:8", ["const:bc2f00:8", "const:4:8"]]
+ 00bc2f00 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2c7c bytes cd640294
+ 00bc2f00 bytes d0640294
- 00bc2c84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2c84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc2f08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2f08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2c84 bytes 609e02f9
+ 00bc2f08 bytes 60de03f9
- 00bc2c64 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2c64 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2ee8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2ee8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2c64 bytes 689e42f9
+ 00bc2ee8 bytes 68de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47d7487b62b9f15920e2ccced6cf81d1"></a>

### [`00bc2c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c98.md) → [`00bc2f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md) _ZN8firebase13remote_config8internal6config10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc2f4c",
      "incomplete_value": true,
      "site": "00bc2f4c",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2cc8",
      "incomplete_value": true,
      "site": "00bc2cc8",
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
            "const:538:8"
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
      "definition_site": "00bc2f30",
      "incomplete_value": true,
      "site": "00bc2f30",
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
      "definition_site": "00bc2cac",
      "incomplete_value": true,
      "site": "00bc2cac",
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
      "definition_site": "00bc2f38",
      "incomplete_value": false,
      "site": "00bc2f44",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2cb4",
      "incomplete_value": false,
      "site": "00bc2cc0",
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
            "const:711:8"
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
      "00bc2f2c",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2f38",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc2f4c",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc2f2c",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2f38",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc2f4c",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c98.md#insn-00bc2cc0) · [`00bc2cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c98.md#insn-00bc2cc8) · [`00bc2ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2c98.md#insn-00bc2ca8)
- 新版 [`00bc2f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f44) · [`00bc2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f4c) · [`00bc2f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f1c.md#insn-00bc2f2c)

~~~diff
- 00bc2cc0 ["INT_ADD", "register:40f0:8", ["const:bc2cc0:8", "const:4:8"]]
- 00bc2cc0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc2f44 ["INT_ADD", "register:40f0:8", ["const:bc2f44:8", "const:4:8"]]
+ 00bc2f44 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2cc0 bytes bc640294
+ 00bc2f44 bytes bf640294
- 00bc2cc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2cc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc2f4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2f4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2cc8 bytes 609e02f9
+ 00bc2f4c bytes 60de03f9
- 00bc2ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:538:8"]]
- 00bc2ca8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2f2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:7b8:8"]]
+ 00bc2f2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2ca8 bytes 689e42f9
+ 00bc2f2c bytes 68de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-034f81cc29862c606fd2bfd3df299c8b"></a>

### [`00bc2ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ce8.md) → [`00bc2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md) _ZN8firebase13remote_config8internal6config15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc2fc4",
      "incomplete_value": true,
      "site": "00bc2fc4",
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
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2d40",
      "incomplete_value": true,
      "site": "00bc2d40",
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
            "const:540:8"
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
      "definition_site": "00bc2fa0",
      "incomplete_value": true,
      "site": "00bc2fac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2d1c",
      "incomplete_value": true,
      "site": "00bc2d28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:538:8"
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
      "00bc2f80",
      "READ",
      [
        "storage",
        "01127540",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc2fa0",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2fc4",
      "WRITE",
      [
        "storage",
        "01127540",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc2f80",
      "READ",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc2fa0",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2fc4",
      "WRITE",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ce8.md#insn-00bc2d28) · [`00bc2d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ce8.md#insn-00bc2d40) · [`00bc2cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ce8.md#insn-00bc2cfc)
- 新版 [`00bc2fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md#insn-00bc2fac) · [`00bc2fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md#insn-00bc2fc4) · [`00bc2f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2f6c.md#insn-00bc2f80)

~~~diff
- 00bc2d28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc2d28 ["INT_ADD", "register:40f0:8", ["const:bc2d28:8", "const:4:8"]]
- 00bc2d28 ["CALLIND", null, ["register:0:8"]]
+ 00bc2fac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc2fac ["INT_ADD", "register:40f0:8", ["const:bc2fac:8", "const:4:8"]]
+ 00bc2fac ["CALLIND", null, ["register:0:8"]]
- 00bc2d28 bytes 00013fd6
+ 00bc2fac bytes 00013fd6
- 00bc2d40 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc2d40 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:540:8"]]
- 00bc2d40 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc2fc4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc2fc4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:7c0:8"]]
+ 00bc2fc4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc2d40 bytes a0021539
+ 00bc2fc4 bytes a0021f39
- 00bc2cfc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:540:8"]]
- 00bc2cfc ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc2cfc ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc2f80 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:7c0:8"]]
+ 00bc2f80 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2f80 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc2cfc bytes a8025539
+ 00bc2f80 bytes a8025f39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af7a1496c09bdc57236e7c6ddfe98efb"></a>

### [`00bc2d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2d54.md) → [`00bc2fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md) _ZN8firebase13remote_config8internal6config12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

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
      "definition_site": "00bc3014",
      "incomplete_value": true,
      "site": "00bc3014",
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
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2d90",
      "incomplete_value": true,
      "site": "00bc2d90",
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
            "const:540:8"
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
      "definition_site": "00bc3034",
      "incomplete_value": true,
      "site": "00bc3034",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2db0",
      "incomplete_value": true,
      "site": "00bc2db0",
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
            "const:538:8"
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
      "definition_site": "00bc2ff0",
      "incomplete_value": true,
      "site": "00bc2ff0",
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
      "definition_site": "00bc2d6c",
      "incomplete_value": true,
      "site": "00bc2d6c",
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
      "00bc2fec",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2ff8",
      "READ",
      [
        "storage",
        "01127540",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3014",
      "WRITE",
      [
        "storage",
        "01127540",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc2fec",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc2ff8",
      "READ",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3014",
      "WRITE",
      [
        "storage",
        "011277c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2d54.md#insn-00bc2d90) · [`00bc2db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2d54.md#insn-00bc2db0) · [`00bc2d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2d54.md#insn-00bc2d68)
- 新版 [`00bc3014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc3014) · [`00bc3034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc3034) · [`00bc2fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2fd8.md#insn-00bc2fec)

~~~diff
- 00bc2d90 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc2d90 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc2d90 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:540:8"]]
- 00bc2d90 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc3014 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc3014 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc3014 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:7c0:8"]]
+ 00bc3014 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc2d90 bytes bf021539
+ 00bc3014 bytes bf021f39
- 00bc2db0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2db0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc2db0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc3034 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc3034 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc3034 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc2db0 bytes 9f9e02f9
+ 00bc3034 bytes 9fde03f9
- 00bc2d68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2d68 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc2fec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc2fec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2d68 bytes 819e42f9
+ 00bc2fec bytes 81de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce59e4d48f5825ac7a53f73849b5fd89"></a>

### [`00bc2dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2dc4.md) → [`00bc3048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md) _ZN8firebase13remote_config8internal6config14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3088",
      "incomplete_value": true,
      "site": "00bc3088",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2e04",
      "incomplete_value": true,
      "site": "00bc2e04",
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
            "const:538:8"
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
      "definition_site": "00bc3064",
      "incomplete_value": true,
      "site": "00bc3064",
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
      "definition_site": "00bc2de0",
      "incomplete_value": true,
      "site": "00bc2de0",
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
      "definition_site": "00bc306c",
      "incomplete_value": false,
      "site": "00bc3080",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2de8",
      "incomplete_value": false,
      "site": "00bc2dfc",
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
            "const:711:8"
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
      "00bc305c",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc306c",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc3088",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc305c",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc306c",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc3088",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2dc4.md#insn-00bc2dfc) · [`00bc2e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2dc4.md#insn-00bc2e04) · [`00bc2dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2dc4.md#insn-00bc2dd8)
- 新版 [`00bc3080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc3080) · [`00bc3088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc3088) · [`00bc305c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3048.md#insn-00bc305c)

~~~diff
- 00bc2dfc ["INT_ADD", "register:40f0:8", ["const:bc2dfc:8", "const:4:8"]]
- 00bc2dfc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3080 ["INT_ADD", "register:40f0:8", ["const:bc3080:8", "const:4:8"]]
+ 00bc3080 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2dfc bytes 6d640294
+ 00bc3080 bytes 70640294
- 00bc2e04 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2e04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3088 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc3088 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2e04 bytes 809e02f9
+ 00bc3088 bytes 80de03f9
- 00bc2dd8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2dd8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc305c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc305c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2dd8 bytes 819e42f9
+ 00bc305c bytes 81de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6c308fcd47e19704bd81d3878747160"></a>

### [`00bc2e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e34.md) → [`00bc30b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30b8.md) _ZN8firebase13remote_config8internal6config11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc30d4",
      "incomplete_value": false,
      "site": "00bc30d8",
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
      "definition_site": "00bc2e50",
      "incomplete_value": false,
      "site": "00bc2e54",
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
      "definition_site": "00bc30e4",
      "incomplete_value": true,
      "site": "00bc30f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc2e60",
      "incomplete_value": true,
      "site": "00bc2e6c",
      "value": [
        "LOAD",
        "8",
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
      "00bc30d4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc30e4",
      "DATA",
      [
        "storage",
        "01127548",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc30d4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc30e4",
      "DATA",
      [
        "storage",
        "011277c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e34.md#insn-00bc2e54) · [`00bc2e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e34.md#insn-00bc2e50) · [`00bc2e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e34.md#insn-00bc2e5c)
- 新版 [`00bc30d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30b8.md#insn-00bc30d8) · [`00bc30d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30b8.md#insn-00bc30d4) · [`00bc30e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30b8.md#insn-00bc30e0)

~~~diff
- 00bc2e54 ["INT_ADD", "register:40f0:8", ["const:bc2e54:8", "const:4:8"]]
- 00bc2e54 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc30d8 ["INT_ADD", "register:40f0:8", ["const:bc30d8:8", "const:4:8"]]
+ 00bc30d8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc2e54 bytes 93640294
+ 00bc30d8 bytes 96640294
- 00bc2e50 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc2e50 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2e50 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2e50 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc30d4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc30d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc30d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc30d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2e50 bytes 008c1191
+ 00bc30d4 bytes 00600f91
- 00bc2e5c ["COPY", "tmp:0:8", ["const:548:8"]]
- 00bc2e5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc2e5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc2e5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc30e0 ["COPY", "tmp:0:8", ["const:7c8:8"]]
+ 00bc30e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc30e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc30e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc2e5c bytes 08211591
+ 00bc30e0 bytes 08211f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1950798b60dc90a14e2eb83860274c2f"></a>

### [`00bc2e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e70.md) → [`00bc30f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md) _ZN8firebase13remote_config8internal6config13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3134",
      "incomplete_value": true,
      "site": "00bc3134",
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
            "const:7b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2eb0",
      "incomplete_value": true,
      "site": "00bc2eb0",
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
            "const:538:8"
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
      "definition_site": "00bc3110",
      "incomplete_value": true,
      "site": "00bc3110",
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
      "definition_site": "00bc2e8c",
      "incomplete_value": true,
      "site": "00bc2e8c",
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
      "definition_site": "00bc3118",
      "incomplete_value": false,
      "site": "00bc312c",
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
            "const:686:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2e94",
      "incomplete_value": false,
      "site": "00bc2ea8",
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
            "const:711:8"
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
      "00bc3108",
      "READ",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3118",
      "PARAM",
      [
        "storage",
        "002b1711",
        null,
        "string"
      ]
    ],
    [
      "00bc3134",
      "WRITE",
      [
        "storage",
        "01127538",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3108",
      "READ",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3118",
      "PARAM",
      [
        "storage",
        "002b1686",
        null,
        "string"
      ]
    ],
    [
      "00bc3134",
      "WRITE",
      [
        "storage",
        "011277b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e70.md#insn-00bc2ea8) · [`00bc2eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e70.md#insn-00bc2eb0) · [`00bc2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2e70.md#insn-00bc2e84)
- 新版 [`00bc312c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc312c) · [`00bc3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc3134) · [`00bc3108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc30f4.md#insn-00bc3108)

~~~diff
- 00bc2ea8 ["INT_ADD", "register:40f0:8", ["const:bc2ea8:8", "const:4:8"]]
- 00bc2ea8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc312c ["INT_ADD", "register:40f0:8", ["const:bc312c:8", "const:4:8"]]
+ 00bc312c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2ea8 bytes 42640294
+ 00bc312c bytes 45640294
- 00bc2eb0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2eb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3134 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc3134 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2eb0 bytes 809e02f9
+ 00bc3134 bytes 80de03f9
- 00bc2e84 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:538:8"]]
- 00bc2e84 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3108 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7b8:8"]]
+ 00bc3108 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2e84 bytes 819e42f9
+ 00bc3108 bytes 81de43f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a1a83fd46c630def4675a94535cbd4f"></a>

### [`00bc2ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ee0.md) → [`00bc3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md) _ZN8firebase13remote_config8internal6config10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc3180",
      "incomplete_value": false,
      "site": "00bc3184",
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
      "definition_site": "00bc2efc",
      "incomplete_value": false,
      "site": "00bc2f00",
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
      "definition_site": "00bc3190",
      "incomplete_value": true,
      "site": "00bc319c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc2f0c",
      "incomplete_value": true,
      "site": "00bc2f18",
      "value": [
        "LOAD",
        "8",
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
      "00bc3180",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc3190",
      "DATA",
      [
        "storage",
        "011275d8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc3180",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc3190",
      "DATA",
      [
        "storage",
        "01127858",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ee0.md#insn-00bc2f00) · [`00bc2efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ee0.md#insn-00bc2efc) · [`00bc2f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2ee0.md#insn-00bc2f08)
- 新版 [`00bc3184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc3184) · [`00bc3180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc3180) · [`00bc318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3164.md#insn-00bc318c)

~~~diff
- 00bc2f00 ["INT_ADD", "register:40f0:8", ["const:bc2f00:8", "const:4:8"]]
- 00bc2f00 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3184 ["INT_ADD", "register:40f0:8", ["const:bc3184:8", "const:4:8"]]
+ 00bc3184 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc2f00 bytes 68640294
+ 00bc3184 bytes 6b640294
- 00bc2efc ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc2efc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2efc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc2efc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3180 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc3180 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3180 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3180 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc2efc bytes 00681891
+ 00bc3180 bytes 003c1691
- 00bc2f08 ["COPY", "tmp:0:8", ["const:5d8:8"]]
- 00bc2f08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc2f08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc2f08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc318c ["COPY", "tmp:0:8", ["const:858:8"]]
+ 00bc318c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc318c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc318c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc2f08 bytes 08611791
+ 00bc318c bytes 08612191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70212a081da41e7c224aef32636d3919"></a>

### [`00bc2f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f1c.md) → [`00bc31a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md) _ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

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
      "definition_site": "00bc31cc",
      "incomplete_value": true,
      "site": "00bc31cc",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2f48",
      "incomplete_value": true,
      "site": "00bc2f48",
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
            "const:5e0:8"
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
      "definition_site": "00bc31b4",
      "incomplete_value": true,
      "site": "00bc31b4",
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
      "definition_site": "00bc2f30",
      "incomplete_value": true,
      "site": "00bc2f30",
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
        "00bc2f30"
      ],
      [
        "FALL_THROUGH",
        "00bc31b4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc31b4",
      "incomplete_value": true,
      "site": "00bc31cc",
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
      "definition_site": "00bc2f30",
      "incomplete_value": true,
      "site": "00bc2f48",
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
      "00bc31b0",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc31cc",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc31b0",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc31cc",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f1c.md#insn-00bc2f48) · [`00bc2f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f1c.md#insn-00bc2f2c) · [`00bc2f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f1c.md#insn-00bc2f40)
- 新版 [`00bc31cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31cc) · [`00bc31b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31b0) · [`00bc31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31a0.md#insn-00bc31c4)

~~~diff
- 00bc2f48 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2f48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc31cc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc31cc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2f48 bytes 60f202f9
+ 00bc31cc bytes 603204f9
- 00bc2f2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2f2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc31b0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc31b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2f2c bytes 68f242f9
+ 00bc31b0 bytes 683244f9
- 00bc2f40 ["INT_ADD", "register:40f0:8", ["const:bc2f40:8", "const:4:8"]]
- 00bc2f40 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc31c4 ["INT_ADD", "register:40f0:8", ["const:bc31c4:8", "const:4:8"]]
+ 00bc31c4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2f40 bytes 1c640294
+ 00bc31c4 bytes 1f640294
~~~


<a id="compare-2ec1873dd7cbcbfa7455acda6d56b2a5"></a>

### [`00bc2f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f5c.md) → [`00bc31e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md) _ZN8firebase13remote_config8internal12config_value19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 93.75% / 新版 93.75%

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
      "definition_site": "00bc320c",
      "incomplete_value": true,
      "site": "00bc320c",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2f88",
      "incomplete_value": true,
      "site": "00bc2f88",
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
            "const:5e0:8"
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
      "definition_site": "00bc31f4",
      "incomplete_value": true,
      "site": "00bc31f4",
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
      "definition_site": "00bc2f70",
      "incomplete_value": true,
      "site": "00bc2f70",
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
        "00bc2f70"
      ],
      [
        "FALL_THROUGH",
        "00bc31f4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc31f4",
      "incomplete_value": true,
      "site": "00bc320c",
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
      "definition_site": "00bc2f70",
      "incomplete_value": true,
      "site": "00bc2f88",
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
      "00bc31f0",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc320c",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc31f0",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc320c",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f5c.md#insn-00bc2f88) · [`00bc2f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f5c.md#insn-00bc2f6c) · [`00bc2f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f5c.md#insn-00bc2f80)
- 新版 [`00bc320c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc320c) · [`00bc31f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc31f0) · [`00bc3204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc31e0.md#insn-00bc3204)

~~~diff
- 00bc2f88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2f88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc320c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc320c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2f88 bytes 60f202f9
+ 00bc320c bytes 603204f9
- 00bc2f6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2f6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc31f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc31f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2f6c bytes 68f242f9
+ 00bc31f0 bytes 683244f9
- 00bc2f80 ["INT_ADD", "register:40f0:8", ["const:bc2f80:8", "const:4:8"]]
- 00bc2f80 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3204 ["INT_ADD", "register:40f0:8", ["const:bc3204:8", "const:4:8"]]
+ 00bc3204 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2f80 bytes 0c640294
+ 00bc3204 bytes 0f640294
~~~


<a id="compare-bba1cfb072151d5890a77a2e08dcb16f"></a>

### [`00bc2f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f9c.md) → [`00bc3220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md) _ZN8firebase13remote_config8internal12config_value10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "00bc3250",
      "incomplete_value": true,
      "site": "00bc3250",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc2fcc",
      "incomplete_value": true,
      "site": "00bc2fcc",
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
            "const:5e0:8"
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
      "definition_site": "00bc3234",
      "incomplete_value": true,
      "site": "00bc3234",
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
      "definition_site": "00bc2fb0",
      "incomplete_value": true,
      "site": "00bc2fb0",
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
        "00bc2fb0"
      ],
      [
        "FALL_THROUGH",
        "00bc3234"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc3234",
      "incomplete_value": true,
      "site": "00bc3250",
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
      "definition_site": "00bc2fb0",
      "incomplete_value": true,
      "site": "00bc2fcc",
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
      "00bc3230",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3250",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3230",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3250",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc2fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f9c.md#insn-00bc2fcc) · [`00bc2fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f9c.md#insn-00bc2fac) · [`00bc2fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2f9c.md#insn-00bc2fc4)
- 新版 [`00bc3250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3250) · [`00bc3230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3230) · [`00bc3248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3220.md#insn-00bc3248)

~~~diff
- 00bc2fcc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3250 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc3250 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc2fcc bytes 60f202f9
+ 00bc3250 bytes 603204f9
- 00bc2fac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2fac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3230 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc3230 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2fac bytes 68f242f9
+ 00bc3230 bytes 683244f9
- 00bc2fc4 ["INT_ADD", "register:40f0:8", ["const:bc2fc4:8", "const:4:8"]]
- 00bc2fc4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3248 ["INT_ADD", "register:40f0:8", ["const:bc3248:8", "const:4:8"]]
+ 00bc3248 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc2fc4 bytes fb630294
+ 00bc3248 bytes fe630294
~~~


<a id="compare-3fd5779742d3517a1b12f77ea8ec1dae"></a>

### [`00bc2fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2fe0.md) → [`00bc3264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md) _ZN8firebase13remote_config8internal12config_value10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc3294",
      "incomplete_value": true,
      "site": "00bc3294",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3010",
      "incomplete_value": true,
      "site": "00bc3010",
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
            "const:5e0:8"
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
      "definition_site": "00bc3278",
      "incomplete_value": true,
      "site": "00bc3278",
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
      "definition_site": "00bc2ff4",
      "incomplete_value": true,
      "site": "00bc2ff4",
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
        "00bc2ff4"
      ],
      [
        "FALL_THROUGH",
        "00bc3278"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc3278",
      "incomplete_value": true,
      "site": "00bc3294",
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
      "definition_site": "00bc2ff4",
      "incomplete_value": true,
      "site": "00bc3010",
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
      "00bc3274",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3294",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3274",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3294",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2fe0.md#insn-00bc3010) · [`00bc2ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2fe0.md#insn-00bc2ff0) · [`00bc3008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2fe0.md#insn-00bc3008)
- 新版 [`00bc3294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc3294) · [`00bc3274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc3274) · [`00bc328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3264.md#insn-00bc328c)

~~~diff
- 00bc3010 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc3010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3294 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc3294 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3010 bytes 60f202f9
+ 00bc3294 bytes 603204f9
- 00bc2ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:5e0:8"]]
- 00bc2ff0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:860:8"]]
+ 00bc3274 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc2ff0 bytes 68f242f9
+ 00bc3274 bytes 683244f9
- 00bc3008 ["INT_ADD", "register:40f0:8", ["const:bc3008:8", "const:4:8"]]
- 00bc3008 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc328c ["INT_ADD", "register:40f0:8", ["const:bc328c:8", "const:4:8"]]
+ 00bc328c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3008 bytes ea630294
+ 00bc328c bytes ed630294
~~~


<a id="compare-b6a4ade5bfe440e552e19951c04fb7f3"></a>

### [`00bc3030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3030.md) → [`00bc32b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md) _ZN8firebase13remote_config8internal12config_value15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc330c",
      "incomplete_value": true,
      "site": "00bc330c",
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
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3088",
      "incomplete_value": true,
      "site": "00bc3088",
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
            "const:5e8:8"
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
      "00bc32c8",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc32e8",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc330c",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc32c8",
      "READ",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc32e8",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc330c",
      "WRITE",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3030.md#insn-00bc3088) · [`00bc3044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3030.md#insn-00bc3044) · [`00bc3064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3030.md#insn-00bc3064)
- 新版 [`00bc330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc330c) · [`00bc32c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc32c8) · [`00bc32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc32b4.md#insn-00bc32e8)

~~~diff
- 00bc3088 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3088 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:5e8:8"]]
- 00bc3088 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc330c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc330c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:868:8"]]
+ 00bc330c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3088 bytes a0a21739
+ 00bc330c bytes a0a22139
- 00bc3044 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:5e8:8"]]
- 00bc3044 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc3044 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc32c8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:868:8"]]
+ 00bc32c8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc32c8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc3044 bytes a8a25739
+ 00bc32c8 bytes a8a26139
- 00bc3064 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:5e0:8"]]
- 00bc3064 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc32e8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:860:8"]]
+ 00bc32e8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3064 bytes 21f142f9
+ 00bc32e8 bytes 213144f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6eded1999939624b2491d3f0e4ca1673"></a>

### [`00bc309c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc309c.md) → [`00bc3320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md) _ZN8firebase13remote_config8internal12config_value12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc335c",
      "incomplete_value": true,
      "site": "00bc335c",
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
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc30d8",
      "incomplete_value": true,
      "site": "00bc30d8",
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
            "const:5e8:8"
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
      "definition_site": "00bc337c",
      "incomplete_value": true,
      "site": "00bc337c",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc30f8",
      "incomplete_value": true,
      "site": "00bc30f8",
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
            "const:5e0:8"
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
      "definition_site": "00bc3338",
      "incomplete_value": true,
      "site": "00bc3338",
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
      "definition_site": "00bc30b4",
      "incomplete_value": true,
      "site": "00bc30b4",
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
      "00bc3334",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3340",
      "READ",
      [
        "storage",
        "011275e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc335c",
      "WRITE",
      [
        "storage",
        "011275e8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3334",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3340",
      "READ",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc335c",
      "WRITE",
      [
        "storage",
        "01127868",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc30d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc309c.md#insn-00bc30d8) · [`00bc30f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc309c.md#insn-00bc30f4) · [`00bc30f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc309c.md#insn-00bc30f8)
- 新版 [`00bc335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc335c) · [`00bc3378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc3378) · [`00bc337c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3320.md#insn-00bc337c)

~~~diff
- 00bc30d8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc30d8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc30d8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:5e8:8"]]
- 00bc30d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc335c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc335c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc335c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:868:8"]]
+ 00bc335c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc30d8 bytes bfa21739
+ 00bc335c bytes bfa22139
- 00bc30f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc30f4 ["INT_ADD", "register:40f0:8", ["const:bc30f4:8", "const:4:8"]]
- 00bc30f4 ["CALLIND", null, ["register:0:8"]]
+ 00bc3378 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc3378 ["INT_ADD", "register:40f0:8", ["const:bc3378:8", "const:4:8"]]
+ 00bc3378 ["CALLIND", null, ["register:0:8"]]
- 00bc30f4 bytes 00013fd6
+ 00bc3378 bytes 00013fd6
- 00bc30f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e0:8"]]
- 00bc30f8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc30f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc337c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
+ 00bc337c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc337c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc30f8 bytes 9ff202f9
+ 00bc337c bytes 9f3204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8d854075f189c19f965ccde2d06b5c4"></a>

### [`00bc310c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc310c.md) → [`00bc3390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md) _ZN8firebase13remote_config8internal12config_value14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md) [`00c5bfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc33d0",
      "incomplete_value": true,
      "site": "00bc33d0",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc314c",
      "incomplete_value": true,
      "site": "00bc314c",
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
            "const:5e0:8"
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
      "definition_site": "00bc33ac",
      "incomplete_value": true,
      "site": "00bc33ac",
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
      "definition_site": "00bc3128",
      "incomplete_value": true,
      "site": "00bc3128",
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
        "00bc3128"
      ],
      [
        "FALL_THROUGH",
        "00bc33ac"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc33ac",
      "incomplete_value": true,
      "site": "00bc33d0",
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
      "definition_site": "00bc3128",
      "incomplete_value": true,
      "site": "00bc314c",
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
      "00bc33a4",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc33d0",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc33e4",
      "PARAM",
      [
        "storage",
        "00c92648",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00bc33a4",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc33d0",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc33e4",
      "PARAM",
      [
        "storage",
        "00c928d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc314c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc310c.md#insn-00bc314c) · [`00bc3120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc310c.md#insn-00bc3120) · [`00bc3144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc310c.md#insn-00bc3144)
- 新版 [`00bc33d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33d0) · [`00bc33a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33a4) · [`00bc33c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3390.md#insn-00bc33c8)

~~~diff
- 00bc314c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e0:8"]]
- 00bc314c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc33d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
+ 00bc33d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc314c bytes 80f202f9
+ 00bc33d0 bytes 803204f9
- 00bc3120 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e0:8"]]
- 00bc3120 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc33a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
+ 00bc33a4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3120 bytes 81f242f9
+ 00bc33a4 bytes 813244f9
- 00bc3144 ["INT_ADD", "register:40f0:8", ["const:bc3144:8", "const:4:8"]]
- 00bc3144 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc33c8 ["INT_ADD", "register:40f0:8", ["const:bc33c8:8", "const:4:8"]]
+ 00bc33c8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3144 bytes 9b630294
+ 00bc33c8 bytes 9e630294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13b04b1231353568c82fef018d57c158"></a>

### [`00bc317c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc317c.md) → [`00bc3400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3400.md) _ZN8firebase13remote_config8internal12config_value11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc342c",
      "incomplete_value": true,
      "site": "00bc3438",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc31a8",
      "incomplete_value": true,
      "site": "00bc31b4",
      "value": [
        "LOAD",
        "8",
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
      "00bc341c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc342c",
      "DATA",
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
      "00bc341c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc342c",
      "DATA",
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

- 旧版 [`00bc3198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc317c.md#insn-00bc3198) · [`00bc319c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc317c.md#insn-00bc319c) · [`00bc31a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc317c.md#insn-00bc31a4)
- 新版 [`00bc341c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3400.md#insn-00bc341c) · [`00bc3420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3400.md#insn-00bc3420) · [`00bc3428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3400.md#insn-00bc3428)

~~~diff
- 00bc3198 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc3198 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3198 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3198 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc341c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc341c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc341c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc341c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3198 bytes 008c1191
+ 00bc341c bytes 00600f91
- 00bc319c ["INT_ADD", "register:40f0:8", ["const:bc319c:8", "const:4:8"]]
- 00bc319c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3420 ["INT_ADD", "register:40f0:8", ["const:bc3420:8", "const:4:8"]]
+ 00bc3420 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc319c bytes c1630294
+ 00bc3420 bytes c4630294
- 00bc31a4 ["COPY", "tmp:0:8", ["const:5f0:8"]]
- 00bc31a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc31a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc31a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3428 ["COPY", "tmp:0:8", ["const:870:8"]]
+ 00bc3428 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3428 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3428 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc31a4 bytes 08c11791
+ 00bc3428 bytes 08c12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-736b6d6678615dcd78fefe5255b0c0cd"></a>

### [`00bc31b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc31b8.md) → [`00bc343c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md) _ZN8firebase13remote_config8internal12config_value13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bf90.md) [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc347c",
      "incomplete_value": true,
      "site": "00bc347c",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc31f8",
      "incomplete_value": true,
      "site": "00bc31f8",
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
            "const:5e0:8"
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
      "00bc3450",
      "READ",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc347c",
      "WRITE",
      [
        "storage",
        "011275e0",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3494",
      "PARAM",
      [
        "storage",
        "01127620",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc3450",
      "READ",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc347c",
      "WRITE",
      [
        "storage",
        "01127860",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3494",
      "PARAM",
      [
        "storage",
        "011278a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc31f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc31b8.md#insn-00bc31f8) · [`00bc31cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc31b8.md#insn-00bc31cc) · [`00bc31f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc31b8.md#insn-00bc31f0)
- 新版 [`00bc347c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc347c) · [`00bc3450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc3450) · [`00bc3474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc343c.md#insn-00bc3474)

~~~diff
- 00bc31f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e0:8"]]
- 00bc31f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc347c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
+ 00bc347c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc31f8 bytes 80f202f9
+ 00bc347c bytes 803204f9
- 00bc31cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:5e0:8"]]
- 00bc31cc ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3450 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:860:8"]]
+ 00bc3450 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc31cc bytes 81f242f9
+ 00bc3450 bytes 813244f9
- 00bc31f0 ["INT_ADD", "register:40f0:8", ["const:bc31f0:8", "const:4:8"]]
- 00bc31f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3474 ["INT_ADD", "register:40f0:8", ["const:bc3474:8", "const:4:8"]]
+ 00bc3474 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc31f0 bytes 70630294
+ 00bc3474 bytes 73630294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfa8b1763941b724a2f449e58a2fa9f0"></a>

### [`00bc3228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3228.md) → [`00bc34ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md) _ZN8firebase13remote_config8internal12config_value10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc34c8",
      "incomplete_value": false,
      "site": "00bc34cc",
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
      "definition_site": "00bc3244",
      "incomplete_value": false,
      "site": "00bc3248",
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
      "definition_site": "00bc34d8",
      "incomplete_value": true,
      "site": "00bc34e4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc3254",
      "incomplete_value": true,
      "site": "00bc3260",
      "value": [
        "LOAD",
        "8",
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
      "00bc34c8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc34d8",
      "DATA",
      [
        "storage",
        "01127620",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc34c8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc34d8",
      "DATA",
      [
        "storage",
        "011278a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3228.md#insn-00bc3248) · [`00bc3244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3228.md#insn-00bc3244) · [`00bc3250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3228.md#insn-00bc3250)
- 新版 [`00bc34cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34cc) · [`00bc34c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34c8) · [`00bc34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34ac.md#insn-00bc34d4)

~~~diff
- 00bc3248 ["INT_ADD", "register:40f0:8", ["const:bc3248:8", "const:4:8"]]
- 00bc3248 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc34cc ["INT_ADD", "register:40f0:8", ["const:bc34cc:8", "const:4:8"]]
+ 00bc34cc ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3248 bytes 96630294
+ 00bc34cc bytes 99630294
- 00bc3244 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc3244 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3244 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3244 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc34c8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc34c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc34c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc34c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3244 bytes 00681891
+ 00bc34c8 bytes 003c1691
- 00bc3250 ["COPY", "tmp:0:8", ["const:620:8"]]
- 00bc3250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc34d4 ["COPY", "tmp:0:8", ["const:8a0:8"]]
+ 00bc34d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc34d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc34d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3250 bytes 08811891
+ 00bc34d4 bytes 08812291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6e546d33ae1a2d2266b7ac2d6b8daf5"></a>

### [`00bc3264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3264.md) → [`00bc34e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md) _ZN8firebase13remote_config8internal11config_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7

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
      "definition_site": "00bc3514",
      "incomplete_value": true,
      "site": "00bc3514",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3290",
      "incomplete_value": true,
      "site": "00bc3290",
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
            "const:628:8"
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
      "definition_site": "00bc34fc",
      "incomplete_value": true,
      "site": "00bc34fc",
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
      "definition_site": "00bc3278",
      "incomplete_value": true,
      "site": "00bc3278",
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
      "definition_site": "00bc3508",
      "incomplete_value": false,
      "site": "00bc350c",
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
            "const:3cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3284",
      "incomplete_value": false,
      "site": "00bc3288",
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
            "const:4e4:8"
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
      "00bc34f8",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3508",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc3514",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc34f8",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3508",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc3514",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3264.md#insn-00bc3288) · [`00bc3290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3264.md#insn-00bc3290) · [`00bc3274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3264.md#insn-00bc3274)
- 新版 [`00bc350c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc350c) · [`00bc3514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc3514) · [`00bc34f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc34e8.md#insn-00bc34f8)

~~~diff
- 00bc3288 ["INT_ADD", "register:40f0:8", ["const:bc3288:8", "const:4:8"]]
- 00bc3288 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc350c ["INT_ADD", "register:40f0:8", ["const:bc350c:8", "const:4:8"]]
+ 00bc350c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3288 bytes 4a630294
+ 00bc350c bytes 4d630294
- 00bc3290 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc3290 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3514 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc3514 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3290 bytes 601603f9
+ 00bc3514 bytes 605604f9
- 00bc3274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc3274 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc34f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc34f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3274 bytes 681643f9
+ 00bc34f8 bytes 685644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e47a3f30d8f6e5684af772c2a06f0adb"></a>

### [`00bc32a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32a4.md) → [`00bc3528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md) _ZN8firebase13remote_config8internal11config_info19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS7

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
      "definition_site": "00bc3554",
      "incomplete_value": true,
      "site": "00bc3554",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc32d0",
      "incomplete_value": true,
      "site": "00bc32d0",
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
            "const:628:8"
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
      "definition_site": "00bc353c",
      "incomplete_value": true,
      "site": "00bc353c",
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
      "definition_site": "00bc32b8",
      "incomplete_value": true,
      "site": "00bc32b8",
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
      "definition_site": "00bc3544",
      "incomplete_value": false,
      "site": "00bc354c",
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
            "const:3cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc32c0",
      "incomplete_value": false,
      "site": "00bc32c8",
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
            "const:4e4:8"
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
      "00bc3538",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3544",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc3554",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3538",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3544",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc3554",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc32c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32a4.md#insn-00bc32c8) · [`00bc32d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32a4.md#insn-00bc32d0) · [`00bc32b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32a4.md#insn-00bc32b4)
- 新版 [`00bc354c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc354c) · [`00bc3554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc3554) · [`00bc3538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3528.md#insn-00bc3538)

~~~diff
- 00bc32c8 ["INT_ADD", "register:40f0:8", ["const:bc32c8:8", "const:4:8"]]
- 00bc32c8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc354c ["INT_ADD", "register:40f0:8", ["const:bc354c:8", "const:4:8"]]
+ 00bc354c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc32c8 bytes 3a630294
+ 00bc354c bytes 3d630294
- 00bc32d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc32d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc3554 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc32d0 bytes 601603f9
+ 00bc3554 bytes 605604f9
- 00bc32b4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc32b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3538 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc3538 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc32b4 bytes 681643f9
+ 00bc3538 bytes 685644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aad1e448090d223223ba2e5c1898a74d"></a>

### [`00bc32e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32e4.md) → [`00bc3568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3568.md) _ZN8firebase13remote_config8internal11config_info10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc3598",
      "incomplete_value": true,
      "site": "00bc3598",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3314",
      "incomplete_value": true,
      "site": "00bc3314",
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
            "const:628:8"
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
      "definition_site": "00bc357c",
      "incomplete_value": true,
      "site": "00bc357c",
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
      "definition_site": "00bc32f8",
      "incomplete_value": true,
      "site": "00bc32f8",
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
      "definition_site": "00bc3588",
      "incomplete_value": false,
      "site": "00bc3590",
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
            "const:3cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3304",
      "incomplete_value": false,
      "site": "00bc330c",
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
            "const:4e4:8"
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
      "00bc3578",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3588",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc3598",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3578",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3588",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc3598",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc330c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32e4.md#insn-00bc330c) · [`00bc3314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32e4.md#insn-00bc3314) · [`00bc32f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc32e4.md#insn-00bc32f4)
- 新版 [`00bc3590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3568.md#insn-00bc3590) · [`00bc3598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3568.md#insn-00bc3598) · [`00bc3578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3568.md#insn-00bc3578)

~~~diff
- 00bc330c ["INT_ADD", "register:40f0:8", ["const:bc330c:8", "const:4:8"]]
- 00bc330c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3590 ["INT_ADD", "register:40f0:8", ["const:bc3590:8", "const:4:8"]]
+ 00bc3590 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc330c bytes 29630294
+ 00bc3590 bytes 2c630294
- 00bc3314 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc3314 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3598 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc3598 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3314 bytes 601603f9
+ 00bc3598 bytes 605604f9
- 00bc32f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc32f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3578 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc3578 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc32f4 bytes 681643f9
+ 00bc3578 bytes 685644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47477d150c2b23cb7e653c2fe3d06a4e"></a>

### [`00bc3328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3328.md) → [`00bc35ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md) _ZN8firebase13remote_config8internal11config_info10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc35dc",
      "incomplete_value": true,
      "site": "00bc35dc",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3358",
      "incomplete_value": true,
      "site": "00bc3358",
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
            "const:628:8"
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
      "definition_site": "00bc35c0",
      "incomplete_value": true,
      "site": "00bc35c0",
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
      "definition_site": "00bc333c",
      "incomplete_value": true,
      "site": "00bc333c",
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
      "definition_site": "00bc35c8",
      "incomplete_value": false,
      "site": "00bc35d4",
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
            "const:3cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3344",
      "incomplete_value": false,
      "site": "00bc3350",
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
            "const:4e4:8"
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
      "00bc35bc",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc35c8",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc35dc",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc35bc",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc35c8",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc35dc",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3328.md#insn-00bc3350) · [`00bc3358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3328.md#insn-00bc3358) · [`00bc3338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3328.md#insn-00bc3338)
- 新版 [`00bc35d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35d4) · [`00bc35dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35dc) · [`00bc35bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35ac.md#insn-00bc35bc)

~~~diff
- 00bc3350 ["INT_ADD", "register:40f0:8", ["const:bc3350:8", "const:4:8"]]
- 00bc3350 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc35d4 ["INT_ADD", "register:40f0:8", ["const:bc35d4:8", "const:4:8"]]
+ 00bc35d4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3350 bytes 18630294
+ 00bc35d4 bytes 1b630294
- 00bc3358 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc3358 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc35dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc35dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3358 bytes 601603f9
+ 00bc35dc bytes 605604f9
- 00bc3338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:628:8"]]
- 00bc3338 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc35bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8a8:8"]]
+ 00bc35bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3338 bytes 681643f9
+ 00bc35bc bytes 685644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5300e5e1cf3498decf295d472c3e1b6"></a>

### [`00bc3378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3378.md) → [`00bc35fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md) _ZN8firebase13remote_config8internal11config_info15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc3654",
      "incomplete_value": true,
      "site": "00bc3654",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc33d0",
      "incomplete_value": true,
      "site": "00bc33d0",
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
            "const:630:8"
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
      "definition_site": "00bc3630",
      "incomplete_value": true,
      "site": "00bc363c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bc33ac",
      "incomplete_value": true,
      "site": "00bc33b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00bc3610",
      "READ",
      [
        "storage",
        "01127630",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3630",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3654",
      "WRITE",
      [
        "storage",
        "01127630",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3610",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3630",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3654",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc33b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3378.md#insn-00bc33b8) · [`00bc33d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3378.md#insn-00bc33d0) · [`00bc338c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3378.md#insn-00bc338c)
- 新版 [`00bc363c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc363c) · [`00bc3654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc3654) · [`00bc3610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc35fc.md#insn-00bc3610)

~~~diff
- 00bc33b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc33b8 ["INT_ADD", "register:40f0:8", ["const:bc33b8:8", "const:4:8"]]
- 00bc33b8 ["CALLIND", null, ["register:0:8"]]
+ 00bc363c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc363c ["INT_ADD", "register:40f0:8", ["const:bc363c:8", "const:4:8"]]
+ 00bc363c ["CALLIND", null, ["register:0:8"]]
- 00bc33b8 bytes 00013fd6
+ 00bc363c bytes 00013fd6
- 00bc33d0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc33d0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:630:8"]]
- 00bc33d0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc3654 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc3654 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8b0:8"]]
+ 00bc3654 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc33d0 bytes a0c21839
+ 00bc3654 bytes a0c22239
- 00bc338c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:630:8"]]
- 00bc338c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc338c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc3610 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8b0:8"]]
+ 00bc3610 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3610 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc338c bytes a8c25839
+ 00bc3610 bytes a8c26239
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73ea54290f8d95194aaed7bc65d58fda"></a>

### [`00bc33e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc33e4.md) → [`00bc3668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md) _ZN8firebase13remote_config8internal11config_info12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc36a4",
      "incomplete_value": true,
      "site": "00bc36a4",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3420",
      "incomplete_value": true,
      "site": "00bc3420",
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
            "const:630:8"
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
      "definition_site": "00bc36c4",
      "incomplete_value": true,
      "site": "00bc36c4",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3440",
      "incomplete_value": true,
      "site": "00bc3440",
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
            "const:628:8"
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
      "definition_site": "00bc3680",
      "incomplete_value": true,
      "site": "00bc3680",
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
      "definition_site": "00bc33fc",
      "incomplete_value": true,
      "site": "00bc33fc",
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
      "00bc367c",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3688",
      "READ",
      [
        "storage",
        "01127630",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc36a4",
      "WRITE",
      [
        "storage",
        "01127630",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc367c",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3688",
      "READ",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc36a4",
      "WRITE",
      [
        "storage",
        "011278b0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc33e4.md#insn-00bc3420) · [`00bc3440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc33e4.md#insn-00bc3440) · [`00bc33f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc33e4.md#insn-00bc33f8)
- 新版 [`00bc36a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc36a4) · [`00bc36c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc36c4) · [`00bc367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3668.md#insn-00bc367c)

~~~diff
- 00bc3420 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3420 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3420 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:630:8"]]
- 00bc3420 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc36a4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc36a4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc36a4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8b0:8"]]
+ 00bc36a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3420 bytes bfc21839
+ 00bc36a4 bytes bfc22239
- 00bc3440 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc3440 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc3440 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc36c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc36c4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc36c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc3440 bytes 9f1603f9
+ 00bc36c4 bytes 9f5604f9
- 00bc33f8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc33f8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc367c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc367c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc33f8 bytes 811643f9
+ 00bc367c bytes 815644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f59b16aec79f7ca0910677b3d14b3630"></a>

### [`00bc3454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3454.md) → [`00bc36d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md) _ZN8firebase13remote_config8internal11config_info14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3718",
      "incomplete_value": true,
      "site": "00bc3718",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3494",
      "incomplete_value": true,
      "site": "00bc3494",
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
            "const:628:8"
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
      "definition_site": "00bc36f4",
      "incomplete_value": true,
      "site": "00bc36f4",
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
      "definition_site": "00bc3470",
      "incomplete_value": true,
      "site": "00bc3470",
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
      "definition_site": "00bc36fc",
      "incomplete_value": false,
      "site": "00bc3710",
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
            "const:3cc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3478",
      "incomplete_value": false,
      "site": "00bc348c",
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
            "const:4e4:8"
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
      "00bc36ec",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc36fc",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc3718",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc36ec",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc36fc",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc3718",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc348c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3454.md#insn-00bc348c) · [`00bc3494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3454.md#insn-00bc3494) · [`00bc3468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3454.md#insn-00bc3468)
- 新版 [`00bc3710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc3710) · [`00bc3718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc3718) · [`00bc36ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc36d8.md#insn-00bc36ec)

~~~diff
- 00bc348c ["INT_ADD", "register:40f0:8", ["const:bc348c:8", "const:4:8"]]
- 00bc348c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3710 ["INT_ADD", "register:40f0:8", ["const:bc3710:8", "const:4:8"]]
+ 00bc3710 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc348c bytes c9620294
+ 00bc3710 bytes cc620294
- 00bc3494 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc3494 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3718 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc3718 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3494 bytes 801603f9
+ 00bc3718 bytes 805604f9
- 00bc3468 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc3468 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc36ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc36ec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3468 bytes 811643f9
+ 00bc36ec bytes 815644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-700124abbd046e5fce45157838e10dbf"></a>

### [`00bc34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc34c4.md) → [`00bc3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3748.md) _ZN8firebase13remote_config8internal11config_info11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc3764",
      "incomplete_value": false,
      "site": "00bc3768",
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
      "definition_site": "00bc34e0",
      "incomplete_value": false,
      "site": "00bc34e4",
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
      "definition_site": "00bc3774",
      "incomplete_value": true,
      "site": "00bc3780",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc34f0",
      "incomplete_value": true,
      "site": "00bc34fc",
      "value": [
        "LOAD",
        "8",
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
      "00bc3764",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc3774",
      "DATA",
      [
        "storage",
        "01127638",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3764",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc3774",
      "DATA",
      [
        "storage",
        "011278b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc34e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc34c4.md#insn-00bc34e4) · [`00bc34e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc34c4.md#insn-00bc34e0) · [`00bc34ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc34c4.md#insn-00bc34ec)
- 新版 [`00bc3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3748.md#insn-00bc3768) · [`00bc3764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3748.md#insn-00bc3764) · [`00bc3770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3748.md#insn-00bc3770)

~~~diff
- 00bc34e4 ["INT_ADD", "register:40f0:8", ["const:bc34e4:8", "const:4:8"]]
- 00bc34e4 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3768 ["INT_ADD", "register:40f0:8", ["const:bc3768:8", "const:4:8"]]
+ 00bc3768 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc34e4 bytes ef620294
+ 00bc3768 bytes f2620294
- 00bc34e0 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc34e0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc34e0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc34e0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3764 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc3764 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3764 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3764 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc34e0 bytes 008c1191
+ 00bc3764 bytes 00600f91
- 00bc34ec ["COPY", "tmp:0:8", ["const:638:8"]]
- 00bc34ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc34ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc34ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3770 ["COPY", "tmp:0:8", ["const:8b8:8"]]
+ 00bc3770 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3770 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3770 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc34ec bytes 08e11891
+ 00bc3770 bytes 08e12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-369935bea653cdf26b5e924a5738472a"></a>

### [`00bc3500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3500.md) → [`00bc3784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md) _ZN8firebase13remote_config8internal11config_info13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc37c4",
      "incomplete_value": true,
      "site": "00bc37c4",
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
            "const:8a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3540",
      "incomplete_value": true,
      "site": "00bc3540",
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
            "const:628:8"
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
      "definition_site": "00bc37a0",
      "incomplete_value": true,
      "site": "00bc37a0",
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
      "definition_site": "00bc351c",
      "incomplete_value": true,
      "site": "00bc351c",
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
        "00bc351c"
      ],
      [
        "FALL_THROUGH",
        "00bc37a0"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc37a0",
      "incomplete_value": true,
      "site": "00bc37c4",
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
      "definition_site": "00bc351c",
      "incomplete_value": true,
      "site": "00bc3540",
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
      "00bc3798",
      "READ",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc37a8",
      "PARAM",
      [
        "storage",
        "002a74e4",
        null,
        "string"
      ]
    ],
    [
      "00bc37c4",
      "WRITE",
      [
        "storage",
        "01127628",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3798",
      "READ",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc37a8",
      "PARAM",
      [
        "storage",
        "002a73cc",
        null,
        "string"
      ]
    ],
    [
      "00bc37c4",
      "WRITE",
      [
        "storage",
        "011278a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3500.md#insn-00bc3540) · [`00bc3514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3500.md#insn-00bc3514) · [`00bc3524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3500.md#insn-00bc3524)
- 新版 [`00bc37c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc37c4) · [`00bc3798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc3798) · [`00bc37a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3784.md#insn-00bc37a8)

~~~diff
- 00bc3540 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc3540 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc37c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc37c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3540 bytes 801603f9
+ 00bc37c4 bytes 805604f9
- 00bc3514 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00bc3514 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3798 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8a8:8"]]
+ 00bc3798 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3514 bytes 811643f9
+ 00bc3798 bytes 815644f9
- 00bc3524 ["COPY", "tmp:0:8", ["const:4e4:8"]]
- 00bc3524 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bc3524 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bc3524 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bc37a8 ["COPY", "tmp:0:8", ["const:3cc:8"]]
+ 00bc37a8 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc37a8 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc37a8 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bc3524 bytes 63901391
+ 00bc37a8 bytes 63300f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9b3234a0c66fe1c83aac1316874f60c"></a>

### [`00bc3570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3570.md) → [`00bc37f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md) _ZN8firebase13remote_config8internal11config_info10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc3810",
      "incomplete_value": false,
      "site": "00bc3814",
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
      "definition_site": "00bc358c",
      "incomplete_value": false,
      "site": "00bc3590",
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
      "definition_site": "00bc3820",
      "incomplete_value": true,
      "site": "00bc382c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc359c",
      "incomplete_value": true,
      "site": "00bc35a8",
      "value": [
        "LOAD",
        "8",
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
      "00bc3810",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc3820",
      "DATA",
      [
        "storage",
        "01127650",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc3810",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc3820",
      "DATA",
      [
        "storage",
        "011278d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3570.md#insn-00bc3590) · [`00bc358c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3570.md#insn-00bc358c) · [`00bc3598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3570.md#insn-00bc3598)
- 新版 [`00bc3814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc3814) · [`00bc3810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc3810) · [`00bc381c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc37f4.md#insn-00bc381c)

~~~diff
- 00bc3590 ["INT_ADD", "register:40f0:8", ["const:bc3590:8", "const:4:8"]]
- 00bc3590 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3814 ["INT_ADD", "register:40f0:8", ["const:bc3814:8", "const:4:8"]]
+ 00bc3814 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3590 bytes c4620294
+ 00bc3814 bytes c7620294
- 00bc358c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc358c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc358c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc358c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3810 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc3810 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3810 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3810 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc358c bytes 00681891
+ 00bc3810 bytes 003c1691
- 00bc3598 ["COPY", "tmp:0:8", ["const:650:8"]]
- 00bc3598 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3598 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3598 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc381c ["COPY", "tmp:0:8", ["const:8d0:8"]]
+ 00bc381c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc381c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc381c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3598 bytes 08411991
+ 00bc381c bytes 08412391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcbb326140e3c800602933e4b9e998fa"></a>

### [`00bc35ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ac.md) → [`00bc3830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md) _ZN8firebase13remote_config8internal15config_settings19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFile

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
      "definition_site": "00bc385c",
      "incomplete_value": true,
      "site": "00bc385c",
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
    "old": {
      "definition_site": "00bc35d8",
      "incomplete_value": true,
      "site": "00bc35d8",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc3844",
      "incomplete_value": true,
      "site": "00bc3844",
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
      "definition_site": "00bc35c0",
      "incomplete_value": true,
      "site": "00bc35c0",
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
      "definition_site": "00bc3850",
      "incomplete_value": false,
      "site": "00bc3854",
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
            "const:c07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc35cc",
      "incomplete_value": false,
      "site": "00bc35d0",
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
            "const:c9b:8"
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
      "00bc3840",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3850",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc385c",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3840",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3850",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc385c",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc35d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ac.md#insn-00bc35d0) · [`00bc35d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ac.md#insn-00bc35d8) · [`00bc35bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ac.md#insn-00bc35bc)
- 新版 [`00bc3854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc3854) · [`00bc385c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc385c) · [`00bc3840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3830.md#insn-00bc3840)

~~~diff
- 00bc35d0 ["INT_ADD", "register:40f0:8", ["const:bc35d0:8", "const:4:8"]]
- 00bc35d0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3854 ["INT_ADD", "register:40f0:8", ["const:bc3854:8", "const:4:8"]]
+ 00bc3854 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc35d0 bytes 78620294
+ 00bc3854 bytes 7b620294
- 00bc35d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc35d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc385c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc385c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc35d8 bytes 602e03f9
+ 00bc385c bytes 606e04f9
- 00bc35bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc35bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3840 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc3840 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc35bc bytes 682e43f9
+ 00bc3840 bytes 686e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e632d423e10200d1d48f47fa9453756"></a>

### [`00bc35ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ec.md) → [`00bc3870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3870.md) _ZN8firebase13remote_config8internal15config_settings19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFile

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
      "definition_site": "00bc389c",
      "incomplete_value": true,
      "site": "00bc389c",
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
    "old": {
      "definition_site": "00bc3618",
      "incomplete_value": true,
      "site": "00bc3618",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc3884",
      "incomplete_value": true,
      "site": "00bc3884",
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
      "definition_site": "00bc3600",
      "incomplete_value": true,
      "site": "00bc3600",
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
      "definition_site": "00bc388c",
      "incomplete_value": false,
      "site": "00bc3894",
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
            "const:c07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3608",
      "incomplete_value": false,
      "site": "00bc3610",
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
            "const:c9b:8"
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
      "00bc3880",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc388c",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc389c",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3880",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc388c",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc389c",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ec.md#insn-00bc3610) · [`00bc3618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ec.md#insn-00bc3618) · [`00bc35fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc35ec.md#insn-00bc35fc)
- 新版 [`00bc3894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3870.md#insn-00bc3894) · [`00bc389c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3870.md#insn-00bc389c) · [`00bc3880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3870.md#insn-00bc3880)

~~~diff
- 00bc3610 ["INT_ADD", "register:40f0:8", ["const:bc3610:8", "const:4:8"]]
- 00bc3610 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3894 ["INT_ADD", "register:40f0:8", ["const:bc3894:8", "const:4:8"]]
+ 00bc3894 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3610 bytes 68620294
+ 00bc3894 bytes 6b620294
- 00bc3618 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc3618 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc389c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc389c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3618 bytes 602e03f9
+ 00bc389c bytes 606e04f9
- 00bc35fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc35fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3880 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc3880 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc35fc bytes 682e43f9
+ 00bc3880 bytes 686e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-356806405ad90a82ce9f5a51342e725e"></a>

### [`00bc362c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc362c.md) → [`00bc38b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md) _ZN8firebase13remote_config8internal15config_settings10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc38e0",
      "incomplete_value": true,
      "site": "00bc38e0",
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
    "old": {
      "definition_site": "00bc365c",
      "incomplete_value": true,
      "site": "00bc365c",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc38c4",
      "incomplete_value": true,
      "site": "00bc38c4",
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
      "definition_site": "00bc3640",
      "incomplete_value": true,
      "site": "00bc3640",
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
      "definition_site": "00bc38d0",
      "incomplete_value": false,
      "site": "00bc38d8",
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
            "const:c07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc364c",
      "incomplete_value": false,
      "site": "00bc3654",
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
            "const:c9b:8"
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
      "00bc38c0",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc38d0",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc38e0",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc38c0",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc38d0",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc38e0",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc362c.md#insn-00bc3654) · [`00bc365c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc362c.md#insn-00bc365c) · [`00bc363c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc362c.md#insn-00bc363c)
- 新版 [`00bc38d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38d8) · [`00bc38e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38e0) · [`00bc38c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38b0.md#insn-00bc38c0)

~~~diff
- 00bc3654 ["INT_ADD", "register:40f0:8", ["const:bc3654:8", "const:4:8"]]
- 00bc3654 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc38d8 ["INT_ADD", "register:40f0:8", ["const:bc38d8:8", "const:4:8"]]
+ 00bc38d8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3654 bytes 57620294
+ 00bc38d8 bytes 5a620294
- 00bc365c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc365c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc38e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc38e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc365c bytes 602e03f9
+ 00bc38e0 bytes 606e04f9
- 00bc363c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc363c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc38c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc38c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc363c bytes 682e43f9
+ 00bc38c0 bytes 686e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5195db6b1e92bc37ac33b813e4616b7d"></a>

### [`00bc3670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3670.md) → [`00bc38f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md) _ZN8firebase13remote_config8internal15config_settings10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3924",
      "incomplete_value": true,
      "site": "00bc3924",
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
    "old": {
      "definition_site": "00bc36a0",
      "incomplete_value": true,
      "site": "00bc36a0",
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
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc3908",
      "incomplete_value": true,
      "site": "00bc3908",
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
      "definition_site": "00bc3684",
      "incomplete_value": true,
      "site": "00bc3684",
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
      "definition_site": "00bc3910",
      "incomplete_value": false,
      "site": "00bc391c",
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
            "const:c07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc368c",
      "incomplete_value": false,
      "site": "00bc3698",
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
            "const:c9b:8"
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
      "00bc3904",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3910",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc3924",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3904",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3910",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc3924",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3670.md#insn-00bc3698) · [`00bc36a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3670.md#insn-00bc36a0) · [`00bc3680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3670.md#insn-00bc3680)
- 新版 [`00bc391c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc391c) · [`00bc3924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc3924) · [`00bc3904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc38f4.md#insn-00bc3904)

~~~diff
- 00bc3698 ["INT_ADD", "register:40f0:8", ["const:bc3698:8", "const:4:8"]]
- 00bc3698 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc391c ["INT_ADD", "register:40f0:8", ["const:bc391c:8", "const:4:8"]]
+ 00bc391c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3698 bytes 46620294
+ 00bc391c bytes 49620294
- 00bc36a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc36a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3924 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc3924 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc36a0 bytes 602e03f9
+ 00bc3924 bytes 606e04f9
- 00bc3680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:658:8"]]
- 00bc3680 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3904 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8d8:8"]]
+ 00bc3904 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3680 bytes 682e43f9
+ 00bc3904 bytes 686e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f6d530f6a86d2272dc32d749e06c0fa"></a>

### [`00bc36c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc36c0.md) → [`00bc3944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md) _ZN8firebase13remote_config8internal15config_settings15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc399c",
      "incomplete_value": true,
      "site": "00bc399c",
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
    "old": {
      "definition_site": "00bc3718",
      "incomplete_value": true,
      "site": "00bc3718",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00bc3978",
      "incomplete_value": true,
      "site": "00bc3984",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "old": {
      "definition_site": "00bc36f4",
      "incomplete_value": true,
      "site": "00bc3700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bc3958",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3978",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc399c",
      "WRITE",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3958",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3978",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc399c",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc36c0.md#insn-00bc3700) · [`00bc3718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc36c0.md#insn-00bc3718) · [`00bc36d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc36c0.md#insn-00bc36d4)
- 新版 [`00bc3984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc3984) · [`00bc399c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc399c) · [`00bc3958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3944.md#insn-00bc3958)

~~~diff
- 00bc3700 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3700 ["INT_ADD", "register:40f0:8", ["const:bc3700:8", "const:4:8"]]
- 00bc3700 ["CALLIND", null, ["register:0:8"]]
+ 00bc3984 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc3984 ["INT_ADD", "register:40f0:8", ["const:bc3984:8", "const:4:8"]]
+ 00bc3984 ["CALLIND", null, ["register:0:8"]]
- 00bc3700 bytes 00013fd6
+ 00bc3984 bytes 00013fd6
- 00bc3718 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3718 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:660:8"]]
- 00bc3718 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc399c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc399c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:8e0:8"]]
+ 00bc399c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3718 bytes a0821939
+ 00bc399c bytes a0822339
- 00bc36d4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:660:8"]]
- 00bc36d4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc36d4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc3958 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:8e0:8"]]
+ 00bc3958 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3958 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc36d4 bytes a8825939
+ 00bc3958 bytes a8826339
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-200ffe8918ff7361b35c1becf5512a41"></a>

### [`00bc372c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc372c.md) → [`00bc39b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md) _ZN8firebase13remote_config8internal15config_settings12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc39ec",
      "incomplete_value": true,
      "site": "00bc39ec",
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
    "old": {
      "definition_site": "00bc3768",
      "incomplete_value": true,
      "site": "00bc3768",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc3a0c",
      "incomplete_value": true,
      "site": "00bc3a0c",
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
    "old": {
      "definition_site": "00bc3788",
      "incomplete_value": true,
      "site": "00bc3788",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc39c8",
      "incomplete_value": true,
      "site": "00bc39c8",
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
      "definition_site": "00bc3744",
      "incomplete_value": true,
      "site": "00bc3744",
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
      "00bc39c4",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc39d0",
      "READ",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc39ec",
      "WRITE",
      [
        "storage",
        "01127660",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc39c4",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc39d0",
      "READ",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc39ec",
      "WRITE",
      [
        "storage",
        "011278e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc372c.md#insn-00bc3768) · [`00bc3784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc372c.md#insn-00bc3784) · [`00bc3788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc372c.md#insn-00bc3788)
- 新版 [`00bc39ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc39ec) · [`00bc3a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc3a08) · [`00bc3a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc39b0.md#insn-00bc3a0c)

~~~diff
- 00bc3768 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3768 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3768 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:660:8"]]
- 00bc3768 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc39ec ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc39ec ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc39ec ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:8e0:8"]]
+ 00bc39ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3768 bytes bf821939
+ 00bc39ec bytes bf822339
- 00bc3784 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3784 ["INT_ADD", "register:40f0:8", ["const:bc3784:8", "const:4:8"]]
- 00bc3784 ["CALLIND", null, ["register:0:8"]]
+ 00bc3a08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc3a08 ["INT_ADD", "register:40f0:8", ["const:bc3a08:8", "const:4:8"]]
+ 00bc3a08 ["CALLIND", null, ["register:0:8"]]
- 00bc3784 bytes 00013fd6
+ 00bc3a08 bytes 00013fd6
- 00bc3788 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bc3788 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc3788 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc3a0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00bc3a0c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc3a0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc3788 bytes 9f2e03f9
+ 00bc3a0c bytes 9f6e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3eedbcf57b1c21322c24478a4e02e10"></a>

### [`00bc379c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc379c.md) → [`00bc3a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md) _ZN8firebase13remote_config8internal15config_settings14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3a60",
      "incomplete_value": true,
      "site": "00bc3a60",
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
    "old": {
      "definition_site": "00bc37dc",
      "incomplete_value": true,
      "site": "00bc37dc",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc3a3c",
      "incomplete_value": true,
      "site": "00bc3a3c",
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
      "definition_site": "00bc37b8",
      "incomplete_value": true,
      "site": "00bc37b8",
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
      "definition_site": "00bc3a44",
      "incomplete_value": false,
      "site": "00bc3a58",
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
            "const:c07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc37c0",
      "incomplete_value": false,
      "site": "00bc37d4",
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
            "const:c9b:8"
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
      "00bc3a34",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3a44",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc3a60",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3a34",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3a44",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc3a60",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc37d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc379c.md#insn-00bc37d4) · [`00bc37dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc379c.md#insn-00bc37dc) · [`00bc37b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc379c.md#insn-00bc37b0)
- 新版 [`00bc3a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a58) · [`00bc3a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a60) · [`00bc3a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a20.md#insn-00bc3a34)

~~~diff
- 00bc37d4 ["INT_ADD", "register:40f0:8", ["const:bc37d4:8", "const:4:8"]]
- 00bc37d4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3a58 ["INT_ADD", "register:40f0:8", ["const:bc3a58:8", "const:4:8"]]
+ 00bc3a58 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc37d4 bytes f7610294
+ 00bc3a58 bytes fa610294
- 00bc37dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bc37dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3a60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00bc3a60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc37dc bytes 802e03f9
+ 00bc3a60 bytes 806e04f9
- 00bc37b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bc37b0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3a34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00bc3a34 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc37b0 bytes 812e43f9
+ 00bc3a34 bytes 816e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2142edfdb25c3c4bad25f9e4cf7ae6c"></a>

### [`00bc380c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc380c.md) → [`00bc3a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md) _ZN8firebase13remote_config8internal15config_settings11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc3aac",
      "incomplete_value": false,
      "site": "00bc3ab0",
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
      "definition_site": "00bc3828",
      "incomplete_value": false,
      "site": "00bc382c",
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
      "definition_site": "00bc3abc",
      "incomplete_value": true,
      "site": "00bc3ac8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc3838",
      "incomplete_value": true,
      "site": "00bc3844",
      "value": [
        "LOAD",
        "8",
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
      "00bc3aac",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc3abc",
      "DATA",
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
      "00bc3aac",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc3abc",
      "DATA",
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

- 旧版 [`00bc382c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc380c.md#insn-00bc382c) · [`00bc3828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc380c.md#insn-00bc3828) · [`00bc3834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc380c.md#insn-00bc3834)
- 新版 [`00bc3ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3ab0) · [`00bc3aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3aac) · [`00bc3ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3a90.md#insn-00bc3ab8)

~~~diff
- 00bc382c ["INT_ADD", "register:40f0:8", ["const:bc382c:8", "const:4:8"]]
- 00bc382c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3ab0 ["INT_ADD", "register:40f0:8", ["const:bc3ab0:8", "const:4:8"]]
+ 00bc3ab0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc382c bytes 1d620294
+ 00bc3ab0 bytes 20620294
- 00bc3828 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc3828 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3828 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3828 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3aac ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc3aac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3aac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3aac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3828 bytes 008c1191
+ 00bc3aac bytes 00600f91
- 00bc3834 ["COPY", "tmp:0:8", ["const:668:8"]]
- 00bc3834 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3834 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3834 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3ab8 ["COPY", "tmp:0:8", ["const:8e8:8"]]
+ 00bc3ab8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3ab8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3ab8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3834 bytes 08a11991
+ 00bc3ab8 bytes 08a12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56ba54f6ee50fba03228bb04af6b1f7e"></a>

### [`00bc3848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3848.md) → [`00bc3acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md) _ZN8firebase13remote_config8internal15config_settings13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3b0c",
      "incomplete_value": true,
      "site": "00bc3b0c",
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
    "old": {
      "definition_site": "00bc3888",
      "incomplete_value": true,
      "site": "00bc3888",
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
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc3ae8",
      "incomplete_value": true,
      "site": "00bc3ae8",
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
      "definition_site": "00bc3864",
      "incomplete_value": true,
      "site": "00bc3864",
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
        "00bc3864"
      ],
      [
        "FALL_THROUGH",
        "00bc3ae8"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc3ae8",
      "incomplete_value": true,
      "site": "00bc3b0c",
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
      "definition_site": "00bc3864",
      "incomplete_value": true,
      "site": "00bc3888",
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
      "00bc3ae0",
      "READ",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3af0",
      "PARAM",
      [
        "storage",
        "002b8c9b",
        null,
        "string"
      ]
    ],
    [
      "00bc3b0c",
      "WRITE",
      [
        "storage",
        "01127658",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3ae0",
      "READ",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3af0",
      "PARAM",
      [
        "storage",
        "002b8c07",
        null,
        "string"
      ]
    ],
    [
      "00bc3b0c",
      "WRITE",
      [
        "storage",
        "011278d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3848.md#insn-00bc3888) · [`00bc385c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3848.md#insn-00bc385c) · [`00bc386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3848.md#insn-00bc386c)
- 新版 [`00bc3b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3b0c) · [`00bc3ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3ae0) · [`00bc3af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3acc.md#insn-00bc3af0)

~~~diff
- 00bc3888 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bc3888 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3b0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00bc3b0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3888 bytes 802e03f9
+ 00bc3b0c bytes 806e04f9
- 00bc385c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:658:8"]]
- 00bc385c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3ae0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8d8:8"]]
+ 00bc3ae0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc385c bytes 812e43f9
+ 00bc3ae0 bytes 816e44f9
- 00bc386c ["COPY", "tmp:0:8", ["const:c9b:8"]]
- 00bc386c ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bc386c ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bc386c ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bc3af0 ["COPY", "tmp:0:8", ["const:c07:8"]]
+ 00bc3af0 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc3af0 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc3af0 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bc386c bytes 636c3291
+ 00bc3af0 bytes 631c3091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9def87984c4e72848134742bee09353e"></a>

### [`00bc38b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38b8.md) → [`00bc3b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md) _ZN8firebase13remote_config8internal15config_settings10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc3b58",
      "incomplete_value": false,
      "site": "00bc3b5c",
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
      "definition_site": "00bc38d4",
      "incomplete_value": false,
      "site": "00bc38d8",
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
      "definition_site": "00bc3b68",
      "incomplete_value": true,
      "site": "00bc3b74",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc38e4",
      "incomplete_value": true,
      "site": "00bc38f0",
      "value": [
        "LOAD",
        "8",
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
      "00bc3b58",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc3b68",
      "DATA",
      [
        "storage",
        "01127678",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc3b58",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc3b68",
      "DATA",
      [
        "storage",
        "011278f8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc38d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38b8.md#insn-00bc38d8) · [`00bc38d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38b8.md#insn-00bc38d4) · [`00bc38e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38b8.md#insn-00bc38e0)
- 新版 [`00bc3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b5c) · [`00bc3b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b58) · [`00bc3b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b3c.md#insn-00bc3b64)

~~~diff
- 00bc38d8 ["INT_ADD", "register:40f0:8", ["const:bc38d8:8", "const:4:8"]]
- 00bc38d8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3b5c ["INT_ADD", "register:40f0:8", ["const:bc3b5c:8", "const:4:8"]]
+ 00bc3b5c ["CALL", null, ["callee:00c5c330:8"]]
- 00bc38d8 bytes f2610294
+ 00bc3b5c bytes f5610294
- 00bc38d4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc38d4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc38d4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc38d4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3b58 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc3b58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3b58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3b58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc38d4 bytes 00681891
+ 00bc3b58 bytes 003c1691
- 00bc38e0 ["COPY", "tmp:0:8", ["const:678:8"]]
- 00bc38e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc38e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc38e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3b64 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 00bc3b64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3b64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3b64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc38e0 bytes 08e11991
+ 00bc3b64 bytes 08e12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c2a0fdf8b288496adc2c96efef3a2ed"></a>

### [`00bc38f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38f4.md) → [`00bc3b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md) _ZN8firebase13remote_config8internal23config_settings_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embe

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
      "definition_site": "00bc3ba4",
      "incomplete_value": true,
      "site": "00bc3ba4",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3920",
      "incomplete_value": true,
      "site": "00bc3920",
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
            "const:680:8"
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
      "definition_site": "00bc3b8c",
      "incomplete_value": true,
      "site": "00bc3b8c",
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
      "definition_site": "00bc3908",
      "incomplete_value": true,
      "site": "00bc3908",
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
      "definition_site": "00bc3b98",
      "incomplete_value": false,
      "site": "00bc3b9c",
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
            "const:bc5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3914",
      "incomplete_value": false,
      "site": "00bc3918",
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
            "const:c68:8"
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
      "00bc3b88",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3b98",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3ba4",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3b88",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3b98",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3ba4",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38f4.md#insn-00bc3918) · [`00bc3920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38f4.md#insn-00bc3920) · [`00bc3904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc38f4.md#insn-00bc3904)
- 新版 [`00bc3b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3b9c) · [`00bc3ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3ba4) · [`00bc3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3b78.md#insn-00bc3b88)

~~~diff
- 00bc3918 ["INT_ADD", "register:40f0:8", ["const:bc3918:8", "const:4:8"]]
- 00bc3918 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3b9c ["INT_ADD", "register:40f0:8", ["const:bc3b9c:8", "const:4:8"]]
+ 00bc3b9c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3918 bytes a6610294
+ 00bc3b9c bytes a9610294
- 00bc3920 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc3920 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3ba4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3ba4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3920 bytes 604203f9
+ 00bc3ba4 bytes 608204f9
- 00bc3904 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc3904 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3b88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3b88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3904 bytes 684243f9
+ 00bc3b88 bytes 688244f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3be16ce5c3135376ec372808b838f390"></a>

### [`00bc3934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3934.md) → [`00bc3bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md) _ZN8firebase13remote_config8internal23config_settings_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embe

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
      "definition_site": "00bc3be4",
      "incomplete_value": true,
      "site": "00bc3be4",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3960",
      "incomplete_value": true,
      "site": "00bc3960",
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
            "const:680:8"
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
      "definition_site": "00bc3bcc",
      "incomplete_value": true,
      "site": "00bc3bcc",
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
      "definition_site": "00bc3948",
      "incomplete_value": true,
      "site": "00bc3948",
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
      "definition_site": "00bc3bd4",
      "incomplete_value": false,
      "site": "00bc3bdc",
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
            "const:bc5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3950",
      "incomplete_value": false,
      "site": "00bc3958",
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
            "const:c68:8"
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
      "00bc3bc8",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3bd4",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3be4",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3bc8",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3bd4",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3be4",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3934.md#insn-00bc3958) · [`00bc3960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3934.md#insn-00bc3960) · [`00bc3944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3934.md#insn-00bc3944)
- 新版 [`00bc3bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3bdc) · [`00bc3be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3be4) · [`00bc3bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bb8.md#insn-00bc3bc8)

~~~diff
- 00bc3958 ["INT_ADD", "register:40f0:8", ["const:bc3958:8", "const:4:8"]]
- 00bc3958 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3bdc ["INT_ADD", "register:40f0:8", ["const:bc3bdc:8", "const:4:8"]]
+ 00bc3bdc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3958 bytes 96610294
+ 00bc3bdc bytes 99610294
- 00bc3960 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc3960 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3be4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3be4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3960 bytes 604203f9
+ 00bc3be4 bytes 608204f9
- 00bc3944 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc3944 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3bc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3bc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3944 bytes 684243f9
+ 00bc3bc8 bytes 688244f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aae71ee558e71dcec646d8ffccfd2316"></a>

### [`00bc3974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3974.md) → [`00bc3bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bf8.md) _ZN8firebase13remote_config8internal23config_settings_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc3c28",
      "incomplete_value": true,
      "site": "00bc3c28",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc39a4",
      "incomplete_value": true,
      "site": "00bc39a4",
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
            "const:680:8"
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
      "definition_site": "00bc3c0c",
      "incomplete_value": true,
      "site": "00bc3c0c",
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
      "definition_site": "00bc3988",
      "incomplete_value": true,
      "site": "00bc3988",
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
      "definition_site": "00bc3c18",
      "incomplete_value": false,
      "site": "00bc3c20",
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
            "const:bc5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3994",
      "incomplete_value": false,
      "site": "00bc399c",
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
            "const:c68:8"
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
      "00bc3c08",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3c18",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3c28",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3c08",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3c18",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3c28",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc399c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3974.md#insn-00bc399c) · [`00bc39a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3974.md#insn-00bc39a4) · [`00bc3984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3974.md#insn-00bc3984)
- 新版 [`00bc3c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bf8.md#insn-00bc3c20) · [`00bc3c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bf8.md#insn-00bc3c28) · [`00bc3c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3bf8.md#insn-00bc3c08)

~~~diff
- 00bc399c ["INT_ADD", "register:40f0:8", ["const:bc399c:8", "const:4:8"]]
- 00bc399c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3c20 ["INT_ADD", "register:40f0:8", ["const:bc3c20:8", "const:4:8"]]
+ 00bc3c20 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc399c bytes 85610294
+ 00bc3c20 bytes 88610294
- 00bc39a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc39a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3c28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3c28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc39a4 bytes 604203f9
+ 00bc3c28 bytes 608204f9
- 00bc3984 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc3984 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3c08 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3c08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3984 bytes 684243f9
+ 00bc3c08 bytes 688244f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d89cea69a7c09a585a33a4453fe1692"></a>

### [`00bc39b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc39b8.md) → [`00bc3c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md) _ZN8firebase13remote_config8internal23config_settings_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3c6c",
      "incomplete_value": true,
      "site": "00bc3c6c",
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
            "const:900:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc39e8",
      "incomplete_value": true,
      "site": "00bc39e8",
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
            "const:680:8"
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
      "definition_site": "00bc3c50",
      "incomplete_value": true,
      "site": "00bc3c50",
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
      "definition_site": "00bc39cc",
      "incomplete_value": true,
      "site": "00bc39cc",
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
        "00bc39cc"
      ],
      [
        "FALL_THROUGH",
        "00bc3c50"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc3c50",
      "incomplete_value": true,
      "site": "00bc3c6c",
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
      "definition_site": "00bc39cc",
      "incomplete_value": true,
      "site": "00bc39e8",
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
      "00bc3c4c",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3c58",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3c6c",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3c4c",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3c58",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3c6c",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc39b8.md#insn-00bc39e8) · [`00bc39c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc39b8.md#insn-00bc39c8) · [`00bc39d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc39b8.md#insn-00bc39d4)
- 新版 [`00bc3c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c6c) · [`00bc3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c4c) · [`00bc3c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c3c.md#insn-00bc3c58)

~~~diff
- 00bc39e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc39e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3c6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3c6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc39e8 bytes 604203f9
+ 00bc3c6c bytes 608204f9
- 00bc39c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:680:8"]]
- 00bc39c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3c4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:900:8"]]
+ 00bc3c4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc39c8 bytes 684243f9
+ 00bc3c4c bytes 688244f9
- 00bc39d4 ["COPY", "tmp:0:8", ["const:c68:8"]]
- 00bc39d4 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bc39d4 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bc39d4 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bc3c58 ["COPY", "tmp:0:8", ["const:bc5:8"]]
+ 00bc3c58 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc3c58 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc3c58 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bc39d4 bytes 63a03191
+ 00bc3c58 bytes 63142f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f3b7d455e96bb5f0f939119b3caf7db"></a>

### [`00bc3a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a08.md) → [`00bc3c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md) _ZN8firebase13remote_config8internal23config_settings_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc3ce4",
      "incomplete_value": true,
      "site": "00bc3ce4",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3a60",
      "incomplete_value": true,
      "site": "00bc3a60",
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
            "const:688:8"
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
      "definition_site": "00bc3cc0",
      "incomplete_value": true,
      "site": "00bc3ccc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bc3a3c",
      "incomplete_value": true,
      "site": "00bc3a48",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bc3ca0",
      "READ",
      [
        "storage",
        "01127688",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3cc0",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3ce4",
      "WRITE",
      [
        "storage",
        "01127688",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3ca0",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3cc0",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3ce4",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a08.md#insn-00bc3a48) · [`00bc3a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a08.md#insn-00bc3a60) · [`00bc3a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a08.md#insn-00bc3a1c)
- 新版 [`00bc3ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3ccc) · [`00bc3ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3ce4) · [`00bc3ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3c8c.md#insn-00bc3ca0)

~~~diff
- 00bc3a48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3a48 ["INT_ADD", "register:40f0:8", ["const:bc3a48:8", "const:4:8"]]
- 00bc3a48 ["CALLIND", null, ["register:0:8"]]
+ 00bc3ccc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc3ccc ["INT_ADD", "register:40f0:8", ["const:bc3ccc:8", "const:4:8"]]
+ 00bc3ccc ["CALLIND", null, ["register:0:8"]]
- 00bc3a48 bytes 00013fd6
+ 00bc3ccc bytes 00013fd6
- 00bc3a60 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3a60 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:688:8"]]
- 00bc3a60 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc3ce4 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc3ce4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:908:8"]]
+ 00bc3ce4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3a60 bytes a0221a39
+ 00bc3ce4 bytes a0222439
- 00bc3a1c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:688:8"]]
- 00bc3a1c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc3a1c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc3ca0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:908:8"]]
+ 00bc3ca0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3ca0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc3a1c bytes a8225a39
+ 00bc3ca0 bytes a8226439
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-766fdd708ec806fffeb73244d4e3b0ac"></a>

### [`00bc3a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a74.md) → [`00bc3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md) _ZN8firebase13remote_config8internal23config_settings_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc3d34",
      "incomplete_value": true,
      "site": "00bc3d34",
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
            "const:908:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ab0",
      "incomplete_value": true,
      "site": "00bc3ab0",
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
            "const:688:8"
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
      "definition_site": "00bc3d54",
      "incomplete_value": true,
      "site": "00bc3d54",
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
    "old": {
      "definition_site": "00bc3ad0",
      "incomplete_value": true,
      "site": "00bc3ad0",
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
            "const:680:8"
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
      "definition_site": "00bc3d10",
      "incomplete_value": true,
      "site": "00bc3d10",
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
      "definition_site": "00bc3a8c",
      "incomplete_value": true,
      "site": "00bc3a8c",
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
      "00bc3d0c",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3d18",
      "READ",
      [
        "storage",
        "01127688",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3d34",
      "WRITE",
      [
        "storage",
        "01127688",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3d0c",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3d18",
      "READ",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc3d34",
      "WRITE",
      [
        "storage",
        "01127908",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a74.md#insn-00bc3ab0) · [`00bc3acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a74.md#insn-00bc3acc) · [`00bc3ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3a74.md#insn-00bc3ad0)
- 新版 [`00bc3d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d34) · [`00bc3d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d50) · [`00bc3d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3cf8.md#insn-00bc3d54)

~~~diff
- 00bc3ab0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3ab0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3ab0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:688:8"]]
- 00bc3ab0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc3d34 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc3d34 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc3d34 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:908:8"]]
+ 00bc3d34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3ab0 bytes bf221a39
+ 00bc3d34 bytes bf222439
- 00bc3acc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3acc ["INT_ADD", "register:40f0:8", ["const:bc3acc:8", "const:4:8"]]
- 00bc3acc ["CALLIND", null, ["register:0:8"]]
+ 00bc3d50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc3d50 ["INT_ADD", "register:40f0:8", ["const:bc3d50:8", "const:4:8"]]
+ 00bc3d50 ["CALLIND", null, ["register:0:8"]]
- 00bc3acc bytes 00013fd6
+ 00bc3d50 bytes 00013fd6
- 00bc3ad0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:680:8"]]
- 00bc3ad0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc3ad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc3d54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00bc3d54 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc3d54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc3ad0 bytes 9f4203f9
+ 00bc3d54 bytes 9f8204f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-002cee7a8ee6a989b4aac91a3072d61e"></a>

### [`00bc3ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ae4.md) → [`00bc3d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md) _ZN8firebase13remote_config8internal23config_settings_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3da8",
      "incomplete_value": true,
      "site": "00bc3da8",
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
    "old": {
      "definition_site": "00bc3b24",
      "incomplete_value": true,
      "site": "00bc3b24",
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
            "const:680:8"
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
      "definition_site": "00bc3d84",
      "incomplete_value": true,
      "site": "00bc3d84",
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
      "definition_site": "00bc3b00",
      "incomplete_value": true,
      "site": "00bc3b00",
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
      "definition_site": "00bc3d8c",
      "incomplete_value": true,
      "site": "00bc3da0",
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
            "const:bc5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3b08",
      "incomplete_value": true,
      "site": "00bc3b1c",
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
            "const:c68:8"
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
      "00bc3d7c",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3d8c",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3da8",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3d7c",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3d8c",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3da8",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ae4.md#insn-00bc3b1c) · [`00bc3b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ae4.md#insn-00bc3b24) · [`00bc3af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ae4.md#insn-00bc3af8)
- 新版 [`00bc3da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3da0) · [`00bc3da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3da8) · [`00bc3d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3d68.md#insn-00bc3d7c)

~~~diff
- 00bc3b1c ["INT_ADD", "register:40f0:8", ["const:bc3b1c:8", "const:4:8"]]
- 00bc3b1c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3da0 ["INT_ADD", "register:40f0:8", ["const:bc3da0:8", "const:4:8"]]
+ 00bc3da0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3b1c bytes 25610294
+ 00bc3da0 bytes 28610294
- 00bc3b24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:680:8"]]
- 00bc3b24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3da8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00bc3da8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3b24 bytes 804203f9
+ 00bc3da8 bytes 808204f9
- 00bc3af8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:680:8"]]
- 00bc3af8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3d7c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00bc3d7c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3af8 bytes 814243f9
+ 00bc3d7c bytes 818244f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f09a52aafb4bd253c84b8ba3968f3e15"></a>

### [`00bc3b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b54.md) → [`00bc3dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md) _ZN8firebase13remote_config8internal23config_settings_builder11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc3df4",
      "incomplete_value": false,
      "site": "00bc3df8",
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
      "definition_site": "00bc3b70",
      "incomplete_value": false,
      "site": "00bc3b74",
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
      "definition_site": "00bc3e04",
      "incomplete_value": true,
      "site": "00bc3e10",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc3b80",
      "incomplete_value": true,
      "site": "00bc3b8c",
      "value": [
        "LOAD",
        "8",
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
      "00bc3df4",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc3e04",
      "DATA",
      [
        "storage",
        "01127690",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3df4",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc3e04",
      "DATA",
      [
        "storage",
        "01127910",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3b74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b54.md#insn-00bc3b74) · [`00bc3b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b54.md#insn-00bc3b70) · [`00bc3b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b54.md#insn-00bc3b7c)
- 新版 [`00bc3df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3df8) · [`00bc3df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3df4) · [`00bc3e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3dd8.md#insn-00bc3e00)

~~~diff
- 00bc3b74 ["INT_ADD", "register:40f0:8", ["const:bc3b74:8", "const:4:8"]]
- 00bc3b74 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3df8 ["INT_ADD", "register:40f0:8", ["const:bc3df8:8", "const:4:8"]]
+ 00bc3df8 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3b74 bytes 4b610294
+ 00bc3df8 bytes 4e610294
- 00bc3b70 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc3b70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3b70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3b70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3df4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc3df4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3df4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3df4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3b70 bytes 008c1191
+ 00bc3df4 bytes 00600f91
- 00bc3b7c ["COPY", "tmp:0:8", ["const:690:8"]]
- 00bc3b7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3b7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3b7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3e00 ["COPY", "tmp:0:8", ["const:910:8"]]
+ 00bc3e00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3e00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3e00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3b7c bytes 08411a91
+ 00bc3e00 bytes 08412491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4d2495a67ec36b4459e827bc158534a"></a>

### [`00bc3b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b90.md) → [`00bc3e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md) _ZN8firebase13remote_config8internal23config_settings_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3e54",
      "incomplete_value": true,
      "site": "00bc3e54",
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
    "old": {
      "definition_site": "00bc3bd0",
      "incomplete_value": true,
      "site": "00bc3bd0",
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
            "const:680:8"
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
      "definition_site": "00bc3e30",
      "incomplete_value": true,
      "site": "00bc3e30",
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
      "definition_site": "00bc3bac",
      "incomplete_value": true,
      "site": "00bc3bac",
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
      "definition_site": "00bc3e38",
      "incomplete_value": false,
      "site": "00bc3e4c",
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
            "const:bc5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3bb4",
      "incomplete_value": false,
      "site": "00bc3bc8",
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
            "const:c68:8"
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
      "00bc3e28",
      "READ",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3e38",
      "PARAM",
      [
        "storage",
        "002b9c68",
        null,
        "string"
      ]
    ],
    [
      "00bc3e54",
      "WRITE",
      [
        "storage",
        "01127680",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3e28",
      "READ",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3e38",
      "PARAM",
      [
        "storage",
        "002b9bc5",
        null,
        "string"
      ]
    ],
    [
      "00bc3e54",
      "WRITE",
      [
        "storage",
        "01127900",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b90.md#insn-00bc3bc8) · [`00bc3bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b90.md#insn-00bc3bd0) · [`00bc3ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3b90.md#insn-00bc3ba4)
- 新版 [`00bc3e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e4c) · [`00bc3e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e54) · [`00bc3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e14.md#insn-00bc3e28)

~~~diff
- 00bc3bc8 ["INT_ADD", "register:40f0:8", ["const:bc3bc8:8", "const:4:8"]]
- 00bc3bc8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3e4c ["INT_ADD", "register:40f0:8", ["const:bc3e4c:8", "const:4:8"]]
+ 00bc3e4c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3bc8 bytes fa600294
+ 00bc3e4c bytes fd600294
- 00bc3bd0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:680:8"]]
- 00bc3bd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3e54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00bc3e54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3bd0 bytes 804203f9
+ 00bc3e54 bytes 808204f9
- 00bc3ba4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:680:8"]]
- 00bc3ba4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3e28 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:900:8"]]
+ 00bc3e28 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3ba4 bytes 814243f9
+ 00bc3e28 bytes 818244f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45e0355c9a326d8db408193d55d9c2a2"></a>

### [`00bc3c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c00.md) → [`00bc3e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md) _ZN8firebase13remote_config8internal23config_settings_builder10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc3ea0",
      "incomplete_value": false,
      "site": "00bc3ea4",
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
      "definition_site": "00bc3c1c",
      "incomplete_value": false,
      "site": "00bc3c20",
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
      "definition_site": "00bc3eb0",
      "incomplete_value": true,
      "site": "00bc3ebc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc3c2c",
      "incomplete_value": true,
      "site": "00bc3c38",
      "value": [
        "LOAD",
        "8",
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
      "00bc3ea0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc3eb0",
      "DATA",
      [
        "storage",
        "011276b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc3ea0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc3eb0",
      "DATA",
      [
        "storage",
        "01127930",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c00.md#insn-00bc3c20) · [`00bc3c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c00.md#insn-00bc3c1c) · [`00bc3c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c00.md#insn-00bc3c28)
- 新版 [`00bc3ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3ea4) · [`00bc3ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3ea0) · [`00bc3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3e84.md#insn-00bc3eac)

~~~diff
- 00bc3c20 ["INT_ADD", "register:40f0:8", ["const:bc3c20:8", "const:4:8"]]
- 00bc3c20 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc3ea4 ["INT_ADD", "register:40f0:8", ["const:bc3ea4:8", "const:4:8"]]
+ 00bc3ea4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3c20 bytes 20610294
+ 00bc3ea4 bytes 23610294
- 00bc3c1c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc3c1c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3c1c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3c1c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc3ea0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc3ea0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3ea0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc3ea0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3c1c bytes 00681891
+ 00bc3ea0 bytes 003c1691
- 00bc3c28 ["COPY", "tmp:0:8", ["const:6b0:8"]]
- 00bc3c28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3c28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3c28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc3eac ["COPY", "tmp:0:8", ["const:930:8"]]
+ 00bc3eac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3eac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc3eac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3c28 bytes 08c11a91
+ 00bc3eac bytes 08c12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1394ed9393ad34d5eaba8e35e22fea61"></a>

### [`00bc3c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c3c.md) → [`00bc3ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md) _ZN8firebase13remote_config8internal22custom_signals_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embed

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
      "definition_site": "00bc3eec",
      "incomplete_value": true,
      "site": "00bc3eec",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3c68",
      "incomplete_value": true,
      "site": "00bc3c68",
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
            "const:6b8:8"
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
      "definition_site": "00bc3ed4",
      "incomplete_value": true,
      "site": "00bc3ed4",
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
      "definition_site": "00bc3c50",
      "incomplete_value": true,
      "site": "00bc3c50",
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
      "definition_site": "00bc3ee0",
      "incomplete_value": false,
      "site": "00bc3ee4",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3c5c",
      "incomplete_value": false,
      "site": "00bc3c60",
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
            "const:45c:8"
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
      "00bc3ed0",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3ee0",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc3eec",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3ed0",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3ee0",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc3eec",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c3c.md#insn-00bc3c60) · [`00bc3c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c3c.md#insn-00bc3c68) · [`00bc3c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c3c.md#insn-00bc3c4c)
- 新版 [`00bc3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3ee4) · [`00bc3eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3eec) · [`00bc3ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3ec0.md#insn-00bc3ed0)

~~~diff
- 00bc3c60 ["INT_ADD", "register:40f0:8", ["const:bc3c60:8", "const:4:8"]]
- 00bc3c60 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3ee4 ["INT_ADD", "register:40f0:8", ["const:bc3ee4:8", "const:4:8"]]
+ 00bc3ee4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3c60 bytes d4600294
+ 00bc3ee4 bytes d7600294
- 00bc3c68 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3c68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3eec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3eec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3c68 bytes 605e03f9
+ 00bc3eec bytes 609e04f9
- 00bc3c4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3c4c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3ed0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3ed0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3c4c bytes 685e43f9
+ 00bc3ed0 bytes 689e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f861650b132c78b74559932e924455d2"></a>

### [`00bc3c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c7c.md) → [`00bc3f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md) _ZN8firebase13remote_config8internal22custom_signals_builder19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embed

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
      "definition_site": "00bc3f2c",
      "incomplete_value": true,
      "site": "00bc3f2c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ca8",
      "incomplete_value": true,
      "site": "00bc3ca8",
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
            "const:6b8:8"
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
      "definition_site": "00bc3f14",
      "incomplete_value": true,
      "site": "00bc3f14",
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
      "definition_site": "00bc3c90",
      "incomplete_value": true,
      "site": "00bc3c90",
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
      "definition_site": "00bc3f1c",
      "incomplete_value": false,
      "site": "00bc3f24",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3c98",
      "incomplete_value": false,
      "site": "00bc3ca0",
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
            "const:45c:8"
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
      "00bc3f10",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3f1c",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc3f2c",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3f10",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3f1c",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc3f2c",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c7c.md#insn-00bc3ca0) · [`00bc3ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c7c.md#insn-00bc3ca8) · [`00bc3c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3c7c.md#insn-00bc3c8c)
- 新版 [`00bc3f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f24) · [`00bc3f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f2c) · [`00bc3f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f00.md#insn-00bc3f10)

~~~diff
- 00bc3ca0 ["INT_ADD", "register:40f0:8", ["const:bc3ca0:8", "const:4:8"]]
- 00bc3ca0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3f24 ["INT_ADD", "register:40f0:8", ["const:bc3f24:8", "const:4:8"]]
+ 00bc3f24 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3ca0 bytes c4600294
+ 00bc3f24 bytes c7600294
- 00bc3ca8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3ca8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3f2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3f2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3ca8 bytes 605e03f9
+ 00bc3f2c bytes 609e04f9
- 00bc3c8c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3c8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3f10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3f10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3c8c bytes 685e43f9
+ 00bc3f10 bytes 689e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5a8e9092e6cce0ee2a05b3b0d761335"></a>

### [`00bc3cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3cbc.md) → [`00bc3f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md) _ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc3f70",
      "incomplete_value": true,
      "site": "00bc3f70",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3cec",
      "incomplete_value": true,
      "site": "00bc3cec",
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
            "const:6b8:8"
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
      "definition_site": "00bc3f54",
      "incomplete_value": true,
      "site": "00bc3f54",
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
      "definition_site": "00bc3cd0",
      "incomplete_value": true,
      "site": "00bc3cd0",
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
      "definition_site": "00bc3f60",
      "incomplete_value": false,
      "site": "00bc3f68",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3cdc",
      "incomplete_value": false,
      "site": "00bc3ce4",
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
            "const:45c:8"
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
      "00bc3f50",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3f60",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc3f70",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3f50",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3f60",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc3f70",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3cbc.md#insn-00bc3ce4) · [`00bc3cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3cbc.md#insn-00bc3cec) · [`00bc3ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3cbc.md#insn-00bc3ccc)
- 新版 [`00bc3f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f68) · [`00bc3f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f70) · [`00bc3f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f40.md#insn-00bc3f50)

~~~diff
- 00bc3ce4 ["INT_ADD", "register:40f0:8", ["const:bc3ce4:8", "const:4:8"]]
- 00bc3ce4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3f68 ["INT_ADD", "register:40f0:8", ["const:bc3f68:8", "const:4:8"]]
+ 00bc3f68 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3ce4 bytes b3600294
+ 00bc3f68 bytes b6600294
- 00bc3cec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3cec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3f70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3f70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3cec bytes 605e03f9
+ 00bc3f70 bytes 609e04f9
- 00bc3ccc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3ccc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3f50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3f50 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3ccc bytes 685e43f9
+ 00bc3f50 bytes 689e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2a2535bce776daa7c6ab80982ac21ca"></a>

### [`00bc3d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d00.md) → [`00bc3f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md) _ZN8firebase13remote_config8internal22custom_signals_builder10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc3fb4",
      "incomplete_value": true,
      "site": "00bc3fb4",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3d30",
      "incomplete_value": true,
      "site": "00bc3d30",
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
            "const:6b8:8"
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
      "definition_site": "00bc3f98",
      "incomplete_value": true,
      "site": "00bc3f98",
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
      "definition_site": "00bc3d14",
      "incomplete_value": true,
      "site": "00bc3d14",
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
      "definition_site": "00bc3fa0",
      "incomplete_value": false,
      "site": "00bc3fac",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3d1c",
      "incomplete_value": false,
      "site": "00bc3d28",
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
            "const:45c:8"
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
      "00bc3f94",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3fa0",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc3fb4",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc3f94",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc3fa0",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc3fb4",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d00.md#insn-00bc3d28) · [`00bc3d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d00.md#insn-00bc3d30) · [`00bc3d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d00.md#insn-00bc3d10)
- 新版 [`00bc3fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3fac) · [`00bc3fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3fb4) · [`00bc3f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3f84.md#insn-00bc3f94)

~~~diff
- 00bc3d28 ["INT_ADD", "register:40f0:8", ["const:bc3d28:8", "const:4:8"]]
- 00bc3d28 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc3fac ["INT_ADD", "register:40f0:8", ["const:bc3fac:8", "const:4:8"]]
+ 00bc3fac ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3d28 bytes a2600294
+ 00bc3fac bytes a5600294
- 00bc3d30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3d30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc3fb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3fb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3d30 bytes 605e03f9
+ 00bc3fb4 bytes 609e04f9
- 00bc3d10 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6b8:8"]]
- 00bc3d10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3f94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:938:8"]]
+ 00bc3f94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3d10 bytes 685e43f9
+ 00bc3f94 bytes 689e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eeab907f6b77ab72975589181be91cb"></a>

### [`00bc3d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d50.md) → [`00bc3fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md) _ZN8firebase13remote_config8internal22custom_signals_builder15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc402c",
      "incomplete_value": true,
      "site": "00bc402c",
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
            "const:940:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3da8",
      "incomplete_value": true,
      "site": "00bc3da8",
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
            "const:6c0:8"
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
      "definition_site": "00bc4008",
      "incomplete_value": true,
      "site": "00bc4014",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bc3d84",
      "incomplete_value": true,
      "site": "00bc3d90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bc3fe8",
      "READ",
      [
        "storage",
        "011276c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4008",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc402c",
      "WRITE",
      [
        "storage",
        "011276c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc3fe8",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4008",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc402c",
      "WRITE",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d50.md#insn-00bc3d90) · [`00bc3da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d50.md#insn-00bc3da8) · [`00bc3d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3d50.md#insn-00bc3d64)
- 新版 [`00bc4014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc4014) · [`00bc402c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc402c) · [`00bc3fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc3/00bc3fd4.md#insn-00bc3fe8)

~~~diff
- 00bc3d90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3d90 ["INT_ADD", "register:40f0:8", ["const:bc3d90:8", "const:4:8"]]
- 00bc3d90 ["CALLIND", null, ["register:0:8"]]
+ 00bc4014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc4014 ["INT_ADD", "register:40f0:8", ["const:bc4014:8", "const:4:8"]]
+ 00bc4014 ["CALLIND", null, ["register:0:8"]]
- 00bc3d90 bytes 00013fd6
+ 00bc4014 bytes 00013fd6
- 00bc3da8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc3da8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:6c0:8"]]
- 00bc3da8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc402c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc402c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:940:8"]]
+ 00bc402c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc3da8 bytes a0021b39
+ 00bc402c bytes a0022539
- 00bc3d64 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:6c0:8"]]
- 00bc3d64 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc3d64 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc3fe8 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:940:8"]]
+ 00bc3fe8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc3fe8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc3d64 bytes a8025b39
+ 00bc3fe8 bytes a8026539
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6166779119703d95f66cc2496b5173e1"></a>

### [`00bc3dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3dbc.md) → [`00bc4040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md) _ZN8firebase13remote_config8internal22custom_signals_builder12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc407c",
      "incomplete_value": true,
      "site": "00bc407c",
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
            "const:940:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3df8",
      "incomplete_value": true,
      "site": "00bc3df8",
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
            "const:6c0:8"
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
      "definition_site": "00bc409c",
      "incomplete_value": true,
      "site": "00bc409c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3e18",
      "incomplete_value": true,
      "site": "00bc3e18",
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
            "const:6b8:8"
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
      "definition_site": "00bc4058",
      "incomplete_value": true,
      "site": "00bc4058",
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
      "definition_site": "00bc3dd4",
      "incomplete_value": true,
      "site": "00bc3dd4",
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
      "00bc4054",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4060",
      "READ",
      [
        "storage",
        "011276c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc407c",
      "WRITE",
      [
        "storage",
        "011276c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4054",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4060",
      "READ",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc407c",
      "WRITE",
      [
        "storage",
        "01127940",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3dbc.md#insn-00bc3df8) · [`00bc3e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3dbc.md#insn-00bc3e14) · [`00bc3e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3dbc.md#insn-00bc3e18)
- 新版 [`00bc407c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc407c) · [`00bc4098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc4098) · [`00bc409c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4040.md#insn-00bc409c)

~~~diff
- 00bc3df8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc3df8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc3df8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:6c0:8"]]
- 00bc3df8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc407c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc407c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc407c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:940:8"]]
+ 00bc407c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc3df8 bytes bf021b39
+ 00bc407c bytes bf022539
- 00bc3e14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc3e14 ["INT_ADD", "register:40f0:8", ["const:bc3e14:8", "const:4:8"]]
- 00bc3e14 ["CALLIND", null, ["register:0:8"]]
+ 00bc4098 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc4098 ["INT_ADD", "register:40f0:8", ["const:bc4098:8", "const:4:8"]]
+ 00bc4098 ["CALLIND", null, ["register:0:8"]]
- 00bc3e14 bytes 00013fd6
+ 00bc4098 bytes 00013fd6
- 00bc3e18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6b8:8"]]
- 00bc3e18 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc3e18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc409c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
+ 00bc409c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc409c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc3e18 bytes 9f5e03f9
+ 00bc409c bytes 9f9e04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a820dc2c0e1da0af42e6e3301c48431"></a>

### [`00bc3e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e2c.md) → [`00bc40b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md) _ZN8firebase13remote_config8internal22custom_signals_builder14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc40f0",
      "incomplete_value": true,
      "site": "00bc40f0",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3e6c",
      "incomplete_value": true,
      "site": "00bc3e6c",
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
            "const:6b8:8"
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
      "definition_site": "00bc40cc",
      "incomplete_value": true,
      "site": "00bc40cc",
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
      "definition_site": "00bc3e48",
      "incomplete_value": true,
      "site": "00bc3e48",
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
      "definition_site": "00bc40d4",
      "incomplete_value": false,
      "site": "00bc40e8",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3e50",
      "incomplete_value": false,
      "site": "00bc3e64",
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
            "const:45c:8"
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
      "00bc40c4",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc40d4",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc40f0",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc40c4",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc40d4",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc40f0",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e2c.md#insn-00bc3e64) · [`00bc3e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e2c.md#insn-00bc3e6c) · [`00bc3e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e2c.md#insn-00bc3e40)
- 新版 [`00bc40e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40e8) · [`00bc40f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40f0) · [`00bc40c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc40b0.md#insn-00bc40c4)

~~~diff
- 00bc3e64 ["INT_ADD", "register:40f0:8", ["const:bc3e64:8", "const:4:8"]]
- 00bc3e64 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc40e8 ["INT_ADD", "register:40f0:8", ["const:bc40e8:8", "const:4:8"]]
+ 00bc40e8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3e64 bytes 53600294
+ 00bc40e8 bytes 56600294
- 00bc3e6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6b8:8"]]
- 00bc3e6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc40f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
+ 00bc40f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3e6c bytes 805e03f9
+ 00bc40f0 bytes 809e04f9
- 00bc3e40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6b8:8"]]
- 00bc3e40 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc40c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
+ 00bc40c4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3e40 bytes 815e43f9
+ 00bc40c4 bytes 819e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-736fcc57a744549336bdd84c2f706e5c"></a>

### [`00bc3e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e9c.md) → [`00bc4120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md) _ZN8firebase13remote_config8internal22custom_signals_builder11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc413c",
      "incomplete_value": false,
      "site": "00bc4140",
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
      "definition_site": "00bc3eb8",
      "incomplete_value": false,
      "site": "00bc3ebc",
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
      "definition_site": "00bc414c",
      "incomplete_value": true,
      "site": "00bc4158",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc3ec8",
      "incomplete_value": true,
      "site": "00bc3ed4",
      "value": [
        "LOAD",
        "8",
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
      "00bc413c",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc414c",
      "DATA",
      [
        "storage",
        "011276c8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc413c",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc414c",
      "DATA",
      [
        "storage",
        "01127948",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e9c.md#insn-00bc3ebc) · [`00bc3eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e9c.md#insn-00bc3eb8) · [`00bc3ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3e9c.md#insn-00bc3ec4)
- 新版 [`00bc4140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc4140) · [`00bc413c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc413c) · [`00bc4148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4120.md#insn-00bc4148)

~~~diff
- 00bc3ebc ["INT_ADD", "register:40f0:8", ["const:bc3ebc:8", "const:4:8"]]
- 00bc3ebc ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4140 ["INT_ADD", "register:40f0:8", ["const:bc4140:8", "const:4:8"]]
+ 00bc4140 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3ebc bytes 79600294
+ 00bc4140 bytes 7c600294
- 00bc3eb8 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc3eb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3eb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3eb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc413c ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc413c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc413c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc413c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3eb8 bytes 008c1191
+ 00bc413c bytes 00600f91
- 00bc3ec4 ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 00bc3ec4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3ec4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3ec4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4148 ["COPY", "tmp:0:8", ["const:948:8"]]
+ 00bc4148 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4148 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4148 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3ec4 bytes 08211b91
+ 00bc4148 bytes 08212591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70909c3adfe5846cf15f236dcdfffba7"></a>

### [`00bc3ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ed8.md) → [`00bc415c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md) _ZN8firebase13remote_config8internal22custom_signals_builder13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc419c",
      "incomplete_value": true,
      "site": "00bc419c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3f18",
      "incomplete_value": true,
      "site": "00bc3f18",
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
            "const:6b8:8"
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
      "definition_site": "00bc4178",
      "incomplete_value": true,
      "site": "00bc4178",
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
      "definition_site": "00bc3ef4",
      "incomplete_value": true,
      "site": "00bc3ef4",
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
      "definition_site": "00bc4180",
      "incomplete_value": false,
      "site": "00bc4194",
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
            "const:3d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3efc",
      "incomplete_value": false,
      "site": "00bc3f10",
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
            "const:45c:8"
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
      "00bc4170",
      "READ",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4180",
      "PARAM",
      [
        "storage",
        "002ae45c",
        null,
        "string"
      ]
    ],
    [
      "00bc419c",
      "WRITE",
      [
        "storage",
        "011276b8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4170",
      "READ",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4180",
      "PARAM",
      [
        "storage",
        "002ae3d1",
        null,
        "string"
      ]
    ],
    [
      "00bc419c",
      "WRITE",
      [
        "storage",
        "01127938",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ed8.md#insn-00bc3f10) · [`00bc3f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ed8.md#insn-00bc3f18) · [`00bc3eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3ed8.md#insn-00bc3eec)
- 新版 [`00bc4194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc4194) · [`00bc419c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc419c) · [`00bc4170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc415c.md#insn-00bc4170)

~~~diff
- 00bc3f10 ["INT_ADD", "register:40f0:8", ["const:bc3f10:8", "const:4:8"]]
- 00bc3f10 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4194 ["INT_ADD", "register:40f0:8", ["const:bc4194:8", "const:4:8"]]
+ 00bc4194 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3f10 bytes 28600294
+ 00bc4194 bytes 2b600294
- 00bc3f18 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6b8:8"]]
- 00bc3f18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc419c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
+ 00bc419c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3f18 bytes 805e03f9
+ 00bc419c bytes 809e04f9
- 00bc3eec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6b8:8"]]
- 00bc3eec ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4170 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:938:8"]]
+ 00bc4170 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3eec bytes 815e43f9
+ 00bc4170 bytes 819e44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cf6e9fa26ff84d3fc63694f6211b668"></a>

### [`00bc3f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f48.md) → [`00bc41cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc41cc.md) _ZN8firebase13remote_config8internal22custom_signals_builder10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc41e8",
      "incomplete_value": false,
      "site": "00bc41ec",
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
      "definition_site": "00bc3f64",
      "incomplete_value": false,
      "site": "00bc3f68",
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
      "00bc41e8",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc41f8",
      "DATA",
      [
        "storage",
        "011276f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc41e8",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc41f8",
      "DATA",
      [
        "storage",
        "01127970",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f48.md#insn-00bc3f68) · [`00bc3f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f48.md#insn-00bc3f64) · [`00bc3f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f48.md#insn-00bc3f70)
- 新版 [`00bc41ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc41cc.md#insn-00bc41ec) · [`00bc41e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc41cc.md#insn-00bc41e8) · [`00bc41f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc41cc.md#insn-00bc41f4)

~~~diff
- 00bc3f68 ["INT_ADD", "register:40f0:8", ["const:bc3f68:8", "const:4:8"]]
- 00bc3f68 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc41ec ["INT_ADD", "register:40f0:8", ["const:bc41ec:8", "const:4:8"]]
+ 00bc41ec ["CALL", null, ["callee:00c5c330:8"]]
- 00bc3f68 bytes 4e600294
+ 00bc41ec bytes 51600294
- 00bc3f64 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc3f64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3f64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc3f64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc41e8 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc41e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc41e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc41e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc3f64 bytes 00681891
+ 00bc41e8 bytes 003c1691
- 00bc3f70 ["COPY", "tmp:0:8", ["const:6f0:8"]]
- 00bc3f70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3f70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc3f70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc41f4 ["COPY", "tmp:0:8", ["const:970:8"]]
+ 00bc41f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc41f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc41f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc3f70 bytes 08c11b91
+ 00bc41f4 bytes 08c12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc757406d2df341eeba738fb50c07671"></a>

### [`00bc3f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f84.md) → [`00bc4208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4208.md) _ZN8firebase13remote_config8internal19throttled_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embedded

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc4234",
      "incomplete_value": true,
      "site": "00bc4234",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3fb0",
      "incomplete_value": true,
      "site": "00bc3fb0",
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
            "const:6f8:8"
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
      "definition_site": "00bc4228",
      "incomplete_value": true,
      "site": "00bc422c",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3fa4",
      "incomplete_value": true,
      "site": "00bc3fa8",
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
            "const:cb2:8"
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
      "00bc4218",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4228",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc4234",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4218",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4228",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc4234",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f84.md#insn-00bc3fa8) · [`00bc3fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f84.md#insn-00bc3fb0) · [`00bc3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3f84.md#insn-00bc3f94)
- 新版 [`00bc422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4208.md#insn-00bc422c) · [`00bc4234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4208.md#insn-00bc4234) · [`00bc4218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4208.md#insn-00bc4218)

~~~diff
- 00bc3fa8 ["INT_ADD", "register:40f0:8", ["const:bc3fa8:8", "const:4:8"]]
- 00bc3fa8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc422c ["INT_ADD", "register:40f0:8", ["const:bc422c:8", "const:4:8"]]
+ 00bc422c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3fa8 bytes 02600294
+ 00bc422c bytes 05600294
- 00bc3fb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc3fb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4234 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc4234 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3fb0 bytes 607e03f9
+ 00bc4234 bytes 60be04f9
- 00bc3f94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc3f94 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4218 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc4218 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3f94 bytes 687e43f9
+ 00bc4218 bytes 68be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a4e739089ca121b227ba01d37a67fff"></a>

### [`00bc3fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3fc4.md) → [`00bc4248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4248.md) _ZN8firebase13remote_config8internal19throttled_exception19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12Embedded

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
      "definition_site": "00bc4274",
      "incomplete_value": true,
      "site": "00bc4274",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3ff0",
      "incomplete_value": true,
      "site": "00bc3ff0",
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
            "const:6f8:8"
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
      "definition_site": "00bc425c",
      "incomplete_value": true,
      "site": "00bc425c",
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
      "definition_site": "00bc3fd8",
      "incomplete_value": true,
      "site": "00bc3fd8",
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
      "definition_site": "00bc4264",
      "incomplete_value": false,
      "site": "00bc426c",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc3fe0",
      "incomplete_value": false,
      "site": "00bc3fe8",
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
            "const:cb2:8"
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
      "00bc4258",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4264",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc4274",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4258",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4264",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc4274",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc3fe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3fc4.md#insn-00bc3fe8) · [`00bc3ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3fc4.md#insn-00bc3ff0) · [`00bc3fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc3/00bc3fc4.md#insn-00bc3fd4)
- 新版 [`00bc426c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4248.md#insn-00bc426c) · [`00bc4274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4248.md#insn-00bc4274) · [`00bc4258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4248.md#insn-00bc4258)

~~~diff
- 00bc3fe8 ["INT_ADD", "register:40f0:8", ["const:bc3fe8:8", "const:4:8"]]
- 00bc3fe8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc426c ["INT_ADD", "register:40f0:8", ["const:bc426c:8", "const:4:8"]]
+ 00bc426c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc3fe8 bytes f25f0294
+ 00bc426c bytes f55f0294
- 00bc3ff0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc3ff0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc4274 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc3ff0 bytes 607e03f9
+ 00bc4274 bytes 60be04f9
- 00bc3fd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc3fd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4258 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc4258 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc3fd4 bytes 687e43f9
+ 00bc4258 bytes 68be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3123656da8c2ad0d7cf73fb521a24486"></a>

### [`00bc4004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4004.md) → [`00bc4288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md) _ZN8firebase13remote_config8internal19throttled_exception10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc42b8",
      "incomplete_value": true,
      "site": "00bc42b8",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4034",
      "incomplete_value": true,
      "site": "00bc4034",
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
            "const:6f8:8"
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
      "definition_site": "00bc429c",
      "incomplete_value": true,
      "site": "00bc429c",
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
      "definition_site": "00bc4018",
      "incomplete_value": true,
      "site": "00bc4018",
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
      "definition_site": "00bc42a8",
      "incomplete_value": false,
      "site": "00bc42b0",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4024",
      "incomplete_value": false,
      "site": "00bc402c",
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
            "const:cb2:8"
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
      "00bc4298",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc42a8",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc42b8",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4298",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc42a8",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc42b8",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc402c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4004.md#insn-00bc402c) · [`00bc4034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4004.md#insn-00bc4034) · [`00bc4014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4004.md#insn-00bc4014)
- 新版 [`00bc42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc42b0) · [`00bc42b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc42b8) · [`00bc4298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4288.md#insn-00bc4298)

~~~diff
- 00bc402c ["INT_ADD", "register:40f0:8", ["const:bc402c:8", "const:4:8"]]
- 00bc402c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc42b0 ["INT_ADD", "register:40f0:8", ["const:bc42b0:8", "const:4:8"]]
+ 00bc42b0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc402c bytes e15f0294
+ 00bc42b0 bytes e45f0294
- 00bc4034 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc4034 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc42b8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc42b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4034 bytes 607e03f9
+ 00bc42b8 bytes 60be04f9
- 00bc4014 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc4014 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4298 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc4298 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4014 bytes 687e43f9
+ 00bc4298 bytes 68be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdec1945c24e6a309357af67b26a1f52"></a>

### [`00bc4048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4048.md) → [`00bc42cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md) _ZN8firebase13remote_config8internal19throttled_exception10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc42fc",
      "incomplete_value": true,
      "site": "00bc42fc",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4078",
      "incomplete_value": true,
      "site": "00bc4078",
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
            "const:6f8:8"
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
      "definition_site": "00bc42e0",
      "incomplete_value": true,
      "site": "00bc42e0",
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
      "definition_site": "00bc405c",
      "incomplete_value": true,
      "site": "00bc405c",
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
      "definition_site": "00bc42e8",
      "incomplete_value": false,
      "site": "00bc42f4",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4064",
      "incomplete_value": false,
      "site": "00bc4070",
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
            "const:cb2:8"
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
      "00bc42dc",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc42e8",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc42fc",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc42dc",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc42e8",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc42fc",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4048.md#insn-00bc4070) · [`00bc4078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4048.md#insn-00bc4078) · [`00bc4058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4048.md#insn-00bc4058)
- 新版 [`00bc42f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42f4) · [`00bc42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42fc) · [`00bc42dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc42cc.md#insn-00bc42dc)

~~~diff
- 00bc4070 ["INT_ADD", "register:40f0:8", ["const:bc4070:8", "const:4:8"]]
- 00bc4070 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc42f4 ["INT_ADD", "register:40f0:8", ["const:bc42f4:8", "const:4:8"]]
+ 00bc42f4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4070 bytes d05f0294
+ 00bc42f4 bytes d35f0294
- 00bc4078 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc4078 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc42fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc42fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4078 bytes 607e03f9
+ 00bc42fc bytes 60be04f9
- 00bc4058 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:6f8:8"]]
- 00bc4058 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc42dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:978:8"]]
+ 00bc42dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4058 bytes 687e43f9
+ 00bc42dc bytes 68be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c09f4071b39a1d80519f00d472da800e"></a>

### [`00bc4098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4098.md) → [`00bc431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md) _ZN8firebase13remote_config8internal19throttled_exception15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc4374",
      "incomplete_value": true,
      "site": "00bc4374",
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
            "const:980:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc40f0",
      "incomplete_value": true,
      "site": "00bc40f0",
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
            "const:700:8"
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
      "definition_site": "00bc4350",
      "incomplete_value": true,
      "site": "00bc435c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:978:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc40cc",
      "incomplete_value": true,
      "site": "00bc40d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6f8:8"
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
      "00bc4330",
      "READ",
      [
        "storage",
        "01127700",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4350",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4374",
      "WRITE",
      [
        "storage",
        "01127700",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4330",
      "READ",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4350",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4374",
      "WRITE",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc40d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4098.md#insn-00bc40d8) · [`00bc40f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4098.md#insn-00bc40f0) · [`00bc40ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4098.md#insn-00bc40ac)
- 新版 [`00bc435c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc435c) · [`00bc4374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc4374) · [`00bc4330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc431c.md#insn-00bc4330)

~~~diff
- 00bc40d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc40d8 ["INT_ADD", "register:40f0:8", ["const:bc40d8:8", "const:4:8"]]
- 00bc40d8 ["CALLIND", null, ["register:0:8"]]
+ 00bc435c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc435c ["INT_ADD", "register:40f0:8", ["const:bc435c:8", "const:4:8"]]
+ 00bc435c ["CALLIND", null, ["register:0:8"]]
- 00bc40d8 bytes 00013fd6
+ 00bc435c bytes 00013fd6
- 00bc40f0 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc40f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:700:8"]]
- 00bc40f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc4374 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc4374 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:980:8"]]
+ 00bc4374 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc40f0 bytes a0021c39
+ 00bc4374 bytes a0022639
- 00bc40ac ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:700:8"]]
- 00bc40ac ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc40ac ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc4330 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:980:8"]]
+ 00bc4330 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4330 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc40ac bytes a8025c39
+ 00bc4330 bytes a8026639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c81c5b0fc578f7ee2d2ee3a7e7806e6"></a>

### [`00bc4104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4104.md) → [`00bc4388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md) _ZN8firebase13remote_config8internal19throttled_exception12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc43c4",
      "incomplete_value": true,
      "site": "00bc43c4",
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
            "const:980:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4140",
      "incomplete_value": true,
      "site": "00bc4140",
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
            "const:700:8"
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
      "definition_site": "00bc43e4",
      "incomplete_value": true,
      "site": "00bc43e4",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4160",
      "incomplete_value": true,
      "site": "00bc4160",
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
            "const:6f8:8"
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
      "definition_site": "00bc43a0",
      "incomplete_value": true,
      "site": "00bc43a0",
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
      "definition_site": "00bc411c",
      "incomplete_value": true,
      "site": "00bc411c",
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
      "00bc439c",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc43a8",
      "READ",
      [
        "storage",
        "01127700",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc43c4",
      "WRITE",
      [
        "storage",
        "01127700",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc439c",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc43a8",
      "READ",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc43c4",
      "WRITE",
      [
        "storage",
        "01127980",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4104.md#insn-00bc4140) · [`00bc415c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4104.md#insn-00bc415c) · [`00bc4160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4104.md#insn-00bc4160)
- 新版 [`00bc43c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43c4) · [`00bc43e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43e0) · [`00bc43e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4388.md#insn-00bc43e4)

~~~diff
- 00bc4140 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc4140 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc4140 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:700:8"]]
- 00bc4140 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc43c4 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc43c4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc43c4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:980:8"]]
+ 00bc43c4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc4140 bytes bf021c39
+ 00bc43c4 bytes bf022639
- 00bc415c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc415c ["INT_ADD", "register:40f0:8", ["const:bc415c:8", "const:4:8"]]
- 00bc415c ["CALLIND", null, ["register:0:8"]]
+ 00bc43e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc43e0 ["INT_ADD", "register:40f0:8", ["const:bc43e0:8", "const:4:8"]]
+ 00bc43e0 ["CALLIND", null, ["register:0:8"]]
- 00bc415c bytes 00013fd6
+ 00bc43e0 bytes 00013fd6
- 00bc4160 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6f8:8"]]
- 00bc4160 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc4160 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc43e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
+ 00bc43e4 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc43e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc4160 bytes 9f7e03f9
+ 00bc43e4 bytes 9fbe04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64c8c60ba74aa6db3240678e3262bfbc"></a>

### [`00bc4174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4174.md) → [`00bc43f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md) _ZN8firebase13remote_config8internal19throttled_exception14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4438",
      "incomplete_value": true,
      "site": "00bc4438",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc41b4",
      "incomplete_value": true,
      "site": "00bc41b4",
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
            "const:6f8:8"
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
      "definition_site": "00bc4414",
      "incomplete_value": true,
      "site": "00bc4414",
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
      "definition_site": "00bc4190",
      "incomplete_value": true,
      "site": "00bc4190",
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
      "definition_site": "00bc441c",
      "incomplete_value": false,
      "site": "00bc4430",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4198",
      "incomplete_value": false,
      "site": "00bc41ac",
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
            "const:cb2:8"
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
      "00bc440c",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc441c",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc4438",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc440c",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc441c",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc4438",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc41ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4174.md#insn-00bc41ac) · [`00bc41b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4174.md#insn-00bc41b4) · [`00bc4188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4174.md#insn-00bc4188)
- 新版 [`00bc4430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc4430) · [`00bc4438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc4438) · [`00bc440c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc43f8.md#insn-00bc440c)

~~~diff
- 00bc41ac ["INT_ADD", "register:40f0:8", ["const:bc41ac:8", "const:4:8"]]
- 00bc41ac ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4430 ["INT_ADD", "register:40f0:8", ["const:bc4430:8", "const:4:8"]]
+ 00bc4430 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc41ac bytes 815f0294
+ 00bc4430 bytes 845f0294
- 00bc41b4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6f8:8"]]
- 00bc41b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4438 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
+ 00bc4438 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc41b4 bytes 807e03f9
+ 00bc4438 bytes 80be04f9
- 00bc4188 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6f8:8"]]
- 00bc4188 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc440c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
+ 00bc440c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4188 bytes 817e43f9
+ 00bc440c bytes 81be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86d9e17a12a371a7a68d9620eb44e861"></a>

### [`00bc41e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc41e4.md) → [`00bc4468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4468.md) _ZN8firebase13remote_config8internal19throttled_exception11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc4484",
      "incomplete_value": false,
      "site": "00bc4488",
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
      "definition_site": "00bc4200",
      "incomplete_value": false,
      "site": "00bc4204",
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
      "definition_site": "00bc4494",
      "incomplete_value": true,
      "site": "00bc44a0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc4210",
      "incomplete_value": true,
      "site": "00bc421c",
      "value": [
        "LOAD",
        "8",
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
      "00bc4484",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc4494",
      "DATA",
      [
        "storage",
        "01127708",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4484",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc4494",
      "DATA",
      [
        "storage",
        "01127988",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc41e4.md#insn-00bc4204) · [`00bc4200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc41e4.md#insn-00bc4200) · [`00bc420c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc41e4.md#insn-00bc420c)
- 新版 [`00bc4488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4468.md#insn-00bc4488) · [`00bc4484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4468.md#insn-00bc4484) · [`00bc4490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4468.md#insn-00bc4490)

~~~diff
- 00bc4204 ["INT_ADD", "register:40f0:8", ["const:bc4204:8", "const:4:8"]]
- 00bc4204 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4488 ["INT_ADD", "register:40f0:8", ["const:bc4488:8", "const:4:8"]]
+ 00bc4488 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc4204 bytes a75f0294
+ 00bc4488 bytes aa5f0294
- 00bc4200 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc4200 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4200 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4200 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4484 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc4484 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4484 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4484 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4200 bytes 008c1191
+ 00bc4484 bytes 00600f91
- 00bc420c ["COPY", "tmp:0:8", ["const:708:8"]]
- 00bc420c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc420c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc420c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4490 ["COPY", "tmp:0:8", ["const:988:8"]]
+ 00bc4490 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4490 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4490 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc420c bytes 08211c91
+ 00bc4490 bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e8c8c3671391643d56b353ea299efc5"></a>

### [`00bc4220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4220.md) → [`00bc44a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md) _ZN8firebase13remote_config8internal19throttled_exception13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc44e4",
      "incomplete_value": true,
      "site": "00bc44e4",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4260",
      "incomplete_value": true,
      "site": "00bc4260",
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
            "const:6f8:8"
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
      "definition_site": "00bc44c0",
      "incomplete_value": true,
      "site": "00bc44c0",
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
      "definition_site": "00bc423c",
      "incomplete_value": true,
      "site": "00bc423c",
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
      "definition_site": "00bc44c8",
      "incomplete_value": false,
      "site": "00bc44dc",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4244",
      "incomplete_value": false,
      "site": "00bc4258",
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
            "const:cb2:8"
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
      "00bc44b8",
      "READ",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc44c8",
      "PARAM",
      [
        "storage",
        "002b9cb2",
        null,
        "string"
      ]
    ],
    [
      "00bc44e4",
      "WRITE",
      [
        "storage",
        "011276f8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc44b8",
      "READ",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc44c8",
      "PARAM",
      [
        "storage",
        "002b9c0f",
        null,
        "string"
      ]
    ],
    [
      "00bc44e4",
      "WRITE",
      [
        "storage",
        "01127978",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4220.md#insn-00bc4258) · [`00bc4260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4220.md#insn-00bc4260) · [`00bc4234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4220.md#insn-00bc4234)
- 新版 [`00bc44dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44dc) · [`00bc44e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44e4) · [`00bc44b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc44a4.md#insn-00bc44b8)

~~~diff
- 00bc4258 ["INT_ADD", "register:40f0:8", ["const:bc4258:8", "const:4:8"]]
- 00bc4258 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc44dc ["INT_ADD", "register:40f0:8", ["const:bc44dc:8", "const:4:8"]]
+ 00bc44dc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4258 bytes 565f0294
+ 00bc44dc bytes 595f0294
- 00bc4260 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6f8:8"]]
- 00bc4260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc44e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
+ 00bc44e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4260 bytes 807e03f9
+ 00bc44e4 bytes 80be04f9
- 00bc4234 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6f8:8"]]
- 00bc4234 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc44b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:978:8"]]
+ 00bc44b8 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4234 bytes 817e43f9
+ 00bc44b8 bytes 81be44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5312cf512755a756953675d081faedb5"></a>

### [`00bc4290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4290.md) → [`00bc4514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4514.md) _ZN8firebase13remote_config8internal19throttled_exception10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc4530",
      "incomplete_value": false,
      "site": "00bc4534",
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
      "definition_site": "00bc42ac",
      "incomplete_value": false,
      "site": "00bc42b0",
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
      "definition_site": "00bc4540",
      "incomplete_value": true,
      "site": "00bc454c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc42bc",
      "incomplete_value": true,
      "site": "00bc42c8",
      "value": [
        "LOAD",
        "8",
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
      "00bc4530",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc4540",
      "DATA",
      [
        "storage",
        "01127710",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc4530",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc4540",
      "DATA",
      [
        "storage",
        "01127990",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc42b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4290.md#insn-00bc42b0) · [`00bc42ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4290.md#insn-00bc42ac) · [`00bc42b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4290.md#insn-00bc42b8)
- 新版 [`00bc4534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4514.md#insn-00bc4534) · [`00bc4530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4514.md#insn-00bc4530) · [`00bc453c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4514.md#insn-00bc453c)

~~~diff
- 00bc42b0 ["INT_ADD", "register:40f0:8", ["const:bc42b0:8", "const:4:8"]]
- 00bc42b0 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4534 ["INT_ADD", "register:40f0:8", ["const:bc4534:8", "const:4:8"]]
+ 00bc4534 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc42b0 bytes 7c5f0294
+ 00bc4534 bytes 7f5f0294
- 00bc42ac ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc42ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc42ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc42ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4530 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc4530 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4530 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4530 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc42ac bytes 00681891
+ 00bc4530 bytes 003c1691
- 00bc42b8 ["COPY", "tmp:0:8", ["const:710:8"]]
- 00bc42b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc42b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc42b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc453c ["COPY", "tmp:0:8", ["const:990:8"]]
+ 00bc453c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc453c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc453c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc42b8 bytes 08411c91
+ 00bc453c bytes 08412691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9317f2ec779391f82f903b85861a7ef1"></a>

### [`00bc42cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc42cc.md) → [`00bc4550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md) _ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12E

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
      "definition_site": "00bc457c",
      "incomplete_value": true,
      "site": "00bc457c",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc42f8",
      "incomplete_value": true,
      "site": "00bc42f8",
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
            "const:718:8"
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
      "definition_site": "00bc4564",
      "incomplete_value": true,
      "site": "00bc4564",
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
      "definition_site": "00bc42e0",
      "incomplete_value": true,
      "site": "00bc42e0",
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
      "definition_site": "00bc4570",
      "incomplete_value": false,
      "site": "00bc4574",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc42ec",
      "incomplete_value": false,
      "site": "00bc42f0",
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
            "const:f6d:8"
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
      "00bc4560",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4570",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc457c",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4560",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4570",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc457c",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc42f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc42cc.md#insn-00bc42f0) · [`00bc42f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc42cc.md#insn-00bc42f8) · [`00bc42dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc42cc.md#insn-00bc42dc)
- 新版 [`00bc4574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc4574) · [`00bc457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc457c) · [`00bc4560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4550.md#insn-00bc4560)

~~~diff
- 00bc42f0 ["INT_ADD", "register:40f0:8", ["const:bc42f0:8", "const:4:8"]]
- 00bc42f0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4574 ["INT_ADD", "register:40f0:8", ["const:bc4574:8", "const:4:8"]]
+ 00bc4574 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc42f0 bytes 305f0294
+ 00bc4574 bytes 335f0294
- 00bc42f8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc42f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc457c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc457c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc42f8 bytes 608e03f9
+ 00bc457c bytes 60ce04f9
- 00bc42dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc42dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4560 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc4560 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc42dc bytes 688e43f9
+ 00bc4560 bytes 68ce44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-571eab8d0d47ff8a02257adb0fc901b2"></a>

### [`00bc430c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc430c.md) → [`00bc4590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md) _ZN8firebase13remote_config8internal26jni_config_update_listener19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12E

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
      "definition_site": "00bc45bc",
      "incomplete_value": true,
      "site": "00bc45bc",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4338",
      "incomplete_value": true,
      "site": "00bc4338",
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
            "const:718:8"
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
      "definition_site": "00bc45a4",
      "incomplete_value": true,
      "site": "00bc45a4",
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
      "definition_site": "00bc4320",
      "incomplete_value": true,
      "site": "00bc4320",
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
      "definition_site": "00bc45ac",
      "incomplete_value": false,
      "site": "00bc45b4",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4328",
      "incomplete_value": false,
      "site": "00bc4330",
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
            "const:f6d:8"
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
      "00bc45a0",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc45ac",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc45bc",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc45a0",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc45ac",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc45bc",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc430c.md#insn-00bc4330) · [`00bc4338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc430c.md#insn-00bc4338) · [`00bc431c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc430c.md#insn-00bc431c)
- 新版 [`00bc45b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc45b4) · [`00bc45bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc45bc) · [`00bc45a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4590.md#insn-00bc45a0)

~~~diff
- 00bc4330 ["INT_ADD", "register:40f0:8", ["const:bc4330:8", "const:4:8"]]
- 00bc4330 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc45b4 ["INT_ADD", "register:40f0:8", ["const:bc45b4:8", "const:4:8"]]
+ 00bc45b4 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4330 bytes 205f0294
+ 00bc45b4 bytes 235f0294
- 00bc4338 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc4338 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc45bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc45bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4338 bytes 608e03f9
+ 00bc45bc bytes 60ce04f9
- 00bc431c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc431c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc45a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc45a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc431c bytes 688e43f9
+ 00bc45a0 bytes 68ce44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b866f7b990eac801aa2e355545652c11"></a>

### [`00bc434c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc434c.md) → [`00bc45d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc4600",
      "incomplete_value": true,
      "site": "00bc4600",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc437c",
      "incomplete_value": true,
      "site": "00bc437c",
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
            "const:718:8"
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
      "definition_site": "00bc45e4",
      "incomplete_value": true,
      "site": "00bc45e4",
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
      "definition_site": "00bc4360",
      "incomplete_value": true,
      "site": "00bc4360",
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
      "definition_site": "00bc45f0",
      "incomplete_value": false,
      "site": "00bc45f8",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc436c",
      "incomplete_value": false,
      "site": "00bc4374",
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
            "const:f6d:8"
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
      "00bc45e0",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc45f0",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc4600",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc45e0",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc45f0",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc4600",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc434c.md#insn-00bc4374) · [`00bc437c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc434c.md#insn-00bc437c) · [`00bc435c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc434c.md#insn-00bc435c)
- 新版 [`00bc45f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc45f8) · [`00bc4600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc4600) · [`00bc45e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc45d0.md#insn-00bc45e0)

~~~diff
- 00bc4374 ["INT_ADD", "register:40f0:8", ["const:bc4374:8", "const:4:8"]]
- 00bc4374 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc45f8 ["INT_ADD", "register:40f0:8", ["const:bc45f8:8", "const:4:8"]]
+ 00bc45f8 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4374 bytes 0f5f0294
+ 00bc45f8 bytes 125f0294
- 00bc437c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc437c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4600 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc4600 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc437c bytes 608e03f9
+ 00bc4600 bytes 60ce04f9
- 00bc435c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc435c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc45e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc45e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc435c bytes 688e43f9
+ 00bc45e0 bytes 68ce44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0534eb783e9a4e949658ff919d83e56a"></a>

### [`00bc4390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4390.md) → [`00bc4614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4644",
      "incomplete_value": true,
      "site": "00bc4644",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc43c0",
      "incomplete_value": true,
      "site": "00bc43c0",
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
            "const:718:8"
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
      "definition_site": "00bc4628",
      "incomplete_value": true,
      "site": "00bc4628",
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
      "definition_site": "00bc43a4",
      "incomplete_value": true,
      "site": "00bc43a4",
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
        "00bc43a4"
      ],
      [
        "FALL_THROUGH",
        "00bc4628"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00bc4628",
      "incomplete_value": true,
      "site": "00bc4644",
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
      "definition_site": "00bc43a4",
      "incomplete_value": true,
      "site": "00bc43c0",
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
      "00bc4624",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4630",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc4644",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4624",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4630",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc4644",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc43c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4390.md#insn-00bc43c0) · [`00bc43a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4390.md#insn-00bc43a0) · [`00bc43ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4390.md#insn-00bc43ac)
- 新版 [`00bc4644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc4644) · [`00bc4624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc4624) · [`00bc4630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4614.md#insn-00bc4630)

~~~diff
- 00bc43c0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc43c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4644 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc4644 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc43c0 bytes 608e03f9
+ 00bc4644 bytes 60ce04f9
- 00bc43a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:718:8"]]
- 00bc43a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4624 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:998:8"]]
+ 00bc4624 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc43a0 bytes 688e43f9
+ 00bc4624 bytes 68ce44f9
- 00bc43ac ["COPY", "tmp:0:8", ["const:f6d:8"]]
- 00bc43ac ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
- 00bc43ac ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
- 00bc43ac ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
+ 00bc4630 ["COPY", "tmp:0:8", ["const:e4e:8"]]
+ 00bc4630 ["INT_CARRY", "register:105:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc4630 ["INT_SCARRY", "register:106:1", ["register:4018:8", "tmp:0:8"]]
+ 00bc4630 ["INT_ADD", "tmp:1:8", ["register:4018:8", "tmp:0:8"]]
- 00bc43ac bytes 63b43d91
+ 00bc4630 bytes 63383991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-285eaf7bca49bba6538c2d56085295eb"></a>

### [`00bc43e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc43e0.md) → [`00bc4664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md) _ZN8firebase13remote_config8internal26jni_config_update_listener15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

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
      "definition_site": "00bc46bc",
      "incomplete_value": true,
      "site": "00bc46bc",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4438",
      "incomplete_value": true,
      "site": "00bc4438",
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
            "const:720:8"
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
      "definition_site": "00bc4698",
      "incomplete_value": true,
      "site": "00bc46a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00bc4414",
      "incomplete_value": true,
      "site": "00bc4420",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00bc4678",
      "READ",
      [
        "storage",
        "01127720",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4698",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc46bc",
      "WRITE",
      [
        "storage",
        "01127720",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4678",
      "READ",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4698",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc46bc",
      "WRITE",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc43e0.md#insn-00bc4420) · [`00bc4438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc43e0.md#insn-00bc4438) · [`00bc43f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc43e0.md#insn-00bc43f4)
- 新版 [`00bc46a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc46a4) · [`00bc46bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc46bc) · [`00bc4678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4664.md#insn-00bc4678)

~~~diff
- 00bc4420 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc4420 ["INT_ADD", "register:40f0:8", ["const:bc4420:8", "const:4:8"]]
- 00bc4420 ["CALLIND", null, ["register:0:8"]]
+ 00bc46a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc46a4 ["INT_ADD", "register:40f0:8", ["const:bc46a4:8", "const:4:8"]]
+ 00bc46a4 ["CALLIND", null, ["register:0:8"]]
- 00bc4420 bytes 00013fd6
+ 00bc46a4 bytes 00013fd6
- 00bc4438 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc4438 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:720:8"]]
- 00bc4438 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc46bc ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc46bc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9a0:8"]]
+ 00bc46bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc4438 bytes a0821c39
+ 00bc46bc bytes a0822639
- 00bc43f4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:720:8"]]
- 00bc43f4 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc43f4 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc4678 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9a0:8"]]
+ 00bc4678 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4678 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc43f4 bytes a8825c39
+ 00bc4678 bytes a8826639
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec2d4f08a4937d630acd40f4a17f4df8"></a>

### [`00bc444c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc444c.md) → [`00bc46d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md) _ZN8firebase13remote_config8internal26jni_config_update_listener12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc470c",
      "incomplete_value": true,
      "site": "00bc470c",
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
            "const:9a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4488",
      "incomplete_value": true,
      "site": "00bc4488",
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
            "const:720:8"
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
      "definition_site": "00bc472c",
      "incomplete_value": true,
      "site": "00bc472c",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc44a8",
      "incomplete_value": true,
      "site": "00bc44a8",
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
            "const:718:8"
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
      "definition_site": "00bc46e8",
      "incomplete_value": true,
      "site": "00bc46e8",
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
      "definition_site": "00bc4464",
      "incomplete_value": true,
      "site": "00bc4464",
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
      "00bc46e4",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc46f0",
      "READ",
      [
        "storage",
        "01127720",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc470c",
      "WRITE",
      [
        "storage",
        "01127720",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc46e4",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc46f0",
      "READ",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc470c",
      "WRITE",
      [
        "storage",
        "011279a0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc444c.md#insn-00bc4488) · [`00bc44a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc444c.md#insn-00bc44a4) · [`00bc44a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc444c.md#insn-00bc44a8)
- 新版 [`00bc470c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc470c) · [`00bc4728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc4728) · [`00bc472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc46d0.md#insn-00bc472c)

~~~diff
- 00bc4488 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc4488 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc4488 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:720:8"]]
- 00bc4488 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc470c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc470c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc470c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9a0:8"]]
+ 00bc470c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc4488 bytes bf821c39
+ 00bc470c bytes bf822639
- 00bc44a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc44a4 ["INT_ADD", "register:40f0:8", ["const:bc44a4:8", "const:4:8"]]
- 00bc44a4 ["CALLIND", null, ["register:0:8"]]
+ 00bc4728 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc4728 ["INT_ADD", "register:40f0:8", ["const:bc4728:8", "const:4:8"]]
+ 00bc4728 ["CALLIND", null, ["register:0:8"]]
- 00bc44a4 bytes 00013fd6
+ 00bc4728 bytes 00013fd6
- 00bc44a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
- 00bc44a8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc44a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc472c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
+ 00bc472c ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc472c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc44a8 bytes 9f8e03f9
+ 00bc472c bytes 9fce04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6130c5354bf09af96f524f8da4823af8"></a>

### [`00bc44bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc44bc.md) → [`00bc4740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md) _ZN8firebase13remote_config8internal26jni_config_update_listener14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4780",
      "incomplete_value": true,
      "site": "00bc4780",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc44fc",
      "incomplete_value": true,
      "site": "00bc44fc",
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
            "const:718:8"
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
      "definition_site": "00bc475c",
      "incomplete_value": true,
      "site": "00bc475c",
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
      "definition_site": "00bc44d8",
      "incomplete_value": true,
      "site": "00bc44d8",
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
      "definition_site": "00bc4764",
      "incomplete_value": false,
      "site": "00bc4778",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc44e0",
      "incomplete_value": false,
      "site": "00bc44f4",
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
            "const:f6d:8"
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
      "00bc4754",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4764",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc4780",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4754",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4764",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc4780",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc44f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc44bc.md#insn-00bc44f4) · [`00bc44fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc44bc.md#insn-00bc44fc) · [`00bc44d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc44bc.md#insn-00bc44d0)
- 新版 [`00bc4778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc4778) · [`00bc4780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc4780) · [`00bc4754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4740.md#insn-00bc4754)

~~~diff
- 00bc44f4 ["INT_ADD", "register:40f0:8", ["const:bc44f4:8", "const:4:8"]]
- 00bc44f4 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4778 ["INT_ADD", "register:40f0:8", ["const:bc4778:8", "const:4:8"]]
+ 00bc4778 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc44f4 bytes af5e0294
+ 00bc4778 bytes b25e0294
- 00bc44fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
- 00bc44fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4780 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
+ 00bc4780 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc44fc bytes 808e03f9
+ 00bc4780 bytes 80ce04f9
- 00bc44d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
- 00bc44d0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4754 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
+ 00bc4754 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc44d0 bytes 818e43f9
+ 00bc4754 bytes 81ce44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9924d4c1a5dc8a291188e30b726ab5d2"></a>

### [`00bc452c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc452c.md) → [`00bc47b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47b0.md) _ZN8firebase13remote_config8internal26jni_config_update_listener11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc47cc",
      "incomplete_value": false,
      "site": "00bc47d0",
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
      "definition_site": "00bc4548",
      "incomplete_value": false,
      "site": "00bc454c",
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
      "00bc47cc",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc47dc",
      "DATA",
      [
        "storage",
        "01127728",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc47cc",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc47dc",
      "DATA",
      [
        "storage",
        "011279a8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc454c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc452c.md#insn-00bc454c) · [`00bc4548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc452c.md#insn-00bc4548) · [`00bc4554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc452c.md#insn-00bc4554)
- 新版 [`00bc47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47b0.md#insn-00bc47d0) · [`00bc47cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47b0.md#insn-00bc47cc) · [`00bc47d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47b0.md#insn-00bc47d8)

~~~diff
- 00bc454c ["INT_ADD", "register:40f0:8", ["const:bc454c:8", "const:4:8"]]
- 00bc454c ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc47d0 ["INT_ADD", "register:40f0:8", ["const:bc47d0:8", "const:4:8"]]
+ 00bc47d0 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc454c bytes d55e0294
+ 00bc47d0 bytes d85e0294
- 00bc4548 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc4548 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4548 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4548 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc47cc ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc47cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc47cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc47cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4548 bytes 008c1191
+ 00bc47cc bytes 00600f91
- 00bc4554 ["COPY", "tmp:0:8", ["const:728:8"]]
- 00bc4554 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4554 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4554 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc47d8 ["COPY", "tmp:0:8", ["const:9a8:8"]]
+ 00bc47d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc47d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc47d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc4554 bytes 08a11c91
+ 00bc47d8 bytes 08a12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c660aa72491f7fb9f4b25f01f84e87e3"></a>

### [`00bc4568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4568.md) → [`00bc47ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md) _ZN8firebase13remote_config8internal26jni_config_update_listener13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc482c",
      "incomplete_value": true,
      "site": "00bc482c",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc45a8",
      "incomplete_value": true,
      "site": "00bc45a8",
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
            "const:718:8"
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
      "definition_site": "00bc4808",
      "incomplete_value": true,
      "site": "00bc4808",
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
      "definition_site": "00bc4584",
      "incomplete_value": true,
      "site": "00bc4584",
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
      "definition_site": "00bc4810",
      "incomplete_value": false,
      "site": "00bc4824",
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
            "const:e4e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc458c",
      "incomplete_value": false,
      "site": "00bc45a0",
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
            "const:f6d:8"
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
      "00bc4800",
      "READ",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4810",
      "PARAM",
      [
        "storage",
        "002b6f6d",
        null,
        "string"
      ]
    ],
    [
      "00bc482c",
      "WRITE",
      [
        "storage",
        "01127718",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4800",
      "READ",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4810",
      "PARAM",
      [
        "storage",
        "002b6e4e",
        null,
        "string"
      ]
    ],
    [
      "00bc482c",
      "WRITE",
      [
        "storage",
        "01127998",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc45a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4568.md#insn-00bc45a0) · [`00bc45a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4568.md#insn-00bc45a8) · [`00bc457c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4568.md#insn-00bc457c)
- 新版 [`00bc4824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc4824) · [`00bc482c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc482c) · [`00bc4800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc47ec.md#insn-00bc4800)

~~~diff
- 00bc45a0 ["INT_ADD", "register:40f0:8", ["const:bc45a0:8", "const:4:8"]]
- 00bc45a0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4824 ["INT_ADD", "register:40f0:8", ["const:bc4824:8", "const:4:8"]]
+ 00bc4824 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc45a0 bytes 845e0294
+ 00bc4824 bytes 875e0294
- 00bc45a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
- 00bc45a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc482c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
+ 00bc482c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc45a8 bytes 808e03f9
+ 00bc482c bytes 80ce04f9
- 00bc457c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:718:8"]]
- 00bc457c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4800 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:998:8"]]
+ 00bc4800 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc457c bytes 818e43f9
+ 00bc4800 bytes 81ce44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbfd5a7a4fcac0dc8247c897f9c0037e"></a>

### [`00bc45d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc45d8.md) → [`00bc485c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md) _ZN8firebase13remote_config8internal26jni_config_update_listener10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc4878",
      "incomplete_value": false,
      "site": "00bc487c",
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
      "definition_site": "00bc45f4",
      "incomplete_value": false,
      "site": "00bc45f8",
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
      "definition_site": "00bc4888",
      "incomplete_value": true,
      "site": "00bc4894",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc4604",
      "incomplete_value": true,
      "site": "00bc4610",
      "value": [
        "LOAD",
        "8",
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
      "00bc4878",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc4888",
      "DATA",
      [
        "storage",
        "01127730",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc4878",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc4888",
      "DATA",
      [
        "storage",
        "011279b0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc45f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc45d8.md#insn-00bc45f8) · [`00bc45f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc45d8.md#insn-00bc45f4) · [`00bc4600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc45d8.md#insn-00bc4600)
- 新版 [`00bc487c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc487c) · [`00bc4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc4878) · [`00bc4884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc485c.md#insn-00bc4884)

~~~diff
- 00bc45f8 ["INT_ADD", "register:40f0:8", ["const:bc45f8:8", "const:4:8"]]
- 00bc45f8 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc487c ["INT_ADD", "register:40f0:8", ["const:bc487c:8", "const:4:8"]]
+ 00bc487c ["CALL", null, ["callee:00c5c330:8"]]
- 00bc45f8 bytes aa5e0294
+ 00bc487c bytes ad5e0294
- 00bc45f4 ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc45f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc45f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc45f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4878 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc4878 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4878 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4878 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc45f4 bytes 00681891
+ 00bc4878 bytes 003c1691
- 00bc4600 ["COPY", "tmp:0:8", ["const:730:8"]]
- 00bc4600 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4600 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4600 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4884 ["COPY", "tmp:0:8", ["const:9b0:8"]]
+ 00bc4884 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4884 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4884 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc4600 bytes 08c11c91
+ 00bc4884 bytes 08c12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d08f5ba97d177daa0843fe9d6f46c1dd"></a>

### [`00bc4614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4614.md) → [`00bc4898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md) _ZN8firebase13remote_config8internal13config_update19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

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
      "definition_site": "00bc48c4",
      "incomplete_value": true,
      "site": "00bc48c4",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4640",
      "incomplete_value": true,
      "site": "00bc4640",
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
            "const:738:8"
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
      "definition_site": "00bc48ac",
      "incomplete_value": true,
      "site": "00bc48ac",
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
      "definition_site": "00bc4628",
      "incomplete_value": true,
      "site": "00bc4628",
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
      "definition_site": "00bc48b8",
      "incomplete_value": false,
      "site": "00bc48bc",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4634",
      "incomplete_value": false,
      "site": "00bc4638",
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
            "const:166:8"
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
      "00bc48a8",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc48b8",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc48c4",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc48a8",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc48b8",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc48c4",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4614.md#insn-00bc4638) · [`00bc4640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4614.md#insn-00bc4640) · [`00bc4624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4614.md#insn-00bc4624)
- 新版 [`00bc48bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48bc) · [`00bc48c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48c4) · [`00bc48a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4898.md#insn-00bc48a8)

~~~diff
- 00bc4638 ["INT_ADD", "register:40f0:8", ["const:bc4638:8", "const:4:8"]]
- 00bc4638 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc48bc ["INT_ADD", "register:40f0:8", ["const:bc48bc:8", "const:4:8"]]
+ 00bc48bc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4638 bytes 5e5e0294
+ 00bc48bc bytes 615e0294
- 00bc4640 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc4640 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc48c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc48c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4640 bytes 609e03f9
+ 00bc48c4 bytes 60de04f9
- 00bc4624 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc4624 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc48a8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc48a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4624 bytes 689e43f9
+ 00bc48a8 bytes 68de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d9f08726cbacd374cba0b40206bbdca"></a>

### [`00bc4654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4654.md) → [`00bc48d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc48d8.md) _ZN8firebase13remote_config8internal13config_update19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc4904",
      "incomplete_value": true,
      "site": "00bc4904",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4680",
      "incomplete_value": true,
      "site": "00bc4680",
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
            "const:738:8"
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
      "definition_site": "00bc48f4",
      "incomplete_value": false,
      "site": "00bc48fc",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4670",
      "incomplete_value": false,
      "site": "00bc4678",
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
            "const:166:8"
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
      "00bc48e8",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc48f4",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc4904",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc48e8",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc48f4",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc4904",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4654.md#insn-00bc4678) · [`00bc4680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4654.md#insn-00bc4680) · [`00bc4664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4654.md#insn-00bc4664)
- 新版 [`00bc48fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc48d8.md#insn-00bc48fc) · [`00bc4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc48d8.md#insn-00bc4904) · [`00bc48e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc48d8.md#insn-00bc48e8)

~~~diff
- 00bc4678 ["INT_ADD", "register:40f0:8", ["const:bc4678:8", "const:4:8"]]
- 00bc4678 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc48fc ["INT_ADD", "register:40f0:8", ["const:bc48fc:8", "const:4:8"]]
+ 00bc48fc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4678 bytes 4e5e0294
+ 00bc48fc bytes 515e0294
- 00bc4680 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc4680 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4904 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc4904 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4680 bytes 609e03f9
+ 00bc4904 bytes 60de04f9
- 00bc4664 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc4664 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc48e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc48e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4664 bytes 689e43f9
+ 00bc48e8 bytes 68de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cefdd581b2d4db75fb675b42e36fcbe9"></a>

### [`00bc4694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4694.md) → [`00bc4918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md) _ZN8firebase13remote_config8internal13config_update10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc4948",
      "incomplete_value": true,
      "site": "00bc4948",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc46c4",
      "incomplete_value": true,
      "site": "00bc46c4",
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
            "const:738:8"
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
      "definition_site": "00bc492c",
      "incomplete_value": true,
      "site": "00bc492c",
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
      "definition_site": "00bc46a8",
      "incomplete_value": true,
      "site": "00bc46a8",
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
      "definition_site": "00bc4938",
      "incomplete_value": false,
      "site": "00bc4940",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc46b4",
      "incomplete_value": false,
      "site": "00bc46bc",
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
            "const:166:8"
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
      "00bc4928",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4938",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc4948",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4928",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4938",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc4948",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc46bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4694.md#insn-00bc46bc) · [`00bc46c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4694.md#insn-00bc46c4) · [`00bc46a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4694.md#insn-00bc46a4)
- 新版 [`00bc4940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4940) · [`00bc4948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4948) · [`00bc4928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4918.md#insn-00bc4928)

~~~diff
- 00bc46bc ["INT_ADD", "register:40f0:8", ["const:bc46bc:8", "const:4:8"]]
- 00bc46bc ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4940 ["INT_ADD", "register:40f0:8", ["const:bc4940:8", "const:4:8"]]
+ 00bc4940 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc46bc bytes 3d5e0294
+ 00bc4940 bytes 405e0294
- 00bc46c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc46c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4948 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc4948 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc46c4 bytes 609e03f9
+ 00bc4948 bytes 60de04f9
- 00bc46a4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc46a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4928 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc4928 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc46a4 bytes 689e43f9
+ 00bc4928 bytes 68de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f060dcba61e98e644295d058654ddfd"></a>

### [`00bc46d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc46d8.md) → [`00bc495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md) _ZN8firebase13remote_config8internal13config_update10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc498c",
      "incomplete_value": true,
      "site": "00bc498c",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4708",
      "incomplete_value": true,
      "site": "00bc4708",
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
            "const:738:8"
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
      "definition_site": "00bc4970",
      "incomplete_value": true,
      "site": "00bc4970",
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
      "definition_site": "00bc46ec",
      "incomplete_value": true,
      "site": "00bc46ec",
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
      "definition_site": "00bc4978",
      "incomplete_value": false,
      "site": "00bc4984",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc46f4",
      "incomplete_value": false,
      "site": "00bc4700",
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
            "const:166:8"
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
      "00bc496c",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4978",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc498c",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc496c",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4978",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc498c",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc46d8.md#insn-00bc4700) · [`00bc4708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc46d8.md#insn-00bc4708) · [`00bc46e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc46d8.md#insn-00bc46e8)
- 新版 [`00bc4984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc4984) · [`00bc498c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc498c) · [`00bc496c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc495c.md#insn-00bc496c)

~~~diff
- 00bc4700 ["INT_ADD", "register:40f0:8", ["const:bc4700:8", "const:4:8"]]
- 00bc4700 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4984 ["INT_ADD", "register:40f0:8", ["const:bc4984:8", "const:4:8"]]
+ 00bc4984 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4700 bytes 2c5e0294
+ 00bc4984 bytes 2f5e0294
- 00bc4708 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc4708 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc498c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc498c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4708 bytes 609e03f9
+ 00bc498c bytes 60de04f9
- 00bc46e8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:738:8"]]
- 00bc46e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc496c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9b8:8"]]
+ 00bc496c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc46e8 bytes 689e43f9
+ 00bc496c bytes 68de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ac371378a02e447dda193aa605c1e5e"></a>

### [`00bc4728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4728.md) → [`00bc49ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc49ac.md) _ZN8firebase13remote_config8internal13config_update15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc4a04",
      "incomplete_value": true,
      "site": "00bc4a04",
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
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4780",
      "incomplete_value": true,
      "site": "00bc4780",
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
            "const:740:8"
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
      "00bc49c0",
      "READ",
      [
        "storage",
        "01127740",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc49e0",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4a04",
      "WRITE",
      [
        "storage",
        "01127740",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc49c0",
      "READ",
      [
        "storage",
        "011279c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc49e0",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4a04",
      "WRITE",
      [
        "storage",
        "011279c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4728.md#insn-00bc4780) · [`00bc473c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4728.md#insn-00bc473c) · [`00bc475c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4728.md#insn-00bc475c)
- 新版 [`00bc4a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc49ac.md#insn-00bc4a04) · [`00bc49c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc49ac.md#insn-00bc49c0) · [`00bc49e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc49ac.md#insn-00bc49e0)

~~~diff
- 00bc4780 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc4780 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:740:8"]]
- 00bc4780 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc4a04 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc4a04 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9c0:8"]]
+ 00bc4a04 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc4780 bytes a0021d39
+ 00bc4a04 bytes a0022739
- 00bc473c ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:740:8"]]
- 00bc473c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc473c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc49c0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9c0:8"]]
+ 00bc49c0 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc49c0 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc473c bytes a8025d39
+ 00bc49c0 bytes a8026739
- 00bc475c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:738:8"]]
- 00bc475c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc49e0 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9b8:8"]]
+ 00bc49e0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc475c bytes 219d43f9
+ 00bc49e0 bytes 21dd44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbae97ef69554cc04b1451cca40f0e8d"></a>

### [`00bc4794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4794.md) → [`00bc4a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a18.md) _ZN8firebase13remote_config8internal13config_update12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 82.14% / 新版 82.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_destination` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc4a54",
      "incomplete_value": true,
      "site": "00bc4a54",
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
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc47d0",
      "incomplete_value": true,
      "site": "00bc47d0",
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
            "const:740:8"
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
      "definition_site": "00bc4a74",
      "incomplete_value": true,
      "site": "00bc4a74",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc47f0",
      "incomplete_value": true,
      "site": "00bc47f0",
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
            "const:738:8"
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
      "definition_site": "00bc4a30",
      "incomplete_value": true,
      "site": "00bc4a30",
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
      "definition_site": "00bc47ac",
      "incomplete_value": true,
      "site": "00bc47ac",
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
      "00bc4a2c",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4a38",
      "READ",
      [
        "storage",
        "01127740",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4a54",
      "WRITE",
      [
        "storage",
        "01127740",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4a2c",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4a38",
      "READ",
      [
        "storage",
        "011279c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4a54",
      "WRITE",
      [
        "storage",
        "011279c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc47d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4794.md#insn-00bc47d0) · [`00bc47ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4794.md#insn-00bc47ec) · [`00bc47f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4794.md#insn-00bc47f0)
- 新版 [`00bc4a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a18.md#insn-00bc4a54) · [`00bc4a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a18.md#insn-00bc4a70) · [`00bc4a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a18.md#insn-00bc4a74)

~~~diff
- 00bc47d0 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc47d0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc47d0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:740:8"]]
- 00bc47d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc4a54 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc4a54 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc4a54 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9c0:8"]]
+ 00bc4a54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc47d0 bytes bf021d39
+ 00bc4a54 bytes bf022739
- 00bc47ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc47ec ["INT_ADD", "register:40f0:8", ["const:bc47ec:8", "const:4:8"]]
- 00bc47ec ["CALLIND", null, ["register:0:8"]]
+ 00bc4a70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc4a70 ["INT_ADD", "register:40f0:8", ["const:bc4a70:8", "const:4:8"]]
+ 00bc4a70 ["CALLIND", null, ["register:0:8"]]
- 00bc47ec bytes 00013fd6
+ 00bc4a70 bytes 00013fd6
- 00bc47f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00bc47f0 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc47f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc4a74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00bc4a74 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc4a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc47f0 bytes 9f9e03f9
+ 00bc4a74 bytes 9fde04f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb988e67975911b446d6601b76ff3f93"></a>

### [`00bc4804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4804.md) → [`00bc4a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md) _ZN8firebase13remote_config8internal13config_update14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4ac8",
      "incomplete_value": true,
      "site": "00bc4ac8",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4844",
      "incomplete_value": true,
      "site": "00bc4844",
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
            "const:738:8"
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
      "definition_site": "00bc4aa4",
      "incomplete_value": true,
      "site": "00bc4aa4",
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
      "definition_site": "00bc4820",
      "incomplete_value": true,
      "site": "00bc4820",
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
      "definition_site": "00bc4aac",
      "incomplete_value": false,
      "site": "00bc4ac0",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4828",
      "incomplete_value": false,
      "site": "00bc483c",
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
            "const:166:8"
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
      "00bc4a9c",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4aac",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc4ac8",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4a9c",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4aac",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc4ac8",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc483c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4804.md#insn-00bc483c) · [`00bc4844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4804.md#insn-00bc4844) · [`00bc4818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4804.md#insn-00bc4818)
- 新版 [`00bc4ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4ac0) · [`00bc4ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4ac8) · [`00bc4a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4a88.md#insn-00bc4a9c)

~~~diff
- 00bc483c ["INT_ADD", "register:40f0:8", ["const:bc483c:8", "const:4:8"]]
- 00bc483c ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4ac0 ["INT_ADD", "register:40f0:8", ["const:bc4ac0:8", "const:4:8"]]
+ 00bc4ac0 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc483c bytes dd5d0294
+ 00bc4ac0 bytes e05d0294
- 00bc4844 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00bc4844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4ac8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00bc4ac8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4844 bytes 809e03f9
+ 00bc4ac8 bytes 80de04f9
- 00bc4818 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00bc4818 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4a9c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00bc4a9c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4818 bytes 819e43f9
+ 00bc4a9c bytes 81de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a2a7ed912256f4fbd660726ae911c58"></a>

### [`00bc4874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4874.md) → [`00bc4af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4af8.md) _ZN8firebase13remote_config8internal13config_update11GetMethodIdENS2_6MethodE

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
      "definition_site": "00bc4b14",
      "incomplete_value": false,
      "site": "00bc4b18",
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
      "definition_site": "00bc4890",
      "incomplete_value": false,
      "site": "00bc4894",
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
      "definition_site": "00bc4b24",
      "incomplete_value": true,
      "site": "00bc4b30",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00bc48a0",
      "incomplete_value": true,
      "site": "00bc48ac",
      "value": [
        "LOAD",
        "8",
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
      "00bc4b14",
      "PARAM",
      [
        "storage",
        "002a8463",
        null,
        "string"
      ]
    ],
    [
      "00bc4b24",
      "DATA",
      [
        "storage",
        "01127748",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4b14",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00bc4b24",
      "DATA",
      [
        "storage",
        "011279c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4874.md#insn-00bc4894) · [`00bc4890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4874.md#insn-00bc4890) · [`00bc489c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4874.md#insn-00bc489c)
- 新版 [`00bc4b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4af8.md#insn-00bc4b18) · [`00bc4b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4af8.md#insn-00bc4b14) · [`00bc4b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4af8.md#insn-00bc4b20)

~~~diff
- 00bc4894 ["INT_ADD", "register:40f0:8", ["const:bc4894:8", "const:4:8"]]
- 00bc4894 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4b18 ["INT_ADD", "register:40f0:8", ["const:bc4b18:8", "const:4:8"]]
+ 00bc4b18 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc4894 bytes 035e0294
+ 00bc4b18 bytes 065e0294
- 00bc4890 ["COPY", "tmp:0:8", ["const:463:8"]]
- 00bc4890 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4890 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc4890 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4b14 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 00bc4b14 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4b14 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4b14 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc4890 bytes 008c1191
+ 00bc4b14 bytes 00600f91
- 00bc489c ["COPY", "tmp:0:8", ["const:748:8"]]
- 00bc489c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc489c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc489c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4b20 ["COPY", "tmp:0:8", ["const:9c8:8"]]
+ 00bc4b20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4b20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4b20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc489c bytes 08211d91
+ 00bc4b20 bytes 08212791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7c4306dfbe38346aba201f10b9396a1"></a>

### [`00bc48b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc48b0.md) → [`00bc4b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md) _ZN8firebase13remote_config8internal13config_update13CacheFieldIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4b74",
      "incomplete_value": true,
      "site": "00bc4b74",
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
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc48f0",
      "incomplete_value": true,
      "site": "00bc48f0",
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
            "const:738:8"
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
      "definition_site": "00bc4b50",
      "incomplete_value": true,
      "site": "00bc4b50",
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
      "definition_site": "00bc48cc",
      "incomplete_value": true,
      "site": "00bc48cc",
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
      "definition_site": "00bc4b58",
      "incomplete_value": false,
      "site": "00bc4b6c",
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
            "const:c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc48d4",
      "incomplete_value": false,
      "site": "00bc48e8",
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
            "const:166:8"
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
      "00bc4b48",
      "READ",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4b58",
      "PARAM",
      [
        "storage",
        "002bc166",
        null,
        "string"
      ]
    ],
    [
      "00bc4b74",
      "WRITE",
      [
        "storage",
        "01127738",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00bc4b48",
      "READ",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4b58",
      "PARAM",
      [
        "storage",
        "002bc0c3",
        null,
        "string"
      ]
    ],
    [
      "00bc4b74",
      "WRITE",
      [
        "storage",
        "011279b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc48e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc48b0.md#insn-00bc48e8) · [`00bc48f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc48b0.md#insn-00bc48f0) · [`00bc48c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc48b0.md#insn-00bc48c4)
- 新版 [`00bc4b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b6c) · [`00bc4b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b74) · [`00bc4b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4b34.md#insn-00bc4b48)

~~~diff
- 00bc48e8 ["INT_ADD", "register:40f0:8", ["const:bc48e8:8", "const:4:8"]]
- 00bc48e8 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4b6c ["INT_ADD", "register:40f0:8", ["const:bc4b6c:8", "const:4:8"]]
+ 00bc4b6c ["CALL", null, ["callee:00c5c240:8"]]
- 00bc48e8 bytes b25d0294
+ 00bc4b6c bytes b55d0294
- 00bc48f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00bc48f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4b74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00bc4b74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc48f0 bytes 809e03f9
+ 00bc4b74 bytes 80de04f9
- 00bc48c4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:738:8"]]
- 00bc48c4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4b48 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9b8:8"]]
+ 00bc4b48 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc48c4 bytes 819e43f9
+ 00bc4b48 bytes 81de44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-774c9a35ee2446b26ff94ad07dac50f4"></a>

### [`00bc4920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4920.md) → [`00bc4ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ba4.md) _ZN8firebase13remote_config8internal13config_update10GetFieldIdENS2_5FieldE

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
      "definition_site": "00bc4bc0",
      "incomplete_value": false,
      "site": "00bc4bc4",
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
      "definition_site": "00bc493c",
      "incomplete_value": false,
      "site": "00bc4940",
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
      "00bc4bc0",
      "PARAM",
      [
        "storage",
        "002a961a",
        null,
        "string"
      ]
    ],
    [
      "00bc4bd0",
      "DATA",
      [
        "storage",
        "01127750",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00bc4bc0",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00bc4bd0",
      "DATA",
      [
        "storage",
        "011279d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4920.md#insn-00bc4940) · [`00bc493c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4920.md#insn-00bc493c) · [`00bc4948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4920.md#insn-00bc4948)
- 新版 [`00bc4bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ba4.md#insn-00bc4bc4) · [`00bc4bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ba4.md#insn-00bc4bc0) · [`00bc4bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ba4.md#insn-00bc4bcc)

~~~diff
- 00bc4940 ["INT_ADD", "register:40f0:8", ["const:bc4940:8", "const:4:8"]]
- 00bc4940 ["CALL", null, ["callee:00c5c330:8"]]
+ 00bc4bc4 ["INT_ADD", "register:40f0:8", ["const:bc4bc4:8", "const:4:8"]]
+ 00bc4bc4 ["CALL", null, ["callee:00c5c330:8"]]
- 00bc4940 bytes d85d0294
+ 00bc4bc4 bytes db5d0294
- 00bc493c ["COPY", "tmp:0:8", ["const:61a:8"]]
- 00bc493c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00bc493c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00bc493c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00bc4bc0 ["COPY", "tmp:0:8", ["const:58f:8"]]
+ 00bc4bc0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4bc0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00bc4bc0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00bc493c bytes 00681891
+ 00bc4bc0 bytes 003c1691
- 00bc4948 ["COPY", "tmp:0:8", ["const:750:8"]]
- 00bc4948 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4948 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00bc4948 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00bc4bcc ["COPY", "tmp:0:8", ["const:9d0:8"]]
+ 00bc4bcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4bcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00bc4bcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00bc4948 bytes 08411d91
+ 00bc4bcc bytes 08412791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54d2e7ee0282afe7d52555a42093b4e4"></a>

### [`00bc495c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc495c.md) → [`00bc4be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md) _ZN8firebase13remote_config8internal35config_update_listener_registration19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8in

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
      "definition_site": "00bc4c0c",
      "incomplete_value": true,
      "site": "00bc4c0c",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4988",
      "incomplete_value": true,
      "site": "00bc4988",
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
            "const:758:8"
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
      "definition_site": "00bc4bf4",
      "incomplete_value": true,
      "site": "00bc4bf4",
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
      "definition_site": "00bc4970",
      "incomplete_value": true,
      "site": "00bc4970",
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
      "definition_site": "00bc4c00",
      "incomplete_value": false,
      "site": "00bc4c04",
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
      "definition_site": "00bc497c",
      "incomplete_value": false,
      "site": "00bc4980",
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
      "00bc4bf0",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c00",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4c0c",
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
      "00bc4bf0",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c00",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4c0c",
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

- 旧版 [`00bc4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc495c.md#insn-00bc4980) · [`00bc4988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc495c.md#insn-00bc4988) · [`00bc496c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc495c.md#insn-00bc496c)
- 新版 [`00bc4c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4c04) · [`00bc4c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4c0c) · [`00bc4bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4be0.md#insn-00bc4bf0)

~~~diff
- 00bc4980 ["INT_ADD", "register:40f0:8", ["const:bc4980:8", "const:4:8"]]
- 00bc4980 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4c04 ["INT_ADD", "register:40f0:8", ["const:bc4c04:8", "const:4:8"]]
+ 00bc4c04 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4980 bytes 8c5d0294
+ 00bc4c04 bytes 8f5d0294
- 00bc4988 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc4988 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4c0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4c0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4988 bytes 60ae03f9
+ 00bc4c0c bytes 60ee04f9
- 00bc496c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc496c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4bf0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4bf0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc496c bytes 68ae43f9
+ 00bc4bf0 bytes 68ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d51a1bdb2ce1aee15f43d6eb8dc05204"></a>

### [`00bc499c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc499c.md) → [`00bc4c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md) _ZN8firebase13remote_config8internal35config_update_listener_registration19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8in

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
      "definition_site": "00bc4c4c",
      "incomplete_value": true,
      "site": "00bc4c4c",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc49c8",
      "incomplete_value": true,
      "site": "00bc49c8",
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
            "const:758:8"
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
      "definition_site": "00bc4c34",
      "incomplete_value": true,
      "site": "00bc4c34",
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
      "definition_site": "00bc49b0",
      "incomplete_value": true,
      "site": "00bc49b0",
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
      "definition_site": "00bc4c3c",
      "incomplete_value": false,
      "site": "00bc4c44",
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
      "definition_site": "00bc49b8",
      "incomplete_value": false,
      "site": "00bc49c0",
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
      "00bc4c30",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c3c",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4c4c",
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
      "00bc4c30",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c3c",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4c4c",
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

- 旧版 [`00bc49c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc499c.md#insn-00bc49c0) · [`00bc49c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc499c.md#insn-00bc49c8) · [`00bc49ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc499c.md#insn-00bc49ac)
- 新版 [`00bc4c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c44) · [`00bc4c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c4c) · [`00bc4c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c20.md#insn-00bc4c30)

~~~diff
- 00bc49c0 ["INT_ADD", "register:40f0:8", ["const:bc49c0:8", "const:4:8"]]
- 00bc49c0 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4c44 ["INT_ADD", "register:40f0:8", ["const:bc4c44:8", "const:4:8"]]
+ 00bc4c44 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc49c0 bytes 7c5d0294
+ 00bc4c44 bytes 7f5d0294
- 00bc49c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc49c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4c4c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4c4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc49c8 bytes 60ae03f9
+ 00bc4c4c bytes 60ee04f9
- 00bc49ac ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc49ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4c30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4c30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc49ac bytes 68ae43f9
+ 00bc4c30 bytes 68ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d31282d03c1f04aa7f04538dce5a2ddd"></a>

### [`00bc49dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc49dc.md) → [`00bc4c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10CacheClassEP7_JNIEnvP8_jobjectNS_4util16ClassRequirementE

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
      "definition_site": "00bc4c90",
      "incomplete_value": true,
      "site": "00bc4c90",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4a0c",
      "incomplete_value": true,
      "site": "00bc4a0c",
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
            "const:758:8"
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
      "definition_site": "00bc4c74",
      "incomplete_value": true,
      "site": "00bc4c74",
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
      "definition_site": "00bc49f0",
      "incomplete_value": true,
      "site": "00bc49f0",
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
      "definition_site": "00bc4c80",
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
            "const:8a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc49fc",
      "incomplete_value": false,
      "site": "00bc4a04",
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
      "00bc4c70",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c80",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4c90",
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
      "00bc4c70",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4c80",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4c90",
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

- 旧版 [`00bc4a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc49dc.md#insn-00bc4a04) · [`00bc4a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc49dc.md#insn-00bc4a0c) · [`00bc49ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc49dc.md#insn-00bc49ec)
- 新版 [`00bc4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c88) · [`00bc4c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c90) · [`00bc4c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4c60.md#insn-00bc4c70)

~~~diff
- 00bc4a04 ["INT_ADD", "register:40f0:8", ["const:bc4a04:8", "const:4:8"]]
- 00bc4a04 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4c88 ["INT_ADD", "register:40f0:8", ["const:bc4c88:8", "const:4:8"]]
+ 00bc4c88 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4a04 bytes 6b5d0294
+ 00bc4c88 bytes 6e5d0294
- 00bc4a0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc4a0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4c90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4c90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4a0c bytes 60ae03f9
+ 00bc4c90 bytes 60ee04f9
- 00bc49ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc49ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4c70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4c70 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc49ec bytes 68ae43f9
+ 00bc4c70 bytes 68ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d0baa99c690bd80d3739b0b580ac327"></a>

### [`00bc4a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a20.md) → [`00bc4ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md) _ZN8firebase13remote_config8internal35config_update_listener_registration10CacheClassEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4cd4",
      "incomplete_value": true,
      "site": "00bc4cd4",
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
            "const:9d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4a50",
      "incomplete_value": true,
      "site": "00bc4a50",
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
            "const:758:8"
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
      "definition_site": "00bc4cb8",
      "incomplete_value": true,
      "site": "00bc4cb8",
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
      "definition_site": "00bc4a34",
      "incomplete_value": true,
      "site": "00bc4a34",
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
      "definition_site": "00bc4cc0",
      "incomplete_value": false,
      "site": "00bc4ccc",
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
      "definition_site": "00bc4a3c",
      "incomplete_value": false,
      "site": "00bc4a48",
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
      "00bc4cb4",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4cc0",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4cd4",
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
      "00bc4cb4",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4cc0",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4cd4",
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

- 旧版 [`00bc4a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a20.md#insn-00bc4a48) · [`00bc4a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a20.md#insn-00bc4a50) · [`00bc4a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a20.md#insn-00bc4a30)
- 新版 [`00bc4ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4ccc) · [`00bc4cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4cd4) · [`00bc4cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4ca4.md#insn-00bc4cb4)

~~~diff
- 00bc4a48 ["INT_ADD", "register:40f0:8", ["const:bc4a48:8", "const:4:8"]]
- 00bc4a48 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4ccc ["INT_ADD", "register:40f0:8", ["const:bc4ccc:8", "const:4:8"]]
+ 00bc4ccc ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4a48 bytes 5a5d0294
+ 00bc4ccc bytes 5d5d0294
- 00bc4a50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc4a50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4cd4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4cd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4a50 bytes 60ae03f9
+ 00bc4cd4 bytes 60ee04f9
- 00bc4a30 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:758:8"]]
- 00bc4a30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4cb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9d8:8"]]
+ 00bc4cb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4a30 bytes 68ae43f9
+ 00bc4cb4 bytes 68ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db7a3fada37d7db119b5d17a98445c2e"></a>

### [`00bc4a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a70.md) → [`00bc4cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4cf4.md) _ZN8firebase13remote_config8internal35config_update_listener_registration15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c000.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c290.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00bc4d4c",
      "incomplete_value": true,
      "site": "00bc4d4c",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4ac8",
      "incomplete_value": true,
      "site": "00bc4ac8",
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
            "const:760:8"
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
      "00bc4d08",
      "READ",
      [
        "storage",
        "01127760",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4d28",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4d4c",
      "WRITE",
      [
        "storage",
        "01127760",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4d08",
      "READ",
      [
        "storage",
        "011279e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4d28",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4d4c",
      "WRITE",
      [
        "storage",
        "011279e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a70.md#insn-00bc4ac8) · [`00bc4a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a70.md#insn-00bc4a84) · [`00bc4aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4a70.md#insn-00bc4aa4)
- 新版 [`00bc4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4cf4.md#insn-00bc4d4c) · [`00bc4d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4cf4.md#insn-00bc4d08) · [`00bc4d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4cf4.md#insn-00bc4d28)

~~~diff
- 00bc4ac8 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00bc4ac8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:760:8"]]
- 00bc4ac8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00bc4d4c ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00bc4d4c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:9e0:8"]]
+ 00bc4d4c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00bc4ac8 bytes a0821d39
+ 00bc4d4c bytes a0822739
- 00bc4a84 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:760:8"]]
- 00bc4a84 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00bc4a84 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00bc4d08 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:9e0:8"]]
+ 00bc4d08 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4d08 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00bc4a84 bytes a8825d39
+ 00bc4d08 bytes a8826739
- 00bc4aa4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:758:8"]]
- 00bc4aa4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4d28 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:9d8:8"]]
+ 00bc4d28 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4aa4 bytes 21ad43f9
+ 00bc4d28 bytes 21ed44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d66f3ec99816198210b64625f0d0a4dd"></a>

### [`00bc4adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4adc.md) → [`00bc4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md) _ZN8firebase13remote_config8internal35config_update_listener_registration12ReleaseClassEP7_JNIEnv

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
      "definition_site": "00bc4d9c",
      "incomplete_value": true,
      "site": "00bc4d9c",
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
            "const:9e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00bc4b18",
      "incomplete_value": true,
      "site": "00bc4b18",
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
            "const:760:8"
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
      "definition_site": "00bc4dbc",
      "incomplete_value": true,
      "site": "00bc4dbc",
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
      "definition_site": "00bc4b38",
      "incomplete_value": true,
      "site": "00bc4b38",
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
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc4d78",
      "incomplete_value": true,
      "site": "00bc4d78",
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
      "definition_site": "00bc4af4",
      "incomplete_value": true,
      "site": "00bc4af4",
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
      "00bc4d74",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4d80",
      "READ",
      [
        "storage",
        "01127760",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4d9c",
      "WRITE",
      [
        "storage",
        "01127760",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00bc4d74",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4d80",
      "READ",
      [
        "storage",
        "011279e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00bc4d9c",
      "WRITE",
      [
        "storage",
        "011279e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00bc4b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4adc.md#insn-00bc4b18) · [`00bc4b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4adc.md#insn-00bc4b38) · [`00bc4af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4adc.md#insn-00bc4af0)
- 新版 [`00bc4d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4d9c) · [`00bc4dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4dbc) · [`00bc4d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4d60.md#insn-00bc4d74)

~~~diff
- 00bc4b18 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00bc4b18 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00bc4b18 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:760:8"]]
- 00bc4b18 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00bc4d9c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00bc4d9c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00bc4d9c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:9e0:8"]]
+ 00bc4d9c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00bc4b18 bytes bf821d39
+ 00bc4d9c bytes bf822739
- 00bc4b38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4b38 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00bc4b38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00bc4dbc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4dbc ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00bc4dbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00bc4b38 bytes 9fae03f9
+ 00bc4dbc bytes 9fee04f9
- 00bc4af0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4af0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4d74 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4d74 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4af0 bytes 81ae43f9
+ 00bc4d74 bytes 81ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a0370e1a9b522cb826c16ec9145fdbd"></a>

### [`00bc4b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4b4c.md) → [`00bc4dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md) _ZN8firebase13remote_config8internal35config_update_listener_registration14CacheMethodIdsEP7_JNIEnvP8_jobject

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
      "definition_site": "00bc4e10",
      "incomplete_value": true,
      "site": "00bc4e10",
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
      "definition_site": "00bc4b8c",
      "incomplete_value": true,
      "site": "00bc4b8c",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00bc4dec",
      "incomplete_value": true,
      "site": "00bc4dec",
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
      "definition_site": "00bc4b68",
      "incomplete_value": true,
      "site": "00bc4b68",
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
      "definition_site": "00bc4df4",
      "incomplete_value": false,
      "site": "00bc4e08",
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
      "definition_site": "00bc4b70",
      "incomplete_value": false,
      "site": "00bc4b84",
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
      "00bc4de4",
      "READ",
      [
        "storage",
        "01127758",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4df4",
      "PARAM",
      [
        "storage",
        "002a992b",
        null,
        "string"
      ]
    ],
    [
      "00bc4e10",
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
      "00bc4de4",
      "READ",
      [
        "storage",
        "011279d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00bc4df4",
      "PARAM",
      [
        "storage",
        "002a98a0",
        null,
        "string"
      ]
    ],
    [
      "00bc4e10",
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

- 旧版 [`00bc4b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4b4c.md#insn-00bc4b84) · [`00bc4b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4b4c.md#insn-00bc4b8c) · [`00bc4b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc4/00bc4b4c.md#insn-00bc4b60)
- 新版 [`00bc4e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4e08) · [`00bc4e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4e10) · [`00bc4de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc4/00bc4dd0.md#insn-00bc4de4)

~~~diff
- 00bc4b84 ["INT_ADD", "register:40f0:8", ["const:bc4b84:8", "const:4:8"]]
- 00bc4b84 ["CALL", null, ["callee:00c5c240:8"]]
+ 00bc4e08 ["INT_ADD", "register:40f0:8", ["const:bc4e08:8", "const:4:8"]]
+ 00bc4e08 ["CALL", null, ["callee:00c5c240:8"]]
- 00bc4b84 bytes 0b5d0294
+ 00bc4e08 bytes 0e5d0294
- 00bc4b8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4b8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00bc4e10 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4e10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00bc4b8c bytes 80ae03f9
+ 00bc4e10 bytes 80ee04f9
- 00bc4b60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:758:8"]]
- 00bc4b60 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00bc4de4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:9d8:8"]]
+ 00bc4de4 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00bc4b60 bytes 81ae43f9
+ 00bc4de4 bytes 81ee44f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

