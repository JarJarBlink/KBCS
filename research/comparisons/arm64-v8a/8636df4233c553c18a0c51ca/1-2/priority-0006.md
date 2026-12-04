# v16.0.3 → v16.0.4 · 最優先の変更候補 (6)

[一覧の目次](README.md)

<a id="compare-8449daf46b1226f8105cc298cae47ab9"></a>

### [`0048f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md) → [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md) FUN_0048f708

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 9件 [`0048f250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f250.md) [`004904d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md) [`004909fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md) [`0049201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/0049201c.md) [`00492480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492480.md) · 呼出先 3件 [`00550d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d5c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 9件 [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) [`0049202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md) [`00492490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0048f724",
      "incomplete_value": false,
      "site": "0048f724",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048f714",
      "incomplete_value": false,
      "site": "0048f714",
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
            "const:1d0:8"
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
      "definition_site": "0048f724",
      "incomplete_value": false,
      "site": "0048f724",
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
                "const:450:8"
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
      "definition_site": "0048f714",
      "incomplete_value": false,
      "site": "0048f714",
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
                "const:1d0:8"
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
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0048f728",
      "incomplete_value": true,
      "site": "0048f728",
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
      "definition_site": "0048f718",
      "incomplete_value": true,
      "site": "0048f718",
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
      "0048f720",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f724",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f724",
      "WRITE",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0048f720",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f724",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f724",
      "WRITE",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048f704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md#insn-0048f704) · [`0048f724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md#insn-0048f724) · [`0048f70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md#insn-0048f70c)
- 新版 [`0048f714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f714) · [`0048f734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f734) · [`0048f71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md#insn-0048f71c)

~~~diff
- 0048f704 ["INT_ADD", "register:40f0:8", ["const:48f704:8", "const:4:8"]]
- 0048f704 ["CALL", null, ["callee:00550d6c:8"]]
+ 0048f714 ["INT_ADD", "register:40f0:8", ["const:48f714:8", "const:4:8"]]
+ 0048f714 ["CALL", null, ["callee:00550d6c:8"]]
- 0048f704 bytes 96050394
+ 0048f714 bytes 96050394
- 0048f724 ["INT_ADD", "register:40f0:8", ["const:48f724:8", "const:4:8"]]
- 0048f724 ["CALL", null, ["callee:00c55020:8"]]
+ 0048f734 ["INT_ADD", "register:40f0:8", ["const:48f734:8", "const:4:8"]]
+ 0048f734 ["CALL", null, ["callee:00c55020:8"]]
- 0048f724 bytes 9b151f94
+ 0048f734 bytes 3b161f94
- 0048f70c ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 0048f70c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0048f70c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0048f70c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0048f71c ["COPY", "tmp:0:8", ["const:450:8"]]
+ 0048f71c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0048f71c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0048f71c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0048f70c bytes 08410791
+ 0048f71c bytes 08411191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8450044781263340f18aeceffdf506c"></a>

### [`0048f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md) → [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) FUN_0048f7d0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 8件 [`0048f250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f250.md) [`004904d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md) [`004909fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md) [`00490e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/00490e94.md) [`00491730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00491/00491730.md) · 呼出先 17件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00446718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446718.md) [`00449b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449b8c.md) [`00449d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d2c.md) [`00550d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d68.md)
- 新版 呼出元 8件 [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) [`00490ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md) [`00491740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md) · 呼出先 17件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00446728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446728.md) [`00449b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449b9c.md) [`00449d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d3c.md) [`00550d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d78.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.02% / 新版 96.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_value` 12件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048fb34",
      "incomplete_value": true,
      "site": "0048fb48",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:2e7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0048fb24",
      "incomplete_value": true,
      "site": "0048fb38",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:372:8"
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
      "definition_site": "0048fb38",
      "incomplete_value": true,
      "site": "0048fb4c",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "0048fb28",
      "incomplete_value": true,
      "site": "0048fb3c",
      "value": [
        "LOAD",
        "16",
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
    "ordinal": 32,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0048fb80",
      "incomplete_value": true,
      "site": "0048fb90",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "0048fb70",
      "incomplete_value": true,
      "site": "0048fb80",
      "value": [
        "LOAD",
        "16",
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
    "ordinal": 41,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0048f8e8",
      "READ",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f9b4",
      "PARAM",
      [
        "storage",
        "002ae704",
        null,
        "string"
      ]
    ],
    [
      "0048f9c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00446718"
      ]
    ]
  ],
  "added": [
    [
      "0048f8e8",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "0048f9b4",
      "PARAM",
      [
        "storage",
        "002ae679",
        null,
        "string"
      ]
    ],
    [
      "0048f9c0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00446728"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0048f8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md#insn-0048f8fc) · [`0048f9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md#insn-0048f9b0) · [`0048fbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md#insn-0048fbac)
- 新版 [`0048f90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048f90c) · [`0048f9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048f9c0) · [`0048fbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md#insn-0048fbbc)

~~~diff
- 0048f8fc ["COPY", "register:0:8", ["register:4040:8"]]
- 0048f8fc ["INT_ADD", "register:40f0:8", ["const:48f8fc:8", "const:4:8"]]
- 0048f8fc ["CALLIND", null, ["register:0:8"]]
+ 0048f90c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048f90c ["INT_ADD", "register:40f0:8", ["const:48f90c:8", "const:4:8"]]
+ 0048f90c ["CALLIND", null, ["register:0:8"]]
- 0048f8fc bytes 00013fd6
+ 0048f90c bytes 00013fd6
- 0048f9b0 ["INT_ADD", "register:40f0:8", ["const:48f9b0:8", "const:4:8"]]
- 0048f9b0 ["CALL", null, ["ram:446718:8"]]
+ 0048f9c0 ["INT_ADD", "register:40f0:8", ["const:48f9c0:8", "const:4:8"]]
+ 0048f9c0 ["CALL", null, ["ram:446728:8"]]
- 0048f9b0 bytes 5adbfe97
+ 0048f9c0 bytes 5adbfe97
- 0048fbac ["INT_ADD", "register:40f0:8", ["const:48fbac:8", "const:4:8"]]
- 0048fbac ["CALL", null, ["callee:0043be90:8"]]
+ 0048fbbc ["INT_ADD", "register:40f0:8", ["const:48fbbc:8", "const:4:8"]]
+ 0048fbbc ["CALL", null, ["callee:0043be90:8"]]
- 0048fbac bytes b5b0fe97
+ 0048fbbc bytes b5b0fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9df8d36bb36ac9f40d5d613d6e57307"></a>

### [`004904d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md) → [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) FUN_004904e4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 21件 [`0046ce64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce64.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) [`0048ef68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ef68.md) [`0048f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md)
- 新版 呼出元 1件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 21件 [`0046ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce74.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 89.72% / 新版 89.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `call_target` 2件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00490548",
      "incomplete_value": true,
      "site": "0049055c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:1b6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490538",
      "incomplete_value": true,
      "site": "0049054c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:2d5:8"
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
      "definition_site": "00490620",
      "incomplete_value": false,
      "site": "00490620",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490610",
      "incomplete_value": false,
      "site": "00490610",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004906c8",
      "incomplete_value": true,
      "site": "004906c8",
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
      "definition_site": "004906b8",
      "incomplete_value": true,
      "site": "004906b8",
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
      "00490548",
      "READ",
      [
        "storage",
        "002b72d5",
        null,
        "string"
      ]
    ],
    [
      "00490594",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "00490598",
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
      "00490548",
      "READ",
      [
        "storage",
        "002b71b6",
        null,
        "string"
      ]
    ],
    [
      "00490594",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00490598",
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

- 旧版 [`0049057c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md#insn-0049057c) · [`0049058c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md#insn-0049058c) · [`00490600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md#insn-00490600)
- 新版 [`0049058c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-0049058c) · [`0049059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-0049059c) · [`00490610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md#insn-00490610)

~~~diff
- 0049057c ["INT_ADD", "register:40f0:8", ["const:49057c:8", "const:4:8"]]
- 0049057c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049058c ["INT_ADD", "register:40f0:8", ["const:49058c:8", "const:4:8"]]
+ 0049058c ["CALL", null, ["callee:00c591e0:8"]]
- 0049057c bytes 75221f94
+ 0049058c bytes 15231f94
- 0049058c ["INT_ADD", "register:40f0:8", ["const:49058c:8", "const:4:8"]]
- 0049058c ["CALL", null, ["ram:46ce64:8"]]
+ 0049059c ["INT_ADD", "register:40f0:8", ["const:49059c:8", "const:4:8"]]
+ 0049059c ["CALL", null, ["ram:46ce74:8"]]
- 0049058c bytes 3672ff97
+ 0049059c bytes 3672ff97
- 00490600 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 00490600 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00490600 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00490600 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00490610 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 00490610 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00490610 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00490610 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00490600 bytes 08410791
+ 00490610 bytes 08411191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2532632e46f0954c3e8f6f0f6061776f"></a>

### [`004909fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md) → [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) FUN_00490a0c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00981868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981868.md) · 呼出先 17件 [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) [`0048ef68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ef68.md) [`0048f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md) [`0048f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md)
- 新版 呼出元 1件 [`00981bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981bd0.md) · 呼出先 17件 [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 4件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00490af0",
      "incomplete_value": false,
      "site": "00490af0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490ae0",
      "incomplete_value": false,
      "site": "00490ae0",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00490b84",
      "incomplete_value": true,
      "site": "00490b84",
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
      "definition_site": "00490b74",
      "incomplete_value": true,
      "site": "00490b74",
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00490b84",
      "incomplete_value": false,
      "site": "00490b84",
      "value": [
        "leaf",
        "const:48f708:8"
      ]
    },
    "old": {
      "definition_site": "00490b74",
      "incomplete_value": false,
      "site": "00490b74",
      "value": [
        "leaf",
        "const:48f6f8:8"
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
      "00490a7c",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "00490a84",
      "READ",
      [
        "storage",
        "00ca5d54",
        null,
        "undefined4"
      ]
    ],
    [
      "00490ae8",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00490a7c",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00490a84",
      "READ",
      [
        "storage",
        "00ca5fd4",
        null,
        "undefined4"
      ]
    ],
    [
      "00490ae8",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00490ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md#insn-00490ac8) · [`00490ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md#insn-00490ad0) · [`00490af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md#insn-00490af0)
- 新版 [`00490ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490ad8) · [`00490ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490ae0) · [`00490b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md#insn-00490b00)

~~~diff
- 00490ac8 ["INT_ADD", "register:40f0:8", ["const:490ac8:8", "const:4:8"]]
- 00490ac8 ["CALL", null, ["callee:00550d7c:8"]]
+ 00490ad8 ["INT_ADD", "register:40f0:8", ["const:490ad8:8", "const:4:8"]]
+ 00490ad8 ["CALL", null, ["callee:00550d7c:8"]]
- 00490ac8 bytes a9000394
+ 00490ad8 bytes a9000394
- 00490ad0 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 00490ad0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00490ad0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00490ad0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00490ae0 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 00490ae0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00490ae0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00490ae0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00490ad0 bytes 08410791
+ 00490ae0 bytes 08411191
- 00490af0 ["INT_ADD", "register:40f0:8", ["const:490af0:8", "const:4:8"]]
- 00490af0 ["CALL", null, ["callee:00c55020:8"]]
+ 00490b00 ["INT_ADD", "register:40f0:8", ["const:490b00:8", "const:4:8"]]
+ 00490b00 ["CALL", null, ["callee:00c55020:8"]]
- 00490af0 bytes a8101f94
+ 00490b00 bytes 48111f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e13b1adf3bf1f23308914629fa77b14d"></a>

### [`00490e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/00490e94.md) → [`00490ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md) FUN_00490ea4

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00852a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852a10.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`0088d4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d4b0.md) · 呼出先 21件 [`0046ce6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce6c.md) [`0046cebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cebc.md) [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e850.md)
- 新版 呼出元 3件 [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0088d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md) · 呼出先 21件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md) [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 88.87% / 新版 88.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00490f2c",
      "incomplete_value": false,
      "site": "00490f2c",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00490f1c",
      "incomplete_value": false,
      "site": "00490f1c",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00491270",
      "incomplete_value": false,
      "site": "00491270",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491260",
      "incomplete_value": false,
      "site": "00491260",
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
            "const:bf8:8"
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
      "definition_site": "00491330",
      "incomplete_value": true,
      "site": "00491344",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:24a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491320",
      "incomplete_value": true,
      "site": "00491334",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2ed:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00490f24",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00490f2c",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00490fd0",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00490f24",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00490f2c",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00490fd0",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00490f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/00490e94.md#insn-00490f0c) · [`00490f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/00490e94.md#insn-00490f2c) · [`00491540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/00490e94.md#insn-00491540)
- 新版 [`00490f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00490f1c) · [`00490f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00490f3c) · [`00491550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490ea4.md#insn-00491550)

~~~diff
- 00490f0c ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 00490f0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00490f0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00490f0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00490f1c ["COPY", "tmp:0:8", ["const:450:8"]]
+ 00490f1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00490f1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00490f1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00490f0c bytes 08410791
+ 00490f1c bytes 08411191
- 00490f2c ["INT_ADD", "register:40f0:8", ["const:490f2c:8", "const:4:8"]]
- 00490f2c ["CALL", null, ["callee:00c55020:8"]]
+ 00490f3c ["INT_ADD", "register:40f0:8", ["const:490f3c:8", "const:4:8"]]
+ 00490f3c ["CALL", null, ["callee:00c55020:8"]]
- 00490f2c bytes 990f1f94
+ 00490f3c bytes 39101f94
- 00491540 ["COPY", "register:0:8", ["register:4040:8"]]
- 00491540 ["INT_ADD", "register:40f0:8", ["const:491540:8", "const:4:8"]]
- 00491540 ["CALLIND", null, ["register:0:8"]]
+ 00491550 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00491550 ["INT_ADD", "register:40f0:8", ["const:491550:8", "const:4:8"]]
+ 00491550 ["CALLIND", null, ["register:0:8"]]
- 00491540 bytes 00013fd6
+ 00491550 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd51d881a89a2e0a0076baff374729ec"></a>

### [`00491730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00491/00491730.md) → [`00491740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md) FUN_00491740

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0084046c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00840/0084046c.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00870920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00870/00870920.md) · 呼出先 20件 [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e850.md) [`0048f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md) [`00494310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494310.md)
- 新版 呼出元 3件 [`008405c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008405c4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00870c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00870/00870c88.md) · 呼出先 20件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) [`00494320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494320.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 88.43% / 新版 88.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004917f4",
      "incomplete_value": false,
      "site": "004917f4",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004917e4",
      "incomplete_value": false,
      "site": "004917e4",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00491b6c",
      "incomplete_value": false,
      "site": "00491b6c",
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
            "const:f88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491b5c",
      "incomplete_value": false,
      "site": "00491b5c",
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
            "const:cf8:8"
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
      "definition_site": "00491c18",
      "incomplete_value": true,
      "site": "00491c34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:24a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00491c08",
      "incomplete_value": true,
      "site": "00491c24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2ed:8"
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
      "004917ec",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "004917f4",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "004918fc",
      "READ",
      [
        "storage",
        "00ca61e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004917ec",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "004917f4",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "004918fc",
      "READ",
      [
        "storage",
        "00ca6460",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004917d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00491/00491730.md#insn-004917d4) · [`004917f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00491/00491730.md#insn-004917f4) · [`00491e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00491/00491730.md#insn-00491e14)
- 新版 [`004917e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-004917e4) · [`00491804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-00491804) · [`00491e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00491/00491740.md#insn-00491e24)

~~~diff
- 004917d4 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 004917d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004917d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004917d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004917e4 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 004917e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004917e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004917e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004917d4 bytes 08410791
+ 004917e4 bytes 08411191
- 004917f4 ["INT_ADD", "register:40f0:8", ["const:4917f4:8", "const:4:8"]]
- 004917f4 ["CALL", null, ["callee:00c55020:8"]]
+ 00491804 ["INT_ADD", "register:40f0:8", ["const:491804:8", "const:4:8"]]
+ 00491804 ["CALL", null, ["callee:00c55020:8"]]
- 004917f4 bytes 670d1f94
+ 00491804 bytes 070e1f94
- 00491e14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00491e14 ["INT_ADD", "register:40f0:8", ["const:491e14:8", "const:4:8"]]
- 00491e14 ["CALLIND", null, ["register:0:8"]]
+ 00491e24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00491e24 ["INT_ADD", "register:40f0:8", ["const:491e24:8", "const:4:8"]]
+ 00491e24 ["CALLIND", null, ["register:0:8"]]
- 00491e14 bytes 00013fd6
+ 00491e24 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbfca1433f2d5cb2b87c8ad8f38bcfaf"></a>

### [`0049201c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/0049201c.md) → [`0049202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md) FUN_0049202c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0062bb04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062b/0062bb04.md) · 呼出先 17件 [`0046cebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cebc.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) [`0048ef68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ef68.md) [`0048f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md)
- 新版 呼出元 1件 [`0062bb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062b/0062bb14.md) · 呼出先 17件 [`0046cecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cecc.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 86.15% / 新版 86.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004920b0",
      "incomplete_value": false,
      "site": "004920b0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004920a0",
      "incomplete_value": false,
      "site": "004920a0",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00492174",
      "incomplete_value": true,
      "site": "00492174",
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
      "definition_site": "00492164",
      "incomplete_value": true,
      "site": "00492164",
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
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00492174",
      "incomplete_value": false,
      "site": "00492174",
      "value": [
        "leaf",
        "const:48f708:8"
      ]
    },
    "old": {
      "definition_site": "00492164",
      "incomplete_value": false,
      "site": "00492164",
      "value": [
        "leaf",
        "const:48f6f8:8"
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
      "004920a8",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "004920b0",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0049211c",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004920a8",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "004920b0",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "0049211c",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/0049201c.md#insn-00492090) · [`004920b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/0049201c.md#insn-004920b0) · [`00492138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/0049201c.md#insn-00492138)
- 新版 [`004920a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-004920a0) · [`004920c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-004920c0) · [`00492148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/0049202c.md#insn-00492148)

~~~diff
- 00492090 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 00492090 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00492090 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00492090 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004920a0 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 004920a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004920a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004920a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00492090 bytes 08410791
+ 004920a0 bytes 08411191
- 004920b0 ["INT_ADD", "register:40f0:8", ["const:4920b0:8", "const:4:8"]]
- 004920b0 ["CALL", null, ["callee:00c55020:8"]]
+ 004920c0 ["INT_ADD", "register:40f0:8", ["const:4920c0:8", "const:4:8"]]
+ 004920c0 ["CALL", null, ["callee:00c55020:8"]]
- 004920b0 bytes 380b1f94
+ 004920c0 bytes d80b1f94
- 00492138 ["INT_ADD", "register:40f0:8", ["const:492138:8", "const:4:8"]]
- 00492138 ["CALL", null, ["callee:0046cecc:8"]]
+ 00492148 ["INT_ADD", "register:40f0:8", ["const:492148:8", "const:4:8"]]
+ 00492148 ["CALL", null, ["callee:0046cecc:8"]]
- 00492138 bytes 616bff97
+ 00492148 bytes 616bff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e81cdb938132f551647a707773a5a80"></a>

### [`00492480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492480.md) → [`00492490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md) FUN_00492490

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 6件 [`006daa78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006da/006daa78.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`0089c290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089c290.md) [`008dac04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008da/008dac04.md) · 呼出先 17件 [`0046ce6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce6c.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) [`0048ef68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ef68.md) [`0048f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f6f8.md)
- 新版 呼出元 6件 [`006daa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006da/006daa84.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0089c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089c5f8.md) [`008daf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008daf6c.md) · 呼出先 17件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048ef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ef78.md) [`0048f708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f708.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 86.22% / 新版 86.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `call_target` 1件, `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00492508",
      "incomplete_value": false,
      "site": "00492508",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004924f8",
      "incomplete_value": false,
      "site": "004924f8",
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
            "const:1d0:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004925c0",
      "incomplete_value": true,
      "site": "004925c0",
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
      "definition_site": "004925b0",
      "incomplete_value": true,
      "site": "004925b0",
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004925c0",
      "incomplete_value": false,
      "site": "004925c0",
      "value": [
        "leaf",
        "const:48f708:8"
      ]
    },
    "old": {
      "definition_site": "004925b0",
      "incomplete_value": false,
      "site": "004925b0",
      "value": [
        "leaf",
        "const:48f6f8:8"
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
      "00492500",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00492508",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00492574",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00492500",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00492508",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00492574",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004924e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492480.md#insn-004924e8) · [`00492508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492480.md#insn-00492508) · [`00492584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492480.md#insn-00492584)
- 新版 [`004924f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-004924f8) · [`00492518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-00492518) · [`00492594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492490.md#insn-00492594)

~~~diff
- 004924e8 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 004924e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004924e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004924e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004924f8 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 004924f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004924f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004924f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004924e8 bytes 08410791
+ 004924f8 bytes 08411191
- 00492508 ["INT_ADD", "register:40f0:8", ["const:492508:8", "const:4:8"]]
- 00492508 ["CALL", null, ["callee:00c55020:8"]]
+ 00492518 ["INT_ADD", "register:40f0:8", ["const:492518:8", "const:4:8"]]
+ 00492518 ["CALL", null, ["callee:00c55020:8"]]
- 00492508 bytes 220a1f94
+ 00492518 bytes c20a1f94
- 00492584 ["INT_ADD", "register:40f0:8", ["const:492584:8", "const:4:8"]]
- 00492584 ["CALL", null, ["callee:0046ce7c:8"]]
+ 00492594 ["INT_ADD", "register:40f0:8", ["const:492594:8", "const:4:8"]]
+ 00492594 ["CALL", null, ["callee:0046ce7c:8"]]
- 00492584 bytes 3a6aff97
+ 00492594 bytes 3a6aff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e9d8070d65391f2d438ab39eaaac1cc"></a>

### [`004928cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/004928cc.md) → [`004928dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md) FUN_004928dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2ded8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2d/00b2ded8.md) · 呼出先 1件 [`0046ce6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce6c.md)
- 新版 呼出元 1件 [`00b2e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e15c.md) · 呼出先 1件 [`0046ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce7c.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004928fc",
      "incomplete_value": true,
      "site": "004928fc",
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
      "definition_site": "004928ec",
      "incomplete_value": true,
      "site": "004928ec",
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
      "definition_site": "004929bc",
      "incomplete_value": false,
      "site": "004929c0",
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
      "definition_site": "004929ac",
      "incomplete_value": false,
      "site": "004929b0",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004929f8",
      "incomplete_value": false,
      "site": "004929fc",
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
      "definition_site": "004929e8",
      "incomplete_value": false,
      "site": "004929ec",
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
      "004928f8",
      "READ",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00492908",
      "READ",
      [
        "storage",
        "00c9bc08",
        null,
        "pointer"
      ]
    ],
    [
      "00492910",
      "READ",
      [
        "storage",
        "00ca5d5c",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "004928f8",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00492908",
      "READ",
      [
        "storage",
        "00c9be98",
        null,
        "pointer"
      ]
    ],
    [
      "00492910",
      "READ",
      [
        "storage",
        "00ca5fdc",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004929b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/004928cc.md#insn-004929b0) · [`004929ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/004928cc.md#insn-004929ec) · [`00492a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/004928cc.md#insn-00492a84)
- 新版 [`004929c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-004929c0) · [`004929fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-004929fc) · [`00492a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/004928dc.md#insn-00492a94)

~~~diff
- 004929b0 ["INT_ADD", "register:40f0:8", ["const:4929b0:8", "const:4:8"]]
- 004929b0 ["CALL", null, ["callee:0046ce7c:8"]]
+ 004929c0 ["INT_ADD", "register:40f0:8", ["const:4929c0:8", "const:4:8"]]
+ 004929c0 ["CALL", null, ["callee:0046ce7c:8"]]
- 004929b0 bytes 2f69ff97
+ 004929c0 bytes 2f69ff97
- 004929ec ["INT_ADD", "register:40f0:8", ["const:4929ec:8", "const:4:8"]]
- 004929ec ["CALL", null, ["callee:0046ce7c:8"]]
+ 004929fc ["INT_ADD", "register:40f0:8", ["const:4929fc:8", "const:4:8"]]
+ 004929fc ["CALL", null, ["callee:0046ce7c:8"]]
- 004929ec bytes 2069ff97
+ 004929fc bytes 2069ff97
- 00492a84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492a84 ["INT_ADD", "register:40f0:8", ["const:492a84:8", "const:4:8"]]
- 00492a84 ["CALLIND", null, ["register:0:8"]]
+ 00492a94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492a94 ["INT_ADD", "register:40f0:8", ["const:492a94:8", "const:4:8"]]
+ 00492a94 ["CALLIND", null, ["register:0:8"]]
- 00492a84 bytes 00013fd6
+ 00492a94 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-793efcd5c2d8331ed0de9143b6fe11c8"></a>

### [`00492c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492c0c.md) → [`00492c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md) FUN_00492c1c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 29件 [`007af574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af574.md) [`00866114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866114.md) [`00873024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00873/00873024.md) [`00873254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00873/00873254.md) [`00880110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00880/00880110.md) · 呼出先 9件 [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) [`0048e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e850.md) [`0048f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f7c0.md) [`00494310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494310.md)
- 新版 呼出元 29件 [`007af6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af6b4.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`0087338c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/0087338c.md) [`008735bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/008735bc.md) [`00880478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/00880478.md) · 呼出先 9件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f7d0.md) [`00494320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494320.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.64% / 新版 82.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00492cd8",
      "incomplete_value": true,
      "site": "00492cd8",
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
      "definition_site": "00492cc8",
      "incomplete_value": true,
      "site": "00492cc8",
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00492cd8",
      "incomplete_value": false,
      "site": "00492cd8",
      "value": [
        "leaf",
        "const:48e860:8"
      ]
    },
    "old": {
      "definition_site": "00492cc8",
      "incomplete_value": false,
      "site": "00492cc8",
      "value": [
        "leaf",
        "const:48e850:8"
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00492cf0",
      "incomplete_value": true,
      "site": "00492cf0",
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
              [
                "leaf",
                "const:c9c000:8"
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
      "definition_site": "00492ce0",
      "incomplete_value": true,
      "site": "00492ce0",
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
      "00492cbc",
      "READ",
      [
        "storage",
        "00c9bd68",
        null,
        "pointer"
      ]
    ],
    [
      "00492cc0",
      "READ",
      [
        "storage",
        "00c9bd70",
        null,
        "pointer"
      ]
    ],
    [
      "00492cd8",
      "DATA",
      [
        "storage",
        "00c66a98",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "00492cbc",
      "READ",
      [
        "storage",
        "00c9bff8",
        null,
        "pointer"
      ]
    ],
    [
      "00492cc0",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "00492cd8",
      "DATA",
      [
        "storage",
        "00c66d28",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492c0c.md#insn-00492cd8) · [`00492cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492c0c.md#insn-00492cfc) · [`00492d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492c0c.md#insn-00492d38)
- 新版 [`00492d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md#insn-00492d0c) · [`00492d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492c1c.md#insn-00492d48)

~~~diff
- 00492cd8 ["COPY", "register:4050:8", ["const:48e0a0:8"]]
- 00492cd8 bytes 4a9efd10
- 00492cfc ["COPY", "register:0:8", ["register:4040:8"]]
- 00492cfc ["INT_ADD", "register:40f0:8", ["const:492cfc:8", "const:4:8"]]
- 00492cfc ["CALLIND", null, ["register:0:8"]]
+ 00492d0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492d0c ["INT_ADD", "register:40f0:8", ["const:492d0c:8", "const:4:8"]]
+ 00492d0c ["CALLIND", null, ["register:0:8"]]
- 00492cfc bytes 00013fd6
+ 00492d0c bytes 00013fd6
- 00492d38 ["COPY", "register:4048:8", ["const:48e850:8"]]
+ 00492d48 ["COPY", "register:4048:8", ["const:48e860:8"]]
- 00492d38 bytes c9d8fd10
+ 00492d48 bytes c9d8fd10
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c128bdae27fb7f7fe29de09c79f38a4"></a>

### [`00492e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492e80.md) → [`00492e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md) FUN_00492e90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00894b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894b88.md) · 呼出先 3件 [`00550d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d5c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00894ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00894/00894ef0.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 83.93% / 新版 83.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00492ee0",
      "incomplete_value": false,
      "site": "00492ee0",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00492ed0",
      "incomplete_value": false,
      "site": "00492ed0",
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
            "const:1d0:8"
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
      "definition_site": "00492ee0",
      "incomplete_value": false,
      "site": "00492ee0",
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
                "const:450:8"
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
      "definition_site": "00492ed0",
      "incomplete_value": false,
      "site": "00492ed0",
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
                "const:1d0:8"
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
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00492ea8",
      "incomplete_value": true,
      "site": "00492ea8",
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
      "definition_site": "00492e98",
      "incomplete_value": true,
      "site": "00492e98",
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
      "00492ea4",
      "READ",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00492ec0",
      "READ",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00492edc",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00492ea4",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00492ec0",
      "READ",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00492edc",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492e80.md#insn-00492ea8) · [`00492ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492e80.md#insn-00492ec0) · [`00492ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492e80.md#insn-00492ee0)
- 新版 [`00492eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492eb8) · [`00492ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492ed0) · [`00492ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492e90.md#insn-00492ef0)

~~~diff
- 00492ea8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00492ea8 ["INT_ADD", "register:40f0:8", ["const:492ea8:8", "const:4:8"]]
- 00492ea8 ["CALLIND", null, ["register:0:8"]]
+ 00492eb8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00492eb8 ["INT_ADD", "register:40f0:8", ["const:492eb8:8", "const:4:8"]]
+ 00492eb8 ["CALLIND", null, ["register:0:8"]]
- 00492ea8 bytes 20013fd6
+ 00492eb8 bytes 20013fd6
- 00492ec0 ["INT_ADD", "register:40f0:8", ["const:492ec0:8", "const:4:8"]]
- 00492ec0 ["CALL", null, ["callee:00550d6c:8"]]
+ 00492ed0 ["INT_ADD", "register:40f0:8", ["const:492ed0:8", "const:4:8"]]
+ 00492ed0 ["CALL", null, ["callee:00550d6c:8"]]
- 00492ec0 bytes a7f70294
+ 00492ed0 bytes a7f70294
- 00492ee0 ["INT_ADD", "register:40f0:8", ["const:492ee0:8", "const:4:8"]]
- 00492ee0 ["CALL", null, ["callee:00c55020:8"]]
+ 00492ef0 ["INT_ADD", "register:40f0:8", ["const:492ef0:8", "const:4:8"]]
+ 00492ef0 ["CALL", null, ["callee:00c55020:8"]]
- 00492ee0 bytes ac071f94
+ 00492ef0 bytes 4c081f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2567f189f9f085c73492c796e3f01085"></a>

### [`00492f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492f60.md) → [`00492f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md) FUN_00492f70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`007ac83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac83c.md) [`0088036c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00880/0088036c.md) [`00881190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00881/00881190.md) [`0088275c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00882/0088275c.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 3件 [`00550d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d5c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 11件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) [`008814f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/008814f8.md) [`00882ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882ac4.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 3件 [`00550d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d6c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00492f90",
      "incomplete_value": false,
      "site": "00492f90",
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
            "const:450:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00492f80",
      "incomplete_value": false,
      "site": "00492f80",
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
            "const:1d0:8"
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
      "definition_site": "00492f90",
      "incomplete_value": false,
      "site": "00492f90",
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
                "const:450:8"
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
      "definition_site": "00492f80",
      "incomplete_value": false,
      "site": "00492f80",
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
                "const:1d0:8"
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
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00492f94",
      "incomplete_value": true,
      "site": "00492f94",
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
      "definition_site": "00492f84",
      "incomplete_value": true,
      "site": "00492f84",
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
      "00492f8c",
      "READ",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ],
    [
      "00492f90",
      "WRITE",
      [
        "storage",
        "00ca61d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00492f90",
      "WRITE",
      [
        "storage",
        "00ca61d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00492f8c",
      "READ",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ],
    [
      "00492f90",
      "WRITE",
      [
        "storage",
        "00ca6450",
        null,
        "undefined8"
      ]
    ],
    [
      "00492f90",
      "WRITE",
      [
        "storage",
        "00ca6458",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00492f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492f60.md#insn-00492f70) · [`00492f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492f60.md#insn-00492f90) · [`00492f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492f60.md#insn-00492f78)
- 新版 [`00492f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492f80) · [`00492fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492fa0) · [`00492f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492f70.md#insn-00492f88)

~~~diff
- 00492f70 ["INT_ADD", "register:40f0:8", ["const:492f70:8", "const:4:8"]]
- 00492f70 ["CALL", null, ["callee:00550d6c:8"]]
+ 00492f80 ["INT_ADD", "register:40f0:8", ["const:492f80:8", "const:4:8"]]
+ 00492f80 ["CALL", null, ["callee:00550d6c:8"]]
- 00492f70 bytes 7bf70294
+ 00492f80 bytes 7bf70294
- 00492f90 ["INT_ADD", "register:40f0:8", ["const:492f90:8", "const:4:8"]]
- 00492f90 ["CALL", null, ["callee:00c55020:8"]]
+ 00492fa0 ["INT_ADD", "register:40f0:8", ["const:492fa0:8", "const:4:8"]]
+ 00492fa0 ["CALL", null, ["callee:00c55020:8"]]
- 00492f90 bytes 80071f94
+ 00492fa0 bytes 20081f94
- 00492f78 ["COPY", "tmp:0:8", ["const:1d0:8"]]
- 00492f78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00492f78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00492f78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00492f88 ["COPY", "tmp:0:8", ["const:450:8"]]
+ 00492f88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00492f88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00492f88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00492f78 bytes 08410791
+ 00492f88 bytes 08411191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5ed8ec10efe6618557dacb9ae9d39aa"></a>

### [`00493368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493368.md) → [`00493378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md) FUN_00493378

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00493288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493288.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00852a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852a10.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00877f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00877/00877f08.md) · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00493634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493634.md) [`004947e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947e4.md) [`004947e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947e8.md) [`00550d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d70.md)
- 新版 呼出元 4件 [`00493298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00878270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878270.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`004947f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947f4.md) [`004947f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947f8.md) [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 86.54% / 新版 86.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 4件, `store_condition` 1件, `store_destination` 5件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004933c8",
      "incomplete_value": false,
      "site": "004933c8",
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
            "const:4c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004933b8",
      "incomplete_value": false,
      "site": "004933b8",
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004933e4",
      "incomplete_value": false,
      "site": "004933e4",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004933d4",
      "incomplete_value": false,
      "site": "004933d4",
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
            "const:df8:8"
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
      "definition_site": "004934b0",
      "incomplete_value": true,
      "site": "004934b0",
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
            "const:4c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004934a0",
      "incomplete_value": true,
      "site": "004934a0",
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
            "const:248:8"
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004933b4",
      "READ",
      [
        "storage",
        "00ca6260",
        null,
        "undefined1"
      ]
    ],
    [
      "004933c0",
      "READ",
      [
        "storage",
        "00ca6240",
        null,
        "undefined4"
      ]
    ],
    [
      "004933c8",
      "WRITE",
      [
        "storage",
        "00ca6240",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "004933b4",
      "READ",
      [
        "storage",
        "00ca64e0",
        null,
        "undefined1"
      ]
    ],
    [
      "004933c0",
      "READ",
      [
        "storage",
        "00ca64c0",
        null,
        "undefined4"
      ]
    ],
    [
      "004933c8",
      "WRITE",
      [
        "storage",
        "00ca64c0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004933b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493368.md#insn-004933b8) · [`004933c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493368.md#insn-004933c8) · [`0049341c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493368.md#insn-0049341c)
- 新版 [`004933c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-004933c8) · [`004933d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-004933d8) · [`0049342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md#insn-0049342c)

~~~diff
- 004933b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:240:8"]]
- 004933b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:4"]]
+ 004933c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4c0:8"]]
+ 004933c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:4"]]
- 004933b8 bytes 154102b9
+ 004933c8 bytes 15c104b9
- 004933c8 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004933d8 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 004933c8 bytes 883e00f0
+ 004933d8 bytes a83e0090
- 0049341c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049341c ["INT_ADD", "register:40f0:8", ["const:49341c:8", "const:4:8"]]
- 0049341c ["CALLIND", null, ["register:0:8"]]
+ 0049342c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049342c ["INT_ADD", "register:40f0:8", ["const:49342c:8", "const:4:8"]]
+ 0049342c ["CALLIND", null, ["register:0:8"]]
- 0049341c bytes 00013fd6
+ 0049342c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19aa5cbb31c7f9efb7fb5040de28c77f"></a>

### [`0049363c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049363c.md) → [`0049364c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md) FUN_0049364c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00852a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852a10.md) [`00870920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00870/00870920.md) [`0088415c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00884/0088415c.md) [`00915e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00915/00915e30.md) · 呼出先 12件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00493634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493634.md) [`00494edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494edc.md) [`00550d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d70.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 3件 [`00870c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00870/00870c88.md) [`008844c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00884/008844c4.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 12件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`00494eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md) [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 89.45% / 新版 89.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 4件, `store_condition` 1件, `store_destination` 5件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004936a4",
      "incomplete_value": false,
      "site": "004936a4",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00493694",
      "incomplete_value": false,
      "site": "00493694",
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
            "const:268:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049370c",
      "incomplete_value": false,
      "site": "0049370c",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004936fc",
      "incomplete_value": false,
      "site": "004936fc",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0049385c",
      "incomplete_value": true,
      "site": "0049385c",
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
      "definition_site": "0049384c",
      "incomplete_value": true,
      "site": "0049384c",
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
            "const:270:8"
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
      "0049368c",
      "READ",
      [
        "storage",
        "00ca6288",
        null,
        "undefined1"
      ]
    ],
    [
      "0049369c",
      "READ",
      [
        "storage",
        "00ca6268",
        null,
        "undefined4"
      ]
    ],
    [
      "004936a4",
      "WRITE",
      [
        "storage",
        "00ca6268",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0049368c",
      "READ",
      [
        "storage",
        "00ca6508",
        null,
        "undefined1"
      ]
    ],
    [
      "0049369c",
      "READ",
      [
        "storage",
        "00ca64e8",
        null,
        "undefined4"
      ]
    ],
    [
      "004936a4",
      "WRITE",
      [
        "storage",
        "00ca64e8",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00493694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049363c.md#insn-00493694) · [`004937c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049363c.md#insn-004937c8) · [`0049383c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049363c.md#insn-0049383c)
- 新版 [`004936a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-004936a4) · [`004937d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-004937d8) · [`0049384c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md#insn-0049384c)

~~~diff
- 00493694 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
- 00493694 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c0:4"]]
+ 004936a4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e8:8"]]
+ 004936a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c0:4"]]
- 00493694 bytes 186902b9
+ 004936a4 bytes 18e904b9
- 004937c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004937c8 ["INT_ADD", "register:40f0:8", ["const:4937c8:8", "const:4:8"]]
- 004937c8 ["CALLIND", null, ["register:0:8"]]
+ 004937d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004937d8 ["INT_ADD", "register:40f0:8", ["const:4937d8:8", "const:4:8"]]
+ 004937d8 ["CALLIND", null, ["register:0:8"]]
- 004937c8 bytes 00013fd6
+ 004937d8 bytes 00013fd6
- 0049383c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:270:8"]]
- 0049383c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0049384c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4f0:8"]]
+ 0049384c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0049383c bytes 093941f9
+ 0049384c bytes 097942f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73303c9c735392e6e4bc3ef910928e39"></a>

### [`0049435c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049435c.md) → [`0049436c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md) FUN_0049436c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 78.57% / 新版 78.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00494394",
      "incomplete_value": true,
      "site": "00494394",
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
              [
                "leaf",
                "const:c9c000:8"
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
      "definition_site": "00494384",
      "incomplete_value": true,
      "site": "00494384",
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
      "00494388",
      "READ",
      [
        "storage",
        "00c9bd70",
        null,
        "pointer"
      ]
    ],
    [
      "00494394",
      "DATA",
      [
        "storage",
        "00c66b48",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "00494388",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "00494394",
      "DATA",
      [
        "storage",
        "00c66dd8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049435c.md#insn-00494374) · [`00494370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049435c.md#insn-00494370) · [`00494378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049435c.md#insn-00494378)
- 新版 [`00494384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494384) · [`00494380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494380) · [`00494388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049436c.md#insn-00494388)

~~~diff
- 00494374 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00494384 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00494374 bytes 284000f0
+ 00494384 bytes 48400090
- 00494370 ["INT_ADD", "register:40f0:8", ["const:494370:8", "const:4:8"]]
- 00494370 ["CALL", null, ["callee:00c591c0:8"]]
+ 00494380 ["INT_ADD", "register:40f0:8", ["const:494380:8", "const:4:8"]]
+ 00494380 ["CALL", null, ["callee:00c591c0:8"]]
- 00494370 bytes f0121f94
+ 00494380 bytes 90131f94
- 00494378 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d70:8"]]
- 00494378 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00494388 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00494388 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00494378 bytes 08b946f9
+ 00494388 bytes 080140f9
~~~


<a id="compare-82b3cebc49de9228d78fa6abac79c63f"></a>

### [`00494394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494394.md) → [`004943a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md) FUN_004943a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "004943b4",
      "incomplete_value": true,
      "site": "004943b4",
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
              [
                "leaf",
                "const:c9c000:8"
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
      "definition_site": "004943a4",
      "incomplete_value": true,
      "site": "004943a4",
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
      "004943a8",
      "READ",
      [
        "storage",
        "00c9bd70",
        null,
        "pointer"
      ]
    ],
    [
      "004943b4",
      "DATA",
      [
        "storage",
        "00c66b48",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004943a8",
      "READ",
      [
        "storage",
        "00c9c000",
        null,
        "pointer"
      ]
    ],
    [
      "004943b4",
      "DATA",
      [
        "storage",
        "00c66dd8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494394.md#insn-00494394) · [`00494398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494394.md#insn-00494398)
- 新版 [`004943a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md#insn-004943a4) · [`004943a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943a4.md#insn-004943a8)

~~~diff
- 00494394 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004943a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00494394 bytes 284000f0
+ 004943a4 bytes 48400090
- 00494398 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d70:8"]]
- 00494398 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004943a8 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 004943a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00494398 bytes 08b946f9
+ 004943a8 bytes 080140f9
~~~


<a id="compare-0e84e7bdf57256ca82013686bdd8c808"></a>

### [`004943ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004943ec.md) → [`004943fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md) FUN_004943fc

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
      "definition_site": "0049441c",
      "incomplete_value": false,
      "site": "00494420",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049440c",
      "incomplete_value": false,
      "site": "00494410",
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
            "const:bf8:8"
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
      "00494420",
      "DATA",
      [
        "storage",
        "00c66bf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494420",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004943ec.md#insn-00494400) · [`0049440c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004943ec.md#insn-0049440c)
- 新版 [`00494410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md#insn-00494410) · [`0049441c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004943fc.md#insn-0049441c)

~~~diff
- 00494400 ["INT_ADD", "register:40f0:8", ["const:494400:8", "const:4:8"]]
- 00494400 ["CALL", null, ["callee:00c591c0:8"]]
+ 00494410 ["INT_ADD", "register:40f0:8", ["const:494410:8", "const:4:8"]]
+ 00494410 ["CALL", null, ["callee:00c591c0:8"]]
- 00494400 bytes cc121f94
+ 00494410 bytes 6c131f94
- 0049440c ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 0049440c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049440c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049440c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049441c ["COPY", "tmp:0:8", ["const:e88:8"]]
+ 0049441c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049441c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049441c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049440c bytes 08e12f91
+ 0049441c bytes 08213a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb0114c8819a27dbcd937feb62c38384"></a>

### [`00494424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494424.md) → [`00494434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494434.md) FUN_00494434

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
      "definition_site": "00494438",
      "incomplete_value": false,
      "site": "0049443c",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494428",
      "incomplete_value": false,
      "site": "0049442c",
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
            "const:bf8:8"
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
      "0049443c",
      "DATA",
      [
        "storage",
        "00c66bf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049443c",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494424.md#insn-00494428)
- 新版 [`00494438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494434.md#insn-00494438)

~~~diff
- 00494428 ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 00494428 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494428 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494428 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494438 ["COPY", "tmp:0:8", ["const:e88:8"]]
+ 00494438 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494438 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494438 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494428 bytes 08e12f91
+ 00494438 bytes 08213a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d8454821a9a539b3db9316225c6a1f0"></a>

### [`0049448c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049448c.md) → [`0049449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md) FUN_0049449c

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
      "definition_site": "004944bc",
      "incomplete_value": false,
      "site": "004944c0",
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
    "old": {
      "definition_site": "004944ac",
      "incomplete_value": false,
      "site": "004944b0",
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
            "const:c78:8"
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
      "004944c0",
      "DATA",
      [
        "storage",
        "00c66c78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004944c0",
      "DATA",
      [
        "storage",
        "00c66f08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004944a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049448c.md#insn-004944a0) · [`004944ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049448c.md#insn-004944ac)
- 新版 [`004944b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md#insn-004944b0) · [`004944bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049449c.md#insn-004944bc)

~~~diff
- 004944a0 ["INT_ADD", "register:40f0:8", ["const:4944a0:8", "const:4:8"]]
- 004944a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004944b0 ["INT_ADD", "register:40f0:8", ["const:4944b0:8", "const:4:8"]]
+ 004944b0 ["CALL", null, ["callee:00c591c0:8"]]
- 004944a0 bytes a4121f94
+ 004944b0 bytes 44131f94
- 004944ac ["COPY", "tmp:0:8", ["const:c78:8"]]
- 004944ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004944ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004944ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004944bc ["COPY", "tmp:0:8", ["const:f08:8"]]
+ 004944bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004944bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004944bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004944ac bytes 08e13191
+ 004944bc bytes 08213c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49a61ecca689951ce913204366e9a89f"></a>

### [`004944c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004944c4.md) → [`004944d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004944d4.md) FUN_004944d4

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
      "definition_site": "004944d8",
      "incomplete_value": false,
      "site": "004944dc",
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
    "old": {
      "definition_site": "004944c8",
      "incomplete_value": false,
      "site": "004944cc",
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
            "const:c78:8"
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
      "004944dc",
      "DATA",
      [
        "storage",
        "00c66c78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004944dc",
      "DATA",
      [
        "storage",
        "00c66f08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004944c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004944c4.md#insn-004944c8)
- 新版 [`004944d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004944d4.md#insn-004944d8)

~~~diff
- 004944c8 ["COPY", "tmp:0:8", ["const:c78:8"]]
- 004944c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004944c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004944c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004944d8 ["COPY", "tmp:0:8", ["const:f08:8"]]
+ 004944d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004944d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004944d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004944c8 bytes 08e13191
+ 004944d8 bytes 08213c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-665070a0cbc8aa29e5cdcfc298057db9"></a>

### [`0049452c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049452c.md) → [`0049453c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md) FUN_0049453c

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
      "definition_site": "0049455c",
      "incomplete_value": false,
      "site": "00494560",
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
            "const:f88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049454c",
      "incomplete_value": false,
      "site": "00494550",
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
            "const:cf8:8"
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
      "00494560",
      "DATA",
      [
        "storage",
        "00c66cf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494560",
      "DATA",
      [
        "storage",
        "00c66f88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049452c.md#insn-00494540) · [`0049454c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049452c.md#insn-0049454c)
- 新版 [`00494550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md#insn-00494550) · [`0049455c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049453c.md#insn-0049455c)

~~~diff
- 00494540 ["INT_ADD", "register:40f0:8", ["const:494540:8", "const:4:8"]]
- 00494540 ["CALL", null, ["callee:00c591c0:8"]]
+ 00494550 ["INT_ADD", "register:40f0:8", ["const:494550:8", "const:4:8"]]
+ 00494550 ["CALL", null, ["callee:00c591c0:8"]]
- 00494540 bytes 7c121f94
+ 00494550 bytes 1c131f94
- 0049454c ["COPY", "tmp:0:8", ["const:cf8:8"]]
- 0049454c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049454c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049454c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049455c ["COPY", "tmp:0:8", ["const:f88:8"]]
+ 0049455c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049455c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049455c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049454c bytes 08e13391
+ 0049455c bytes 08213e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dae030ae55893fd78b460fef89b5490b"></a>

### [`00494564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494564.md) → [`00494574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494574.md) FUN_00494574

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
      "definition_site": "00494578",
      "incomplete_value": false,
      "site": "0049457c",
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
            "const:f88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494568",
      "incomplete_value": false,
      "site": "0049456c",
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
            "const:cf8:8"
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
      "0049457c",
      "DATA",
      [
        "storage",
        "00c66cf8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049457c",
      "DATA",
      [
        "storage",
        "00c66f88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494564.md#insn-00494568)
- 新版 [`00494578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494574.md#insn-00494578)

~~~diff
- 00494568 ["COPY", "tmp:0:8", ["const:cf8:8"]]
- 00494568 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494568 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494568 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494578 ["COPY", "tmp:0:8", ["const:f88:8"]]
+ 00494578 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494578 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494578 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494568 bytes 08e13391
+ 00494578 bytes 08213e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dab8871dfa57a30f1be7fa76c8da7075"></a>

### [`004945cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004945cc.md) → [`004945dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md) FUN_004945dc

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
      "definition_site": "004945fc",
      "incomplete_value": false,
      "site": "00494600",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004945ec",
      "incomplete_value": false,
      "site": "004945f0",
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
            "const:d78:8"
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
      "00494600",
      "DATA",
      [
        "storage",
        "00c66d78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494600",
      "DATA",
      [
        "storage",
        "00c67008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004945e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004945cc.md#insn-004945e0) · [`004945e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004945cc.md#insn-004945e8) · [`004945ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004945cc.md#insn-004945ec)
- 新版 [`004945f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945f0) · [`004945f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945f8) · [`004945fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004945dc.md#insn-004945fc)

~~~diff
- 004945e0 ["INT_ADD", "register:40f0:8", ["const:4945e0:8", "const:4:8"]]
- 004945e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004945f0 ["INT_ADD", "register:40f0:8", ["const:4945f0:8", "const:4:8"]]
+ 004945f0 ["CALL", null, ["callee:00c591c0:8"]]
- 004945e0 bytes 54121f94
+ 004945f0 bytes f4121f94
- 004945e8 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004945f8 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 004945e8 bytes 883e00d0
+ 004945f8 bytes 883e00f0
- 004945ec ["COPY", "tmp:0:8", ["const:d78:8"]]
- 004945ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004945ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004945ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004945fc ["COPY", "tmp:0:8", ["const:8:8"]]
+ 004945fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004945fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004945fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004945ec bytes 08e13591
+ 004945fc bytes 08210091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe6e150c97bd9e921c6f29a289c82133"></a>

### [`00494604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494604.md) → [`00494614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md) FUN_00494614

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
      "definition_site": "00494618",
      "incomplete_value": false,
      "site": "0049461c",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494608",
      "incomplete_value": false,
      "site": "0049460c",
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
            "const:d78:8"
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
      "0049461c",
      "DATA",
      [
        "storage",
        "00c66d78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049461c",
      "DATA",
      [
        "storage",
        "00c67008",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494604.md#insn-00494604) · [`00494608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494604.md#insn-00494608)
- 新版 [`00494614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md#insn-00494614) · [`00494618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494614.md#insn-00494618)

~~~diff
- 00494604 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00494614 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00494604 bytes 883e00d0
+ 00494614 bytes 883e00f0
- 00494608 ["COPY", "tmp:0:8", ["const:d78:8"]]
- 00494608 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494608 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494608 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494618 ["COPY", "tmp:0:8", ["const:8:8"]]
+ 00494618 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494618 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494618 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494608 bytes 08e13591
+ 00494618 bytes 08210091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c25ccfd3fef4d1c1663d72b5e6a1c6f"></a>

### [`00494794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494794.md) → [`004947a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md) FUN_004947a4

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
      "definition_site": "004947c4",
      "incomplete_value": false,
      "site": "004947c8",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004947b4",
      "incomplete_value": false,
      "site": "004947b8",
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
            "const:df8:8"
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
      "004947c8",
      "DATA",
      [
        "storage",
        "00c66df8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004947c8",
      "DATA",
      [
        "storage",
        "00c67088",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004947a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494794.md#insn-004947a8) · [`004947b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494794.md#insn-004947b0) · [`004947b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494794.md#insn-004947b4)
- 新版 [`004947b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947b8) · [`004947c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947c0) · [`004947c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947a4.md#insn-004947c4)

~~~diff
- 004947a8 ["INT_ADD", "register:40f0:8", ["const:4947a8:8", "const:4:8"]]
- 004947a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004947b8 ["INT_ADD", "register:40f0:8", ["const:4947b8:8", "const:4:8"]]
+ 004947b8 ["CALL", null, ["callee:00c591c0:8"]]
- 004947a8 bytes e2111f94
+ 004947b8 bytes 82121f94
- 004947b0 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004947c0 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 004947b0 bytes 883e00d0
+ 004947c0 bytes 883e00f0
- 004947b4 ["COPY", "tmp:0:8", ["const:df8:8"]]
- 004947b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004947b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004947b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004947c4 ["COPY", "tmp:0:8", ["const:88:8"]]
+ 004947c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004947c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004947c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004947b4 bytes 08e13791
+ 004947c4 bytes 08210291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd1929698b2c70dbf96114af6843e895"></a>

### [`004947cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947cc.md) → [`004947dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md) FUN_004947dc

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
      "definition_site": "004947e0",
      "incomplete_value": false,
      "site": "004947e4",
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
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004947d0",
      "incomplete_value": false,
      "site": "004947d4",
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
            "const:df8:8"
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
      "004947e4",
      "DATA",
      [
        "storage",
        "00c66df8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004947e4",
      "DATA",
      [
        "storage",
        "00c67088",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004947cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947cc.md#insn-004947cc) · [`004947d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947cc.md#insn-004947d0)
- 新版 [`004947dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md#insn-004947dc) · [`004947e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947dc.md#insn-004947e0)

~~~diff
- 004947cc ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 004947dc ["COPY", "register:4040:8", ["const:c67000:8"]]
- 004947cc bytes 883e00d0
+ 004947dc bytes 883e00f0
- 004947d0 ["COPY", "tmp:0:8", ["const:df8:8"]]
- 004947d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004947d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004947d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004947e0 ["COPY", "tmp:0:8", ["const:88:8"]]
+ 004947e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004947e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004947e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004947d0 bytes 08e13791
+ 004947e0 bytes 08210291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a263acf8ab72982e18f155987fe55c8"></a>

### [`00494cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494cfc.md) → [`00494d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md) FUN_00494d0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "00494d18",
      "incomplete_value": false,
      "site": "00494d24",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494d08",
      "incomplete_value": false,
      "site": "00494d14",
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
            "const:e88:8"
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
      "00494d24",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494d24",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494cfc.md#insn-00494d04) · [`00494d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494cfc.md#insn-00494d08)
- 新版 [`00494d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md#insn-00494d14) · [`00494d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d0c.md#insn-00494d18)

~~~diff
- 00494d04 ["COPY", "register:4050:8", ["const:c66000:8"]]
+ 00494d14 ["COPY", "register:4050:8", ["const:c67000:8"]]
- 00494d04 bytes 8a3e00d0
+ 00494d14 bytes 8a3e00f0
- 00494d08 ["COPY", "tmp:0:8", ["const:e88:8"]]
- 00494d08 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00494d08 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00494d08 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00494d18 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 00494d18 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00494d18 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00494d18 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00494d08 bytes 4a213a91
+ 00494d18 bytes 4a610491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7d371bc3ca6c53e78d3eb097a6685a8"></a>

### [`00494d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d40.md) → [`00494d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md) FUN_00494d50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "00494d68",
      "incomplete_value": false,
      "site": "00494d74",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494d58",
      "incomplete_value": false,
      "site": "00494d64",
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
            "const:e88:8"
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
      "00494d74",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494d74",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d40.md#insn-00494d54) · [`00494d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d40.md#insn-00494d58) · [`00494d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d40.md#insn-00494d88)
- 新版 [`00494d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d64) · [`00494d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d68) · [`00494d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494d50.md#insn-00494d98)

~~~diff
- 00494d54 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00494d64 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00494d54 bytes 883e00d0
+ 00494d64 bytes 883e00f0
- 00494d58 ["COPY", "tmp:0:8", ["const:e88:8"]]
- 00494d58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494d58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494d58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494d68 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 00494d68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494d68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494d68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494d58 bytes 08213a91
+ 00494d68 bytes 08610491
- 00494d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494d88 ["INT_ADD", "register:40f0:8", ["const:494d88:8", "const:4:8"]]
- 00494d88 ["CALLIND", null, ["register:0:8"]]
+ 00494d98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494d98 ["INT_ADD", "register:40f0:8", ["const:494d98:8", "const:4:8"]]
+ 00494d98 ["CALLIND", null, ["register:0:8"]]
- 00494d88 bytes 00013fd6
+ 00494d98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80f450eed30026bdb50441310aa29ee6"></a>

### [`00494d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d9c.md) → [`00494dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md) FUN_00494dac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "00494dd8",
      "incomplete_value": false,
      "site": "00494dd8",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494dc8",
      "incomplete_value": false,
      "site": "00494dc8",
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
            "const:e88:8"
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
      "00494dd8",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494dd8",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d9c.md#insn-00494db0) · [`00494dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d9c.md#insn-00494dbc) · [`00494dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494d9c.md#insn-00494dc0)
- 新版 [`00494dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dc0) · [`00494dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dcc) · [`00494dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494dac.md#insn-00494dd0)

~~~diff
- 00494db0 ["INT_ADD", "register:40f0:8", ["const:494db0:8", "const:4:8"]]
- 00494db0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00494dc0 ["INT_ADD", "register:40f0:8", ["const:494dc0:8", "const:4:8"]]
+ 00494dc0 ["CALL", null, ["callee:00c591c0:8"]]
- 00494db0 bytes 60101f94
+ 00494dc0 bytes 00111f94
- 00494dbc ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00494dcc ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00494dbc bytes 883e00d0
+ 00494dcc bytes 883e00f0
- 00494dc0 ["COPY", "tmp:0:8", ["const:e88:8"]]
- 00494dc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494dc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494dc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494dd0 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 00494dd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494dd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494dd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494dc0 bytes 08213a91
+ 00494dd0 bytes 08610491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fef79558a5df5587c4599acdd6c610e1"></a>

### [`00494e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494e2c.md) → [`00494e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md) FUN_00494e3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "00494e5c",
      "incomplete_value": false,
      "site": "00494e5c",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494e4c",
      "incomplete_value": false,
      "site": "00494e4c",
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
            "const:e88:8"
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
      "00494e5c",
      "DATA",
      [
        "storage",
        "00c66e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00494e5c",
      "DATA",
      [
        "storage",
        "00c67118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494e2c.md#insn-00494e44) · [`00494e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494e2c.md#insn-00494e48) · [`00494e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494e2c.md#insn-00494e68)
- 新版 [`00494e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e54) · [`00494e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e58) · [`00494e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494e3c.md#insn-00494e78)

~~~diff
- 00494e44 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00494e54 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00494e44 bytes 883e00d0
+ 00494e54 bytes 883e00f0
- 00494e48 ["COPY", "tmp:0:8", ["const:e88:8"]]
- 00494e48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00494e48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00494e48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00494e58 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 00494e58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00494e58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00494e58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00494e48 bytes 08213a91
+ 00494e58 bytes 08610491
- 00494e68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494e68 ["INT_ADD", "register:40f0:8", ["const:494e68:8", "const:4:8"]]
- 00494e68 ["CALLIND", null, ["register:0:8"]]
+ 00494e78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494e78 ["INT_ADD", "register:40f0:8", ["const:494e78:8", "const:4:8"]]
+ 00494e78 ["CALLIND", null, ["register:0:8"]]
- 00494e68 bytes 00013fd6
+ 00494e78 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5ef2411a53abdc7d187eaa5eb81d2aa"></a>

### [`00494f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494f2c.md) → [`00494f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md) FUN_00494f3c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00494874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494874.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00494884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00494f80",
      "incomplete_value": false,
      "site": "00494f88",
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
            "const:4f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00494f70",
      "incomplete_value": false,
      "site": "00494f78",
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
            "const:270:8"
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
      "00494f80",
      "PARAM",
      [
        "storage",
        "00ca6270",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00494f80",
      "PARAM",
      [
        "storage",
        "00ca64f0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00494f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494f2c.md#insn-00494f68) · [`00494f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494f2c.md#insn-00494f78) · [`00494f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494f2c.md#insn-00494f70)
- 新版 [`00494f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f78) · [`00494f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f88) · [`00494f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md#insn-00494f80)

~~~diff
- 00494f68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494f68 ["INT_ADD", "register:40f0:8", ["const:494f68:8", "const:4:8"]]
- 00494f68 ["CALLIND", null, ["register:0:8"]]
+ 00494f78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494f78 ["INT_ADD", "register:40f0:8", ["const:494f78:8", "const:4:8"]]
+ 00494f78 ["CALLIND", null, ["register:0:8"]]
- 00494f68 bytes 00013fd6
+ 00494f78 bytes 00013fd6
- 00494f78 ["INT_ADD", "register:40f0:8", ["const:494f78:8", "const:4:8"]]
- 00494f78 ["CALL", null, ["callee:00494884:8"]]
+ 00494f88 ["INT_ADD", "register:40f0:8", ["const:494f88:8", "const:4:8"]]
+ 00494f88 ["CALL", null, ["callee:00494884:8"]]
- 00494f78 bytes 3ffeff97
+ 00494f88 bytes 3ffeff97
- 00494f70 ["COPY", "tmp:0:8", ["const:270:8"]]
- 00494f70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00494f70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00494f70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00494f80 ["COPY", "tmp:0:8", ["const:4f0:8"]]
+ 00494f80 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00494f80 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00494f80 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00494f70 bytes 00c00991
+ 00494f80 bytes 00c01391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bc50a0ea5b1116e240c105e05769504"></a>

### [`00495168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495168.md) → [`00495178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md) _INIT_22

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`0048dfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048dfc8.md) [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`0048dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 79.06% / 新版 79.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_destination` 15件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004951b8",
      "incomplete_value": true,
      "site": "004951d4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "004951a8",
      "incomplete_value": true,
      "site": "004951c4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004951dc",
      "incomplete_value": true,
      "site": "004951f8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "004951cc",
      "incomplete_value": true,
      "site": "004951e8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004951fc",
      "incomplete_value": true,
      "site": "00495218",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "004951ec",
      "incomplete_value": true,
      "site": "00495208",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "004951b8",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "004951dc",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "004951fc",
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
      "004951b8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "004951dc",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "004951fc",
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

- 旧版 [`004952cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495168.md#insn-004952cc) · [`00495394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495168.md#insn-00495394) · [`004953a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495168.md#insn-004953a4)
- 新版 [`004952dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004952dc) · [`004953a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004953a4) · [`004953b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md#insn-004953b4)

~~~diff
- 004952cc ["INT_ADD", "register:40f0:8", ["const:4952cc:8", "const:4:8"]]
- 004952cc ["CALL", null, ["callee:0043bb68:8"]]
+ 004952dc ["INT_ADD", "register:40f0:8", ["const:4952dc:8", "const:4:8"]]
+ 004952dc ["CALL", null, ["callee:0043bb68:8"]]
- 004952cc bytes 239afe97
+ 004952dc bytes 239afe97
- 00495394 ["COPY", "register:4000:8", ["const:43b1d0:8"]]
+ 004953a4 ["COPY", "register:4000:8", ["const:43b1e0:8"]]
- 00495394 bytes e0f1d210
+ 004953a4 bytes e0f1d210
- 004953a4 ["INT_ADD", "register:40f0:8", ["const:4953a4:8", "const:4:8"]]
- 004953a4 ["CALL", null, ["callee:00c59160:8"]]
+ 004953b4 ["INT_ADD", "register:40f0:8", ["const:4953b4:8", "const:4:8"]]
+ 004953b4 ["CALL", null, ["callee:00c59160:8"]]
- 004953a4 bytes cb0e1f94
+ 004953b4 bytes 6b0f1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8fff8bcfbb99161ffd8019a05e6022d"></a>

### [`00495734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495734.md) → [`00495744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md) FUN_00495744

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00852a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852a10.md) [`0085430c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00854/0085430c.md) [`00854c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00854/00854c7c.md) [`0085c434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c434.md) [`008776f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00877/008776f8.md) · 呼出先 2件 [`004960a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 5件 [`00853008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00853/00853008.md) [`00854464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854464.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) [`0085c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c58c.md) [`00877a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00877/00877a60.md) · 呼出先 2件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00495800",
      "incomplete_value": true,
      "site": "00495800",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004957f0",
      "incomplete_value": true,
      "site": "004957f0",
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
            "const:2d0:8"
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
      "definition_site": "00495760",
      "incomplete_value": true,
      "site": "00495760",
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
      "definition_site": "00495750",
      "incomplete_value": true,
      "site": "00495750",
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
      "definition_site": "004957b8",
      "incomplete_value": false,
      "site": "004957bc",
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
            "const:528:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004957a8",
      "incomplete_value": false,
      "site": "004957ac",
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
            "const:2a8:8"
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
      "0049575c",
      "READ",
      [
        "storage",
        "00ca62d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00495774",
      "READ",
      [
        "storage",
        "00ca62d0",
        null,
        "undefined8"
      ]
    ],
    [
      "00495780",
      "READ",
      [
        "storage",
        "00ca62b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0049575c",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "00495774",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "00495780",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00495760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495734.md#insn-00495760) · [`004957ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495734.md#insn-004957ac) · [`004957f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495734.md#insn-004957f0)
- 新版 [`00495770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-00495770) · [`004957bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-004957bc) · [`00495800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md#insn-00495800)

~~~diff
- 00495760 ["COPY", "register:0:8", ["register:4040:8"]]
- 00495760 ["INT_ADD", "register:40f0:8", ["const:495760:8", "const:4:8"]]
- 00495760 ["CALLIND", null, ["register:0:8"]]
+ 00495770 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495770 ["INT_ADD", "register:40f0:8", ["const:495770:8", "const:4:8"]]
+ 00495770 ["CALLIND", null, ["register:0:8"]]
- 00495760 bytes 00013fd6
+ 00495770 bytes 00013fd6
- 004957ac ["INT_ADD", "register:40f0:8", ["const:4957ac:8", "const:4:8"]]
- 004957ac ["CALL", null, ["callee:004960b4:8"]]
+ 004957bc ["INT_ADD", "register:40f0:8", ["const:4957bc:8", "const:4:8"]]
+ 004957bc ["CALL", null, ["callee:004960b4:8"]]
- 004957ac bytes 3e020094
+ 004957bc bytes 3e020094
- 004957f0 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:2d0:8"]]
- 004957f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00495800 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:550:8"]]
+ 00495800 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 004957f0 bytes a86a01f9
+ 00495800 bytes a8aa02f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6343e3f59ba76eaf8a0136767a0c201"></a>

### [`00495818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495818.md) → [`00495828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md) FUN_00495828

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0085ab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085a/0085ab5c.md) [`0085c434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c434.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`0085acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085acb4.md) [`0085c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c58c.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00495854",
      "incomplete_value": true,
      "site": "0049585c",
      "value": [
        "LOAD",
        "16",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00495844",
      "incomplete_value": true,
      "site": "0049584c",
      "value": [
        "LOAD",
        "16",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00495830",
      "incomplete_value": true,
      "site": "00495830",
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
      "definition_site": "00495820",
      "incomplete_value": true,
      "site": "00495820",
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
        "00495820"
      ],
      [
        "FALL_THROUGH",
        "00495830"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00495830",
      "incomplete_value": true,
      "site": "0049585c",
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
      "definition_site": "00495820",
      "incomplete_value": true,
      "site": "0049584c",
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
      "0049582c",
      "READ",
      [
        "storage",
        "00ca62d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0049583c",
      "READ",
      [
        "storage",
        "00ca62c8",
        null,
        "undefined8"
      ]
    ],
    [
      "00495840",
      "READ",
      [
        "storage",
        "00ca62b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0049582c",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "0049583c",
      "READ",
      [
        "storage",
        "00ca6548",
        null,
        "undefined8"
      ]
    ],
    [
      "00495840",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049581c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495818.md#insn-0049581c) · [`00495828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495818.md#insn-00495828) · [`00495864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495818.md#insn-00495864)
- 新版 [`0049582c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-0049582c) · [`00495838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-00495838) · [`00495874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495828.md#insn-00495874)

~~~diff
- 0049581c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2d0:8"]]
- 0049581c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0049582c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:550:8"]]
+ 0049582c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0049581c bytes 296941f9
+ 0049582c bytes 29a942f9
- 00495828 ["COPY", "tmp:0:8", ["const:2b0:8"]]
- 00495828 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00495828 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00495828 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00495838 ["COPY", "tmp:0:8", ["const:530:8"]]
+ 00495838 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00495838 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00495838 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00495828 bytes 29c10a91
+ 00495838 bytes 29c11491
- 00495864 ["INT_ADD", "register:40f0:8", ["const:495864:8", "const:4:8"]]
- 00495864 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00495874 ["INT_ADD", "register:40f0:8", ["const:495874:8", "const:4:8"]]
+ 00495874 ["CALL", null, ["callee:00c54ff0:8"]]
- 00495864 bytes 3ffd1e94
+ 00495874 bytes dffd1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5b17e899ede026bb4f4f393f169c0da"></a>

### [`00495878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495878.md) → [`00495888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md) FUN_00495888

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0085ab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085a/0085ab5c.md) · 呼出先 19件 [`00467e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467e8c.md) [`004682b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/004682b4.md) [`00468b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468b64.md) [`00468d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00468/00468d20.md) [`004692e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/004692e8.md)
- 新版 呼出元 1件 [`0085acb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085acb4.md) · 呼出先 19件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`004682c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/004682c4.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md) [`00468d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468d30.md) [`004692f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/004692f8.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 95.85% / 新版 95.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004958f8",
      "incomplete_value": true,
      "site": "00495900",
      "value": [
        "LOAD",
        "16",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004958e8",
      "incomplete_value": true,
      "site": "004958f0",
      "value": [
        "LOAD",
        "16",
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
              "INT_LEFT"
            ]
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
      "definition_site": "00495ddc",
      "incomplete_value": false,
      "site": "00495ddc",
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
            "const:558:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00495dcc",
      "incomplete_value": false,
      "site": "00495dcc",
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
            "const:2d8:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004958c4",
      "incomplete_value": true,
      "site": "004958c4",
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
      "definition_site": "004958b4",
      "incomplete_value": true,
      "site": "004958b4",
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
      "004958c0",
      "READ",
      [
        "storage",
        "00ca62d0",
        null,
        "undefined8"
      ]
    ],
    [
      "004958d4",
      "READ",
      [
        "storage",
        "00ca62c8",
        null,
        "undefined8"
      ]
    ],
    [
      "004958d8",
      "READ",
      [
        "storage",
        "00ca62b0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004958c0",
      "READ",
      [
        "storage",
        "00ca6550",
        null,
        "undefined8"
      ]
    ],
    [
      "004958d4",
      "READ",
      [
        "storage",
        "00ca6548",
        null,
        "undefined8"
      ]
    ],
    [
      "004958d8",
      "READ",
      [
        "storage",
        "00ca6530",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00495a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495878.md#insn-00495a50) · [`00495a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495878.md#insn-00495a60) · [`00495a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495878.md#insn-00495a70)
- 新版 [`00495a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495a60) · [`00495a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495a70) · [`00495a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495888.md#insn-00495a80)

~~~diff
- 00495a50 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a38:8"]]
- 00495a50 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00495a60 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:cb8:8"]]
+ 00495a60 ["LOAD", "register:4000:8", ["const:1b1:8", "tmp:0:8"]]
- 00495a50 bytes 001d45f9
+ 00495a60 bytes 005d46f9
- 00495a60 ["INT_ADD", "register:40f0:8", ["const:495a60:8", "const:4:8"]]
- 00495a60 ["CALL", null, ["callee:00c59940:8"]]
+ 00495a70 ["INT_ADD", "register:40f0:8", ["const:495a70:8", "const:4:8"]]
+ 00495a70 ["CALL", null, ["callee:00c59940:8"]]
- 00495a60 bytes 140f1f94
+ 00495a70 bytes b40f1f94
- 00495a70 ["INT_ADD", "register:40f0:8", ["const:495a70:8", "const:4:8"]]
- 00495a70 ["CALL", null, ["callee:0046ce7c:8"]]
+ 00495a80 ["INT_ADD", "register:40f0:8", ["const:495a80:8", "const:4:8"]]
+ 00495a80 ["CALL", null, ["callee:0046ce7c:8"]]
- 00495a70 bytes ff5cff97
+ 00495a80 bytes ff5cff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1e8b541c3eddf1037ebb2f96f295561"></a>

### [`00496a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496a04.md) → [`00496a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md) _INIT_23

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`004955dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/004955dc.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`004955ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955ec.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 83.42% / 新版 83.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 6件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00496a50",
      "incomplete_value": true,
      "site": "00496a6c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "00496a40",
      "incomplete_value": true,
      "site": "00496a5c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "00496a74",
      "incomplete_value": true,
      "site": "00496a90",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "00496a64",
      "incomplete_value": true,
      "site": "00496a80",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "00496a94",
      "incomplete_value": true,
      "site": "00496ab0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "00496a84",
      "incomplete_value": true,
      "site": "00496aa0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "00496a50",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "00496a74",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "00496a94",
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
      "00496a50",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00496a74",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00496a94",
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

- 旧版 [`00496b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496a04.md#insn-00496b64) · [`00496c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496a04.md#insn-00496c2c) · [`00496c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496a04.md#insn-00496c3c)
- 新版 [`00496b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496b74) · [`00496c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496c3c) · [`00496c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496a14.md#insn-00496c4c)

~~~diff
- 00496b64 ["INT_ADD", "register:40f0:8", ["const:496b64:8", "const:4:8"]]
- 00496b64 ["CALL", null, ["callee:0043bb68:8"]]
+ 00496b74 ["INT_ADD", "register:40f0:8", ["const:496b74:8", "const:4:8"]]
+ 00496b74 ["CALL", null, ["callee:0043bb68:8"]]
- 00496b64 bytes fd93fe97
+ 00496b74 bytes fd93fe97
- 00496c2c ["COPY", "register:4000:8", ["const:43b1d0:8"]]
+ 00496c3c ["COPY", "register:4000:8", ["const:43b1e0:8"]]
- 00496c2c bytes 202dd210
+ 00496c3c bytes 202dd210
- 00496c3c ["INT_ADD", "register:40f0:8", ["const:496c3c:8", "const:4:8"]]
- 00496c3c ["CALL", null, ["callee:00c59160:8"]]
+ 00496c4c ["INT_ADD", "register:40f0:8", ["const:496c4c:8", "const:4:8"]]
+ 00496c4c ["CALL", null, ["callee:00c59160:8"]]
- 00496c3c bytes a5081f94
+ 00496c4c bytes 45091f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38b9a3b9a0ebb513c401539847696374"></a>

### [`00496dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496dbc.md) → [`00496dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md) FUN_00496dcc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 6件 [`00765314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00765/00765314.md) [`007689d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00768/007689d8.md) [`00768c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00768/00768c24.md) [`00768e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00768/00768e5c.md) [`007692c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00769/007692c4.md) · 呼出先 12件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043df04.md) [`00550f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f8c.md) [`0059737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059737c.md)
- 新版 呼出元 6件 [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`007689e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/007689e4.md) [`00768c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768c30.md) [`00768e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768e68.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md) · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043df14.md) [`00550f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f9c.md) [`0059738c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059738c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00496edc",
      "incomplete_value": false,
      "site": "00496ee4",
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
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00496ecc",
      "incomplete_value": false,
      "site": "00496ed4",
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
            "const:f30:8"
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
      "definition_site": "00496efc",
      "incomplete_value": false,
      "site": "00496efc",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00496eec",
      "incomplete_value": false,
      "site": "00496eec",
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
            "const:f80:8"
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
      "definition_site": "00496f80",
      "incomplete_value": false,
      "site": "00496f88",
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
      "definition_site": "00496f70",
      "incomplete_value": false,
      "site": "00496f78",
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
      "00496ee4",
      "DATA",
      [
        "storage",
        "00c66f30",
        null,
        "undefined *"
      ]
    ],
    [
      "00496efc",
      "DATA",
      [
        "storage",
        "00c66f80",
        null,
        "undefined *"
      ]
    ],
    [
      "00496f88",
      "DATA",
      [
        "storage",
        "00c64b30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00496ee4",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ],
    [
      "00496efc",
      "DATA",
      [
        "storage",
        "00c67210",
        null,
        "undefined *"
      ]
    ],
    [
      "00496f88",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00496ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496dbc.md#insn-00496ec4) · [`00496ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496dbc.md#insn-00496ee4)
- 新版 [`00496ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md#insn-00496ed4) · [`00496eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496dcc.md#insn-00496eec)

~~~diff
- 00496ec4 ["INT_ADD", "register:40f0:8", ["const:496ec4:8", "const:4:8"]]
- 00496ec4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00496ed4 ["INT_ADD", "register:40f0:8", ["const:496ed4:8", "const:4:8"]]
+ 00496ed4 ["CALL", null, ["callee:00c591c0:8"]]
- 00496ec4 bytes 1b081f94
+ 00496ed4 bytes bb081f94
- 00496ee4 ["COPY", "register:40b0:8", ["register:4000:8"]]
- 00496ee4 bytes f60300aa
+ 00496eec ["COPY", "register:4048:8", ["const:c67000:8"]]
+ 00496eec bytes 893e00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6aeca4349bd47ce8290b24acf04eb7c2"></a>

### [`00497118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497118.md) → [`00497128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md) FUN_00497128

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
      "definition_site": "0049712c",
      "incomplete_value": false,
      "site": "00497130",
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
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049711c",
      "incomplete_value": false,
      "site": "00497120",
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
      "00497130",
      "DATA",
      [
        "storage",
        "00c66f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497130",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497118.md#insn-00497118) · [`0049711c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497118.md#insn-0049711c)
- 新版 [`00497128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md#insn-00497128) · [`0049712c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497128.md#insn-0049712c)

~~~diff
- 00497118 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00497128 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00497118 bytes 683e00f0
+ 00497128 bytes 883e0090
- 0049711c ["COPY", "tmp:0:8", ["const:f30:8"]]
- 0049711c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049711c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049711c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049712c ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 0049712c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049712c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049712c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049711c bytes 08c13c91
+ 0049712c bytes 08010791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6996a93333175897c8124d5c1e3de18f"></a>

### [`00497128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497128.md) → [`00497138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md) FUN_00497138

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
      "definition_site": "00497148",
      "incomplete_value": false,
      "site": "00497150",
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
            "const:1c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497138",
      "incomplete_value": false,
      "site": "00497140",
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
      "00497150",
      "DATA",
      [
        "storage",
        "00c66f30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497150",
      "DATA",
      [
        "storage",
        "00c671c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497128.md#insn-00497134) · [`00497138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497128.md#insn-00497138) · [`00497144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497128.md#insn-00497144)
- 新版 [`00497144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497144) · [`00497148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497148) · [`00497154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497138.md#insn-00497154)

~~~diff
- 00497134 ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00497144 ["COPY", "register:4040:8", ["const:c67000:8"]]
- 00497134 bytes 683e00f0
+ 00497144 bytes 883e0090
- 00497138 ["COPY", "tmp:0:8", ["const:f30:8"]]
- 00497138 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497138 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497138 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00497148 ["COPY", "tmp:0:8", ["const:1c0:8"]]
+ 00497148 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00497148 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00497148 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497138 bytes 08c13c91
+ 00497148 bytes 08010791
- 00497144 ["INT_ADD", "register:40f0:8", ["const:497144:8", "const:4:8"]]
- 00497144 ["CALL", null, ["callee:00c591d0:8"]]
+ 00497154 ["INT_ADD", "register:40f0:8", ["const:497154:8", "const:4:8"]]
+ 00497154 ["CALL", null, ["callee:00c591d0:8"]]
- 00497144 bytes 7f071f94
+ 00497154 bytes 1f081f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f88b3de402f19dae1dd729550f4ae824"></a>

### [`00497158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497158.md) → [`00497168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md) FUN_00497168

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00497180",
      "incomplete_value": false,
      "site": "00497184",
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
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497170",
      "incomplete_value": false,
      "site": "00497174",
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
            "const:f80:8"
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
      "00497184",
      "DATA",
      [
        "storage",
        "00c66f80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497184",
      "DATA",
      [
        "storage",
        "00c67210",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497158.md#insn-00497184) · [`0049716c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497158.md#insn-0049716c) · [`00497170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497158.md#insn-00497170)
- 新版 [`00497194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-00497194) · [`0049717c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-0049717c) · [`00497180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497168.md#insn-00497180)

~~~diff
- 00497184 ["INT_ADD", "register:40f0:8", ["const:497184:8", "const:4:8"]]
- 00497184 ["CALL", null, ["callee:00c55020:8"]]
+ 00497194 ["INT_ADD", "register:40f0:8", ["const:497194:8", "const:4:8"]]
+ 00497194 ["CALL", null, ["callee:00c55020:8"]]
- 00497184 bytes 03f71e94
+ 00497194 bytes a3f71e94
- 0049716c ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 0049717c ["COPY", "register:4040:8", ["const:c67000:8"]]
- 0049716c bytes 683e00f0
+ 0049717c bytes 883e0090
- 00497170 ["COPY", "tmp:0:8", ["const:f80:8"]]
- 00497170 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497170 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497170 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00497180 ["COPY", "tmp:0:8", ["const:210:8"]]
+ 00497180 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00497180 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00497180 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497170 bytes 08013e91
+ 00497180 bytes 08410891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ce0b2919155d348aad1598dea2c326b"></a>

### [`00497398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497398.md) → [`004973a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md) FUN_004973a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) [`00597470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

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
      "definition_site": "004973f0",
      "incomplete_value": true,
      "site": "004973f8",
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
      "definition_site": "004973e0",
      "incomplete_value": true,
      "site": "004973e8",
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
      "004973e4",
      "READ",
      [
        "storage",
        "00c9bcc0",
        null,
        "pointer"
      ]
    ],
    [
      "004973f8",
      "DATA",
      [
        "storage",
        "00c6e6a8",
        null,
        "pointer"
      ]
    ],
    [
      "00497420",
      "READ",
      [
        "storage",
        "00c6e6b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004973e4",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "004973f8",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00497420",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004973c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497398.md#insn-004973c8) · [`004973d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497398.md#insn-004973d4) · [`004973fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497398.md#insn-004973fc)
- 新版 [`004973d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-004973d8) · [`004973e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-004973e4) · [`0049740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004973a8.md#insn-0049740c)

~~~diff
- 004973c8 ["INT_ADD", "register:40f0:8", ["const:4973c8:8", "const:4:8"]]
- 004973c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004973d8 ["INT_ADD", "register:40f0:8", ["const:4973d8:8", "const:4:8"]]
+ 004973d8 ["CALL", null, ["callee:00c591c0:8"]]
- 004973c8 bytes da061f94
+ 004973d8 bytes 7a071f94
- 004973d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cc0:8"]]
- 004973d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004973e4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
+ 004973e4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004973d4 bytes 296146f9
+ 004973e4 bytes 29a947f9
- 004973fc ["INT_ADD", "register:40f0:8", ["const:4973fc:8", "const:4:8"]]
- 004973fc ["CALL", null, ["callee:00459b9c:8"]]
+ 0049740c ["INT_ADD", "register:40f0:8", ["const:49740c:8", "const:4:8"]]
+ 0049740c ["CALL", null, ["callee:00459b9c:8"]]
- 004973fc bytes e409ff97
+ 0049740c bytes e409ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e22f4fc6fbba8596c62839c24b27383c"></a>

### [`00497474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497474.md) → [`00497484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md) FUN_00497484

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) [`00597470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004974d4",
      "incomplete_value": true,
      "site": "004974dc",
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
      "definition_site": "004974c4",
      "incomplete_value": true,
      "site": "004974cc",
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
      "004974c8",
      "READ",
      [
        "storage",
        "00c9bcc0",
        null,
        "pointer"
      ]
    ],
    [
      "004974dc",
      "DATA",
      [
        "storage",
        "00c6e6a8",
        null,
        "pointer"
      ]
    ],
    [
      "00497504",
      "READ",
      [
        "storage",
        "00c6e6b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004974c8",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "004974dc",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "00497504",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004974a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497474.md#insn-004974a8) · [`004974b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497474.md#insn-004974b8) · [`004974e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497474.md#insn-004974e0)
- 新版 [`004974b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974b8) · [`004974c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974c8) · [`004974f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497484.md#insn-004974f0)

~~~diff
- 004974a8 ["INT_ADD", "register:40f0:8", ["const:4974a8:8", "const:4:8"]]
- 004974a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004974b8 ["INT_ADD", "register:40f0:8", ["const:4974b8:8", "const:4:8"]]
+ 004974b8 ["CALL", null, ["callee:00c591c0:8"]]
- 004974a8 bytes a2061f94
+ 004974b8 bytes 42071f94
- 004974b8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cc0:8"]]
- 004974b8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004974c8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
+ 004974c8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004974b8 bytes 296146f9
+ 004974c8 bytes 29a947f9
- 004974e0 ["INT_ADD", "register:40f0:8", ["const:4974e0:8", "const:4:8"]]
- 004974e0 ["CALL", null, ["callee:00459b9c:8"]]
+ 004974f0 ["INT_ADD", "register:40f0:8", ["const:4974f0:8", "const:4:8"]]
+ 004974f0 ["CALL", null, ["callee:00459b9c:8"]]
- 004974e0 bytes ab09ff97
+ 004974f0 bytes ab09ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eadf82a7554b022af9642718767bb6cf"></a>

### [`0049755c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049755c.md) → [`0049756c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md) FUN_0049756c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) [`00597470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004975b8",
      "incomplete_value": true,
      "site": "004975c0",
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
      "definition_site": "004975a8",
      "incomplete_value": true,
      "site": "004975b0",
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
      "004975ac",
      "READ",
      [
        "storage",
        "00c9bcc0",
        null,
        "pointer"
      ]
    ],
    [
      "004975c0",
      "DATA",
      [
        "storage",
        "00c6e6a8",
        null,
        "pointer"
      ]
    ],
    [
      "004975e8",
      "READ",
      [
        "storage",
        "00c6e6b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004975ac",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "004975c0",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "004975e8",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049758c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049755c.md#insn-0049758c) · [`0049759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049755c.md#insn-0049759c) · [`004975c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049755c.md#insn-004975c4)
- 新版 [`0049759c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-0049759c) · [`004975ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-004975ac) · [`004975d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049756c.md#insn-004975d4)

~~~diff
- 0049758c ["INT_ADD", "register:40f0:8", ["const:49758c:8", "const:4:8"]]
- 0049758c ["CALL", null, ["callee:00c591c0:8"]]
+ 0049759c ["INT_ADD", "register:40f0:8", ["const:49759c:8", "const:4:8"]]
+ 0049759c ["CALL", null, ["callee:00c591c0:8"]]
- 0049758c bytes 69061f94
+ 0049759c bytes 09071f94
- 0049759c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cc0:8"]]
- 0049759c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004975ac ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
+ 004975ac ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0049759c bytes 296146f9
+ 004975ac bytes 29a947f9
- 004975c4 ["INT_ADD", "register:40f0:8", ["const:4975c4:8", "const:4:8"]]
- 004975c4 ["CALL", null, ["callee:00459b9c:8"]]
+ 004975d4 ["INT_ADD", "register:40f0:8", ["const:4975d4:8", "const:4:8"]]
+ 004975d4 ["CALL", null, ["callee:00459b9c:8"]]
- 004975c4 bytes 7209ff97
+ 004975d4 bytes 7209ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e4465cf4b19ae23b6983b18f7446c0d"></a>

### [`0049763c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049763c.md) → [`0049764c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md) FUN_0049764c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00459/00459b8c.md) [`00597470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597470.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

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
      "definition_site": "00497694",
      "incomplete_value": true,
      "site": "0049769c",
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
      "definition_site": "00497684",
      "incomplete_value": true,
      "site": "0049768c",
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
      "00497688",
      "READ",
      [
        "storage",
        "00c9bcc0",
        null,
        "pointer"
      ]
    ],
    [
      "0049769c",
      "DATA",
      [
        "storage",
        "00c6e6a8",
        null,
        "pointer"
      ]
    ],
    [
      "004976c4",
      "READ",
      [
        "storage",
        "00c6e6b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497688",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "0049769c",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "004976c4",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049766c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049763c.md#insn-0049766c) · [`00497678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049763c.md#insn-00497678) · [`004976a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049763c.md#insn-004976a0)
- 新版 [`0049767c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-0049767c) · [`00497688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-00497688) · [`004976b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049764c.md#insn-004976b0)

~~~diff
- 0049766c ["INT_ADD", "register:40f0:8", ["const:49766c:8", "const:4:8"]]
- 0049766c ["CALL", null, ["callee:00c591c0:8"]]
+ 0049767c ["INT_ADD", "register:40f0:8", ["const:49767c:8", "const:4:8"]]
+ 0049767c ["CALL", null, ["callee:00c591c0:8"]]
- 0049766c bytes 31061f94
+ 0049767c bytes d1061f94
- 00497678 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cc0:8"]]
- 00497678 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00497688 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
+ 00497688 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00497678 bytes 296146f9
+ 00497688 bytes 29a947f9
- 004976a0 ["INT_ADD", "register:40f0:8", ["const:4976a0:8", "const:4:8"]]
- 004976a0 ["CALL", null, ["callee:00459b9c:8"]]
+ 004976b0 ["INT_ADD", "register:40f0:8", ["const:4976b0:8", "const:4:8"]]
+ 004976b0 ["CALL", null, ["callee:00459b9c:8"]]
- 004976a0 bytes 3b09ff97
+ 004976b0 bytes 3b09ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dca1af772238fba2fb5a98cb0ff9a337"></a>

### [`00497720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497720.md) → [`00497730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md) FUN_00497730

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00451c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451c10.md) [`00451d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00451/00451d38.md) [`00551098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551098.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00451d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451d48.md) [`005510a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.71% / 新版 88.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004977a8",
      "incomplete_value": true,
      "site": "004977b0",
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
      "definition_site": "00497798",
      "incomplete_value": true,
      "site": "004977a0",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004977b8",
      "incomplete_value": true,
      "site": "004977b8",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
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
      "definition_site": "004977a8",
      "incomplete_value": true,
      "site": "004977a8",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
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
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004977b8",
      "incomplete_value": true,
      "site": "004977b8",
      "value": [
        "LOAD",
        "8",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004977a8",
      "incomplete_value": true,
      "site": "004977a8",
      "value": [
        "LOAD",
        "8",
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
                "const:40:8"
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
      "004977a4",
      "READ",
      [
        "storage",
        "00c9bcb0",
        null,
        "pointer"
      ]
    ],
    [
      "004977a8",
      "READ",
      [
        "storage",
        "00c94188",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004977ac",
      "READ",
      [
        "storage",
        "00c941c8",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ],
  "added": [
    [
      "004977a4",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "004977a8",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "004977ac",
      "READ",
      [
        "storage",
        "00c94458",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004977b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497720.md#insn-004977b0) · [`00497750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497720.md#insn-00497750) · [`0049775c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497720.md#insn-0049775c)
- 新版 [`004977c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-004977c0) · [`00497760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-00497760) · [`0049776c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497730.md#insn-0049776c)

~~~diff
- 004977b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c60:8"]]
- 004977b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004977c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ef0:8"]]
+ 004977c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004977b0 bytes 083146f9
+ 004977c0 bytes 087947f9
- 00497750 ["INT_ADD", "register:40f0:8", ["const:497750:8", "const:4:8"]]
- 00497750 ["CALL", null, ["callee:00451c20:8"]]
+ 00497760 ["INT_ADD", "register:40f0:8", ["const:497760:8", "const:4:8"]]
+ 00497760 ["CALL", null, ["callee:00451c20:8"]]
- 00497750 bytes 30e9fe97
+ 00497760 bytes 30e9fe97
- 0049775c ["INT_ADD", "register:40f0:8", ["const:49775c:8", "const:4:8"]]
- 0049775c ["CALL", null, ["callee:00451d48:8"]]
+ 0049776c ["INT_ADD", "register:40f0:8", ["const:49776c:8", "const:4:8"]]
+ 0049776c ["CALL", null, ["callee:00451d48:8"]]
- 0049775c bytes 77e9fe97
+ 0049776c bytes 77e9fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c22596c72c6fb05f5840e6f1d9f2eb2"></a>

### [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) → [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) FUN_00497a14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e0.md) · 呼出先 9件 [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`0048d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f0.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.47% / 新版 96.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00497a50",
      "incomplete_value": true,
      "site": "00497a68",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:997:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497a40",
      "incomplete_value": true,
      "site": "00497a58",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:a22:8"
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
      "00497a50",
      "READ",
      [
        "storage",
        "002b0a22",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00497a50",
      "READ",
      [
        "storage",
        "002b0997",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md#insn-00497a28) · [`00497a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md#insn-00497a30) · [`00497a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md#insn-00497a3c)
- 新版 [`00497a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a38) · [`00497a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a40) · [`00497a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md#insn-00497a4c)

~~~diff
- 00497a28 ["INT_ADD", "register:40f0:8", ["const:497a28:8", "const:4:8"]]
- 00497a28 ["CALL", null, ["callee:005891dc:8"]]
+ 00497a38 ["INT_ADD", "register:40f0:8", ["const:497a38:8", "const:4:8"]]
+ 00497a38 ["CALL", null, ["callee:005891dc:8"]]
- 00497a28 bytes e9c50394
+ 00497a38 bytes e9c50394
- 00497a30 ["INT_ADD", "register:40f0:8", ["const:497a30:8", "const:4:8"]]
- 00497a30 ["CALL", null, ["callee:005894cc:8"]]
+ 00497a40 ["INT_ADD", "register:40f0:8", ["const:497a40:8", "const:4:8"]]
+ 00497a40 ["CALL", null, ["callee:005894cc:8"]]
- 00497a30 bytes a3c60394
+ 00497a40 bytes a3c60394
- 00497a3c ["COPY", "tmp:0:8", ["const:a22:8"]]
- 00497a3c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00497a3c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00497a3c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00497a4c ["COPY", "tmp:0:8", ["const:997:8"]]
+ 00497a4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00497a4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00497a4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00497a3c bytes 29892891
+ 00497a4c bytes 295d2691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5db981e90b0ce259ea19d4dc1fcc04d0"></a>

### [`00497c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md) → [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) FUN_00497c40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b0.md) · 呼出先 8件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`0048d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c0.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.20% / 新版 96.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00497c80",
      "incomplete_value": true,
      "site": "00497c98",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:305:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497c70",
      "incomplete_value": true,
      "site": "00497c88",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:390:8"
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
      "00497c80",
      "READ",
      [
        "storage",
        "002ab390",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00497c80",
      "READ",
      [
        "storage",
        "002ab305",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md#insn-00497c50) · [`00497c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md#insn-00497c58) · [`00497c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md#insn-00497c64)
- 新版 [`00497c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c60) · [`00497c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c68) · [`00497c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md#insn-00497c74)

~~~diff
- 00497c50 ["INT_ADD", "register:40f0:8", ["const:497c50:8", "const:4:8"]]
- 00497c50 ["CALL", null, ["callee:005891dc:8"]]
+ 00497c60 ["INT_ADD", "register:40f0:8", ["const:497c60:8", "const:4:8"]]
+ 00497c60 ["CALL", null, ["callee:005891dc:8"]]
- 00497c50 bytes 5fc50394
+ 00497c60 bytes 5fc50394
- 00497c58 ["INT_ADD", "register:40f0:8", ["const:497c58:8", "const:4:8"]]
- 00497c58 ["CALL", null, ["callee:005894cc:8"]]
+ 00497c68 ["INT_ADD", "register:40f0:8", ["const:497c68:8", "const:4:8"]]
+ 00497c68 ["CALL", null, ["callee:005894cc:8"]]
- 00497c58 bytes 19c60394
+ 00497c68 bytes 19c60394
- 00497c64 ["COPY", "tmp:0:8", ["const:390:8"]]
- 00497c64 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00497c64 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00497c64 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00497c74 ["COPY", "tmp:0:8", ["const:305:8"]]
+ 00497c74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00497c74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00497c74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00497c64 bytes 29410e91
+ 00497c74 bytes 29150c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3285645d70e4d75975852227c8961153"></a>

### [`00497e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497e44.md) → [`00497e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md) FUN_00497e54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`006358e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/006358e0.md) · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "00497e94",
      "incomplete_value": false,
      "site": "00497e98",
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
            "const:2a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497e84",
      "incomplete_value": false,
      "site": "00497e88",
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
            "const:18:8"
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
      "definition_site": "00497edc",
      "incomplete_value": false,
      "site": "00497ee0",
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
            "const:2f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00497ecc",
      "incomplete_value": false,
      "site": "00497ed0",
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
            "const:68:8"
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
      "00497e98",
      "DATA",
      [
        "storage",
        "00c67018",
        null,
        "undefined *"
      ]
    ],
    [
      "00497ee0",
      "DATA",
      [
        "storage",
        "00c67068",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00497e98",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ],
    [
      "00497ee0",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00497e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497e44.md#insn-00497e78) · [`00497ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497e44.md#insn-00497ec0) · [`00497e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497e44.md#insn-00497e84)
- 新版 [`00497e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497e88) · [`00497ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497ed0) · [`00497e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497e54.md#insn-00497e94)

~~~diff
- 00497e78 ["INT_ADD", "register:40f0:8", ["const:497e78:8", "const:4:8"]]
- 00497e78 ["CALL", null, ["callee:00c591c0:8"]]
+ 00497e88 ["INT_ADD", "register:40f0:8", ["const:497e88:8", "const:4:8"]]
+ 00497e88 ["CALL", null, ["callee:00c591c0:8"]]
- 00497e78 bytes 2e041f94
+ 00497e88 bytes ce041f94
- 00497ec0 ["INT_ADD", "register:40f0:8", ["const:497ec0:8", "const:4:8"]]
- 00497ec0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00497ed0 ["INT_ADD", "register:40f0:8", ["const:497ed0:8", "const:4:8"]]
+ 00497ed0 ["CALL", null, ["callee:00c591c0:8"]]
- 00497ec0 bytes 1c041f94
+ 00497ed0 bytes bc041f94
- 00497e84 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00497e84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00497e84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00497e84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00497e94 ["COPY", "tmp:0:8", ["const:2a8:8"]]
+ 00497e94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00497e94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00497e94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00497e84 bytes 08610091
+ 00497e94 bytes 08a10a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3881747de803a5d9b27830dbd607239e"></a>

### [`00497fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497fdc.md) → [`00497fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md) FUN_00497fec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0047f114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047f/0047f114.md) [`006358e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/006358e0.md) · 呼出先 7件 [`00498434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 7件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c594a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00498020",
      "incomplete_value": false,
      "site": "00498024",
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
            "const:66f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498010",
      "incomplete_value": false,
      "site": "00498014",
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
            "const:6fa:8"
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
      "00498020",
      "PARAM",
      [
        "storage",
        "002ad6fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00498020",
      "PARAM",
      [
        "storage",
        "002ad66f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497fdc.md#insn-00498014) · [`00498010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497fdc.md#insn-00498010) · [`00498034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497fdc.md#insn-00498034)
- 新版 [`00498024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-00498024) · [`00498020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-00498020) · [`00498044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md#insn-00498044)

~~~diff
- 00498014 ["INT_ADD", "register:40f0:8", ["const:498014:8", "const:4:8"]]
- 00498014 ["CALL", null, ["callee:00c597a0:8"]]
+ 00498024 ["INT_ADD", "register:40f0:8", ["const:498024:8", "const:4:8"]]
+ 00498024 ["CALL", null, ["callee:00c597a0:8"]]
- 00498014 bytes 3f051f94
+ 00498024 bytes df051f94
- 00498010 ["COPY", "tmp:0:8", ["const:6fa:8"]]
- 00498010 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00498010 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00498010 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00498020 ["COPY", "tmp:0:8", ["const:66f:8"]]
+ 00498020 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00498020 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00498020 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00498010 bytes 00e81b91
+ 00498020 bytes 00bc1991
- 00498034 ["INT_ADD", "register:40f0:8", ["const:498034:8", "const:4:8"]]
- 00498034 ["CALL", null, ["callee:00498444:8"]]
+ 00498044 ["INT_ADD", "register:40f0:8", ["const:498044:8", "const:4:8"]]
+ 00498044 ["CALL", null, ["callee:00498444:8"]]
- 00498034 bytes 00010094
+ 00498044 bytes 00010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c132a56585af53707594799c96322d49"></a>

### [`00498154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md) → [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) FUN_00498164

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`006358e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/006358e0.md) · 呼出先 11件 [`00498434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md) [`0049905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`006358f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/006358f0.md) · 呼出先 11件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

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
      "definition_site": "004981a0",
      "incomplete_value": false,
      "site": "004981a4",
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
            "const:66f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498190",
      "incomplete_value": false,
      "site": "00498194",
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
            "const:6fa:8"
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
      "definition_site": "004982c4",
      "incomplete_value": false,
      "site": "004982d4",
      "value": [
        "leaf",
        "const:49906c:8"
      ]
    },
    "old": {
      "definition_site": "004982b4",
      "incomplete_value": false,
      "site": "004982c4",
      "value": [
        "leaf",
        "const:49905c:8"
      ]
    },
    "ordinal": 11,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00498364",
      "incomplete_value": false,
      "site": "00498368",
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
      "definition_site": "00498354",
      "incomplete_value": false,
      "site": "00498358",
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
      "004981a0",
      "PARAM",
      [
        "storage",
        "002ad6fa",
        null,
        "string"
      ]
    ],
    [
      "004982c4",
      "PARAM",
      [
        "storage",
        "0049905c",
        null,
        null
      ]
    ],
    [
      "00498364",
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
      "004981a0",
      "PARAM",
      [
        "storage",
        "002ad66f",
        null,
        "string"
      ]
    ],
    [
      "004982c4",
      "PARAM",
      [
        "storage",
        "0049906c",
        null,
        null
      ]
    ],
    [
      "00498364",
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

- 旧版 [`00498194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md#insn-00498194) · [`004982b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md#insn-004982b4) · [`004982c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md#insn-004982c4)
- 新版 [`004981a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-004981a4) · [`004982c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-004982c4) · [`004982d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md#insn-004982d4)

~~~diff
- 00498194 ["INT_ADD", "register:40f0:8", ["const:498194:8", "const:4:8"]]
- 00498194 ["CALL", null, ["callee:00c597a0:8"]]
+ 004981a4 ["INT_ADD", "register:40f0:8", ["const:4981a4:8", "const:4:8"]]
+ 004981a4 ["CALL", null, ["callee:00c597a0:8"]]
- 00498194 bytes df041f94
+ 004981a4 bytes 7f051f94
- 004982b4 ["COPY", "register:4010:8", ["const:49905c:8"]]
+ 004982c4 ["COPY", "register:4010:8", ["const:49906c:8"]]
- 004982b4 bytes 426d0010
+ 004982c4 bytes 426d0010
- 004982c4 ["INT_ADD", "register:40f0:8", ["const:4982c4:8", "const:4:8"]]
- 004982c4 ["CALL", null, ["callee:00c59440:8"]]
+ 004982d4 ["INT_ADD", "register:40f0:8", ["const:4982d4:8", "const:4:8"]]
+ 004982d4 ["CALL", null, ["callee:00c59440:8"]]
- 004982c4 bytes bb031f94
+ 004982d4 bytes 5b041f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-642af5709ed055c66aed28257fbc3690"></a>

### [`00498a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md) → [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) FUN_00498a54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 4件 [`00635ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00635/00635ed0.md) [`00636468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md) [`0086bf58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086bf58.md) [`0086c1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086c/0086c1d8.md) · 呼出先 6件 [`004986a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md) [`0049b044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b044.md) [`0049b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b054.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 4件 [`00635ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00635/00635ee0.md) [`00636478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md) [`0086c2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c2c0.md) [`0086c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md) · 呼出先 6件 [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) [`0049b054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b054.md) [`0049b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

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
      "definition_site": "00498aa8",
      "incomplete_value": false,
      "site": "00498aa8",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498a98",
      "incomplete_value": false,
      "site": "00498a98",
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
            "const:1b8:8"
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
      "00498aa8",
      "DATA",
      [
        "storage",
        "00c671b8",
        null,
        "undefined *"
      ]
    ],
    [
      "00498ae0",
      "READ",
      [
        "storage",
        "00c671d8",
        null,
        "pointer"
      ]
    ],
    [
      "00498ae0",
      "READ",
      [
        "storage",
        "00c671e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00498aa8",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ],
    [
      "00498ae0",
      "READ",
      [
        "storage",
        "00c67468",
        null,
        "pointer"
      ]
    ],
    [
      "00498ae0",
      "READ",
      [
        "storage",
        "00c67470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md#insn-00498aa8) · [`00498a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md#insn-00498a78) · [`00498a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md#insn-00498a84)
- 新版 [`00498ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498ab8) · [`00498a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498a88) · [`00498a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md#insn-00498a94)

~~~diff
- 00498aa8 ["INT_ADD", "register:40f0:8", ["const:498aa8:8", "const:4:8"]]
- 00498aa8 ["CALL", null, ["callee:004986b8:8"]]
+ 00498ab8 ["INT_ADD", "register:40f0:8", ["const:498ab8:8", "const:4:8"]]
+ 00498ab8 ["CALL", null, ["callee:004986b8:8"]]
- 00498aa8 bytes 00ffff97
+ 00498ab8 bytes 00ffff97
- 00498a78 ["INT_ADD", "register:40f0:8", ["const:498a78:8", "const:4:8"]]
- 00498a78 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00498a88 ["INT_ADD", "register:40f0:8", ["const:498a88:8", "const:4:8"]]
+ 00498a88 ["CALL", null, ["callee:00c54ff0:8"]]
- 00498a78 bytes baf01e94
+ 00498a88 bytes 5af11e94
- 00498a84 ["INT_ADD", "register:40f0:8", ["const:498a84:8", "const:4:8"]]
- 00498a84 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00498a94 ["INT_ADD", "register:40f0:8", ["const:498a94:8", "const:4:8"]]
+ 00498a94 ["CALL", null, ["callee:00c54ff0:8"]]
- 00498a84 bytes b7f01e94
+ 00498a94 bytes 57f11e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-688b0eab06384e88cd290ee37a8bdf22"></a>

### [`00498c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c3c.md) → [`00498c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c4c.md) FUN_00498c4c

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
      "definition_site": "00498c50",
      "incomplete_value": false,
      "site": "00498c54",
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
            "const:2a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498c40",
      "incomplete_value": false,
      "site": "00498c44",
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
            "const:18:8"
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
      "00498c54",
      "DATA",
      [
        "storage",
        "00c67018",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00498c54",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c3c.md#insn-00498c40)
- 新版 [`00498c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c4c.md#insn-00498c50)

~~~diff
- 00498c40 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00498c40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498c40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498c40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00498c50 ["COPY", "tmp:0:8", ["const:2a8:8"]]
+ 00498c50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00498c50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00498c50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498c40 bytes 08610091
+ 00498c50 bytes 08a10a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44607acb2e959cc3a97939bc94f00cc8"></a>

### [`00498c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c4c.md) → [`00498c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md) FUN_00498c5c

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
      "definition_site": "00498c6c",
      "incomplete_value": false,
      "site": "00498c74",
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
            "const:2a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498c5c",
      "incomplete_value": false,
      "site": "00498c64",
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
            "const:18:8"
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
      "00498c74",
      "DATA",
      [
        "storage",
        "00c67018",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00498c74",
      "DATA",
      [
        "storage",
        "00c672a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c4c.md#insn-00498c5c) · [`00498c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c4c.md#insn-00498c68)
- 新版 [`00498c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md#insn-00498c6c) · [`00498c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c5c.md#insn-00498c78)

~~~diff
- 00498c5c ["COPY", "tmp:0:8", ["const:18:8"]]
- 00498c5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498c5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498c5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00498c6c ["COPY", "tmp:0:8", ["const:2a8:8"]]
+ 00498c6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00498c6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00498c6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498c5c bytes 08610091
+ 00498c6c bytes 08a10a91
- 00498c68 ["INT_ADD", "register:40f0:8", ["const:498c68:8", "const:4:8"]]
- 00498c68 ["CALL", null, ["callee:00c591d0:8"]]
+ 00498c78 ["INT_ADD", "register:40f0:8", ["const:498c78:8", "const:4:8"]]
+ 00498c78 ["CALL", null, ["callee:00c591d0:8"]]
- 00498c68 bytes b6001f94
+ 00498c78 bytes 56011f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43f92dd0028db25ba982ce2e540ebc35"></a>

### [`00498e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e4c.md) → [`00498e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e5c.md) FUN_00498e5c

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
      "definition_site": "00498e60",
      "incomplete_value": false,
      "site": "00498e64",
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
            "const:2f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498e50",
      "incomplete_value": false,
      "site": "00498e54",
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
            "const:68:8"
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
      "00498e64",
      "DATA",
      [
        "storage",
        "00c67068",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00498e64",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e4c.md#insn-00498e50)
- 新版 [`00498e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e5c.md#insn-00498e60)

~~~diff
- 00498e50 ["COPY", "tmp:0:8", ["const:68:8"]]
- 00498e50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498e50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498e50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00498e60 ["COPY", "tmp:0:8", ["const:2f8:8"]]
+ 00498e60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00498e60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00498e60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498e50 bytes 08a10191
+ 00498e60 bytes 08e10b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-174f8046c8cc7759e500cc6ef0478e3f"></a>

### [`00498e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e5c.md) → [`00498e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md) FUN_00498e6c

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
      "definition_site": "00498e7c",
      "incomplete_value": false,
      "site": "00498e84",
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
            "const:2f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00498e6c",
      "incomplete_value": false,
      "site": "00498e74",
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
            "const:68:8"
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
      "00498e84",
      "DATA",
      [
        "storage",
        "00c67068",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00498e84",
      "DATA",
      [
        "storage",
        "00c672f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00498e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e5c.md#insn-00498e6c) · [`00498e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e5c.md#insn-00498e78)
- 新版 [`00498e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md#insn-00498e7c) · [`00498e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e6c.md#insn-00498e88)

~~~diff
- 00498e6c ["COPY", "tmp:0:8", ["const:68:8"]]
- 00498e6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00498e6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00498e6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00498e7c ["COPY", "tmp:0:8", ["const:2f8:8"]]
+ 00498e7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00498e7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00498e7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00498e6c bytes 08a10191
+ 00498e7c bytes 08e10b91
- 00498e78 ["INT_ADD", "register:40f0:8", ["const:498e78:8", "const:4:8"]]
- 00498e78 ["CALL", null, ["callee:00c591d0:8"]]
+ 00498e88 ["INT_ADD", "register:40f0:8", ["const:498e88:8", "const:4:8"]]
+ 00498e88 ["CALL", null, ["callee:00c591d0:8"]]
- 00498e78 bytes 32001f94
+ 00498e88 bytes d2001f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1aa5d6e2716e2ff9d9d5ad9a2c037729"></a>

### [`0049905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md) → [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) FUN_0049906c

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00498154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md) · 呼出先 15件 [`00499630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md) [`004997d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md) [`00499aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499aa0.md) [`00499aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499aa4.md) [`005979b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979b0.md)
- 新版 呼出元 1件 [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) · 呼出先 15件 [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00499ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab0.md) [`00499ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab4.md) [`005979c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.54% / 新版 96.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004992d4",
      "incomplete_value": false,
      "site": "004992d4",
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
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004992c4",
      "incomplete_value": false,
      "site": "004992c4",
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
            "const:138:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004990c0",
      "incomplete_value": false,
      "site": "004990c4",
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
            "const:6e5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004990b0",
      "incomplete_value": false,
      "site": "004990b4",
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
            "const:770:8"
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
      "definition_site": "00499374",
      "incomplete_value": false,
      "site": "00499378",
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
            "const:d1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499364",
      "incomplete_value": false,
      "site": "00499368",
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
            "const:165:8"
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004990c0",
      "PARAM",
      [
        "storage",
        "002ae770",
        null,
        "string"
      ]
    ],
    [
      "004992b8",
      "PARAM",
      [
        "storage",
        "002ba0f1",
        null,
        "string"
      ]
    ],
    [
      "004992d4",
      "DATA",
      [
        "storage",
        "00c67138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004990c0",
      "PARAM",
      [
        "storage",
        "002ae6e5",
        null,
        "string"
      ]
    ],
    [
      "004992b8",
      "PARAM",
      [
        "storage",
        "002ba04e",
        null,
        "string"
      ]
    ],
    [
      "004992d4",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004990a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md#insn-004990a4) · [`004990b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md#insn-004990b4) · [`004992d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md#insn-004992d4)
- 新版 [`004990b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-004990b4) · [`004990c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-004990c4) · [`004992e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md#insn-004992e4)

~~~diff
- 004990a4 ["INT_ADD", "register:40f0:8", ["const:4990a4:8", "const:4:8"]]
- 004990a4 ["CALL", null, ["callee:00c59470:8"]]
+ 004990b4 ["INT_ADD", "register:40f0:8", ["const:4990b4:8", "const:4:8"]]
+ 004990b4 ["CALL", null, ["callee:00c59470:8"]]
- 004990a4 bytes 4f001f94
+ 004990b4 bytes ef001f94
- 004990b4 ["INT_ADD", "register:40f0:8", ["const:4990b4:8", "const:4:8"]]
- 004990b4 ["CALL", null, ["callee:00c597a0:8"]]
+ 004990c4 ["INT_ADD", "register:40f0:8", ["const:4990c4:8", "const:4:8"]]
+ 004990c4 ["CALL", null, ["callee:00c597a0:8"]]
- 004990b4 bytes 17011f94
+ 004990c4 bytes b7011f94
- 004992d4 ["INT_ADD", "register:40f0:8", ["const:4992d4:8", "const:4:8"]]
- 004992d4 ["CALL", null, ["callee:005979c0:8"]]
+ 004992e4 ["INT_ADD", "register:40f0:8", ["const:4992e4:8", "const:4:8"]]
+ 004992e4 ["CALL", null, ["callee:005979c0:8"]]
- 004992d4 bytes b7f90394
+ 004992e4 bytes b7f90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f03bf162e4059c775b9112eac645559f"></a>

### [`0049993c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049993c.md) → [`0049994c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md) FUN_0049994c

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
      "definition_site": "00499970",
      "incomplete_value": false,
      "site": "00499974",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499960",
      "incomplete_value": false,
      "site": "00499964",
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
            "const:b8:8"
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
      "00499974",
      "DATA",
      [
        "storage",
        "00c670b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499974",
      "DATA",
      [
        "storage",
        "00c67348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049993c.md#insn-00499950) · [`00499960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049993c.md#insn-00499960)
- 新版 [`00499960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md#insn-00499960) · [`00499970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049994c.md#insn-00499970)

~~~diff
- 00499950 ["INT_ADD", "register:40f0:8", ["const:499950:8", "const:4:8"]]
- 00499950 ["CALL", null, ["callee:00c591c0:8"]]
+ 00499960 ["INT_ADD", "register:40f0:8", ["const:499960:8", "const:4:8"]]
+ 00499960 ["CALL", null, ["callee:00c591c0:8"]]
- 00499950 bytes 78fd1e94
+ 00499960 bytes 18fe1e94
- 00499960 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 00499960 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499960 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499960 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00499970 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 00499970 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00499970 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00499970 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499960 bytes 08e10291
+ 00499970 bytes 08210d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06c2553ad6419faace43c7a53facfbfd"></a>

### [`0049997c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049997c.md) → [`0049998c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049998c.md) FUN_0049998c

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
      "definition_site": "00499990",
      "incomplete_value": false,
      "site": "00499994",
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
            "const:348:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499980",
      "incomplete_value": false,
      "site": "00499984",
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
            "const:b8:8"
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
      "00499994",
      "DATA",
      [
        "storage",
        "00c670b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499994",
      "DATA",
      [
        "storage",
        "00c67348",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049997c.md#insn-00499980)
- 新版 [`00499990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049998c.md#insn-00499990)

~~~diff
- 00499980 ["COPY", "tmp:0:8", ["const:b8:8"]]
- 00499980 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499980 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499980 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00499990 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 00499990 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00499990 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00499990 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499980 bytes 08e10291
+ 00499990 bytes 08210d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f282ff6af8c00ba604b280fab7d94cc6"></a>

### [`00499a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499a50.md) → [`00499a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md) FUN_00499a60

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
      "definition_site": "00499a80",
      "incomplete_value": false,
      "site": "00499a84",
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
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499a70",
      "incomplete_value": false,
      "site": "00499a74",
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
            "const:138:8"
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
      "00499a84",
      "DATA",
      [
        "storage",
        "00c67138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499a84",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499a50.md#insn-00499a64) · [`00499a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499a50.md#insn-00499a70)
- 新版 [`00499a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md#insn-00499a74) · [`00499a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a60.md#insn-00499a80)

~~~diff
- 00499a64 ["INT_ADD", "register:40f0:8", ["const:499a64:8", "const:4:8"]]
- 00499a64 ["CALL", null, ["callee:00c591c0:8"]]
+ 00499a74 ["INT_ADD", "register:40f0:8", ["const:499a74:8", "const:4:8"]]
+ 00499a74 ["CALL", null, ["callee:00c591c0:8"]]
- 00499a64 bytes 33fd1e94
+ 00499a74 bytes d3fd1e94
- 00499a70 ["COPY", "tmp:0:8", ["const:138:8"]]
- 00499a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00499a80 ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 00499a80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00499a80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00499a80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499a70 bytes 08e10491
+ 00499a80 bytes 08210f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71ddfaae0b14cb31cb4ad04fcdb6bfdd"></a>

### [`00499a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499a88.md) → [`00499a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a98.md) FUN_00499a98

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
      "definition_site": "00499a9c",
      "incomplete_value": false,
      "site": "00499aa0",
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
            "const:3c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00499a8c",
      "incomplete_value": false,
      "site": "00499a90",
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
            "const:138:8"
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
      "00499aa0",
      "DATA",
      [
        "storage",
        "00c67138",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00499aa0",
      "DATA",
      [
        "storage",
        "00c673c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00499a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499a88.md#insn-00499a8c)
- 新版 [`00499a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499a98.md#insn-00499a9c)

~~~diff
- 00499a8c ["COPY", "tmp:0:8", ["const:138:8"]]
- 00499a8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00499a8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00499a8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00499a9c ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 00499a9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00499a9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00499a9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00499a8c bytes 08e10491
+ 00499a9c bytes 08210f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f57b97d70b69ab5deabaae5b2b33e0ff"></a>

### [`0049af64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049af64.md) → [`0049af74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af74.md) FUN_0049af74

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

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
      "definition_site": "0049af80",
      "incomplete_value": false,
      "site": "0049af84",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049af70",
      "incomplete_value": false,
      "site": "0049af74",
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
            "const:1b8:8"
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
      "0049af84",
      "DATA",
      [
        "storage",
        "00c671b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049af84",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049af70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049af64.md#insn-0049af70)
- 新版 [`0049af80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af74.md#insn-0049af80)

~~~diff
- 0049af70 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 0049af70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049af70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049af70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049af80 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 0049af80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049af80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049af80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049af70 bytes 29e10691
+ 0049af80 bytes 29211191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5643ca8222cacb7c6ca4ade614994e1"></a>

### [`0049af84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049af84.md) → [`0049af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md) FUN_0049af94

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049af9c",
      "incomplete_value": false,
      "site": "0049afa0",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049af8c",
      "incomplete_value": false,
      "site": "0049af90",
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
            "const:1b8:8"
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
      "0049afa0",
      "DATA",
      [
        "storage",
        "00c671b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049afa0",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049af8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049af84.md#insn-0049af8c) · [`0049afac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049af84.md#insn-0049afac)
- 新版 [`0049af9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md#insn-0049af9c) · [`0049afbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049af94.md#insn-0049afbc)

~~~diff
- 0049af8c ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 0049af8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049af8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049af8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049af9c ["COPY", "tmp:0:8", ["const:448:8"]]
+ 0049af9c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049af9c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049af9c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049af8c bytes 29e10691
+ 0049af9c bytes 29211191
- 0049afac ["INT_ADD", "register:40f0:8", ["const:49afac:8", "const:4:8"]]
- 0049afac ["CALL", null, ["callee:00c591b0:8"]]
+ 0049afbc ["INT_ADD", "register:40f0:8", ["const:49afbc:8", "const:4:8"]]
+ 0049afbc ["CALL", null, ["callee:00c591b0:8"]]
- 0049afac bytes ddf71e94
+ 0049afbc bytes 7df81e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3402f9b090a63c50add4725c43cf7055"></a>

### [`0049afc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049afc0.md) → [`0049afd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md) FUN_0049afd0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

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
      "definition_site": "0049aff4",
      "incomplete_value": false,
      "site": "0049aff4",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049afe4",
      "incomplete_value": false,
      "site": "0049afe4",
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
            "const:1b8:8"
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
      "0049aff4",
      "DATA",
      [
        "storage",
        "00c671b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049aff4",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049afd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049afc0.md#insn-0049afd4) · [`0049afe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049afc0.md#insn-0049afe0) · [`0049affc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049afc0.md#insn-0049affc)
- 新版 [`0049afe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049afe4) · [`0049aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049aff0) · [`0049b00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049afd0.md#insn-0049b00c)

~~~diff
- 0049afd4 ["INT_ADD", "register:40f0:8", ["const:49afd4:8", "const:4:8"]]
- 0049afd4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049afe4 ["INT_ADD", "register:40f0:8", ["const:49afe4:8", "const:4:8"]]
+ 0049afe4 ["CALL", null, ["callee:00c591c0:8"]]
- 0049afd4 bytes d7f71e94
+ 0049afe4 bytes 77f81e94
- 0049afe0 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 0049afe0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049afe0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049afe0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049aff0 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 0049aff0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049aff0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049aff0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049afe0 bytes 29e10691
+ 0049aff0 bytes 29211191
- 0049affc ["INT_ADD", "register:40f0:8", ["const:49affc:8", "const:4:8"]]
- 0049affc ["CALL", null, ["callee:00c54ff0:8"]]
+ 0049b00c ["INT_ADD", "register:40f0:8", ["const:49b00c:8", "const:4:8"]]
+ 0049b00c ["CALL", null, ["callee:00c54ff0:8"]]
- 0049affc bytes 59e71e94
+ 0049b00c bytes f9e71e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89b32fadd2d3770b8819337bdf229ca2"></a>

### [`0049b010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b010.md) → [`0049b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md) FUN_0049b020

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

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
      "definition_site": "0049b02c",
      "incomplete_value": false,
      "site": "0049b02c",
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
            "const:448:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b01c",
      "incomplete_value": false,
      "site": "0049b01c",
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
            "const:1b8:8"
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
      "0049b02c",
      "DATA",
      [
        "storage",
        "00c671b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0049b02c",
      "DATA",
      [
        "storage",
        "00c67448",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049b018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b010.md#insn-0049b018) · [`0049b038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b010.md#insn-0049b038)
- 新版 [`0049b028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md#insn-0049b028) · [`0049b048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b020.md#insn-0049b048)

~~~diff
- 0049b018 ["COPY", "tmp:0:8", ["const:1b8:8"]]
- 0049b018 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0049b018 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0049b018 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0049b028 ["COPY", "tmp:0:8", ["const:448:8"]]
+ 0049b028 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0049b028 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0049b028 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0049b018 bytes 29e10691
+ 0049b028 bytes 29211191
- 0049b038 ["INT_ADD", "register:40f0:8", ["const:49b038:8", "const:4:8"]]
- 0049b038 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0049b048 ["INT_ADD", "register:40f0:8", ["const:49b048:8", "const:4:8"]]
+ 0049b048 ["CALL", null, ["callee:00c54ff0:8"]]
- 0049b038 bytes 4ae71e94
+ 0049b048 bytes eae71e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a425e9f84df5f45093621e1011c31df"></a>

### [`0049b18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b18c.md) → [`0049b19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md) _INIT_24

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d0.md) [`0043bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bb58.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 84.75% / 新版 84.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 3件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0049b1d8",
      "incomplete_value": true,
      "site": "0049b1f4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0049b1c8",
      "incomplete_value": true,
      "site": "0049b1e4",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0049b1fc",
      "incomplete_value": true,
      "site": "0049b218",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0049b1ec",
      "incomplete_value": true,
      "site": "0049b208",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0049b21c",
      "incomplete_value": true,
      "site": "0049b238",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "0049b20c",
      "incomplete_value": true,
      "site": "0049b228",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "0049b1d8",
      "READ",
      [
        "storage",
        "002b8035",
        null,
        "string"
      ]
    ],
    [
      "0049b1fc",
      "READ",
      [
        "storage",
        "002b8048",
        null,
        "string"
      ]
    ],
    [
      "0049b21c",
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
      "0049b1d8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0049b1fc",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0049b21c",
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

- 旧版 [`0049b2ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b18c.md#insn-0049b2ec) · [`0049b3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b18c.md#insn-0049b3c0) · [`0049b1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b18c.md#insn-0049b1b8)
- 新版 [`0049b2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b2fc) · [`0049b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b3d0) · [`0049b1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b19c.md#insn-0049b1c8)

~~~diff
- 0049b2ec ["INT_ADD", "register:40f0:8", ["const:49b2ec:8", "const:4:8"]]
- 0049b2ec ["CALL", null, ["callee:0043bb68:8"]]
+ 0049b2fc ["INT_ADD", "register:40f0:8", ["const:49b2fc:8", "const:4:8"]]
+ 0049b2fc ["CALL", null, ["callee:0043bb68:8"]]
- 0049b2ec bytes 1b82fe97
+ 0049b2fc bytes 1b82fe97
- 0049b3c0 ["INT_ADD", "register:40f0:8", ["const:49b3c0:8", "const:4:8"]]
- 0049b3c0 ["CALL", null, ["callee:00c59160:8"]]
+ 0049b3d0 ["INT_ADD", "register:40f0:8", ["const:49b3d0:8", "const:4:8"]]
+ 0049b3d0 ["CALL", null, ["callee:00c59160:8"]]
- 0049b3c0 bytes c4f61e94
+ 0049b3d0 bytes 64f71e94
- 0049b1b8 ["COPY", "tmp:0:8", ["const:2e0:8"]]
- 0049b1b8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0049b1b8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0049b1b8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 0049b1c8 ["COPY", "tmp:0:8", ["const:560:8"]]
+ 0049b1c8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 0049b1c8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 0049b1c8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0049b1b8 bytes 73820b91
+ 0049b1c8 bytes 73821591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05e9839ae6183023d3aed8f8ed748600"></a>

### [`0049b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md) → [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) FUN_0049b810

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) [`0049fe50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fe50.md) [`0049ffc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049ffc8.md) [`004a0130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0130.md) · 呼出先 4件 [`0047d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d914.md) [`0047da18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047da18.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 4件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) [`0049fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md) [`0049ffd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md) [`004a0140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md) · 呼出先 4件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049b904",
      "incomplete_value": false,
      "site": "0049b90c",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b8f4",
      "incomplete_value": false,
      "site": "0049b8fc",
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
            "const:bda:8"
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
      "definition_site": "0049b914",
      "incomplete_value": true,
      "site": "0049b918",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049b904",
      "incomplete_value": true,
      "site": "0049b908",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049b90c",
      "DATA",
      [
        "storage",
        "002a8bda",
        null,
        "string"
      ]
    ],
    [
      "0049b914",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049b914",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049b90c",
      "DATA",
      [
        "storage",
        "002a8b4f",
        null,
        "string"
      ]
    ],
    [
      "0049b914",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049b914",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049b8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md#insn-0049b8ec) · [`0049b8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md#insn-0049b8f8) · [`0049b908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md#insn-0049b908)
- 新版 [`0049b8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b8fc) · [`0049b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b908) · [`0049b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md#insn-0049b918)

~~~diff
- 0049b8ec ["INT_ADD", "register:40f0:8", ["const:49b8ec:8", "const:4:8"]]
- 0049b8ec ["CALL", null, ["callee:00c59220:8"]]
+ 0049b8fc ["INT_ADD", "register:40f0:8", ["const:49b8fc:8", "const:4:8"]]
+ 0049b8fc ["CALL", null, ["callee:00c59220:8"]]
- 0049b8ec bytes a9f51e94
+ 0049b8fc bytes 49f61e94
- 0049b8f8 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049b908 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049b8f8 bytes 01400090
+ 0049b908 bytes 014000b0
- 0049b908 ["INT_ADD", "register:40f0:8", ["const:49b908:8", "const:4:8"]]
- 0049b908 ["CALL", null, ["callee:00c59240:8"]]
+ 0049b918 ["INT_ADD", "register:40f0:8", ["const:49b918:8", "const:4:8"]]
+ 0049b918 ["CALL", null, ["callee:00c59240:8"]]
- 0049b908 bytes aaf51e94
+ 0049b918 bytes 4af61e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5db3bbfe42cf494f9982718ccf680b4c"></a>

### [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) → [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) FUN_0049b9fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049b90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b90c.md) · 呼出先 15件 [`0049b728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b728.md) [`0049b734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b734.md) [`0049b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md) [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) [`0049f004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f004.md)
- 新版 呼出元 1件 [`0049b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md) · 呼出先 15件 [`0049b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b738.md) [`0049b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) [`0049f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.77% / 新版 97.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049beb4",
      "incomplete_value": false,
      "site": "0049beb8",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049bea4",
      "incomplete_value": false,
      "site": "0049bea8",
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
            "const:bed:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049be78",
      "incomplete_value": true,
      "site": "0049be7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049be68",
      "incomplete_value": true,
      "site": "0049be6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "definition_site": "0049bed8",
      "incomplete_value": true,
      "site": "0049bedc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049bec8",
      "incomplete_value": true,
      "site": "0049becc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049be6c",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "0049be6c",
      "DATA",
      [
        "storage",
        "002b817c",
        null,
        "string"
      ]
    ],
    [
      "0049be6c",
      "DATA",
      [
        "storage",
        "002ba104",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0049be6c",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049be6c",
      "DATA",
      [
        "storage",
        "002b80e8",
        null,
        "string"
      ]
    ],
    [
      "0049be6c",
      "DATA",
      [
        "storage",
        "002ba061",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049be6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md#insn-0049be6c) · [`0049becc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md#insn-0049becc) · [`0049bb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md#insn-0049bb00)
- 新版 [`0049be7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049be7c) · [`0049bedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049bedc) · [`0049bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md#insn-0049bb10)

~~~diff
- 0049be6c ["INT_ADD", "register:40f0:8", ["const:49be6c:8", "const:4:8"]]
- 0049be6c ["CALL", null, ["callee:00c59240:8"]]
+ 0049be7c ["INT_ADD", "register:40f0:8", ["const:49be7c:8", "const:4:8"]]
+ 0049be7c ["CALL", null, ["callee:00c59240:8"]]
- 0049be6c bytes 51f41e94
+ 0049be7c bytes f1f41e94
- 0049becc ["INT_ADD", "register:40f0:8", ["const:49becc:8", "const:4:8"]]
- 0049becc ["CALL", null, ["callee:00c59240:8"]]
+ 0049bedc ["INT_ADD", "register:40f0:8", ["const:49bedc:8", "const:4:8"]]
+ 0049bedc ["CALL", null, ["callee:00c59240:8"]]
- 0049becc bytes 39f41e94
+ 0049bedc bytes d9f41e94
- 0049bb00 ["INT_ADD", "register:40f0:8", ["const:49bb00:8", "const:4:8"]]
- 0049bb00 ["CALL", null, ["callee:004a05e8:8"]]
+ 0049bb10 ["INT_ADD", "register:40f0:8", ["const:49bb10:8", "const:4:8"]]
+ 0049bb10 ["CALL", null, ["callee:004a05e8:8"]]
- 0049bb00 bytes b6120094
+ 0049bb10 bytes b6120094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cf2bcdcac8486f72ed453981aed67a1"></a>

### [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) → [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) FUN_0049bfcc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) · 呼出先 15件 [`0047da18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047da18.md) [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) [`0049ce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md) [`0049d180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md)
- 新版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 15件 [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.62% / 新版 98.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049c2a0",
      "incomplete_value": false,
      "site": "0049c2a4",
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
            "const:b4f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049c290",
      "incomplete_value": false,
      "site": "0049c294",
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
            "const:bda:8"
          ]
        ]
      ]
    },
    "ordinal": 56,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049c2c4",
      "incomplete_value": true,
      "site": "0049c2c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049c2b4",
      "incomplete_value": true,
      "site": "0049c2b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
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
      "0049c2a4",
      "DATA",
      [
        "storage",
        "002a8bda",
        null,
        "string"
      ]
    ],
    [
      "0049c2c4",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049c2c4",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049c2a4",
      "DATA",
      [
        "storage",
        "002a8b4f",
        null,
        "string"
      ]
    ],
    [
      "0049c2c4",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049c2c4",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049c2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md#insn-0049c2b8) · [`0049c03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md#insn-0049c03c) · [`0049c074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md#insn-0049c074)
- 新版 [`0049c2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c2c8) · [`0049c04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c04c) · [`0049c084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md#insn-0049c084)

~~~diff
- 0049c2b8 ["INT_ADD", "register:40f0:8", ["const:49c2b8:8", "const:4:8"]]
- 0049c2b8 ["CALL", null, ["callee:00c59240:8"]]
+ 0049c2c8 ["INT_ADD", "register:40f0:8", ["const:49c2c8:8", "const:4:8"]]
+ 0049c2c8 ["CALL", null, ["callee:00c59240:8"]]
- 0049c2b8 bytes 3ef31e94
+ 0049c2c8 bytes def31e94
- 0049c03c ["INT_ADD", "register:40f0:8", ["const:49c03c:8", "const:4:8"]]
- 0049c03c ["CALL", null, ["callee:00c591c0:8"]]
+ 0049c04c ["INT_ADD", "register:40f0:8", ["const:49c04c:8", "const:4:8"]]
+ 0049c04c ["CALL", null, ["callee:00c591c0:8"]]
- 0049c03c bytes bdf31e94
+ 0049c04c bytes 5df41e94
- 0049c074 ["INT_ADD", "register:40f0:8", ["const:49c074:8", "const:4:8"]]
- 0049c074 ["CALL", null, ["callee:00c593c0:8"]]
+ 0049c084 ["INT_ADD", "register:40f0:8", ["const:49c084:8", "const:4:8"]]
+ 0049c084 ["CALL", null, ["callee:00c593c0:8"]]
- 0049c074 bytes 2ff41e94
+ 0049c084 bytes cff41e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b9fc6b87767ebc66c05d851838da7fe"></a>

### [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) → [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) FUN_0049c6e8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 14件 [`0049dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md) [`0049ec64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md) [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0049f7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md) [`0049fa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 14件 [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) [`0049fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.59% / 新版 98.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049cd64",
      "incomplete_value": false,
      "site": "0049cd68",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd54",
      "incomplete_value": false,
      "site": "0049cd58",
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
            "const:bed:8"
          ]
        ]
      ]
    },
    "ordinal": 62,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049cd50",
      "incomplete_value": true,
      "site": "0049cd54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd40",
      "incomplete_value": true,
      "site": "0049cd44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049cd88",
      "incomplete_value": true,
      "site": "0049cd8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049cd78",
      "incomplete_value": true,
      "site": "0049cd7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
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
      "0049cd44",
      "DATA",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ],
    [
      "0049cd44",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "0049cd50",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0049cd44",
      "DATA",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "0049cd44",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049cd50",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049cd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md#insn-0049cd44) · [`0049cd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md#insn-0049cd54) · [`0049cd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md#insn-0049cd7c)
- 新版 [`0049cd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049cd54) · [`0049cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049cd64) · [`0049cd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md#insn-0049cd8c)

~~~diff
- 0049cd44 ["INT_ADD", "register:40f0:8", ["const:49cd44:8", "const:4:8"]]
- 0049cd44 ["CALL", null, ["callee:00c59240:8"]]
+ 0049cd54 ["INT_ADD", "register:40f0:8", ["const:49cd54:8", "const:4:8"]]
+ 0049cd54 ["CALL", null, ["callee:00c59240:8"]]
- 0049cd44 bytes 9bf01e94
+ 0049cd54 bytes 3bf11e94
- 0049cd54 ["COPY", "tmp:0:8", ["const:bed:8"]]
- 0049cd54 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049cd54 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049cd54 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049cd64 ["COPY", "tmp:0:8", ["const:b62:8"]]
+ 0049cd64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049cd64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049cd64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049cd54 bytes 08b52f91
+ 0049cd64 bytes 08892d91
- 0049cd7c ["INT_ADD", "register:40f0:8", ["const:49cd7c:8", "const:4:8"]]
- 0049cd7c ["CALL", null, ["callee:00c59240:8"]]
+ 0049cd8c ["INT_ADD", "register:40f0:8", ["const:49cd8c:8", "const:4:8"]]
+ 0049cd8c ["CALL", null, ["callee:00c59240:8"]]
- 0049cd7c bytes 8df01e94
+ 0049cd8c bytes 2df11e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36b8c7ba52fba7de9bfcea1824edd775"></a>

### [`0049ce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md) → [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) FUN_0049ce4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 5件 [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md) [`0049fc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 5件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.09% / 新版 98.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0049d188",
      "incomplete_value": true,
      "site": "0049d18c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d178",
      "incomplete_value": true,
      "site": "0049d17c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049d17c",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "0049d17c",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049d17c",
      "DATA",
      [
        "storage",
        "002a654a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0049d17c",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049d17c",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049d17c",
      "DATA",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md#insn-0049d17c) · [`0049d0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md#insn-0049d0e0) · [`0049d120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md#insn-0049d120)
- 新版 [`0049d18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d18c) · [`0049d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d0f0) · [`0049d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md#insn-0049d130)

~~~diff
- 0049d17c ["INT_ADD", "register:40f0:8", ["const:49d17c:8", "const:4:8"]]
- 0049d17c ["CALL", null, ["callee:00c59240:8"]]
+ 0049d18c ["INT_ADD", "register:40f0:8", ["const:49d18c:8", "const:4:8"]]
+ 0049d18c ["CALL", null, ["callee:00c59240:8"]]
- 0049d17c bytes 8def1e94
+ 0049d18c bytes 2df01e94
- 0049d0e0 ["INT_ADD", "register:40f0:8", ["const:49d0e0:8", "const:4:8"]]
- 0049d0e0 ["CALL", null, ["callee:0049f788:8"]]
+ 0049d0f0 ["INT_ADD", "register:40f0:8", ["const:49d0f0:8", "const:4:8"]]
+ 0049d0f0 ["CALL", null, ["callee:0049f788:8"]]
- 0049d0e0 bytes a6090094
+ 0049d0f0 bytes a6090094
- 0049d120 ["INT_ADD", "register:40f0:8", ["const:49d120:8", "const:4:8"]]
- 0049d120 ["CALL", null, ["callee:0049f774:8"]]
+ 0049d130 ["INT_ADD", "register:40f0:8", ["const:49d130:8", "const:4:8"]]
+ 0049d130 ["CALL", null, ["callee:0049f774:8"]]
- 0049d120 bytes 91090094
+ 0049d130 bytes 91090094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce86873534591b15545bc581834597f6"></a>

### [`0049d180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md) → [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) FUN_0049d190

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 5件 [`0049d824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md) [`0049e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md) [`0049e2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 5件 [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.05% / 新版 98.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d3e0",
      "incomplete_value": false,
      "site": "0049d3e8",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d3d0",
      "incomplete_value": false,
      "site": "0049d3d8",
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
            "const:bed:8"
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
      "definition_site": "0049d3f0",
      "incomplete_value": true,
      "site": "0049d3f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d3e0",
      "incomplete_value": true,
      "site": "0049d3e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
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
      "0049d3e8",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049d3f0",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049d3f0",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049d3e8",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049d3f0",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049d3f0",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d3c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md#insn-0049d3c8) · [`0049d3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md#insn-0049d3d4) · [`0049d3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md#insn-0049d3e4)
- 新版 [`0049d3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d3d8) · [`0049d3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d3e4) · [`0049d3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md#insn-0049d3f4)

~~~diff
- 0049d3c8 ["INT_ADD", "register:40f0:8", ["const:49d3c8:8", "const:4:8"]]
- 0049d3c8 ["CALL", null, ["callee:00c59220:8"]]
+ 0049d3d8 ["INT_ADD", "register:40f0:8", ["const:49d3d8:8", "const:4:8"]]
+ 0049d3d8 ["CALL", null, ["callee:00c59220:8"]]
- 0049d3c8 bytes f2ee1e94
+ 0049d3d8 bytes 92ef1e94
- 0049d3d4 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049d3e4 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049d3d4 bytes e13f00d0
+ 0049d3e4 bytes e13f00f0
- 0049d3e4 ["INT_ADD", "register:40f0:8", ["const:49d3e4:8", "const:4:8"]]
- 0049d3e4 ["CALL", null, ["callee:00c59240:8"]]
+ 0049d3f4 ["INT_ADD", "register:40f0:8", ["const:49d3f4:8", "const:4:8"]]
+ 0049d3f4 ["CALL", null, ["callee:00c59240:8"]]
- 0049d3e4 bytes f3ee1e94
+ 0049d3f4 bytes 93ef1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcc90401f10602a861603af91604040c"></a>

### [`0049d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md) → [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) FUN_0049d5e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) · 呼出先 5件 [`0049e824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e824.md) [`0049ea34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 5件 [`0049e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md) [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.47% / 新版 96.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049d71c",
      "incomplete_value": false,
      "site": "0049d724",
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
            "const:96d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d70c",
      "incomplete_value": false,
      "site": "0049d714",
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
            "const:9f8:8"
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
      "definition_site": "0049d72c",
      "incomplete_value": true,
      "site": "0049d730",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049d71c",
      "incomplete_value": true,
      "site": "0049d720",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049d724",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "0049d72c",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049d72c",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049d724",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049d72c",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049d72c",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049d704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md#insn-0049d704) · [`0049d710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md#insn-0049d710) · [`0049d720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md#insn-0049d720)
- 新版 [`0049d714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d714) · [`0049d720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d720) · [`0049d730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md#insn-0049d730)

~~~diff
- 0049d704 ["INT_ADD", "register:40f0:8", ["const:49d704:8", "const:4:8"]]
- 0049d704 ["CALL", null, ["callee:00c59220:8"]]
+ 0049d714 ["INT_ADD", "register:40f0:8", ["const:49d714:8", "const:4:8"]]
+ 0049d714 ["CALL", null, ["callee:00c59220:8"]]
- 0049d704 bytes 23ee1e94
+ 0049d714 bytes c3ee1e94
- 0049d710 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049d720 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049d710 bytes e13f00d0
+ 0049d720 bytes e13f00f0
- 0049d720 ["INT_ADD", "register:40f0:8", ["const:49d720:8", "const:4:8"]]
- 0049d720 ["CALL", null, ["callee:00c59240:8"]]
+ 0049d730 ["INT_ADD", "register:40f0:8", ["const:49d730:8", "const:4:8"]]
+ 0049d730 ["CALL", null, ["callee:00c59240:8"]]
- 0049d720 bytes 24ee1e94
+ 0049d730 bytes c4ee1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3f554d8562d07ccdf0cd822df49b4c5"></a>

### [`0049d824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md) → [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) FUN_0049d834

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) [`0049d180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md) · 呼出先 3件 [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 2件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 3件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.81% / 新版 98.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049dc10",
      "incomplete_value": false,
      "site": "0049dc18",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dc00",
      "incomplete_value": false,
      "site": "0049dc08",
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
            "const:bed:8"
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
      "definition_site": "0049dc20",
      "incomplete_value": true,
      "site": "0049dc24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dc10",
      "incomplete_value": true,
      "site": "0049dc14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
              ]
            ]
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
      "0049dc18",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049dc20",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049dc20",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049dc18",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049dc20",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049dc20",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049dbf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md#insn-0049dbf8) · [`0049dc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md#insn-0049dc04) · [`0049dc14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md#insn-0049dc14)
- 新版 [`0049dc08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049dc08) · [`0049dc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049dc14) · [`0049dc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md#insn-0049dc24)

~~~diff
- 0049dbf8 ["INT_ADD", "register:40f0:8", ["const:49dbf8:8", "const:4:8"]]
- 0049dbf8 ["CALL", null, ["callee:00c59220:8"]]
+ 0049dc08 ["INT_ADD", "register:40f0:8", ["const:49dc08:8", "const:4:8"]]
+ 0049dc08 ["CALL", null, ["callee:00c59220:8"]]
- 0049dbf8 bytes e6ec1e94
+ 0049dc08 bytes 86ed1e94
- 0049dc04 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049dc14 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049dc04 bytes e13f00d0
+ 0049dc14 bytes e13f00f0
- 0049dc14 ["INT_ADD", "register:40f0:8", ["const:49dc14:8", "const:4:8"]]
- 0049dc14 ["CALL", null, ["callee:00c59240:8"]]
+ 0049dc24 ["INT_ADD", "register:40f0:8", ["const:49dc24:8", "const:4:8"]]
+ 0049dc24 ["CALL", null, ["callee:00c59240:8"]]
- 0049dc14 bytes e7ec1e94
+ 0049dc24 bytes 87ed1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e233a6ea9b7a08a32767b6dc789006b4"></a>

### [`0049dc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md) → [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md) FUN_0049dc28

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) · 呼出先 3件 [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 3件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049dd78",
      "incomplete_value": false,
      "site": "0049dd80",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dd68",
      "incomplete_value": false,
      "site": "0049dd70",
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
            "const:bed:8"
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
      "definition_site": "0049dd88",
      "incomplete_value": true,
      "site": "0049dd8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049dd78",
      "incomplete_value": true,
      "site": "0049dd7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049dd80",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049dd88",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049dd88",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049dd80",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049dd88",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049dd88",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049dd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md#insn-0049dd60) · [`0049dd6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md#insn-0049dd6c) · [`0049dd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md#insn-0049dd7c)
- 新版 [`0049dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd70) · [`0049dd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd7c) · [`0049dd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md#insn-0049dd8c)

~~~diff
- 0049dd60 ["INT_ADD", "register:40f0:8", ["const:49dd60:8", "const:4:8"]]
- 0049dd60 ["CALL", null, ["callee:00c59220:8"]]
+ 0049dd70 ["INT_ADD", "register:40f0:8", ["const:49dd70:8", "const:4:8"]]
+ 0049dd70 ["CALL", null, ["callee:00c59220:8"]]
- 0049dd60 bytes 8cec1e94
+ 0049dd70 bytes 2ced1e94
- 0049dd6c ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049dd7c ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049dd6c bytes e13f00d0
+ 0049dd7c bytes e13f00f0
- 0049dd7c ["INT_ADD", "register:40f0:8", ["const:49dd7c:8", "const:4:8"]]
- 0049dd7c ["CALL", null, ["callee:00c59240:8"]]
+ 0049dd8c ["INT_ADD", "register:40f0:8", ["const:49dd8c:8", "const:4:8"]]
+ 0049dd8c ["CALL", null, ["callee:00c59240:8"]]
- 0049dd7c bytes 8dec1e94
+ 0049dd8c bytes 2ded1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d67bf1ce254333652d8886fac961f55"></a>

### [`0049e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md) → [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) FUN_0049e044

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049d180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md) · 呼出先 4件 [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 4件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.06% / 新版 98.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049e298",
      "incomplete_value": false,
      "site": "0049e2a0",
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
            "const:acf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049e288",
      "incomplete_value": false,
      "site": "0049e290",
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
            "const:b5a:8"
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
      "definition_site": "0049e2a8",
      "incomplete_value": true,
      "site": "0049e2ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049e298",
      "incomplete_value": true,
      "site": "0049e29c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049e2a0",
      "DATA",
      [
        "storage",
        "002a9b5a",
        null,
        "string"
      ]
    ],
    [
      "0049e2a8",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049e2a8",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049e2a0",
      "DATA",
      [
        "storage",
        "002a9acf",
        null,
        "string"
      ]
    ],
    [
      "0049e2a8",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049e2a8",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049e280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md#insn-0049e280) · [`0049e28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md#insn-0049e28c) · [`0049e29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md#insn-0049e29c)
- 新版 [`0049e290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e290) · [`0049e29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e29c) · [`0049e2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md#insn-0049e2ac)

~~~diff
- 0049e280 ["INT_ADD", "register:40f0:8", ["const:49e280:8", "const:4:8"]]
- 0049e280 ["CALL", null, ["callee:00c59220:8"]]
+ 0049e290 ["INT_ADD", "register:40f0:8", ["const:49e290:8", "const:4:8"]]
+ 0049e290 ["CALL", null, ["callee:00c59220:8"]]
- 0049e280 bytes 44eb1e94
+ 0049e290 bytes e4eb1e94
- 0049e28c ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049e29c ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049e28c bytes e13f00b0
+ 0049e29c bytes e13f00d0
- 0049e29c ["INT_ADD", "register:40f0:8", ["const:49e29c:8", "const:4:8"]]
- 0049e29c ["CALL", null, ["callee:00c59240:8"]]
+ 0049e2ac ["INT_ADD", "register:40f0:8", ["const:49e2ac:8", "const:4:8"]]
+ 0049e2ac ["CALL", null, ["callee:00c59240:8"]]
- 0049e29c bytes 45eb1e94
+ 0049e2ac bytes e5eb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-966a03ed90452df05dbbf78f043c7baa"></a>

### [`0049ec64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md) → [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) FUN_0049ec74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) · 呼出先 8件 [`0049ee0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md) [`0049fc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 8件 [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049edac",
      "incomplete_value": false,
      "site": "0049edb0",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049ed9c",
      "incomplete_value": false,
      "site": "0049eda0",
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
            "const:bed:8"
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
      "definition_site": "0049edd0",
      "incomplete_value": false,
      "site": "0049edd4",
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
            "const:b72:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049edc0",
      "incomplete_value": false,
      "site": "0049edc4",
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
            "const:bfd:8"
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
      "definition_site": "0049edbc",
      "incomplete_value": true,
      "site": "0049edc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049edac",
      "incomplete_value": true,
      "site": "0049edb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049edb0",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049edbc",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049edbc",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049edb0",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049edbc",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049edbc",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049edb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md#insn-0049edb0) · [`0049edc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md#insn-0049edc0) · [`0049edd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md#insn-0049edd4)
- 新版 [`0049edc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049edc0) · [`0049edd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049edd0) · [`0049ede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md#insn-0049ede4)

~~~diff
- 0049edb0 ["INT_ADD", "register:40f0:8", ["const:49edb0:8", "const:4:8"]]
- 0049edb0 ["CALL", null, ["callee:00c59240:8"]]
+ 0049edc0 ["INT_ADD", "register:40f0:8", ["const:49edc0:8", "const:4:8"]]
+ 0049edc0 ["CALL", null, ["callee:00c59240:8"]]
- 0049edb0 bytes 80e81e94
+ 0049edc0 bytes 20e91e94
- 0049edc0 ["COPY", "tmp:0:8", ["const:bfd:8"]]
- 0049edc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0049edc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0049edc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0049edd0 ["COPY", "tmp:0:8", ["const:b72:8"]]
+ 0049edd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0049edd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0049edd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0049edc0 bytes 08f52f91
+ 0049edd0 bytes 08c92d91
- 0049edd4 ["INT_ADD", "register:40f0:8", ["const:49edd4:8", "const:4:8"]]
- 0049edd4 ["CALL", null, ["callee:00c59240:8"]]
+ 0049ede4 ["INT_ADD", "register:40f0:8", ["const:49ede4:8", "const:4:8"]]
+ 0049ede4 ["CALL", null, ["callee:00c59240:8"]]
- 0049edd4 bytes 77e81e94
+ 0049ede4 bytes 17e91e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b50403f33bda8357e48fbd64cf1511a3"></a>

### [`0049ee0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md) → [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) FUN_0049ee1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0049dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md) [`0049ec64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md) · 呼出先 2件 [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 2件 [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) · 呼出先 2件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.08% / 新版 95.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049eef8",
      "incomplete_value": false,
      "site": "0049ef00",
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
            "const:b62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049eee8",
      "incomplete_value": false,
      "site": "0049eef0",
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
            "const:bed:8"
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
      "definition_site": "0049ef08",
      "incomplete_value": true,
      "site": "0049ef0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049eef8",
      "incomplete_value": true,
      "site": "0049eefc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049ef00",
      "DATA",
      [
        "storage",
        "002a8bed",
        null,
        "string"
      ]
    ],
    [
      "0049ef08",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049ef08",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049ef00",
      "DATA",
      [
        "storage",
        "002a8b62",
        null,
        "string"
      ]
    ],
    [
      "0049ef08",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049ef08",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049eee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md#insn-0049eee0) · [`0049eeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md#insn-0049eeec) · [`0049eefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md#insn-0049eefc)
- 新版 [`0049eef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049eef0) · [`0049eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049eefc) · [`0049ef0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md#insn-0049ef0c)

~~~diff
- 0049eee0 ["INT_ADD", "register:40f0:8", ["const:49eee0:8", "const:4:8"]]
- 0049eee0 ["CALL", null, ["callee:00c59220:8"]]
+ 0049eef0 ["INT_ADD", "register:40f0:8", ["const:49eef0:8", "const:4:8"]]
+ 0049eef0 ["CALL", null, ["callee:00c59220:8"]]
- 0049eee0 bytes 2ce81e94
+ 0049eef0 bytes cce81e94
- 0049eeec ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049eefc ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049eeec bytes e13f00b0
+ 0049eefc bytes e13f00d0
- 0049eefc ["INT_ADD", "register:40f0:8", ["const:49eefc:8", "const:4:8"]]
- 0049eefc ["CALL", null, ["callee:00c59240:8"]]
+ 0049ef0c ["INT_ADD", "register:40f0:8", ["const:49ef0c:8", "const:4:8"]]
+ 0049ef0c ["CALL", null, ["callee:00c59240:8"]]
- 0049eefc bytes 2de81e94
+ 0049ef0c bytes cde81e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2139f1ffbe7b72bb74930c32d91fa23"></a>

### [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md) → [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) FUN_0049f760

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 66件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) [`005b0abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b0/005b0abc.md) [`005ddb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005dd/005ddb40.md) [`005e3230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e3/005e3230.md) [`005e78f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e7/005e78f4.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 65件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`005b0acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0acc.md) [`005ddb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dd/005ddb50.md) [`005e3240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e3/005e3240.md) [`005e7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e7904.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0049f76c",
      "incomplete_value": false,
      "site": "0049f770",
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
      "definition_site": "0049f75c",
      "incomplete_value": false,
      "site": "0049f760",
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
      "0049f76c",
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
      "0049f76c",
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

- 旧版 [`0049f760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md#insn-0049f760) · [`0049f758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md#insn-0049f758) · [`0049f75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md#insn-0049f75c)
- 新版 [`0049f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f770) · [`0049f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f768) · [`0049f76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md#insn-0049f76c)

~~~diff
- 0049f760 ["INT_ADD", "register:40f0:8", ["const:49f760:8", "const:4:8"]]
- 0049f760 ["CALL", null, ["callee:00442ca0:8"]]
+ 0049f770 ["INT_ADD", "register:40f0:8", ["const:49f770:8", "const:4:8"]]
+ 0049f770 ["CALL", null, ["callee:00442ca0:8"]]
- 0049f760 bytes 4c8dfe97
+ 0049f770 bytes 4c8dfe97
- 0049f758 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049f768 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049f758 bytes c0f0ffb0
+ 0049f768 bytes c0f0ff90
- 0049f75c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049f75c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f75c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f75c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049f76c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049f76c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f76c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f76c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f75c bytes 006c0191
+ 0049f76c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44aeb001f2da76787b0b5ba3f71f0577"></a>

### [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) → [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) FUN_0049f774

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`0049ce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md) [`0049d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d460.md) [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) [`0049e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md) [`0049e2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 5件 [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0049f780",
      "incomplete_value": false,
      "site": "0049f784",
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
      "definition_site": "0049f770",
      "incomplete_value": false,
      "site": "0049f774",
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
      "0049f780",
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
      "0049f780",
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

- 旧版 [`0049f774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md#insn-0049f774) · [`0049f76c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md#insn-0049f76c) · [`0049f770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md#insn-0049f770)
- 新版 [`0049f784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f784) · [`0049f77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f77c) · [`0049f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md#insn-0049f780)

~~~diff
- 0049f774 ["INT_ADD", "register:40f0:8", ["const:49f774:8", "const:4:8"]]
- 0049f774 ["CALL", null, ["callee:00442ca0:8"]]
+ 0049f784 ["INT_ADD", "register:40f0:8", ["const:49f784:8", "const:4:8"]]
+ 0049f784 ["CALL", null, ["callee:00442ca0:8"]]
- 0049f774 bytes 478dfe97
+ 0049f784 bytes 478dfe97
- 0049f76c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049f77c ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049f76c bytes c0f0ffb0
+ 0049f77c bytes c0f0ff90
- 0049f770 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049f770 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f770 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f770 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049f780 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049f780 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f780 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f780 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f770 bytes 006c0191
+ 0049f780 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86eda0c989ddd930ad678ad9a5c99991"></a>

### [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md) → [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md) FUN_0049f788

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`0049ce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md) [`0049d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d460.md) [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) [`0049e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e034.md) [`0049e2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 5件 [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e044.md) [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0049f794",
      "incomplete_value": false,
      "site": "0049f798",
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
      "definition_site": "0049f784",
      "incomplete_value": false,
      "site": "0049f788",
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
      "0049f794",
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
      "0049f794",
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

- 旧版 [`0049f788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md#insn-0049f788) · [`0049f780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md#insn-0049f780) · [`0049f784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md#insn-0049f784)
- 新版 [`0049f798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f798) · [`0049f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f790) · [`0049f794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md#insn-0049f794)

~~~diff
- 0049f788 ["INT_ADD", "register:40f0:8", ["const:49f788:8", "const:4:8"]]
- 0049f788 ["CALL", null, ["callee:00442ca0:8"]]
+ 0049f798 ["INT_ADD", "register:40f0:8", ["const:49f798:8", "const:4:8"]]
+ 0049f798 ["CALL", null, ["callee:00442ca0:8"]]
- 0049f788 bytes 428dfe97
+ 0049f798 bytes 428dfe97
- 0049f780 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049f790 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049f780 bytes c0f0ffb0
+ 0049f790 bytes c0f0ff90
- 0049f784 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049f784 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f784 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f784 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049f794 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049f794 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f794 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f794 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f784 bytes 006c0191
+ 0049f794 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd3679f454649036175e07930a543b3f"></a>

### [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) → [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) FUN_0049f79c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 77件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) [`0049dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md) [`0049f7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md) [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) [`004a2508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2508.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 77件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) [`004a2518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0049f7a8",
      "incomplete_value": false,
      "site": "0049f7ac",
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
      "definition_site": "0049f798",
      "incomplete_value": false,
      "site": "0049f79c",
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
      "0049f7a8",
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
      "0049f7a8",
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

- 旧版 [`0049f79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md#insn-0049f79c) · [`0049f794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md#insn-0049f794) · [`0049f798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md#insn-0049f798)
- 新版 [`0049f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7ac) · [`0049f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7a4) · [`0049f7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md#insn-0049f7a8)

~~~diff
- 0049f79c ["INT_ADD", "register:40f0:8", ["const:49f79c:8", "const:4:8"]]
- 0049f79c ["CALL", null, ["callee:0043bae8:8"]]
+ 0049f7ac ["INT_ADD", "register:40f0:8", ["const:49f7ac:8", "const:4:8"]]
+ 0049f7ac ["CALL", null, ["callee:0043bae8:8"]]
- 0049f79c bytes cf70fe97
+ 0049f7ac bytes cf70fe97
- 0049f794 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049f7a4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049f794 bytes c0f0ffb0
+ 0049f7a4 bytes c0f0ff90
- 0049f798 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049f798 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049f798 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049f798 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049f7a8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049f7a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f7a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049f7a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049f798 bytes 006c0191
+ 0049f7a8 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb50c5556d28e9cd7cbf52a0484ec147"></a>

### [`0049fc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc18.md) → [`0049fc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md) FUN_0049fc28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049fa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`0049fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "0049fc34",
      "incomplete_value": false,
      "site": "0049fc38",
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
      "definition_site": "0049fc24",
      "incomplete_value": false,
      "site": "0049fc28",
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
      "0049fc34",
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
      "0049fc34",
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

- 旧版 [`0049fc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc18.md#insn-0049fc28) · [`0049fc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc18.md#insn-0049fc20) · [`0049fc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc18.md#insn-0049fc24)
- 新版 [`0049fc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md#insn-0049fc38) · [`0049fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md#insn-0049fc30) · [`0049fc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md#insn-0049fc34)

~~~diff
- 0049fc28 ["INT_ADD", "register:40f0:8", ["const:49fc28:8", "const:4:8"]]
- 0049fc28 ["CALL", null, ["callee:0043bae8:8"]]
+ 0049fc38 ["INT_ADD", "register:40f0:8", ["const:49fc38:8", "const:4:8"]]
+ 0049fc38 ["CALL", null, ["callee:0043bae8:8"]]
- 0049fc28 bytes ac6ffe97
+ 0049fc38 bytes ac6ffe97
- 0049fc20 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049fc30 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049fc20 bytes c0f0ffb0
+ 0049fc30 bytes c0f0ff90
- 0049fc24 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049fc24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049fc34 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049fc34 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc34 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc34 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049fc24 bytes 006c0191
+ 0049fc34 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5a99db711d3befd1e5688633e1b572a"></a>

### [`0049fc2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc2c.md) → [`0049fc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc3c.md) FUN_0049fc3c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0049fc48",
      "incomplete_value": false,
      "site": "0049fc4c",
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
      "definition_site": "0049fc38",
      "incomplete_value": false,
      "site": "0049fc3c",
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
      "0049fc48",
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
      "0049fc48",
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

- 旧版 [`0049fc3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc2c.md#insn-0049fc3c) · [`0049fc34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc2c.md#insn-0049fc34) · [`0049fc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc2c.md#insn-0049fc38)
- 新版 [`0049fc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc3c.md#insn-0049fc4c) · [`0049fc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc3c.md#insn-0049fc44) · [`0049fc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc3c.md#insn-0049fc48)

~~~diff
- 0049fc3c ["INT_ADD", "register:40f0:8", ["const:49fc3c:8", "const:4:8"]]
- 0049fc3c ["CALL", null, ["callee:00442ca0:8"]]
+ 0049fc4c ["INT_ADD", "register:40f0:8", ["const:49fc4c:8", "const:4:8"]]
+ 0049fc4c ["CALL", null, ["callee:00442ca0:8"]]
- 0049fc3c bytes 158cfe97
+ 0049fc4c bytes 158cfe97
- 0049fc34 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049fc44 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049fc34 bytes c0f0ffb0
+ 0049fc44 bytes c0f0ff90
- 0049fc38 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049fc38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049fc48 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049fc48 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc48 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc48 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049fc38 bytes 006c0191
+ 0049fc48 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17688dc00584f8d611cbe6474d9223c4"></a>

### [`0049fc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md) → [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) FUN_0049fc50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) [`0049ce3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049ce3c.md) [`0049dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md) [`0049ec64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ec64.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 4件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) [`0049ce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049ce4c.md) [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) [`0049ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ec74.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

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
      "definition_site": "0049fc5c",
      "incomplete_value": false,
      "site": "0049fc60",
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
      "definition_site": "0049fc4c",
      "incomplete_value": false,
      "site": "0049fc50",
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
      "0049fc5c",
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
      "0049fc5c",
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

- 旧版 [`0049fc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md#insn-0049fc50) · [`0049fc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md#insn-0049fc48) · [`0049fc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md#insn-0049fc4c)
- 新版 [`0049fc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md#insn-0049fc60) · [`0049fc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md#insn-0049fc58) · [`0049fc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md#insn-0049fc5c)

~~~diff
- 0049fc50 ["INT_ADD", "register:40f0:8", ["const:49fc50:8", "const:4:8"]]
- 0049fc50 ["CALL", null, ["callee:00442ca0:8"]]
+ 0049fc60 ["INT_ADD", "register:40f0:8", ["const:49fc60:8", "const:4:8"]]
+ 0049fc60 ["CALL", null, ["callee:00442ca0:8"]]
- 0049fc50 bytes 108cfe97
+ 0049fc60 bytes 108cfe97
- 0049fc48 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 0049fc58 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 0049fc48 bytes c0f0ffb0
+ 0049fc58 bytes c0f0ff90
- 0049fc4c ["COPY", "tmp:0:8", ["const:5b:8"]]
- 0049fc4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0049fc4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0049fc5c ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 0049fc5c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc5c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0049fc5c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0049fc4c bytes 006c0191
+ 0049fc5c bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bf46661e4800d4e90dd981f87a98774"></a>

### [`0049fddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fddc.md) → [`0049fdec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fdec.md) FUN_0049fdec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) · 呼出先 2件 [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 2件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049fe48",
      "incomplete_value": false,
      "site": "0049fe50",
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
            "const:96d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049fe38",
      "incomplete_value": false,
      "site": "0049fe40",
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
            "const:9f8:8"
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
      "definition_site": "0049fe58",
      "incomplete_value": true,
      "site": "0049fe5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049fe48",
      "incomplete_value": true,
      "site": "0049fe4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049fe50",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "0049fe58",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049fe58",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049fe50",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "0049fe58",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049fe58",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049fe30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fddc.md#insn-0049fe30) · [`0049fe3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fddc.md#insn-0049fe3c) · [`0049fe4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fddc.md#insn-0049fe4c)
- 新版 [`0049fe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fdec.md#insn-0049fe40) · [`0049fe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fdec.md#insn-0049fe4c) · [`0049fe5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fdec.md#insn-0049fe5c)

~~~diff
- 0049fe30 ["INT_ADD", "register:40f0:8", ["const:49fe30:8", "const:4:8"]]
- 0049fe30 ["CALL", null, ["callee:00c59220:8"]]
+ 0049fe40 ["INT_ADD", "register:40f0:8", ["const:49fe40:8", "const:4:8"]]
+ 0049fe40 ["CALL", null, ["callee:00c59220:8"]]
- 0049fe30 bytes 58e41e94
+ 0049fe40 bytes f8e41e94
- 0049fe3c ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049fe4c ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049fe3c bytes e13f0090
+ 0049fe4c bytes e13f00b0
- 0049fe4c ["INT_ADD", "register:40f0:8", ["const:49fe4c:8", "const:4:8"]]
- 0049fe4c ["CALL", null, ["callee:00c59240:8"]]
+ 0049fe5c ["INT_ADD", "register:40f0:8", ["const:49fe5c:8", "const:4:8"]]
+ 0049fe5c ["CALL", null, ["callee:00c59240:8"]]
- 0049fe4c bytes 59e41e94
+ 0049fe5c bytes f9e41e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d06bbdf2d59545123c6638eaf134353"></a>

### [`0049fe50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fe50.md) → [`0049fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md) FUN_0049fe60

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) · 呼出先 5件 [`0049b728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b728.md) [`0049b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) · 呼出先 5件 [`0049b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b738.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.41% / 新版 92.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0049ff4c",
      "incomplete_value": false,
      "site": "0049ff54",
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
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049ff3c",
      "incomplete_value": false,
      "site": "0049ff44",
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
            "const:17c:8"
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
      "definition_site": "0049ff70",
      "incomplete_value": false,
      "site": "0049ff74",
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
            "const:61:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049ff60",
      "incomplete_value": false,
      "site": "0049ff64",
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
            "const:104:8"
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
      "definition_site": "0049ff5c",
      "incomplete_value": true,
      "site": "0049ff60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0049ff4c",
      "incomplete_value": true,
      "site": "0049ff50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "0049ff54",
      "DATA",
      [
        "storage",
        "002b817c",
        null,
        "string"
      ]
    ],
    [
      "0049ff5c",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "0049ff5c",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0049ff54",
      "DATA",
      [
        "storage",
        "002b80e8",
        null,
        "string"
      ]
    ],
    [
      "0049ff5c",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "0049ff5c",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0049ff34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fe50.md#insn-0049ff34) · [`0049ff40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fe50.md#insn-0049ff40) · [`0049ff50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fe50.md#insn-0049ff50)
- 新版 [`0049ff44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md#insn-0049ff44) · [`0049ff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md#insn-0049ff50) · [`0049ff60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fe60.md#insn-0049ff60)

~~~diff
- 0049ff34 ["INT_ADD", "register:40f0:8", ["const:49ff34:8", "const:4:8"]]
- 0049ff34 ["CALL", null, ["callee:00c59220:8"]]
+ 0049ff44 ["INT_ADD", "register:40f0:8", ["const:49ff44:8", "const:4:8"]]
+ 0049ff44 ["CALL", null, ["callee:00c59220:8"]]
- 0049ff34 bytes 17e41e94
+ 0049ff44 bytes b7e41e94
- 0049ff40 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 0049ff50 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 0049ff40 bytes e13f0090
+ 0049ff50 bytes e13f00b0
- 0049ff50 ["INT_ADD", "register:40f0:8", ["const:49ff50:8", "const:4:8"]]
- 0049ff50 ["CALL", null, ["callee:00c59240:8"]]
+ 0049ff60 ["INT_ADD", "register:40f0:8", ["const:49ff60:8", "const:4:8"]]
+ 0049ff60 ["CALL", null, ["callee:00c59240:8"]]
- 0049ff50 bytes 18e41e94
+ 0049ff60 bytes b8e41e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c8cf338cc1005a56160517ff7038842"></a>

### [`0049ffc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049ffc8.md) → [`0049ffd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md) FUN_0049ffd8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) · 呼出先 5件 [`0049b728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b728.md) [`0049b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) · 呼出先 5件 [`0049b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b738.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a00e4",
      "incomplete_value": false,
      "site": "004a00e8",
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
            "const:92d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a00d4",
      "incomplete_value": false,
      "site": "004a00d8",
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
            "const:9b8:8"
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
      "definition_site": "004a0104",
      "incomplete_value": true,
      "site": "004a0108",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a00f4",
      "incomplete_value": true,
      "site": "004a00f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "004a00e8",
      "DATA",
      [
        "storage",
        "002b39b8",
        null,
        "string"
      ]
    ],
    [
      "004a0104",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "004a0104",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a00e8",
      "DATA",
      [
        "storage",
        "002b392d",
        null,
        "string"
      ]
    ],
    [
      "004a0104",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "004a0104",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a00f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049ffc8.md#insn-004a00f8) · [`0049fff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049ffc8.md#insn-0049fff8) · [`004a0050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049ffc8.md#insn-004a0050)
- 新版 [`004a0108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md#insn-004a0108) · [`004a0008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md#insn-004a0008) · [`004a0060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049ffd8.md#insn-004a0060)

~~~diff
- 004a00f8 ["INT_ADD", "register:40f0:8", ["const:4a00f8:8", "const:4:8"]]
- 004a00f8 ["CALL", null, ["callee:00c59240:8"]]
+ 004a0108 ["INT_ADD", "register:40f0:8", ["const:4a0108:8", "const:4:8"]]
+ 004a0108 ["CALL", null, ["callee:00c59240:8"]]
- 004a00f8 bytes aee31e94
+ 004a0108 bytes 4ee41e94
- 0049fff8 ["INT_ADD", "register:40f0:8", ["const:49fff8:8", "const:4:8"]]
- 0049fff8 ["CALL", null, ["callee:0049b738:8"]]
+ 004a0008 ["INT_ADD", "register:40f0:8", ["const:4a0008:8", "const:4:8"]]
+ 004a0008 ["CALL", null, ["callee:0049b738:8"]]
- 0049fff8 bytes ccedff97
+ 004a0008 bytes ccedff97
- 004a0050 ["INT_ADD", "register:40f0:8", ["const:4a0050:8", "const:4:8"]]
- 004a0050 ["CALL", null, ["callee:0049b810:8"]]
+ 004a0060 ["INT_ADD", "register:40f0:8", ["const:4a0060:8", "const:4:8"]]
+ 004a0060 ["CALL", null, ["callee:0049b810:8"]]
- 004a0050 bytes ecedff97
+ 004a0060 bytes ecedff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23438f717c1d941e1c4bd8ee5dafc26d"></a>

### [`004a0130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0130.md) → [`004a0140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md) FUN_004a0140

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) · 呼出先 6件 [`0049b728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b728.md) [`0049b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b800.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) · 呼出先 6件 [`0049b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b738.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a01ac",
      "incomplete_value": true,
      "site": "004a01b4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:ac0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a019c",
      "incomplete_value": true,
      "site": "004a01a4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:830:8"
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
      "definition_site": "004a0284",
      "incomplete_value": true,
      "site": "004a0288",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a0274",
      "incomplete_value": true,
      "site": "004a0278",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "004a01ac",
      "READ",
      [
        "storage",
        "00ca4830",
        null,
        "pointer"
      ]
    ],
    [
      "004a01ac",
      "PARAM",
      [
        "storage",
        "002bc49e",
        null,
        "string"
      ]
    ],
    [
      "004a01bc",
      "READ",
      [
        "storage",
        "00ca4830",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004a01ac",
      "READ",
      [
        "storage",
        "00ca4ac0",
        null,
        "pointer"
      ]
    ],
    [
      "004a01ac",
      "PARAM",
      [
        "storage",
        "002bc3fb",
        null,
        "string"
      ]
    ],
    [
      "004a01bc",
      "READ",
      [
        "storage",
        "00ca4ac0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a01a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0130.md#insn-004a01a4) · [`004a0278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0130.md#insn-004a0278) · [`004a0164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0130.md#insn-004a0164)
- 新版 [`004a01b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md#insn-004a01b4) · [`004a0288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md#insn-004a0288) · [`004a0174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0140.md#insn-004a0174)

~~~diff
- 004a01a4 ["INT_ADD", "register:40f0:8", ["const:4a01a4:8", "const:4:8"]]
- 004a01a4 ["CALL", null, ["callee:00c59960:8"]]
+ 004a01b4 ["INT_ADD", "register:40f0:8", ["const:4a01b4:8", "const:4:8"]]
+ 004a01b4 ["CALL", null, ["callee:00c59960:8"]]
- 004a01a4 bytes 4be51e94
+ 004a01b4 bytes ebe51e94
- 004a0278 ["INT_ADD", "register:40f0:8", ["const:4a0278:8", "const:4:8"]]
- 004a0278 ["CALL", null, ["callee:00c59240:8"]]
+ 004a0288 ["INT_ADD", "register:40f0:8", ["const:4a0288:8", "const:4:8"]]
+ 004a0288 ["CALL", null, ["callee:00c59240:8"]]
- 004a0278 bytes 4ee31e94
+ 004a0288 bytes eee31e94
- 004a0164 ["INT_ADD", "register:40f0:8", ["const:4a0164:8", "const:4:8"]]
- 004a0164 ["CALL", null, ["callee:0049b738:8"]]
+ 004a0174 ["INT_ADD", "register:40f0:8", ["const:4a0174:8", "const:4:8"]]
+ 004a0174 ["CALL", null, ["callee:0049b738:8"]]
- 004a0164 bytes 71edff97
+ 004a0174 bytes 71edff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82d2274b3863a6e34181a126e5d6e674"></a>

### [`004a05d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a05d8.md) → [`004a05e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a05e8.md) FUN_004a05e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) · 呼出先 2件 [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 2件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.34% / 新版 94.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004a06a4",
      "incomplete_value": false,
      "site": "004a06ac",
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
            "const:96d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a0694",
      "incomplete_value": false,
      "site": "004a069c",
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
            "const:9f8:8"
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
      "definition_site": "004a06b4",
      "incomplete_value": true,
      "site": "004a06b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a06a4",
      "incomplete_value": true,
      "site": "004a06a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da8:8"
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
      "004a06ac",
      "DATA",
      [
        "storage",
        "002b29f8",
        null,
        "string"
      ]
    ],
    [
      "004a06b4",
      "READ",
      [
        "storage",
        "00c9bda8",
        null,
        "pointer"
      ]
    ],
    [
      "004a06b4",
      "PARAM",
      [
        "storage",
        "00c97ce0",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a06ac",
      "DATA",
      [
        "storage",
        "002b296d",
        null,
        "string"
      ]
    ],
    [
      "004a06b4",
      "READ",
      [
        "storage",
        "00c9c038",
        null,
        "pointer"
      ]
    ],
    [
      "004a06b4",
      "PARAM",
      [
        "storage",
        "00c97f70",
        "_ZTIPKc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a068c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a05d8.md#insn-004a068c) · [`004a0698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a05d8.md#insn-004a0698) · [`004a06a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a05d8.md#insn-004a06a8)
- 新版 [`004a069c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a05e8.md#insn-004a069c) · [`004a06a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a05e8.md#insn-004a06a8) · [`004a06b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a05e8.md#insn-004a06b8)

~~~diff
- 004a068c ["INT_ADD", "register:40f0:8", ["const:4a068c:8", "const:4:8"]]
- 004a068c ["CALL", null, ["callee:00c59220:8"]]
+ 004a069c ["INT_ADD", "register:40f0:8", ["const:4a069c:8", "const:4:8"]]
+ 004a069c ["CALL", null, ["callee:00c59220:8"]]
- 004a068c bytes 41e21e94
+ 004a069c bytes e1e21e94
- 004a0698 ["COPY", "register:4008:8", ["const:c9b000:8"]]
+ 004a06a8 ["COPY", "register:4008:8", ["const:c9c000:8"]]
- 004a0698 bytes c13f00f0
+ 004a06a8 bytes e13f0090
- 004a06a8 ["INT_ADD", "register:40f0:8", ["const:4a06a8:8", "const:4:8"]]
- 004a06a8 ["CALL", null, ["callee:00c59240:8"]]
+ 004a06b8 ["INT_ADD", "register:40f0:8", ["const:4a06b8:8", "const:4:8"]]
+ 004a06b8 ["CALL", null, ["callee:00c59240:8"]]
- 004a06a8 bytes 42e21e94
+ 004a06b8 bytes e2e21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04d7fd29cfa4b14775fe57dc88247746"></a>

### [`004a0848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0848.md) → [`004a0858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md) FUN_004a0858

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004a06c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a06c8.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 1件 [`004a06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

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
      "definition_site": "004a0864",
      "incomplete_value": false,
      "site": "004a0868",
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
      "definition_site": "004a0854",
      "incomplete_value": false,
      "site": "004a0858",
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
      "004a0864",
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
      "004a0864",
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

- 旧版 [`004a0858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0848.md#insn-004a0858) · [`004a0850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0848.md#insn-004a0850) · [`004a0854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0848.md#insn-004a0854)
- 新版 [`004a0868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md#insn-004a0868) · [`004a0860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md#insn-004a0860) · [`004a0864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md#insn-004a0864)

~~~diff
- 004a0858 ["INT_ADD", "register:40f0:8", ["const:4a0858:8", "const:4:8"]]
- 004a0858 ["CALL", null, ["callee:0043bae8:8"]]
+ 004a0868 ["INT_ADD", "register:40f0:8", ["const:4a0868:8", "const:4:8"]]
+ 004a0868 ["CALL", null, ["callee:0043bae8:8"]]
- 004a0858 bytes a06cfe97
+ 004a0868 bytes a06cfe97
- 004a0850 ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 004a0860 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 004a0850 bytes c0f0ff90
+ 004a0860 bytes a0f0fff0
- 004a0854 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 004a0854 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004a0854 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004a0854 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004a0864 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 004a0864 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004a0864 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004a0864 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004a0854 bytes 006c0191
+ 004a0864 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c243429ccab726f5c46d01e531b11af3"></a>

### [`004a08c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a08c8.md) → [`004a08d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a08d8.md) _ZNK5Botan7AES_1289encrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a09e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a09f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a0998",
      "incomplete_value": true,
      "site": "004a09a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a0988",
      "incomplete_value": true,
      "site": "004a0994",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a0994",
      "incomplete_value": false,
      "site": "004a09a4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a0984",
      "incomplete_value": false,
      "site": "004a0994",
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
      "004a0994",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a0998",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a0998",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a0994",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a0998",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a0998",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a0984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a08c8.md#insn-004a0984) · [`004a0994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a08c8.md#insn-004a0994) · [`004a093c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a08c8.md#insn-004a093c)
- 新版 [`004a0994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a08d8.md#insn-004a0994) · [`004a09a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a08d8.md#insn-004a09a4) · [`004a094c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a08d8.md#insn-004a094c)

~~~diff
- 004a0984 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a0994 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a0984 bytes 22924a10
+ 004a0994 bytes 22924a10
- 004a0994 ["INT_ADD", "register:40f0:8", ["const:4a0994:8", "const:4:8"]]
- 004a0994 ["CALL", null, ["callee:00c59240:8"]]
+ 004a09a4 ["INT_ADD", "register:40f0:8", ["const:4a09a4:8", "const:4:8"]]
+ 004a09a4 ["CALL", null, ["callee:00c59240:8"]]
- 004a0994 bytes 87e11e94
+ 004a09a4 bytes 27e21e94
- 004a093c ["INT_ADD", "register:40f0:8", ["const:4a093c:8", "const:4:8"]]
- 004a093c ["CALL", null, ["callee:00c59220:8"]]
+ 004a094c ["INT_ADD", "register:40f0:8", ["const:4a094c:8", "const:4:8"]]
+ 004a094c ["CALL", null, ["callee:00c59220:8"]]
- 004a093c bytes 95e11e94
+ 004a094c bytes 35e21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-158e9ce99d875fb832ad7eb2cb442762"></a>

### [`004a09e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md) → [`004a09f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md) FUN_004a09f8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`004a08c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a08c8.md) [`004a1ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ed0.md) [`004a21ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a21ec.md) · 呼出先 4件 [`00535c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535c9c.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 3件 [`004a08d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a08d8.md) [`004a1ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1ee0.md) [`004a21fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a21fc.md) · 呼出先 4件 [`00535cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535cac.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.55% / 新版 97.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004a0a38",
      "incomplete_value": true,
      "site": "004a0a38",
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
      "definition_site": "004a0a28",
      "incomplete_value": true,
      "site": "004a0a28",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a0f44",
      "incomplete_value": false,
      "site": "004a0f64",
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
            "const:586:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a0f34",
      "incomplete_value": false,
      "site": "004a0f54",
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
            "const:611:8"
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
      "definition_site": "004a0f54",
      "incomplete_value": false,
      "site": "004a0f64",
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
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a0f44",
      "incomplete_value": false,
      "site": "004a0f54",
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
      "004a0a30",
      "READ",
      [
        "storage",
        "00c9bdb8",
        null,
        "pointer"
      ]
    ],
    [
      "004a0a34",
      "READ",
      [
        "storage",
        "00ca62f8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004a0a40",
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
      "004a0a30",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004a0a34",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004a0a40",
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

- 旧版 [`004a0a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md#insn-004a0a20) · [`004a0a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md#insn-004a0a38) · [`004a0f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md#insn-004a0f44)
- 新版 [`004a0a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md#insn-004a0a30) · [`004a0a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md#insn-004a0a48) · [`004a0f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md#insn-004a0f54)

~~~diff
- 004a0a20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:db8:8"]]
- 004a0a20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a0a30 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:48:8"]]
+ 004a0a30 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004a0a20 bytes 08dd46f9
+ 004a0a30 bytes 082540f9
- 004a0a38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 004a0a38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a0a48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:50:8"]]
+ 004a0a48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004a0a38 bytes 08e146f9
+ 004a0a48 bytes 082940f9
- 004a0f44 ["COPY", "tmp:0:8", ["const:dfb:8"]]
- 004a0f44 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004a0f44 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004a0f44 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004a0f54 ["COPY", "tmp:0:8", ["const:d70:8"]]
+ 004a0f54 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004a0f54 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004a0f54 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004a0f44 bytes 42ec3791
+ 004a0f54 bytes 42c03591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2034cecb0249d50b877db9b815cfb57e"></a>

### [`004a0fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0fa8.md) → [`004a0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0fb8.md) _ZNK5Botan7AES_1289decrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a10c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a10d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a1078",
      "incomplete_value": true,
      "site": "004a1084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a1068",
      "incomplete_value": true,
      "site": "004a1074",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a1074",
      "incomplete_value": false,
      "site": "004a1084",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a1064",
      "incomplete_value": false,
      "site": "004a1074",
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
      "004a1074",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a1078",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a1078",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a1074",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a1078",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a1078",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a1064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0fa8.md#insn-004a1064) · [`004a1074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0fa8.md#insn-004a1074) · [`004a101c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0fa8.md#insn-004a101c)
- 新版 [`004a1074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0fb8.md#insn-004a1074) · [`004a1084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0fb8.md#insn-004a1084) · [`004a102c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0fb8.md#insn-004a102c)

~~~diff
- 004a1064 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a1074 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a1064 bytes 225b4a10
+ 004a1074 bytes 225b4a10
- 004a1074 ["INT_ADD", "register:40f0:8", ["const:4a1074:8", "const:4:8"]]
- 004a1074 ["CALL", null, ["callee:00c59240:8"]]
+ 004a1084 ["INT_ADD", "register:40f0:8", ["const:4a1084:8", "const:4:8"]]
+ 004a1084 ["CALL", null, ["callee:00c59240:8"]]
- 004a1074 bytes cfdf1e94
+ 004a1084 bytes 6fe01e94
- 004a101c ["INT_ADD", "register:40f0:8", ["const:4a101c:8", "const:4:8"]]
- 004a101c ["CALL", null, ["callee:00c59220:8"]]
+ 004a102c ["INT_ADD", "register:40f0:8", ["const:4a102c:8", "const:4:8"]]
+ 004a102c ["CALL", null, ["callee:00c59220:8"]]
- 004a101c bytes dddf1e94
+ 004a102c bytes 7de01e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c1c48849657c4acb50a8b79d88b2b02"></a>

### [`004a10c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md) → [`004a10d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md) FUN_004a10d8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`004a0fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0fa8.md) [`004a1ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ff0.md) [`004a230c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a230c.md) · 呼出先 4件 [`00535d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535d94.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c596f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596f0.md)
- 新版 呼出元 3件 [`004a0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0fb8.md) [`004a2000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2000.md) [`004a231c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a231c.md) · 呼出先 4件 [`00535da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535da4.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 97.57% / 新版 97.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004a1118",
      "incomplete_value": true,
      "site": "004a1118",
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
      "definition_site": "004a1108",
      "incomplete_value": true,
      "site": "004a1108",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a1630",
      "incomplete_value": false,
      "site": "004a1650",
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
            "const:232:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a1620",
      "incomplete_value": false,
      "site": "004a1640",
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
            "const:2bd:8"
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
      "definition_site": "004a1640",
      "incomplete_value": false,
      "site": "004a1650",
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
            "const:663:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a1630",
      "incomplete_value": false,
      "site": "004a1640",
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
            "const:77b:8"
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
      "004a1110",
      "READ",
      [
        "storage",
        "00c9bdb8",
        null,
        "pointer"
      ]
    ],
    [
      "004a1114",
      "READ",
      [
        "storage",
        "00ca62f8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004a1120",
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
      "004a1110",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004a1114",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004a1120",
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

- 旧版 [`004a1100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md#insn-004a1100) · [`004a1118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md#insn-004a1118) · [`004a1630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md#insn-004a1630)
- 新版 [`004a1110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md#insn-004a1110) · [`004a1128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md#insn-004a1128) · [`004a1640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md#insn-004a1640)

~~~diff
- 004a1100 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:db8:8"]]
- 004a1100 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a1110 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:48:8"]]
+ 004a1110 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004a1100 bytes 08dd46f9
+ 004a1110 bytes 082540f9
- 004a1118 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
- 004a1118 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a1128 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:50:8"]]
+ 004a1128 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004a1118 bytes 08e146f9
+ 004a1128 bytes 082940f9
- 004a1630 ["COPY", "tmp:0:8", ["const:77b:8"]]
- 004a1630 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 004a1630 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 004a1630 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 004a1640 ["COPY", "tmp:0:8", ["const:663:8"]]
+ 004a1640 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 004a1640 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 004a1640 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 004a1630 bytes 42ec1d91
+ 004a1640 bytes 428c1991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47d60b4aeb40076d61414ded7eb5b6ef"></a>

### [`004a16b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a16b4.md) → [`004a16c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16c4.md) FUN_004a16c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`004a1694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1694.md) [`004a2110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2110.md) [`004a242c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a242c.md) · 呼出先 15件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`004b8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8bb0.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00535d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535d94.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md)
- 新版 呼出元 3件 [`004a16a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16a4.md) [`004a2120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2120.md) [`004a243c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a243c.md) · 呼出先 15件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535da4.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.42% / 新版 98.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004a1ce4",
      "incomplete_value": true,
      "site": "004a1ce4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a0:8"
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
      "definition_site": "004a1cd4",
      "incomplete_value": true,
      "site": "004a1cd4",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a0:8"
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
    "ordinal": 20,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004a1d10",
      "incomplete_value": true,
      "site": "004a1d10",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a0:8"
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
      "definition_site": "004a1d00",
      "incomplete_value": true,
      "site": "004a1d00",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40a0:8"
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
    "ordinal": 22,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004a1d9c",
      "incomplete_value": true,
      "site": "004a1da8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004a1d8c",
      "incomplete_value": true,
      "site": "004a1d98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004a1a28",
      "READ",
      [
        "storage",
        "00ca6cc0",
        null,
        "undefined1"
      ]
    ],
    [
      "004a1a3c",
      "DATA",
      [
        "storage",
        "00ca68c0",
        null,
        "undefined4"
      ]
    ],
    [
      "004a1a40",
      "READ",
      [
        "storage",
        "00ca6cc0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004a1a28",
      "READ",
      [
        "storage",
        "00ca6f40",
        null,
        "undefined1"
      ]
    ],
    [
      "004a1a3c",
      "DATA",
      [
        "storage",
        "00ca6b40",
        null,
        "undefined4"
      ]
    ],
    [
      "004a1a40",
      "READ",
      [
        "storage",
        "00ca6f40",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a1cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a16b4.md#insn-004a1cc4) · [`004a1cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a16b4.md#insn-004a1cd4) · [`004a1cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a16b4.md#insn-004a1cf0)
- 新版 [`004a1cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16c4.md#insn-004a1cd4) · [`004a1ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16c4.md#insn-004a1ce4) · [`004a1d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16c4.md#insn-004a1d00)

~~~diff
- 004a1cc4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004a1cc4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a1cd4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004a1cd4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004a1cc4 bytes 89ee43f9
+ 004a1cd4 bytes 893645f9
- 004a1cd4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004a1cd4 ["INT_ADD", "register:40f0:8", ["const:4a1cd4:8", "const:4:8"]]
- 004a1cd4 ["CALLIND", null, ["register:0:8"]]
+ 004a1ce4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004a1ce4 ["INT_ADD", "register:40f0:8", ["const:4a1ce4:8", "const:4:8"]]
+ 004a1ce4 ["CALLIND", null, ["register:0:8"]]
- 004a1cd4 bytes 20013fd6
+ 004a1ce4 bytes 20013fd6
- 004a1cf0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:7d8:8"]]
- 004a1cf0 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a1d00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:a68:8"]]
+ 004a1d00 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004a1cf0 bytes 89ee43f9
+ 004a1d00 bytes 893645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53aae48968ac7a18e79d81cf70a56f5d"></a>

### [`004a1ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ed0.md) → [`004a1ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1ee0.md) _ZNK5Botan7AES_1929encrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a09e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a09f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a1fa0",
      "incomplete_value": true,
      "site": "004a1fac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a1f90",
      "incomplete_value": true,
      "site": "004a1f9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a1f9c",
      "incomplete_value": false,
      "site": "004a1fac",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a1f8c",
      "incomplete_value": false,
      "site": "004a1f9c",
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
      "004a1f9c",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a1fa0",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a1fa0",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a1f9c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a1fa0",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a1fa0",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a1f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ed0.md#insn-004a1f8c) · [`004a1f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ed0.md#insn-004a1f9c) · [`004a1f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ed0.md#insn-004a1f44)
- 新版 [`004a1f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1ee0.md#insn-004a1f9c) · [`004a1fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1ee0.md#insn-004a1fac) · [`004a1f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1ee0.md#insn-004a1f54)

~~~diff
- 004a1f8c ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a1f9c ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a1f8c bytes e2e14910
+ 004a1f9c bytes e2e14910
- 004a1f9c ["INT_ADD", "register:40f0:8", ["const:4a1f9c:8", "const:4:8"]]
- 004a1f9c ["CALL", null, ["callee:00c59240:8"]]
+ 004a1fac ["INT_ADD", "register:40f0:8", ["const:4a1fac:8", "const:4:8"]]
+ 004a1fac ["CALL", null, ["callee:00c59240:8"]]
- 004a1f9c bytes 05dc1e94
+ 004a1fac bytes a5dc1e94
- 004a1f44 ["INT_ADD", "register:40f0:8", ["const:4a1f44:8", "const:4:8"]]
- 004a1f44 ["CALL", null, ["callee:00c59220:8"]]
+ 004a1f54 ["INT_ADD", "register:40f0:8", ["const:4a1f54:8", "const:4:8"]]
+ 004a1f54 ["CALL", null, ["callee:00c59220:8"]]
- 004a1f44 bytes 13dc1e94
+ 004a1f54 bytes b3dc1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46b3b7cb46e8ec133043e90f5ffcf52e"></a>

### [`004a1ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ff0.md) → [`004a2000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2000.md) _ZNK5Botan7AES_1929decrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a10c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a10d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a20c0",
      "incomplete_value": true,
      "site": "004a20cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a20b0",
      "incomplete_value": true,
      "site": "004a20bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a20bc",
      "incomplete_value": false,
      "site": "004a20cc",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a20ac",
      "incomplete_value": false,
      "site": "004a20bc",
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
      "004a20bc",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a20c0",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a20c0",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a20bc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a20c0",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a20c0",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a20ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ff0.md#insn-004a20ac) · [`004a20bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ff0.md#insn-004a20bc) · [`004a2064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1ff0.md#insn-004a2064)
- 新版 [`004a20bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2000.md#insn-004a20bc) · [`004a20cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2000.md#insn-004a20cc) · [`004a2074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2000.md#insn-004a2074)

~~~diff
- 004a20ac ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a20bc ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a20ac bytes e2d84910
+ 004a20bc bytes e2d84910
- 004a20bc ["INT_ADD", "register:40f0:8", ["const:4a20bc:8", "const:4:8"]]
- 004a20bc ["CALL", null, ["callee:00c59240:8"]]
+ 004a20cc ["INT_ADD", "register:40f0:8", ["const:4a20cc:8", "const:4:8"]]
+ 004a20cc ["CALL", null, ["callee:00c59240:8"]]
- 004a20bc bytes bddb1e94
+ 004a20cc bytes 5ddc1e94
- 004a2064 ["INT_ADD", "register:40f0:8", ["const:4a2064:8", "const:4:8"]]
- 004a2064 ["CALL", null, ["callee:00c59220:8"]]
+ 004a2074 ["INT_ADD", "register:40f0:8", ["const:4a2074:8", "const:4:8"]]
+ 004a2074 ["CALL", null, ["callee:00c59220:8"]]
- 004a2064 bytes cbdb1e94
+ 004a2074 bytes 6bdc1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba21f8623933ecde54b0aececff07fc2"></a>

### [`004a21ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a21ec.md) → [`004a21fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a21fc.md) _ZNK5Botan7AES_2569encrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a09e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a09e8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a09f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a09f8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a22bc",
      "incomplete_value": true,
      "site": "004a22c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a22ac",
      "incomplete_value": true,
      "site": "004a22b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a22b8",
      "incomplete_value": false,
      "site": "004a22c8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a22a8",
      "incomplete_value": false,
      "site": "004a22b8",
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
      "004a22b8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a22bc",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a22bc",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a22b8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a22bc",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a22bc",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a22a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a21ec.md#insn-004a22a8) · [`004a22b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a21ec.md#insn-004a22b8) · [`004a2260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a21ec.md#insn-004a2260)
- 新版 [`004a22b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a21fc.md#insn-004a22b8) · [`004a22c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a21fc.md#insn-004a22c8) · [`004a2270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a21fc.md#insn-004a2270)

~~~diff
- 004a22a8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a22b8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a22a8 bytes 02c94910
+ 004a22b8 bytes 02c94910
- 004a22b8 ["INT_ADD", "register:40f0:8", ["const:4a22b8:8", "const:4:8"]]
- 004a22b8 ["CALL", null, ["callee:00c59240:8"]]
+ 004a22c8 ["INT_ADD", "register:40f0:8", ["const:4a22c8:8", "const:4:8"]]
+ 004a22c8 ["CALL", null, ["callee:00c59240:8"]]
- 004a22b8 bytes 3edb1e94
+ 004a22c8 bytes dedb1e94
- 004a2260 ["INT_ADD", "register:40f0:8", ["const:4a2260:8", "const:4:8"]]
- 004a2260 ["CALL", null, ["callee:00c59220:8"]]
+ 004a2270 ["INT_ADD", "register:40f0:8", ["const:4a2270:8", "const:4:8"]]
+ 004a2270 ["CALL", null, ["callee:00c59220:8"]]
- 004a2260 bytes 4cdb1e94
+ 004a2270 bytes ecdb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d956169ecb4c23f90ddc7ede8e2da71a"></a>

### [`004a230c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a230c.md) → [`004a231c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a231c.md) _ZNK5Botan7AES_2569decrypt_nEPKhPhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004a10c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a10c8.md) [`00535bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535bc8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a10d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a10d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.11% / 新版 98.11%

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
      "definition_site": "004a23dc",
      "incomplete_value": true,
      "site": "004a23e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004a23cc",
      "incomplete_value": true,
      "site": "004a23d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004a23d8",
      "incomplete_value": false,
      "site": "004a23e8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "old": {
      "definition_site": "004a23c8",
      "incomplete_value": false,
      "site": "004a23d8",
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
      "004a23d8",
      "PARAM",
      [
        "storage",
        "00535bc8",
        null,
        null
      ]
    ],
    [
      "004a23dc",
      "READ",
      [
        "storage",
        "00c9bdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004a23dc",
      "PARAM",
      [
        "storage",
        "00c6abf8",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004a23d8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004a23dc",
      "READ",
      [
        "storage",
        "00c9c040",
        null,
        "pointer"
      ]
    ],
    [
      "004a23dc",
      "PARAM",
      [
        "storage",
        "00c6ae88",
        "_ZTIN5Botan11Key_Not_SetE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a23c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a230c.md#insn-004a23c8) · [`004a23d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a230c.md#insn-004a23d8) · [`004a2380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a230c.md#insn-004a2380)
- 新版 [`004a23d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a231c.md#insn-004a23d8) · [`004a23e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a231c.md#insn-004a23e8) · [`004a2390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a231c.md#insn-004a2390)

~~~diff
- 004a23c8 ["COPY", "register:4010:8", ["const:535bc8:8"]]
+ 004a23d8 ["COPY", "register:4010:8", ["const:535bd8:8"]]
- 004a23c8 bytes 02c04910
+ 004a23d8 bytes 02c04910
- 004a23d8 ["INT_ADD", "register:40f0:8", ["const:4a23d8:8", "const:4:8"]]
- 004a23d8 ["CALL", null, ["callee:00c59240:8"]]
+ 004a23e8 ["INT_ADD", "register:40f0:8", ["const:4a23e8:8", "const:4:8"]]
+ 004a23e8 ["CALL", null, ["callee:00c59240:8"]]
- 004a23d8 bytes f6da1e94
+ 004a23e8 bytes 96db1e94
- 004a2380 ["INT_ADD", "register:40f0:8", ["const:4a2380:8", "const:4:8"]]
- 004a2380 ["CALL", null, ["callee:00c59220:8"]]
+ 004a2390 ["INT_ADD", "register:40f0:8", ["const:4a2390:8", "const:4:8"]]
+ 004a2390 ["CALL", null, ["callee:00c59220:8"]]
- 004a2380 bytes 04db1e94
+ 004a2390 bytes a4db1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ed794556271fe6da0c3cfc06654d80e"></a>

### [`004a2508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2508.md) → [`004a2518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md) _ZN5Botan19AlgorithmIdentifierC1ERKNS_3OIDERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a4e0.md) · 呼出先 4件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00535ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ecc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5a770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a770.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004a2560",
      "incomplete_value": true,
      "site": "004a2560",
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
      "definition_site": "004a2550",
      "incomplete_value": true,
      "site": "004a2550",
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
      "definition_site": "004a2560",
      "incomplete_value": true,
      "site": "004a2560",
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
      "definition_site": "004a2550",
      "incomplete_value": true,
      "site": "004a2550",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004a2540",
      "READ",
      [
        "storage",
        "00c9bdd8",
        null,
        "pointer"
      ]
    ],
    [
      "004a254c",
      "READ",
      [
        "storage",
        "00c9bde0",
        null,
        "pointer"
      ]
    ],
    [
      "004a2560",
      "DATA",
      [
        "storage",
        "00c67248",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "004a2540",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004a254c",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "004a2560",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004a2520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2508.md#insn-004a2520) · [`004a2524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2508.md#insn-004a2524) · [`004a2530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2508.md#insn-004a2530)
- 新版 [`004a2530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md#insn-004a2530) · [`004a2534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md#insn-004a2534) · [`004a2540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2518.md#insn-004a2540)

~~~diff
- 004a2520 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 004a2530 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 004a2520 bytes c83f00b0
+ 004a2530 bytes c83f00d0
- 004a2524 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 004a2534 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 004a2524 bytes c93f00b0
+ 004a2534 bytes c93f00d0
- 004a2530 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd8:8"]]
- 004a2530 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004a2540 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:68:8"]]
+ 004a2540 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004a2530 bytes 08ed46f9
+ 004a2540 bytes 083540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

