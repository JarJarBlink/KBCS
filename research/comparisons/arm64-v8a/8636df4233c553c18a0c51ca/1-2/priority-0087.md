# v16.0.3 → v16.0.4 · 最優先の変更候補 (87)

[一覧の目次](README.md)

<a id="compare-7d43f9dafa549d9db37ab2563d59d49f"></a>

### [`00c26130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26130.md) → [`00c263b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md) _ZNSt6__ndk16localeC1ERKS0_PKci

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c229b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c22/00c229b8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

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
      "definition_site": "00c264c8",
      "incomplete_value": false,
      "site": "00c264cc",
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
            "const:d4d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26244",
      "incomplete_value": false,
      "site": "00c26248",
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
            "const:e6c:8"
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
      "00c264c8",
      "PARAM",
      [
        "storage",
        "002b5e6c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c264c8",
      "PARAM",
      [
        "storage",
        "002b5d4d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26130.md#insn-00c26248) · [`00c26168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26130.md#insn-00c26168) · [`00c26178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26130.md#insn-00c26178)
- 新版 [`00c264cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c264cc) · [`00c263ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c263ec) · [`00c263fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c263fc)

~~~diff
- 00c26248 ["INT_ADD", "register:40f0:8", ["const:c26248:8", "const:4:8"]]
- 00c26248 ["CALL", null, ["callee:00c5f2e0:8"]]
+ 00c264cc ["INT_ADD", "register:40f0:8", ["const:c264cc:8", "const:4:8"]]
+ 00c264cc ["CALL", null, ["callee:00c5f2e0:8"]]
- 00c26248 bytes 82e30094
+ 00c264cc bytes 85e30094
- 00c26168 ["INT_ADD", "register:40f0:8", ["const:c26168:8", "const:4:8"]]
- 00c26168 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c263ec ["INT_ADD", "register:40f0:8", ["const:c263ec:8", "const:4:8"]]
+ 00c263ec ["CALL", null, ["callee:00c591c0:8"]]
- 00c26168 bytes 72cb0094
+ 00c263ec bytes 75cb0094
- 00c26178 ["INT_ADD", "register:40f0:8", ["const:c26178:8", "const:4:8"]]
- 00c26178 ["CALL", null, ["callee:00c59310:8"]]
+ 00c263fc ["INT_ADD", "register:40f0:8", ["const:c263fc:8", "const:4:8"]]
+ 00c263fc ["CALL", null, ["callee:00c59310:8"]]
- 00c26178 bytes c2cb0094
+ 00c263fc bytes c5cb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b9c8e5d3bcdfe4007193525a405b2b"></a>

### [`00c263a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c263a0.md) → [`00c26624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md) _ZNSt6__ndk16locale14__install_ctorERKS0_PNS0_5facetEl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c25964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c25/00c25964.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2667c",
      "incomplete_value": true,
      "site": "00c26684",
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
                "register:4098:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c263f8",
      "incomplete_value": true,
      "site": "00c26400",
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
                "register:4098:8"
              ],
              "INT_ADD"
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


#### 変更候補の命令位置

- 旧版 [`00c263cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c263a0.md#insn-00c263cc) · [`00c263e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c263a0.md#insn-00c263e0) · [`00c263f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c263a0.md#insn-00c263f4)
- 新版 [`00c26650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26650) · [`00c26664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26664) · [`00c26678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26678)

~~~diff
- 00c263cc ["INT_ADD", "register:40f0:8", ["const:c263cc:8", "const:4:8"]]
- 00c263cc ["CALL", null, ["callee:00c591c0:8"]]
+ 00c26650 ["INT_ADD", "register:40f0:8", ["const:c26650:8", "const:4:8"]]
+ 00c26650 ["CALL", null, ["callee:00c591c0:8"]]
- 00c263cc bytes d9ca0094
+ 00c26650 bytes dcca0094
- 00c263e0 ["INT_ADD", "register:40f0:8", ["const:c263e0:8", "const:4:8"]]
- 00c263e0 ["CALL", null, ["callee:00c25be8:8"]]
+ 00c26664 ["INT_ADD", "register:40f0:8", ["const:c26664:8", "const:4:8"]]
+ 00c26664 ["CALL", null, ["callee:00c25be8:8"]]
- 00c263e0 bytes 61fdff97
+ 00c26664 bytes 61fdff97
- 00c263f4 ["COPY", "tmp:0:8", ["const:d68:8"]]
- 00c263f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c263f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c263f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c26678 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00c26678 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c26678 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c26678 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c263f4 bytes 08a13591
+ 00c26678 bytes 08a13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3aa8a09e7618a217a4d8380fb3f8570"></a>

### [`00c26438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26438.md) → [`00c266bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md) _ZNSt6__ndk16locale6globalERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c26758",
      "incomplete_value": true,
      "site": "00c26758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c264d4",
      "incomplete_value": true,
      "site": "00c264d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:eb0:8"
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
      "definition_site": "00c26728",
      "incomplete_value": true,
      "site": "00c2672c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40b8:8"
              ]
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
      "definition_site": "00c264a4",
      "incomplete_value": true,
      "site": "00c264a8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40b8:8"
              ]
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
      "definition_site": "00c266f4",
      "incomplete_value": false,
      "site": "00c266fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26470",
      "incomplete_value": false,
      "site": "00c26478",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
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
      "00c266e4",
      "READ",
      [
        "storage",
        "01128eb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c266f4",
      "PARAM",
      [
        "storage",
        "01128eb0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c26724",
      "READ",
      [
        "storage",
        "01128eb0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c266e4",
      "READ",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ],
    [
      "00c266f4",
      "PARAM",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ],
    [
      "00c26724",
      "READ",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26438.md#insn-00c26478) · [`00c264d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26438.md#insn-00c264d4) · [`00c265cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26438.md#insn-00c265cc)
- 新版 [`00c266fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c266fc) · [`00c26758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c26758) · [`00c26850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c26850)

~~~diff
- 00c26478 ["INT_ADD", "register:40f0:8", ["const:c26478:8", "const:4:8"]]
- 00c26478 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c266fc ["INT_ADD", "register:40f0:8", ["const:c266fc:8", "const:4:8"]]
+ 00c266fc ["CALL", null, ["callee:00c5bb00:8"]]
- 00c26478 bytes fed40094
+ 00c266fc bytes 01d50094
- 00c264d4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:eb0:8"]]
- 00c264d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c26758 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:130:8"]]
+ 00c26758 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c264d4 bytes c85a07f9
+ 00c26758 bytes c89a00f9
- 00c265cc ["INT_ADD", "register:40f0:8", ["const:c265cc:8", "const:4:8"]]
- 00c265cc ["CALL", null, ["callee:00c59180:8"]]
+ 00c26850 ["INT_ADD", "register:40f0:8", ["const:c26850:8", "const:4:8"]]
+ 00c26850 ["CALL", null, ["callee:00c59180:8"]]
- 00c265cc bytes 49ca0094
+ 00c26850 bytes 4cca0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c10a76feef9d176ba8ead33e9734af80"></a>

### [`00c268ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268ec.md) → [`00c26b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md) _ZNSt6__ndk114collate_bynameIcEC1EPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26b9c",
      "incomplete_value": true,
      "site": "00c26b9c",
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
      "definition_site": "00c26918",
      "incomplete_value": true,
      "site": "00c26918",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c26bd8",
      "incomplete_value": false,
      "site": "00c26be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:ab3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26954",
      "incomplete_value": false,
      "site": "00c26964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:b3e:8"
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
      "00c26b90",
      "READ",
      [
        "storage",
        "00c9ce58",
        null,
        "pointer"
      ]
    ],
    [
      "00c26b9c",
      "DATA",
      [
        "storage",
        "00c94788",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c26bd8",
      "PARAM",
      [
        "storage",
        "002aab3e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c26b90",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c26b9c",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c26bd8",
      "PARAM",
      [
        "storage",
        "002aaab3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268ec.md#insn-00c26964) · [`00c26900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268ec.md#insn-00c26900) · [`00c2690c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268ec.md#insn-00c2690c)
- 新版 [`00c26be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26be8) · [`00c26b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26b84) · [`00c26b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26b90)

~~~diff
- 00c26964 ["INT_ADD", "register:40f0:8", ["const:c26964:8", "const:4:8"]]
- 00c26964 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c26be8 ["INT_ADD", "register:40f0:8", ["const:c26be8:8", "const:4:8"]]
+ 00c26be8 ["CALL", null, ["callee:00c26c48:8"]]
- 00c26964 bytes 18000094
+ 00c26be8 bytes 18000094
- 00c26900 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c26b84 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c26900 bytes a80300d0
+ 00c26b84 bytes a80300f0
- 00c2690c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e58:8"]]
- 00c2690c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26b90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
+ 00c26b90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2690c bytes 082d47f9
+ 00c26b90 bytes 087540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9817c6397d4c8a2d0a68bcedac2ee77e"></a>

### [`00c26a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26a28.md) → [`00c26cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md) _ZNSt6__ndk114collate_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8c0.md) · 呼出先 6件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c5fb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb50.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26cd8",
      "incomplete_value": true,
      "site": "00c26cd8",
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
      "definition_site": "00c26a54",
      "incomplete_value": true,
      "site": "00c26a54",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c26d18",
      "incomplete_value": false,
      "site": "00c26d28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:ab3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26a94",
      "incomplete_value": false,
      "site": "00c26aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:b3e:8"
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
      "00c26ccc",
      "READ",
      [
        "storage",
        "00c9ce58",
        null,
        "pointer"
      ]
    ],
    [
      "00c26cd8",
      "DATA",
      [
        "storage",
        "00c94788",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c26d18",
      "PARAM",
      [
        "storage",
        "002aab3e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c26ccc",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c26cd8",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c26d18",
      "PARAM",
      [
        "storage",
        "002aaab3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26a28.md#insn-00c26aa4) · [`00c26a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26a28.md#insn-00c26a3c) · [`00c26a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26a28.md#insn-00c26a48)
- 新版 [`00c26d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26d28) · [`00c26cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26cc0) · [`00c26ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26ccc)

~~~diff
- 00c26aa4 ["INT_ADD", "register:40f0:8", ["const:c26aa4:8", "const:4:8"]]
- 00c26aa4 ["CALL", null, ["callee:00c593e0:8"]]
+ 00c26d28 ["INT_ADD", "register:40f0:8", ["const:c26d28:8", "const:4:8"]]
+ 00c26d28 ["CALL", null, ["callee:00c593e0:8"]]
- 00c26aa4 bytes abc90094
+ 00c26d28 bytes aec90094
- 00c26a3c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c26cc0 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c26a3c bytes a80300d0
+ 00c26cc0 bytes a80300f0
- 00c26a48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e58:8"]]
- 00c26a48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26ccc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
+ 00c26ccc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c26a48 bytes 082d47f9
+ 00c26ccc bytes 087540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84cd76086f194f0136e916371b380080"></a>

### [`00c26aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26aec.md) → [`00c26d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md) _ZNSt6__ndk114collate_bynameIcED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9c0.md) · 呼出先 2件 [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md)
- 新版 呼出元 1件 [`00c5fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc50.md) · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26d90",
      "incomplete_value": true,
      "site": "00c26d94",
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
      "definition_site": "00c26b0c",
      "incomplete_value": true,
      "site": "00c26b10",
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
      "00c26d88",
      "READ",
      [
        "storage",
        "00c9ce58",
        null,
        "pointer"
      ]
    ],
    [
      "00c26d94",
      "DATA",
      [
        "storage",
        "00c94788",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00c26d88",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c26d94",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26aec.md#insn-00c26afc) · [`00c26b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26aec.md#insn-00c26b04) · [`00c26b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26aec.md#insn-00c26b14)
- 新版 [`00c26d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d80) · [`00c26d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d88) · [`00c26d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d98)

~~~diff
- 00c26afc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c26d80 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c26afc bytes a80300d0
+ 00c26d80 bytes a80300f0
- 00c26b04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e58:8"]]
- 00c26b04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26d88 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
+ 00c26d88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c26b04 bytes 082d47f9
+ 00c26d88 bytes 087540f9
- 00c26b14 ["INT_ADD", "register:40f0:8", ["const:c26b14:8", "const:4:8"]]
- 00c26b14 ["CALL", null, ["callee:00c5e500:8"]]
+ 00c26d98 ["INT_ADD", "register:40f0:8", ["const:c26d98:8", "const:4:8"]]
+ 00c26d98 ["CALL", null, ["callee:00c5e500:8"]]
- 00c26b14 bytes d7dd0094
+ 00c26d98 bytes dadd0094
~~~


<a id="compare-763064ae39bd3962e5fd55462d787929"></a>

### [`00c27008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27008.md) → [`00c2728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md) _ZNSt6__ndk114collate_bynameIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8d0.md) · 呼出先 6件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c5fb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb60.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c272b8",
      "incomplete_value": true,
      "site": "00c272b8",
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
      "definition_site": "00c27034",
      "incomplete_value": true,
      "site": "00c27034",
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
      "00c272ac",
      "READ",
      [
        "storage",
        "00c9ce60",
        null,
        "pointer"
      ]
    ],
    [
      "00c272b8",
      "DATA",
      [
        "storage",
        "00c947c8",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00c272ac",
      "READ",
      [
        "storage",
        "00c9d0f0",
        null,
        "pointer"
      ]
    ],
    [
      "00c272b8",
      "DATA",
      [
        "storage",
        "00c94a58",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2701c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27008.md#insn-00c2701c) · [`00c27028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27008.md#insn-00c27028) · [`00c27050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27008.md#insn-00c27050)
- 新版 [`00c272a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c272a0) · [`00c272ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c272ac) · [`00c272d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c272d4)

~~~diff
- 00c2701c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c272a0 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c2701c bytes a80300b0
+ 00c272a0 bytes a80300d0
- 00c27028 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
- 00c27028 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c272ac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f0:8"]]
+ 00c272ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c27028 bytes 083147f9
+ 00c272ac bytes 087940f9
- 00c27050 ["INT_ADD", "register:40f0:8", ["const:c27050:8", "const:4:8"]]
- 00c27050 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c272d4 ["INT_ADD", "register:40f0:8", ["const:c272d4:8", "const:4:8"]]
+ 00c272d4 ["CALL", null, ["callee:00c5e550:8"]]
- 00c27050 bytes 9cdc0094
+ 00c272d4 bytes 9fdc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de31c6165b6eb623f2b5da5ff3593adf"></a>

### [`00c270cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c270cc.md) → [`00c27350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md) _ZNSt6__ndk114collate_bynameIwED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9f0.md) · 呼出先 2件 [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md)
- 新版 呼出元 1件 [`00c5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc80.md) · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27370",
      "incomplete_value": true,
      "site": "00c27374",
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
      "definition_site": "00c270ec",
      "incomplete_value": true,
      "site": "00c270f0",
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
      "00c27368",
      "READ",
      [
        "storage",
        "00c9ce60",
        null,
        "pointer"
      ]
    ],
    [
      "00c27374",
      "DATA",
      [
        "storage",
        "00c947c8",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00c27368",
      "READ",
      [
        "storage",
        "00c9d0f0",
        null,
        "pointer"
      ]
    ],
    [
      "00c27374",
      "DATA",
      [
        "storage",
        "00c94a58",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c270dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c270cc.md#insn-00c270dc) · [`00c270e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c270cc.md#insn-00c270e4) · [`00c270f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c270cc.md#insn-00c270f4)
- 新版 [`00c27360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27360) · [`00c27368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27368) · [`00c27378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27378)

~~~diff
- 00c270dc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c27360 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c270dc bytes a80300b0
+ 00c27360 bytes a80300d0
- 00c270e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
- 00c270e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27368 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f0:8"]]
+ 00c27368 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c270e4 bytes 083147f9
+ 00c27368 bytes 087940f9
- 00c270f4 ["INT_ADD", "register:40f0:8", ["const:c270f4:8", "const:4:8"]]
- 00c270f4 ["CALL", null, ["callee:00c5e500:8"]]
+ 00c27378 ["INT_ADD", "register:40f0:8", ["const:c27378:8", "const:4:8"]]
+ 00c27378 ["CALL", null, ["callee:00c5e500:8"]]
- 00c270f4 bytes 5fdc0094
+ 00c27378 bytes 62dc0094
~~~


<a id="compare-edf637bd001985f160b05ea8003599da"></a>

### [`00c276cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c276cc.md) → [`00c27950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md) _ZNKSt6__ndk15ctypeIwE10do_toupperEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5fa30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 81.08% / 新版 81.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c279d0",
      "incomplete_value": true,
      "site": "00c279d0",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2774c",
      "incomplete_value": true,
      "site": "00c2774c",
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
            "const:d58:8"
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
      "definition_site": "00c279b0",
      "incomplete_value": false,
      "site": "00c279b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2772c",
      "incomplete_value": false,
      "site": "00c27730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c279c0",
      "incomplete_value": false,
      "site": "00c279cc",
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
      "definition_site": "00c2773c",
      "incomplete_value": false,
      "site": "00c27748",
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
      "00c27978",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27980",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c279b0",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c27978",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27980",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c279b0",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c276cc.md#insn-00c27730) · [`00c27748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c276cc.md#insn-00c27748) · [`00c2774c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c276cc.md#insn-00c2774c)
- 新版 [`00c279b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279b4) · [`00c279cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279cc) · [`00c279d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279d0)

~~~diff
- 00c27730 ["INT_ADD", "register:40f0:8", ["const:c27730:8", "const:4:8"]]
- 00c27730 ["CALL", null, ["callee:00c59180:8"]]
+ 00c279b4 ["INT_ADD", "register:40f0:8", ["const:c279b4:8", "const:4:8"]]
+ 00c279b4 ["CALL", null, ["callee:00c59180:8"]]
- 00c27730 bytes f0c50094
+ 00c279b4 bytes f3c50094
- 00c27748 ["INT_ADD", "register:40f0:8", ["const:c27748:8", "const:4:8"]]
- 00c27748 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c279cc ["INT_ADD", "register:40f0:8", ["const:c279cc:8", "const:4:8"]]
+ 00c279cc ["CALL", null, ["callee:00c5e550:8"]]
- 00c27748 bytes deda0094
+ 00c279cc bytes e1da0094
- 00c2774c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d58:8"]]
- 00c2774c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c279d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
+ 00c279d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c2774c bytes 80ae06f9
+ 00c279d0 bytes 80ee07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e7f3decd4179edcabc3031bf2ce3cc1"></a>

### [`00c27778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27778.md) → [`00c279fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md) _ZNKSt6__ndk15ctypeIwE10do_toupperEPwPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c27a88",
      "incomplete_value": true,
      "site": "00c27a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27804",
      "incomplete_value": true,
      "site": "00c27804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "00c27a60",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27a68",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27a74",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c27a60",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27a68",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27a74",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27778.md#insn-00c27804) · [`00c277a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27778.md#insn-00c277a4) · [`00c277e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27778.md#insn-00c277e8)
- 新版 [`00c27a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a88) · [`00c27a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a28) · [`00c27a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a6c)

~~~diff
- 00c27804 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:d58:8"]]
- 00c27804 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c27a88 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
+ 00c27a88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27804 bytes c0ae06f9
+ 00c27a88 bytes c0ee07f9
- 00c277a4 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c277a4 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c277a4 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c277a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c27a28 ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c27a28 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c27a28 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c27a28 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c277a4 bytes b5823591
+ 00c27a28 bytes b5823f91
- 00c277e8 ["INT_ADD", "register:40f0:8", ["const:c277e8:8", "const:4:8"]]
- 00c277e8 ["CALL", null, ["callee:00c59180:8"]]
+ 00c27a6c ["INT_ADD", "register:40f0:8", ["const:c27a6c:8", "const:4:8"]]
+ 00c27a6c ["CALL", null, ["callee:00c59180:8"]]
- 00c277e8 bytes c2c50094
+ 00c27a6c bytes c5c50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8275ec9426bb94b460bd2e491d78bd05"></a>

### [`00c2784c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2784c.md) → [`00c27ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md) _ZNKSt6__ndk15ctypeIwE10do_tolowerEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c27b48",
      "incomplete_value": false,
      "site": "00c27b48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c278c4",
      "incomplete_value": false,
      "site": "00c278c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "definition_site": "00c27b24",
      "incomplete_value": false,
      "site": "00c27b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c278a0",
      "incomplete_value": false,
      "site": "00c278a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c27b34",
      "incomplete_value": false,
      "site": "00c27b40",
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
      "definition_site": "00c278b0",
      "incomplete_value": false,
      "site": "00c278bc",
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
      "00c27af4",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27b24",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27b34",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c27af4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27b24",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27b34",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c278a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2784c.md#insn-00c278a4) · [`00c278bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2784c.md#insn-00c278bc) · [`00c278c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2784c.md#insn-00c278c4)
- 新版 [`00c27b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b28) · [`00c27b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b40) · [`00c27b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b48)

~~~diff
- 00c278a4 ["INT_ADD", "register:40f0:8", ["const:c278a4:8", "const:4:8"]]
- 00c278a4 ["CALL", null, ["callee:00c59180:8"]]
+ 00c27b28 ["INT_ADD", "register:40f0:8", ["const:c27b28:8", "const:4:8"]]
+ 00c27b28 ["CALL", null, ["callee:00c59180:8"]]
- 00c278a4 bytes 93c50094
+ 00c27b28 bytes 96c50094
- 00c278bc ["INT_ADD", "register:40f0:8", ["const:c278bc:8", "const:4:8"]]
- 00c278bc ["CALL", null, ["callee:00c5e550:8"]]
+ 00c27b40 ["INT_ADD", "register:40f0:8", ["const:c27b40:8", "const:4:8"]]
+ 00c27b40 ["CALL", null, ["callee:00c5e550:8"]]
- 00c278bc bytes 81da0094
+ 00c27b40 bytes 84da0094
- 00c278c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d58:8"]]
- 00c278c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c27b48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
+ 00c27b48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c278c4 bytes 00ad06f9
+ 00c27b48 bytes 00ed07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ee1629350970b6179302aaa273da72b"></a>

### [`00c278f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c278f0.md) → [`00c27b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md) _ZNKSt6__ndk15ctypeIwE10do_tolowerEPwPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c27c00",
      "incomplete_value": true,
      "site": "00c27c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2797c",
      "incomplete_value": true,
      "site": "00c2797c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "00c27bd8",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27be0",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27bec",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c27bd8",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27be0",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c27bec",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2797c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c278f0.md#insn-00c2797c) · [`00c2791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c278f0.md#insn-00c2791c) · [`00c27960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c278f0.md#insn-00c27960)
- 新版 [`00c27c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27c00) · [`00c27ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27ba0) · [`00c27be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27be4)

~~~diff
- 00c2797c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:d58:8"]]
- 00c2797c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c27c00 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
+ 00c27c00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c2797c bytes c0ae06f9
+ 00c27c00 bytes c0ee07f9
- 00c2791c ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c2791c ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c2791c ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c2791c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c27ba0 ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c27ba0 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c27ba0 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c27ba0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c2791c bytes b5823591
+ 00c27ba0 bytes b5823f91
- 00c27960 ["INT_ADD", "register:40f0:8", ["const:c27960:8", "const:4:8"]]
- 00c27960 ["CALL", null, ["callee:00c59180:8"]]
+ 00c27be4 ["INT_ADD", "register:40f0:8", ["const:c27be4:8", "const:4:8"]]
+ 00c27be4 ["CALL", null, ["callee:00c59180:8"]]
- 00c27960 bytes 64c50094
+ 00c27be4 bytes 67c50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cc7314ab7033e2e65a2625ff321def0"></a>

### [`00c27c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27c98.md) → [`00c27f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md) _ZNSt6__ndk15ctypeIcEC1EPKmbm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f880.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5fb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb10.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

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
      "definition_site": "00c27f34",
      "incomplete_value": true,
      "site": "00c27f38",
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
      "definition_site": "00c27cb0",
      "incomplete_value": true,
      "site": "00c27cb4",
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
      "00c27f28",
      "READ",
      [
        "storage",
        "00c9ce68",
        null,
        "pointer"
      ]
    ],
    [
      "00c27f38",
      "DATA",
      [
        "storage",
        "00c94808",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c27f28",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ],
    [
      "00c27f38",
      "DATA",
      [
        "storage",
        "00c94a98",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27c98.md#insn-00c27c9c) · [`00c27ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27c98.md#insn-00c27ca4)
- 新版 [`00c27f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md#insn-00c27f20) · [`00c27f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md#insn-00c27f28)

~~~diff
- 00c27c9c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c27f20 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c27c9c bytes a80300b0
+ 00c27f20 bytes a80300d0
- 00c27ca4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e68:8"]]
- 00c27ca4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27f28 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f8:8"]]
+ 00c27f28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c27ca4 bytes 083547f9
+ 00c27f28 bytes 087d40f9
~~~


<a id="compare-782b157fd5ccad24e5ce6245f920a7f8"></a>

### [`00c27d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d50.md) → [`00c27fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md) _ZNKSt6__ndk15ctypeIcE10do_toupperEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2804c",
      "incomplete_value": false,
      "site": "00c2804c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27dc8",
      "incomplete_value": false,
      "site": "00c27dc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "definition_site": "00c28028",
      "incomplete_value": false,
      "site": "00c2802c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27da4",
      "incomplete_value": false,
      "site": "00c27da8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c28038",
      "incomplete_value": false,
      "site": "00c28044",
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
      "definition_site": "00c27db4",
      "incomplete_value": false,
      "site": "00c27dc0",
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
      "00c27ff4",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28028",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28038",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c27ff4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28028",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28038",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d50.md#insn-00c27da8) · [`00c27dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d50.md#insn-00c27dc0) · [`00c27dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d50.md#insn-00c27dc8)
- 新版 [`00c2802c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c2802c) · [`00c28044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c28044) · [`00c2804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c2804c)

~~~diff
- 00c27da8 ["INT_ADD", "register:40f0:8", ["const:c27da8:8", "const:4:8"]]
- 00c27da8 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2802c ["INT_ADD", "register:40f0:8", ["const:c2802c:8", "const:4:8"]]
+ 00c2802c ["CALL", null, ["callee:00c59180:8"]]
- 00c27da8 bytes 52c40094
+ 00c2802c bytes 55c40094
- 00c27dc0 ["INT_ADD", "register:40f0:8", ["const:c27dc0:8", "const:4:8"]]
- 00c27dc0 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c28044 ["INT_ADD", "register:40f0:8", ["const:c28044:8", "const:4:8"]]
+ 00c28044 ["CALL", null, ["callee:00c5e550:8"]]
- 00c27dc0 bytes 40d90094
+ 00c28044 bytes 43d90094
- 00c27dc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d58:8"]]
- 00c27dc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2804c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
+ 00c2804c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27dc8 bytes 00ad06f9
+ 00c2804c bytes 00ed07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bde6736764d5a1514e976df8cd15ce87"></a>

### [`00c27df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27df4.md) → [`00c28078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md) _ZNKSt6__ndk15ctypeIcE10do_toupperEPcPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c28104",
      "incomplete_value": true,
      "site": "00c28104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27e80",
      "incomplete_value": true,
      "site": "00c27e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "00c280dc",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c280e4",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c280f0",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c280dc",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c280e4",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c280f0",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27df4.md#insn-00c27e80) · [`00c27e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27df4.md#insn-00c27e20) · [`00c27e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27df4.md#insn-00c27e64)
- 新版 [`00c28104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c28104) · [`00c280a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c280a4) · [`00c280e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c280e8)

~~~diff
- 00c27e80 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:d58:8"]]
- 00c27e80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c28104 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
+ 00c28104 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27e80 bytes c0ae06f9
+ 00c28104 bytes c0ee07f9
- 00c27e20 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c27e20 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27e20 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27e20 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c280a4 ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c280a4 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c280a4 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c280a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c27e20 bytes b5823591
+ 00c280a4 bytes b5823f91
- 00c27e64 ["INT_ADD", "register:40f0:8", ["const:c27e64:8", "const:4:8"]]
- 00c27e64 ["CALL", null, ["callee:00c59180:8"]]
+ 00c280e8 ["INT_ADD", "register:40f0:8", ["const:c280e8:8", "const:4:8"]]
+ 00c280e8 ["CALL", null, ["callee:00c59180:8"]]
- 00c27e64 bytes 23c40094
+ 00c280e8 bytes 26c40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da5c73f242e4e232fd6a0b98900cd7eb"></a>

### [`00c27ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27ec8.md) → [`00c2814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md) _ZNKSt6__ndk15ctypeIcE10do_tolowerEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c281c4",
      "incomplete_value": false,
      "site": "00c281c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27f40",
      "incomplete_value": false,
      "site": "00c27f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "definition_site": "00c281a0",
      "incomplete_value": false,
      "site": "00c281a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27f1c",
      "incomplete_value": false,
      "site": "00c27f20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c281b0",
      "incomplete_value": true,
      "site": "00c281bc",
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
            "const:16c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27f2c",
      "incomplete_value": true,
      "site": "00c27f38",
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
            "const:28b:8"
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
      "00c2816c",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c281a0",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c281b0",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2816c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c281a0",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c281b0",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27ec8.md#insn-00c27f20) · [`00c27f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27ec8.md#insn-00c27f38) · [`00c27f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27ec8.md#insn-00c27f40)
- 新版 [`00c281a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281a4) · [`00c281bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281bc) · [`00c281c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281c4)

~~~diff
- 00c27f20 ["INT_ADD", "register:40f0:8", ["const:c27f20:8", "const:4:8"]]
- 00c27f20 ["CALL", null, ["callee:00c59180:8"]]
+ 00c281a4 ["INT_ADD", "register:40f0:8", ["const:c281a4:8", "const:4:8"]]
+ 00c281a4 ["CALL", null, ["callee:00c59180:8"]]
- 00c27f20 bytes f4c30094
+ 00c281a4 bytes f7c30094
- 00c27f38 ["INT_ADD", "register:40f0:8", ["const:c27f38:8", "const:4:8"]]
- 00c27f38 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c281bc ["INT_ADD", "register:40f0:8", ["const:c281bc:8", "const:4:8"]]
+ 00c281bc ["CALL", null, ["callee:00c5e550:8"]]
- 00c27f38 bytes e2d80094
+ 00c281bc bytes e5d80094
- 00c27f40 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d58:8"]]
- 00c27f40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c281c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
+ 00c281c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27f40 bytes 00ad06f9
+ 00c281c4 bytes 00ed07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f16def9eddb0fef7746c02707859ed7"></a>

### [`00c27f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27f6c.md) → [`00c281f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md) _ZNKSt6__ndk15ctypeIcE10do_tolowerEPcPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2827c",
      "incomplete_value": true,
      "site": "00c2827c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27ff8",
      "incomplete_value": true,
      "site": "00c27ff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:d58:8"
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
      "00c28254",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2825c",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28268",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c28254",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2825c",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c28268",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27f6c.md#insn-00c27ff8) · [`00c27f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27f6c.md#insn-00c27f98) · [`00c27fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27f6c.md#insn-00c27fdc)
- 新版 [`00c2827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c2827c) · [`00c2821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c2821c) · [`00c28260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c28260)

~~~diff
- 00c27ff8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:d58:8"]]
- 00c27ff8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2827c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
+ 00c2827c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27ff8 bytes c0ae06f9
+ 00c2827c bytes c0ee07f9
- 00c27f98 ["COPY", "tmp:0:8", ["const:d60:8"]]
- 00c27f98 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27f98 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27f98 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c2821c ["COPY", "tmp:0:8", ["const:fe0:8"]]
+ 00c2821c ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2821c ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2821c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c27f98 bytes b5823591
+ 00c2821c bytes b5823f91
- 00c27fdc ["INT_ADD", "register:40f0:8", ["const:c27fdc:8", "const:4:8"]]
- 00c27fdc ["CALL", null, ["callee:00c59180:8"]]
+ 00c28260 ["INT_ADD", "register:40f0:8", ["const:c28260:8", "const:4:8"]]
+ 00c28260 ["CALL", null, ["callee:00c59180:8"]]
- 00c27fdc bytes c5c30094
+ 00c28260 bytes c8c30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3a99e8ba7911dae767e5cea0765bbe4"></a>

### [`00c28228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28228.md) → [`00c284ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md) _ZNSt6__ndk112ctype_bynameIcEC1EPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fa60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa60.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c5fcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcf0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28524",
      "incomplete_value": false,
      "site": "00c28534",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c282a0",
      "incomplete_value": false,
      "site": "00c282b0",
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
            "const:b2f:8"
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
      "00c284cc",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c284e8",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c28524",
      "PARAM",
      [
        "storage",
        "002b4b2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c284cc",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c284e8",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c28524",
      "PARAM",
      [
        "storage",
        "002b4a10",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c282b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28228.md#insn-00c282b0) · [`00c28240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28228.md#insn-00c28240) · [`00c28248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28228.md#insn-00c28248)
- 新版 [`00c28534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c28534) · [`00c284c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c284c4) · [`00c284cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c284cc)

~~~diff
- 00c282b0 ["INT_ADD", "register:40f0:8", ["const:c282b0:8", "const:4:8"]]
- 00c282b0 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c28534 ["INT_ADD", "register:40f0:8", ["const:c28534:8", "const:4:8"]]
+ 00c28534 ["CALL", null, ["callee:00c26c48:8"]]
- 00c282b0 bytes c5f9ff97
+ 00c28534 bytes c5f9ff97
- 00c28240 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00c284c4 ["COPY", "register:4048:8", ["const:c9d000:8"]]
- 00c28240 bytes a9030090
+ 00c284c4 bytes a90300b0
- 00c28248 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e70:8"]]
- 00c28248 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c284cc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:100:8"]]
+ 00c284cc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c28248 bytes 293947f9
+ 00c284cc bytes 298140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-431a0cf526dcdc46ef56622ae72ee810"></a>

### [`00c28310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28310.md) → [`00c28594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md) _ZNSt6__ndk112ctype_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5f8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8e0.md) [`00c5fa70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa70.md) · 呼出先 6件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md)
- 新版 呼出元 2件 [`00c5fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb70.md) [`00c5fd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd00.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c285d0",
      "incomplete_value": true,
      "site": "00c285d0",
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
      "definition_site": "00c2834c",
      "incomplete_value": true,
      "site": "00c2834c",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28610",
      "incomplete_value": false,
      "site": "00c28620",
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
            "const:a10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2838c",
      "incomplete_value": false,
      "site": "00c2839c",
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
            "const:b2f:8"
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
      "00c285c0",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c285d0",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c28610",
      "PARAM",
      [
        "storage",
        "002b4b2f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c285c0",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c285d0",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c28610",
      "PARAM",
      [
        "storage",
        "002b4a10",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2839c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28310.md#insn-00c2839c) · [`00c28334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28310.md#insn-00c28334) · [`00c2833c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28310.md#insn-00c2833c)
- 新版 [`00c28620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c28620) · [`00c285b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c285b8) · [`00c285c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c285c0)

~~~diff
- 00c2839c ["INT_ADD", "register:40f0:8", ["const:c2839c:8", "const:4:8"]]
- 00c2839c ["CALL", null, ["callee:00c593e0:8"]]
+ 00c28620 ["INT_ADD", "register:40f0:8", ["const:c28620:8", "const:4:8"]]
+ 00c28620 ["CALL", null, ["callee:00c593e0:8"]]
- 00c2839c bytes 6dc30094
+ 00c28620 bytes 70c30094
- 00c28334 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c285b8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c28334 bytes a8030090
+ 00c285b8 bytes a80300b0
- 00c2833c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
- 00c2833c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c285c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
+ 00c285c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2833c bytes 083947f9
+ 00c285c0 bytes 088140f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86f33ed47a0160f46e7d8fe5ac532586"></a>

### [`00c287a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c287a0.md) → [`00c28a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md) _ZNSt6__ndk112ctype_bynameIwEC2EPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa90.md) · 呼出先 7件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c5fd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd20.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28a50",
      "incomplete_value": true,
      "site": "00c28a50",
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
      "definition_site": "00c287cc",
      "incomplete_value": true,
      "site": "00c287cc",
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
      "00c28a44",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c28a50",
      "DATA",
      [
        "storage",
        "00c948d8",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c28a44",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c28a50",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c287b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c287a0.md#insn-00c287b4) · [`00c287c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c287a0.md#insn-00c287c0) · [`00c287d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c287a0.md#insn-00c287d8)
- 新版 [`00c28a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a38) · [`00c28a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a44) · [`00c28a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a5c)

~~~diff
- 00c287b4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c28a38 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c287b4 bytes a8030090
+ 00c28a38 bytes a80300b0
- 00c287c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e78:8"]]
- 00c287c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28a44 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
+ 00c28a44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c287c0 bytes 083d47f9
+ 00c28a44 bytes 088540f9
- 00c287d8 ["INT_ADD", "register:40f0:8", ["const:c287d8:8", "const:4:8"]]
- 00c287d8 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c28a5c ["INT_ADD", "register:40f0:8", ["const:c28a5c:8", "const:4:8"]]
+ 00c28a5c ["CALL", null, ["callee:00c5e550:8"]]
- 00c287d8 bytes bad60094
+ 00c28a5c bytes bdd60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e12fb467fa73042cbaf79f2c016f1a65"></a>

### [`00c28878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28878.md) → [`00c28afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md) _ZNSt6__ndk112ctype_bynameIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5f8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8f0.md) [`00c5fab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fab0.md) · 呼出先 6件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md)
- 新版 呼出元 2件 [`00c5fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb80.md) [`00c5fd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd40.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28b28",
      "incomplete_value": true,
      "site": "00c28b28",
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
      "definition_site": "00c288a4",
      "incomplete_value": true,
      "site": "00c288a4",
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
      "00c28b1c",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c28b28",
      "DATA",
      [
        "storage",
        "00c948d8",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c28b1c",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c28b28",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2888c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28878.md#insn-00c2888c) · [`00c28898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28878.md#insn-00c28898) · [`00c288c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28878.md#insn-00c288c0)
- 新版 [`00c28b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b10) · [`00c28b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b1c) · [`00c28b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b44)

~~~diff
- 00c2888c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c28b10 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c2888c bytes a8030090
+ 00c28b10 bytes a80300b0
- 00c28898 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e78:8"]]
- 00c28898 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28b1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
+ 00c28b1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c28898 bytes 083d47f9
+ 00c28b1c bytes 088540f9
- 00c288c0 ["INT_ADD", "register:40f0:8", ["const:c288c0:8", "const:4:8"]]
- 00c288c0 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c28b44 ["INT_ADD", "register:40f0:8", ["const:c28b44:8", "const:4:8"]]
+ 00c28b44 ["CALL", null, ["callee:00c5e550:8"]]
- 00c288c0 bytes 80d60094
+ 00c28b44 bytes 83d60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb14e5dfdf9ccffdacaf7793549878db"></a>

### [`00c29290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29290.md) → [`00c29514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md) _ZNSt6__ndk17codecvtIwc9mbstate_tEC1Em

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5b910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b910.md) [`00c5f890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f890.md) · 呼出先 3件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c5bba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bba0.md) [`00c5fb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb20.md) · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 74.29% / 新版 74.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c29550",
      "incomplete_value": true,
      "site": "00c29554",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c292cc",
      "incomplete_value": true,
      "site": "00c292d0",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2958c",
      "incomplete_value": true,
      "site": "00c2958c",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c29308",
      "incomplete_value": true,
      "site": "00c29308",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2956c",
      "incomplete_value": false,
      "site": "00c29570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c292e8",
      "incomplete_value": false,
      "site": "00c292ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c29530",
      "READ",
      [
        "storage",
        "00c9ce80",
        null,
        "pointer"
      ]
    ],
    [
      "00c2953c",
      "DATA",
      [
        "storage",
        "00c94960",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c29548",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c29530",
      "READ",
      [
        "storage",
        "00c9d110",
        null,
        "pointer"
      ]
    ],
    [
      "00c2953c",
      "DATA",
      [
        "storage",
        "00c94bf0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c29548",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c292ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29290.md#insn-00c292ec) · [`00c29308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29290.md#insn-00c29308) · [`00c292a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29290.md#insn-00c292a0)
- 新版 [`00c29570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c29570) · [`00c2958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c2958c) · [`00c29524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c29524)

~~~diff
- 00c292ec ["INT_ADD", "register:40f0:8", ["const:c292ec:8", "const:4:8"]]
- 00c292ec ["CALL", null, ["callee:00c59180:8"]]
+ 00c29570 ["INT_ADD", "register:40f0:8", ["const:c29570:8", "const:4:8"]]
+ 00c29570 ["CALL", null, ["callee:00c59180:8"]]
- 00c292ec bytes 01bf0094
+ 00c29570 bytes 04bf0094
- 00c29308 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d58:8"]]
- 00c29308 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2958c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
+ 00c2958c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c29308 bytes 80ae06f9
+ 00c2958c bytes 80ee07f9
- 00c292a0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c29524 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c292a0 bytes 880300f0
+ 00c29524 bytes a8030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-149d9570931c63ef3ade12b3f2e94be7"></a>

### [`00c2cefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cefc.md) → [`00c2d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md) _ZNSt6__ndk18numpunctIcEC2Em

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8a0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5fb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb30.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 72.73% / 新版 72.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2d1a4",
      "incomplete_value": true,
      "site": "00c2d1a4",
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
      "definition_site": "00c2cf20",
      "incomplete_value": true,
      "site": "00c2cf20",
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
      "00c2d18c",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d1a4",
      "DATA",
      [
        "storage",
        "00c949c0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c2d18c",
      "READ",
      [
        "storage",
        "00c9d118",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d1a4",
      "DATA",
      [
        "storage",
        "00c94c50",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2cf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cefc.md#insn-00c2cf00) · [`00c2cf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cefc.md#insn-00c2cf08)
- 新版 [`00c2d184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md#insn-00c2d184) · [`00c2d18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md#insn-00c2d18c)

~~~diff
- 00c2cf00 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00c2d184 ["COPY", "register:4048:8", ["const:c9d000:8"]]
- 00c2cf00 bytes 89030090
+ 00c2d184 bytes 89030090
- 00c2cf08 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e88:8"]]
- 00c2cf08 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2d18c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:118:8"]]
+ 00c2d18c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2cf08 bytes 294547f9
+ 00c2d18c bytes 298d40f9
~~~


<a id="compare-1e425044fe935169f58f80852e5be492"></a>

### [`00c2cf28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cf28.md) → [`00c2d1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md) _ZNSt6__ndk18numpunctIwEC1Em

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f8b0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5fb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb40.md) · 呼出先 0件 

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
      "definition_site": "00c2d1d4",
      "incomplete_value": true,
      "site": "00c2d1d4",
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
      "definition_site": "00c2cf50",
      "incomplete_value": true,
      "site": "00c2cf50",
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
      "00c2d1bc",
      "READ",
      [
        "storage",
        "00c9ce90",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d1d4",
      "DATA",
      [
        "storage",
        "00c94a10",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c2d1bc",
      "READ",
      [
        "storage",
        "00c9d120",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d1d4",
      "DATA",
      [
        "storage",
        "00c94ca0",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2cf2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cf28.md#insn-00c2cf2c) · [`00c2cf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2c/00c2cf28.md#insn-00c2cf38)
- 新版 [`00c2d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md#insn-00c2d1b0) · [`00c2d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md#insn-00c2d1bc)

~~~diff
- 00c2cf2c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00c2d1b0 ["COPY", "register:4048:8", ["const:c9d000:8"]]
- 00c2cf2c bytes 89030090
+ 00c2d1b0 bytes 89030090
- 00c2cf38 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e90:8"]]
- 00c2cf38 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2d1bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:120:8"]]
+ 00c2d1bc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2cf38 bytes 294947f9
+ 00c2d1bc bytes 299140f9
~~~


<a id="compare-6bd7193fe3551a86a8bab0f1209c4971"></a>

### [`00c2d258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d258.md) → [`00c2d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md) _ZNSt6__ndk115numpunct_bynameIcEC1EPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fcf0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2d510",
      "incomplete_value": true,
      "site": "00c2d510",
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
      "definition_site": "00c2d28c",
      "incomplete_value": true,
      "site": "00c2d28c",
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
      "00c2d504",
      "READ",
      [
        "storage",
        "00c9ce98",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d510",
      "DATA",
      [
        "storage",
        "00c94a60",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c2d504",
      "READ",
      [
        "storage",
        "00c9d128",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d510",
      "DATA",
      [
        "storage",
        "00c94cf0",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d258.md#insn-00c2d278) · [`00c2d280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d258.md#insn-00c2d280) · [`00c2d290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d258.md#insn-00c2d290)
- 新版 [`00c2d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d4fc) · [`00c2d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d504) · [`00c2d514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d514)

~~~diff
- 00c2d278 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c2d4fc ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c2d278 bytes 680300f0
+ 00c2d4fc bytes 88030090
- 00c2d280 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e98:8"]]
- 00c2d280 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2d504 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:128:8"]]
+ 00c2d504 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d280 bytes 084d47f9
+ 00c2d504 bytes 089540f9
- 00c2d290 ["INT_ADD", "register:40f0:8", ["const:c2d290:8", "const:4:8"]]
- 00c2d290 ["CALL", null, ["callee:00c5ff80:8"]]
+ 00c2d514 ["INT_ADD", "register:40f0:8", ["const:c2d514:8", "const:4:8"]]
+ 00c2d514 ["CALL", null, ["callee:00c5ff80:8"]]
- 00c2d290 bytes 98ca0094
+ 00c2d514 bytes 9bca0094
~~~


<a id="compare-4b9111ef334088742297c60c86943472"></a>

### [`00c2d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d2b8.md) → [`00c2d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md) _ZNSt6__ndk115numpunct_bynameIcE6__initEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fcf0.md) · 呼出先 13件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md) · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2d768",
      "incomplete_value": false,
      "site": "00c2d778",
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
            "const:9b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d4e4",
      "incomplete_value": false,
      "site": "00c2d4f4",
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
            "const:a3c:8"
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
      "00c2d564",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ],
    [
      "00c2d768",
      "PARAM",
      [
        "storage",
        "002a9a3c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2d564",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00c2d768",
      "PARAM",
      [
        "storage",
        "002a99b1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d2b8.md#insn-00c2d4f4) · [`00c2d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d2b8.md#insn-00c2d2e0) · [`00c2d2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d2b8.md#insn-00c2d2e8)
- 新版 [`00c2d778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d778) · [`00c2d564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d564) · [`00c2d56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d56c)

~~~diff
- 00c2d4f4 ["INT_ADD", "register:40f0:8", ["const:c2d4f4:8", "const:4:8"]]
- 00c2d4f4 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c2d778 ["INT_ADD", "register:40f0:8", ["const:c2d778:8", "const:4:8"]]
+ 00c2d778 ["CALL", null, ["callee:00c26c48:8"]]
- 00c2d4f4 bytes 34e5ff97
+ 00c2d778 bytes 34e5ff97
- 00c2d2e0 ["COPY", "tmp:0:8", ["const:28b:8"]]
- 00c2d2e0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d2e0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d2e0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c2d564 ["COPY", "tmp:0:8", ["const:16c:8"]]
+ 00c2d564 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c2d564 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c2d564 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c2d2e0 bytes 212c0a91
+ 00c2d564 bytes 21b00591
- 00c2d2e8 ["INT_ADD", "register:40f0:8", ["const:c2d2e8:8", "const:4:8"]]
- 00c2d2e8 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c2d56c ["INT_ADD", "register:40f0:8", ["const:c2d56c:8", "const:4:8"]]
+ 00c2d56c ["CALL", null, ["callee:00c5cb80:8"]]
- 00c2d2e8 bytes 82bd0094
+ 00c2d56c bytes 85bd0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44ebc10385bbc103b05981d2b9dbd654"></a>

### [`00c2d58c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d58c.md) → [`00c2d810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md) _ZNSt6__ndk115numpunct_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f910.md) · 呼出先 1件 [`00c5fcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fcf0.md)
- 新版 呼出元 1件 [`00c5fba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fba0.md) · 呼出先 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2d844",
      "incomplete_value": true,
      "site": "00c2d844",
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
      "definition_site": "00c2d5c0",
      "incomplete_value": true,
      "site": "00c2d5c0",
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
      "00c2d838",
      "READ",
      [
        "storage",
        "00c9ce98",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d844",
      "DATA",
      [
        "storage",
        "00c94a60",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c2d838",
      "READ",
      [
        "storage",
        "00c9d128",
        null,
        "pointer"
      ]
    ],
    [
      "00c2d844",
      "DATA",
      [
        "storage",
        "00c94cf0",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d58c.md#insn-00c2d5ac) · [`00c2d5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d58c.md#insn-00c2d5b4) · [`00c2d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d58c.md#insn-00c2d5d4)
- 新版 [`00c2d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d830) · [`00c2d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d838) · [`00c2d858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d858)

~~~diff
- 00c2d5ac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c2d830 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c2d5ac bytes 680300f0
+ 00c2d830 bytes 88030090
- 00c2d5b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e98:8"]]
- 00c2d5b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2d838 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:128:8"]]
+ 00c2d838 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d5b4 bytes 084d47f9
+ 00c2d838 bytes 089540f9
- 00c2d5d4 ["INT_ADD", "register:40f0:8", ["const:c2d5d4:8", "const:4:8"]]
- 00c2d5d4 ["CALL", null, ["callee:00c5ff80:8"]]
+ 00c2d858 ["INT_ADD", "register:40f0:8", ["const:c2d858:8", "const:4:8"]]
+ 00c2d858 ["CALL", null, ["callee:00c5ff80:8"]]
- 00c2d5d4 bytes c7c90094
+ 00c2d858 bytes cac90094
~~~


<a id="compare-4f55b7212da82f419793f550f4b7c8f7"></a>

### [`00c2d6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d6b4.md) → [`00c2d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md) _ZNSt6__ndk115numpunct_bynameIwE6__initEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fd20.md) · 呼出先 14件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c2d628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d628.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`00c5ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffb0.md) · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.31% / 新版 98.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2d960",
      "incomplete_value": false,
      "site": "00c2d968",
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
      "definition_site": "00c2d6dc",
      "incomplete_value": false,
      "site": "00c2d6e4",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2daac",
      "incomplete_value": false,
      "site": "00c2dabc",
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
            "const:7a6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d828",
      "incomplete_value": false,
      "site": "00c2d838",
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
            "const:831:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2d960",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ],
    [
      "00c2daac",
      "PARAM",
      [
        "storage",
        "002b1831",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2d960",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00c2daac",
      "PARAM",
      [
        "storage",
        "002b17a6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d6b4.md#insn-00c2d6e4) · [`00c2d838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d6b4.md#insn-00c2d838) · [`00c2d6dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d6b4.md#insn-00c2d6dc)
- 新版 [`00c2d968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2d968) · [`00c2dabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2dabc) · [`00c2d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2d960)

~~~diff
- 00c2d6e4 ["INT_ADD", "register:40f0:8", ["const:c2d6e4:8", "const:4:8"]]
- 00c2d6e4 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c2d968 ["INT_ADD", "register:40f0:8", ["const:c2d968:8", "const:4:8"]]
+ 00c2d968 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c2d6e4 bytes 83bc0094
+ 00c2d968 bytes 86bc0094
- 00c2d838 ["INT_ADD", "register:40f0:8", ["const:c2d838:8", "const:4:8"]]
- 00c2d838 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c2dabc ["INT_ADD", "register:40f0:8", ["const:c2dabc:8", "const:4:8"]]
+ 00c2dabc ["CALL", null, ["callee:00c26c48:8"]]
- 00c2d838 bytes 63e4ff97
+ 00c2dabc bytes 63e4ff97
- 00c2d6dc ["COPY", "tmp:0:8", ["const:28b:8"]]
- 00c2d6dc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d6dc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d6dc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c2d960 ["COPY", "tmp:0:8", ["const:16c:8"]]
+ 00c2d960 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c2d960 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c2d960 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c2d6dc bytes 212c0a91
+ 00c2d960 bytes 21b00591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d077f71617fd69e642fa39f80e582b86"></a>

### [`00c2db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db00.md) → [`00c2dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md) _ZNKSt6__ndk120__time_get_c_storageIcE7__weeksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2db6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db6c.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2dde0",
      "incomplete_value": false,
      "site": "00c2dde0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2db5c",
      "incomplete_value": false,
      "site": "00c2db5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2ddd0",
      "incomplete_value": false,
      "site": "00c2dde0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2db4c",
      "incomplete_value": false,
      "site": "00c2db5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:68:8"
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
      "definition_site": "00c2ddb8",
      "incomplete_value": false,
      "site": "00c2ddbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:1f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2db34",
      "incomplete_value": false,
      "site": "00c2db38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:f70:8"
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
      "00c2dd98",
      "READ",
      [
        "storage",
        "01128f70",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2dda4",
      "READ",
      [
        "storage",
        "01128f68",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2dda4",
      "DATA",
      [
        "storage",
        "01129068",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2dd98",
      "READ",
      [
        "storage",
        "011291f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2dda4",
      "READ",
      [
        "storage",
        "011291e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2dda4",
      "DATA",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2db38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db00.md#insn-00c2db38) · [`00c2db5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db00.md#insn-00c2db5c) · [`00c2db60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db00.md#insn-00c2db60)
- 新版 [`00c2ddbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2ddbc) · [`00c2dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2dde0) · [`00c2dde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2dde4)

~~~diff
- 00c2db38 ["INT_ADD", "register:40f0:8", ["const:c2db38:8", "const:4:8"]]
- 00c2db38 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2ddbc ["INT_ADD", "register:40f0:8", ["const:c2ddbc:8", "const:4:8"]]
+ 00c2ddbc ["CALL", null, ["callee:00c59180:8"]]
- 00c2db38 bytes eeac0094
+ 00c2ddbc bytes f1ac0094
- 00c2db5c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f68:8"]]
- 00c2db5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c2dde0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e8:8"]]
+ 00c2dde0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2db5c bytes 09b507f9
+ 00c2dde0 bytes 09f500f9
- 00c2db60 ["INT_ADD", "register:40f0:8", ["const:c2db60:8", "const:4:8"]]
- 00c2db60 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2dde4 ["INT_ADD", "register:40f0:8", ["const:c2dde4:8", "const:4:8"]]
+ 00c2dde4 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2db60 bytes ecac0094
+ 00c2dde4 bytes efac0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b748c6a8076224fb58cbf63144c0ccd4"></a>

### [`00c2db6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db6c.md) → [`00c2ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md) FUN_00c2ddf0

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db00.md) · 呼出先 4件 [`00c36c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36c30.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c2dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md) · 呼出先 4件 [`00c36eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36eb4.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 71.48% / 新版 71.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 21件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2de24",
      "incomplete_value": false,
      "site": "00c2de24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dba0",
      "incomplete_value": false,
      "site": "00c2dba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2de3c",
      "incomplete_value": false,
      "site": "00c2de3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dbb8",
      "incomplete_value": false,
      "site": "00c2dbb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:70:8"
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
      "definition_site": "00c2de70",
      "incomplete_value": false,
      "site": "00c2de70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dbec",
      "incomplete_value": false,
      "site": "00c2dbec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:80:8"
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
      "00c2de04",
      "READ",
      [
        "storage",
        "011291b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2de10",
      "READ",
      [
        "storage",
        "01129068",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2de24",
      "WRITE",
      [
        "storage",
        "01129068",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2de04",
      "READ",
      [
        "storage",
        "01129438",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2de10",
      "READ",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2de24",
      "WRITE",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2dc74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db6c.md#insn-00c2dc74) · [`00c2dccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db6c.md#insn-00c2dccc) · [`00c2dd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2db6c.md#insn-00c2dd0c)
- 新版 [`00c2def8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2def8) · [`00c2df50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2df50) · [`00c2df90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2df90)

~~~diff
- 00c2dc74 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:b0:8"]]
- 00c2dc74 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00c2dc74 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00c2def8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:330:8"]]
+ 00c2def8 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00c2def8 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00c2dc74 bytes 28c14239
+ 00c2def8 bytes 28c14c39
- 00c2dccc ["COPY", "tmp:0:8", ["const:c8:8"]]
- 00c2dccc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c2dccc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c2dccc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2df50 ["COPY", "tmp:0:8", ["const:348:8"]]
+ 00c2df50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2df50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2df50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c2dccc bytes 08210391
+ 00c2df50 bytes 08210d91
- 00c2dd0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e0:8"]]
- 00c2dd0c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00c2dd0c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00c2df90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:360:8"]]
+ 00c2df90 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00c2df90 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00c2dd0c bytes 08814339
+ 00c2df90 bytes 08814d39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74289c6228b70d46569b71ae8c25df8e"></a>

### [`00c2dfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2dfa4.md) → [`00c2e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md) _ZNKSt6__ndk120__time_get_c_storageIwE7__weeksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2e024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e024.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e2a8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 65.38% / 新版 65.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2e284",
      "incomplete_value": true,
      "site": "00c2e284",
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
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e000",
      "incomplete_value": true,
      "site": "00c2e000",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2e278",
      "incomplete_value": false,
      "site": "00c2e284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:440:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dff4",
      "incomplete_value": false,
      "site": "00c2e000",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:1c0:8"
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
      "definition_site": "00c2e264",
      "incomplete_value": false,
      "site": "00c2e268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dfe0",
      "incomplete_value": false,
      "site": "00c2dfe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:f80:8"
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
      "00c2e244",
      "READ",
      [
        "storage",
        "01128f80",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e24c",
      "READ",
      [
        "storage",
        "01128f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2e24c",
      "DATA",
      [
        "storage",
        "011291c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2e244",
      "READ",
      [
        "storage",
        "01129200",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e24c",
      "READ",
      [
        "storage",
        "011291f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2e24c",
      "DATA",
      [
        "storage",
        "01129440",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2dfe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2dfa4.md#insn-00c2dfe4) · [`00c2dfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2dfa4.md#insn-00c2dfec) · [`00c2e000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2dfa4.md#insn-00c2e000)
- 新版 [`00c2e268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e268) · [`00c2e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e270) · [`00c2e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e284)

~~~diff
- 00c2dfe4 ["INT_ADD", "register:40f0:8", ["const:c2dfe4:8", "const:4:8"]]
- 00c2dfe4 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2e268 ["INT_ADD", "register:40f0:8", ["const:c2e268:8", "const:4:8"]]
+ 00c2e268 ["CALL", null, ["callee:00c59180:8"]]
- 00c2dfe4 bytes c3ab0094
+ 00c2e268 bytes c6ab0094
- 00c2dfec ["INT_ADD", "register:40f0:8", ["const:c2dfec:8", "const:4:8"]]
- 00c2dfec ["CALL", null, ["ram:c2e024:8"]]
+ 00c2e270 ["INT_ADD", "register:40f0:8", ["const:c2e270:8", "const:4:8"]]
+ 00c2e270 ["CALL", null, ["ram:c2e2a8:8"]]
- 00c2dfec bytes 0e000094
+ 00c2e270 bytes 0e000094
- 00c2e000 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
- 00c2e000 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c2e284 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1f8:8"]]
+ 00c2e284 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c2e000 bytes 68be07f9
+ 00c2e284 bytes 68fe00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d078019ac6e988bece02f6615544b389"></a>

### [`00c2e2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e2f8.md) → [`00c2e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md) _ZNKSt6__ndk120__time_get_c_storageIcE8__monthsEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2e364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e364.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2e5d8",
      "incomplete_value": false,
      "site": "00c2e5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:208:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e354",
      "incomplete_value": false,
      "site": "00c2e354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:f88:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2e5c8",
      "incomplete_value": false,
      "site": "00c2e5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:598:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e344",
      "incomplete_value": false,
      "site": "00c2e354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:318:8"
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
      "definition_site": "00c2e5b0",
      "incomplete_value": false,
      "site": "00c2e5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e32c",
      "incomplete_value": false,
      "site": "00c2e330",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "00c2e590",
      "READ",
      [
        "storage",
        "01128f90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e59c",
      "READ",
      [
        "storage",
        "01128f88",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2e59c",
      "DATA",
      [
        "storage",
        "01129318",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2e590",
      "READ",
      [
        "storage",
        "01129210",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e59c",
      "READ",
      [
        "storage",
        "01129208",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2e59c",
      "DATA",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e2f8.md#insn-00c2e330) · [`00c2e354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e2f8.md#insn-00c2e354) · [`00c2e358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e2f8.md#insn-00c2e358)
- 新版 [`00c2e5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5b4) · [`00c2e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5d8) · [`00c2e5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5dc)

~~~diff
- 00c2e330 ["INT_ADD", "register:40f0:8", ["const:c2e330:8", "const:4:8"]]
- 00c2e330 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2e5b4 ["INT_ADD", "register:40f0:8", ["const:c2e5b4:8", "const:4:8"]]
+ 00c2e5b4 ["CALL", null, ["callee:00c59180:8"]]
- 00c2e330 bytes f0aa0094
+ 00c2e5b4 bytes f3aa0094
- 00c2e354 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f88:8"]]
- 00c2e354 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c2e5d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:208:8"]]
+ 00c2e5d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2e354 bytes 09c507f9
+ 00c2e5d8 bytes 090501f9
- 00c2e358 ["INT_ADD", "register:40f0:8", ["const:c2e358:8", "const:4:8"]]
- 00c2e358 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2e5dc ["INT_ADD", "register:40f0:8", ["const:c2e5dc:8", "const:4:8"]]
+ 00c2e5dc ["CALL", null, ["callee:00c591a0:8"]]
- 00c2e358 bytes eeaa0094
+ 00c2e5dc bytes f1aa0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38a710413795b899014eb587ecaf1f08"></a>

### [`00c2e364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e364.md) → [`00c2e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md) FUN_00c2e5e8

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2e2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e2f8.md) · 呼出先 4件 [`00c36f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36f10.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c2e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md) · 呼出先 4件 [`00c37194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37194.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 71.40% / 新版 71.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 45件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2e61c",
      "incomplete_value": false,
      "site": "00c2e61c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:598:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e398",
      "incomplete_value": false,
      "site": "00c2e398",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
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
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2e634",
      "incomplete_value": false,
      "site": "00c2e634",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e3b0",
      "incomplete_value": false,
      "site": "00c2e3b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:320:8"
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
      "definition_site": "00c2e66c",
      "incomplete_value": false,
      "site": "00c2e66c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e3e8",
      "incomplete_value": false,
      "site": "00c2e3e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:330:8"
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
      "00c2e5fc",
      "READ",
      [
        "storage",
        "01129558",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e608",
      "READ",
      [
        "storage",
        "01129318",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e61c",
      "WRITE",
      [
        "storage",
        "01129318",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2e5fc",
      "READ",
      [
        "storage",
        "011297d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e608",
      "READ",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2e61c",
      "WRITE",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e364.md#insn-00c2e488) · [`00c2e61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e364.md#insn-00c2e61c) · [`00c2e66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2e364.md#insn-00c2e66c)
- 新版 [`00c2e70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e70c) · [`00c2e8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e8a0) · [`00c2e8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e8f0)

~~~diff
- 00c2e488 ["COPY", "tmp:0:8", ["const:368:8"]]
- 00c2e488 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c2e488 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c2e488 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c2e70c ["COPY", "tmp:0:8", ["const:5e8:8"]]
+ 00c2e70c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c2e70c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c2e70c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c2e488 bytes 29a10d91
+ 00c2e70c bytes 29a11791
- 00c2e61c ["COPY", "tmp:0:8", ["const:3f0:8"]]
- 00c2e61c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e61c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e61c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8a0 ["COPY", "tmp:0:8", ["const:670:8"]]
+ 00c2e8a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c2e61c bytes 08c10f91
+ 00c2e8a0 bytes 08c11991
- 00c2e66c ["COPY", "tmp:0:8", ["const:408:8"]]
- 00c2e66c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e66c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e66c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8f0 ["COPY", "tmp:0:8", ["const:688:8"]]
+ 00c2e8f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2e8f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c2e66c bytes 08211091
+ 00c2e8f0 bytes 08211a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94ede18f663abe939c104b6d526fdc3d"></a>

### [`00c2ea38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2ea38.md) → [`00c2ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md) _ZNKSt6__ndk120__time_get_c_storageIwE8__monthsEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2eab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2eab8.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2ed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ed3c.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 65.38% / 新版 65.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2ed18",
      "incomplete_value": true,
      "site": "00c2ed18",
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
            "const:218:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ea94",
      "incomplete_value": true,
      "site": "00c2ea94",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2ed0c",
      "incomplete_value": false,
      "site": "00c2ed18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ea88",
      "incomplete_value": false,
      "site": "00c2ea94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "definition_site": "00c2ecf8",
      "incomplete_value": true,
      "site": "00c2ecfc",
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
            "const:220:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ea74",
      "incomplete_value": true,
      "site": "00c2ea78",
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
            "const:fa0:8"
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
      "00c2ecd8",
      "READ",
      [
        "storage",
        "01128fa0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ece0",
      "READ",
      [
        "storage",
        "01128f98",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2ece0",
      "DATA",
      [
        "storage",
        "01129560",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2ecd8",
      "READ",
      [
        "storage",
        "01129220",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ece0",
      "READ",
      [
        "storage",
        "01129218",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2ece0",
      "DATA",
      [
        "storage",
        "011297e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2ea78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2ea38.md#insn-00c2ea78) · [`00c2ea80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2ea38.md#insn-00c2ea80) · [`00c2ea94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2ea38.md#insn-00c2ea94)
- 新版 [`00c2ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ecfc) · [`00c2ed04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ed04) · [`00c2ed18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ed18)

~~~diff
- 00c2ea78 ["INT_ADD", "register:40f0:8", ["const:c2ea78:8", "const:4:8"]]
- 00c2ea78 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2ecfc ["INT_ADD", "register:40f0:8", ["const:c2ecfc:8", "const:4:8"]]
+ 00c2ecfc ["CALL", null, ["callee:00c59180:8"]]
- 00c2ea78 bytes 1ea90094
+ 00c2ecfc bytes 21a90094
- 00c2ea80 ["INT_ADD", "register:40f0:8", ["const:c2ea80:8", "const:4:8"]]
- 00c2ea80 ["CALL", null, ["ram:c2eab8:8"]]
+ 00c2ed04 ["INT_ADD", "register:40f0:8", ["const:c2ed04:8", "const:4:8"]]
+ 00c2ed04 ["CALL", null, ["ram:c2ed3c:8"]]
- 00c2ea80 bytes 0e000094
+ 00c2ed04 bytes 0e000094
- 00c2ea94 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f98:8"]]
- 00c2ea94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c2ed18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
+ 00c2ed18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c2ea94 bytes 68ce07f9
+ 00c2ed18 bytes 680e01f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fbd8463a07f59f46ed09cbd08a6e9c6"></a>

### [`00c2efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2efe0.md) → [`00c2f264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md) _ZNKSt6__ndk120__time_get_c_storageIcE7__am_pmEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2f04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f04c.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f2c0",
      "incomplete_value": true,
      "site": "00c2f2c0",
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
            "const:228:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f03c",
      "incomplete_value": true,
      "site": "00c2f03c",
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
            "const:fa8:8"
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
      "definition_site": "00c2f298",
      "incomplete_value": false,
      "site": "00c2f29c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f014",
      "incomplete_value": false,
      "site": "00c2f018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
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
      "definition_site": "00c2f2bc",
      "incomplete_value": true,
      "site": "00c2f2c4",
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
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f038",
      "incomplete_value": true,
      "site": "00c2f040",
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
            "const:fb0:8"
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
      "00c2f278",
      "READ",
      [
        "storage",
        "01128fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f284",
      "READ",
      [
        "storage",
        "01128fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2f284",
      "DATA",
      [
        "storage",
        "011297a8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f278",
      "READ",
      [
        "storage",
        "01129230",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f284",
      "READ",
      [
        "storage",
        "01129228",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2f284",
      "DATA",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2efe0.md#insn-00c2f018) · [`00c2f03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2efe0.md#insn-00c2f03c) · [`00c2f040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2efe0.md#insn-00c2f040)
- 新版 [`00c2f29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f29c) · [`00c2f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f2c0) · [`00c2f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f2c4)

~~~diff
- 00c2f018 ["INT_ADD", "register:40f0:8", ["const:c2f018:8", "const:4:8"]]
- 00c2f018 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f29c ["INT_ADD", "register:40f0:8", ["const:c2f29c:8", "const:4:8"]]
+ 00c2f29c ["CALL", null, ["callee:00c59180:8"]]
- 00c2f018 bytes b6a70094
+ 00c2f29c bytes b9a70094
- 00c2f03c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fa8:8"]]
- 00c2f03c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c2f2c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:228:8"]]
+ 00c2f2c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2f03c bytes 09d507f9
+ 00c2f2c0 bytes 091501f9
- 00c2f040 ["INT_ADD", "register:40f0:8", ["const:c2f040:8", "const:4:8"]]
- 00c2f040 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f2c4 ["INT_ADD", "register:40f0:8", ["const:c2f2c4:8", "const:4:8"]]
+ 00c2f2c4 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f040 bytes b4a70094
+ 00c2f2c4 bytes b7a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d61ec13f20d0549e53f1159f36cfd47"></a>

### [`00c2f04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f04c.md) → [`00c2f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md) FUN_00c2f2d0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2e/00c2efe0.md) · 呼出先 4件 [`00c36fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36fb0.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c2f264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md) · 呼出先 4件 [`00c37234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37234.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f304",
      "incomplete_value": false,
      "site": "00c2f304",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f080",
      "incomplete_value": false,
      "site": "00c2f080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7a8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f31c",
      "incomplete_value": false,
      "site": "00c2f31c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f098",
      "incomplete_value": false,
      "site": "00c2f098",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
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
      "definition_site": "00c2f344",
      "incomplete_value": false,
      "site": "00c2f344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f0c0",
      "incomplete_value": false,
      "site": "00c2f0c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7c0:8"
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
      "00c2f2e4",
      "READ",
      [
        "storage",
        "011297d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f2f0",
      "READ",
      [
        "storage",
        "011297a8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f304",
      "WRITE",
      [
        "storage",
        "011297a8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f2e4",
      "READ",
      [
        "storage",
        "01129a58",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f2f0",
      "READ",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f304",
      "WRITE",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f04c.md#insn-00c2f0fc) · [`00c2f118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f04c.md#insn-00c2f118) · [`00c2f124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f04c.md#insn-00c2f124)
- 新版 [`00c2f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f380) · [`00c2f39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f39c) · [`00c2f3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f3a8)

~~~diff
- 00c2f0fc ["INT_ADD", "register:40f0:8", ["const:c2f0fc:8", "const:4:8"]]
- 00c2f0fc ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f380 ["INT_ADD", "register:40f0:8", ["const:c2f380:8", "const:4:8"]]
+ 00c2f380 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f0fc bytes 7da70094
+ 00c2f380 bytes 80a70094
- 00c2f118 ["INT_ADD", "register:40f0:8", ["const:c2f118:8", "const:4:8"]]
- 00c2f118 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f39c ["INT_ADD", "register:40f0:8", ["const:c2f39c:8", "const:4:8"]]
+ 00c2f39c ["CALL", null, ["callee:00c59160:8"]]
- 00c2f118 bytes 6ea70094
+ 00c2f39c bytes 71a70094
- 00c2f124 ["INT_ADD", "register:40f0:8", ["const:c2f124:8", "const:4:8"]]
- 00c2f124 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f3a8 ["INT_ADD", "register:40f0:8", ["const:c2f3a8:8", "const:4:8"]]
+ 00c2f3a8 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f124 bytes 7ba70094
+ 00c2f3a8 bytes 7ea70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a807d387ba6dc9411eed91f707622abb"></a>

### [`00c2f12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f12c.md) → [`00c2f3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md) _ZNKSt6__ndk120__time_get_c_storageIwE7__am_pmEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2f198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f198.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f40c",
      "incomplete_value": false,
      "site": "00c2f40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:238:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f188",
      "incomplete_value": false,
      "site": "00c2f188",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2f3fc",
      "incomplete_value": false,
      "site": "00c2f40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f178",
      "incomplete_value": false,
      "site": "00c2f188",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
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
      "definition_site": "00c2f3e4",
      "incomplete_value": false,
      "site": "00c2f3e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f160",
      "incomplete_value": false,
      "site": "00c2f164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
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
      "00c2f3c4",
      "READ",
      [
        "storage",
        "01128fc0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f3d0",
      "READ",
      [
        "storage",
        "01128fb8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2f3d0",
      "DATA",
      [
        "storage",
        "011297e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f3c4",
      "READ",
      [
        "storage",
        "01129240",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f3d0",
      "READ",
      [
        "storage",
        "01129238",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2f3d0",
      "DATA",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f12c.md#insn-00c2f164) · [`00c2f188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f12c.md#insn-00c2f188) · [`00c2f18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f12c.md#insn-00c2f18c)
- 新版 [`00c2f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f3e8) · [`00c2f40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f40c) · [`00c2f410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f410)

~~~diff
- 00c2f164 ["INT_ADD", "register:40f0:8", ["const:c2f164:8", "const:4:8"]]
- 00c2f164 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f3e8 ["INT_ADD", "register:40f0:8", ["const:c2f3e8:8", "const:4:8"]]
+ 00c2f3e8 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f164 bytes 63a70094
+ 00c2f3e8 bytes 66a70094
- 00c2f188 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fb8:8"]]
- 00c2f188 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c2f40c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:238:8"]]
+ 00c2f40c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2f188 bytes 09dd07f9
+ 00c2f40c bytes 091d01f9
- 00c2f18c ["INT_ADD", "register:40f0:8", ["const:c2f18c:8", "const:4:8"]]
- 00c2f18c ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f410 ["INT_ADD", "register:40f0:8", ["const:c2f410:8", "const:4:8"]]
+ 00c2f410 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f18c bytes 61a70094
+ 00c2f410 bytes 64a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0b6c187d0cbf23c8911f060d0c8b0f2"></a>

### [`00c2f198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f198.md) → [`00c2f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md) FUN_00c2f41c

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2f12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f12c.md) · 呼出先 4件 [`00c36ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36ffc.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 1件 [`00c2f3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md) · 呼出先 4件 [`00c37280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37280.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 71.93% / 新版 71.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f450",
      "incomplete_value": true,
      "site": "00c2f450",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f1cc",
      "incomplete_value": true,
      "site": "00c2f1cc",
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
            "const:7e0:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2f468",
      "incomplete_value": false,
      "site": "00c2f468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f1e4",
      "incomplete_value": false,
      "site": "00c2f1e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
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
      "definition_site": "00c2f494",
      "incomplete_value": false,
      "site": "00c2f494",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f210",
      "incomplete_value": false,
      "site": "00c2f210",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7f8:8"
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
      "00c2f430",
      "READ",
      [
        "storage",
        "01129810",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f43c",
      "READ",
      [
        "storage",
        "011297e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f450",
      "WRITE",
      [
        "storage",
        "011297e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f430",
      "READ",
      [
        "storage",
        "01129a90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f43c",
      "READ",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f450",
      "WRITE",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f198.md#insn-00c2f24c) · [`00c2f268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f198.md#insn-00c2f268) · [`00c2f274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f198.md#insn-00c2f274)
- 新版 [`00c2f4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4d0) · [`00c2f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4ec) · [`00c2f4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4f8)

~~~diff
- 00c2f24c ["INT_ADD", "register:40f0:8", ["const:c2f24c:8", "const:4:8"]]
- 00c2f24c ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f4d0 ["INT_ADD", "register:40f0:8", ["const:c2f4d0:8", "const:4:8"]]
+ 00c2f4d0 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f24c bytes 29a70094
+ 00c2f4d0 bytes 2ca70094
- 00c2f268 ["INT_ADD", "register:40f0:8", ["const:c2f268:8", "const:4:8"]]
- 00c2f268 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f4ec ["INT_ADD", "register:40f0:8", ["const:c2f4ec:8", "const:4:8"]]
+ 00c2f4ec ["CALL", null, ["callee:00c59160:8"]]
- 00c2f268 bytes 1aa70094
+ 00c2f4ec bytes 1da70094
- 00c2f274 ["INT_ADD", "register:40f0:8", ["const:c2f274:8", "const:4:8"]]
- 00c2f274 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f4f8 ["INT_ADD", "register:40f0:8", ["const:c2f4f8:8", "const:4:8"]]
+ 00c2f4f8 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f274 bytes 27a70094
+ 00c2f4f8 bytes 2aa70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cebc712a82a58ac96996016d7bd48b92"></a>

### [`00c2f27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f27c.md) → [`00c2f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__xEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f534",
      "incomplete_value": false,
      "site": "00c2f538",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f2b0",
      "incomplete_value": false,
      "site": "00c2f2b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
      "definition_site": "00c2f54c",
      "incomplete_value": true,
      "site": "00c2f558",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f2c8",
      "incomplete_value": true,
      "site": "00c2f2d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c98:8"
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
      "definition_site": "00c2f548",
      "incomplete_value": false,
      "site": "00c2f558",
      "value": [
        "leaf",
        "const:ca5b40:8"
      ]
    },
    "old": {
      "definition_site": "00c2f2c4",
      "incomplete_value": false,
      "site": "00c2f2d4",
      "value": [
        "leaf",
        "const:ca58b0:8"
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
      "00c2f514",
      "READ",
      [
        "storage",
        "01128fc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f520",
      "DATA",
      [
        "storage",
        "00ca58b0",
        null,
        null
      ]
    ],
    [
      "00c2f534",
      "PARAM",
      [
        "storage",
        "01128fc8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f514",
      "READ",
      [
        "storage",
        "01129248",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f520",
      "DATA",
      [
        "storage",
        "00ca5b40",
        null,
        null
      ]
    ],
    [
      "00c2f534",
      "PARAM",
      [
        "storage",
        "01129248",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f27c.md#insn-00c2f2b4) · [`00c2f2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f27c.md#insn-00c2f2d4) · [`00c2f2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f27c.md#insn-00c2f2e0)
- 新版 [`00c2f538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f538) · [`00c2f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f558) · [`00c2f564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f564)

~~~diff
- 00c2f2b4 ["INT_ADD", "register:40f0:8", ["const:c2f2b4:8", "const:4:8"]]
- 00c2f2b4 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f538 ["INT_ADD", "register:40f0:8", ["const:c2f538:8", "const:4:8"]]
+ 00c2f538 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f2b4 bytes 0fa70094
+ 00c2f538 bytes 12a70094
- 00c2f2d4 ["INT_ADD", "register:40f0:8", ["const:c2f2d4:8", "const:4:8"]]
- 00c2f2d4 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f558 ["INT_ADD", "register:40f0:8", ["const:c2f558:8", "const:4:8"]]
+ 00c2f558 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f2d4 bytes ffa60094
+ 00c2f558 bytes 02a70094
- 00c2f2e0 ["INT_ADD", "register:40f0:8", ["const:c2f2e0:8", "const:4:8"]]
- 00c2f2e0 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f564 ["INT_ADD", "register:40f0:8", ["const:c2f564:8", "const:4:8"]]
+ 00c2f564 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f2e0 bytes 0ca70094
+ 00c2f564 bytes 0fa70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2ae62b21fd0d4f2d08c4e37a8fbef3f"></a>

### [`00c2f2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f2e8.md) → [`00c2f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__xEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf3db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3db8.md) [`00c2d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d124.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 73.53% / 新版 73.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f5a8",
      "incomplete_value": false,
      "site": "00c2f5ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f324",
      "incomplete_value": false,
      "site": "00c2f328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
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
      "definition_site": "00c2f5b8",
      "incomplete_value": false,
      "site": "00c2f5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f334",
      "incomplete_value": false,
      "site": "00c2f340",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "definition_site": "00c2f5d4",
      "incomplete_value": true,
      "site": "00c2f5e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f350",
      "incomplete_value": true,
      "site": "00c2f35c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b50:8"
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
      "00c2f584",
      "READ",
      [
        "storage",
        "01128fe8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f590",
      "DATA",
      [
        "storage",
        "01128fd0",
        null,
        null
      ]
    ],
    [
      "00c2f5a8",
      "PARAM",
      [
        "storage",
        "01128fe8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f584",
      "READ",
      [
        "storage",
        "01129268",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f590",
      "DATA",
      [
        "storage",
        "01129250",
        null,
        null
      ]
    ],
    [
      "00c2f5a8",
      "PARAM",
      [
        "storage",
        "01129268",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f2e8.md#insn-00c2f328) · [`00c2f340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f2e8.md#insn-00c2f340) · [`00c2f35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f2e8.md#insn-00c2f35c)
- 新版 [`00c2f5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5ac) · [`00c2f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5c4) · [`00c2f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5e0)

~~~diff
- 00c2f328 ["INT_ADD", "register:40f0:8", ["const:c2f328:8", "const:4:8"]]
- 00c2f328 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f5ac ["INT_ADD", "register:40f0:8", ["const:c2f5ac:8", "const:4:8"]]
+ 00c2f5ac ["CALL", null, ["callee:00c59180:8"]]
- 00c2f328 bytes f2a60094
+ 00c2f5ac bytes f5a60094
- 00c2f340 ["INT_ADD", "register:40f0:8", ["const:c2f340:8", "const:4:8"]]
- 00c2f340 ["CALL", null, ["callee:00c2d3a8:8"]]
+ 00c2f5c4 ["INT_ADD", "register:40f0:8", ["const:c2f5c4:8", "const:4:8"]]
+ 00c2f5c4 ["CALL", null, ["callee:00c2d3a8:8"]]
- 00c2f340 bytes 79f7ff97
+ 00c2f5c4 bytes 79f7ff97
- 00c2f35c ["INT_ADD", "register:40f0:8", ["const:c2f35c:8", "const:4:8"]]
- 00c2f35c ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f5e0 ["INT_ADD", "register:40f0:8", ["const:c2f5e0:8", "const:4:8"]]
+ 00c2f5e0 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f35c bytes dda60094
+ 00c2f5e0 bytes e0a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7eb6d171eaf01169f23483db0a477ef"></a>

### [`00c2f388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f388.md) → [`00c2f60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__XEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f640",
      "incomplete_value": false,
      "site": "00c2f644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:270:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f3bc",
      "incomplete_value": false,
      "site": "00c2f3c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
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
      "definition_site": "00c2f658",
      "incomplete_value": true,
      "site": "00c2f664",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f3d4",
      "incomplete_value": true,
      "site": "00c2f3e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c98:8"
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
      "definition_site": "00c2f654",
      "incomplete_value": false,
      "site": "00c2f664",
      "value": [
        "leaf",
        "const:ca5b58:8"
      ]
    },
    "old": {
      "definition_site": "00c2f3d0",
      "incomplete_value": false,
      "site": "00c2f3e0",
      "value": [
        "leaf",
        "const:ca58c8:8"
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
      "00c2f620",
      "READ",
      [
        "storage",
        "01128ff0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f62c",
      "DATA",
      [
        "storage",
        "00ca58c8",
        null,
        null
      ]
    ],
    [
      "00c2f640",
      "PARAM",
      [
        "storage",
        "01128ff0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f620",
      "READ",
      [
        "storage",
        "01129270",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f62c",
      "DATA",
      [
        "storage",
        "00ca5b58",
        null,
        null
      ]
    ],
    [
      "00c2f640",
      "PARAM",
      [
        "storage",
        "01129270",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f388.md#insn-00c2f3c0) · [`00c2f3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f388.md#insn-00c2f3e0) · [`00c2f3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f388.md#insn-00c2f3ec)
- 新版 [`00c2f644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f644) · [`00c2f664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f664) · [`00c2f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f670)

~~~diff
- 00c2f3c0 ["INT_ADD", "register:40f0:8", ["const:c2f3c0:8", "const:4:8"]]
- 00c2f3c0 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f644 ["INT_ADD", "register:40f0:8", ["const:c2f644:8", "const:4:8"]]
+ 00c2f644 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f3c0 bytes cca60094
+ 00c2f644 bytes cfa60094
- 00c2f3e0 ["INT_ADD", "register:40f0:8", ["const:c2f3e0:8", "const:4:8"]]
- 00c2f3e0 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f664 ["INT_ADD", "register:40f0:8", ["const:c2f664:8", "const:4:8"]]
+ 00c2f664 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f3e0 bytes bca60094
+ 00c2f664 bytes bfa60094
- 00c2f3ec ["INT_ADD", "register:40f0:8", ["const:c2f3ec:8", "const:4:8"]]
- 00c2f3ec ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f670 ["INT_ADD", "register:40f0:8", ["const:c2f670:8", "const:4:8"]]
+ 00c2f670 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f3ec bytes c9a60094
+ 00c2f670 bytes cca60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74bc40739ba2d20fd4051ca410ebb528"></a>

### [`00c2f3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f3f4.md) → [`00c2f678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__XEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf3db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3db8.md) [`00c2d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d124.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 73.53% / 新版 73.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f6b4",
      "incomplete_value": false,
      "site": "00c2f6b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f430",
      "incomplete_value": false,
      "site": "00c2f434",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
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
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f6c4",
      "incomplete_value": false,
      "site": "00c2f6d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:278:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f440",
      "incomplete_value": false,
      "site": "00c2f44c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:ff8:8"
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
      "definition_site": "00c2f6e0",
      "incomplete_value": true,
      "site": "00c2f6ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f45c",
      "incomplete_value": true,
      "site": "00c2f468",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b50:8"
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
      "00c2f690",
      "READ",
      [
        "storage",
        "01129010",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f69c",
      "DATA",
      [
        "storage",
        "01128ff8",
        null,
        null
      ]
    ],
    [
      "00c2f6b4",
      "PARAM",
      [
        "storage",
        "01129010",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f690",
      "READ",
      [
        "storage",
        "01129290",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f69c",
      "DATA",
      [
        "storage",
        "01129278",
        null,
        null
      ]
    ],
    [
      "00c2f6b4",
      "PARAM",
      [
        "storage",
        "01129290",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f3f4.md#insn-00c2f434) · [`00c2f44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f3f4.md#insn-00c2f44c) · [`00c2f468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f3f4.md#insn-00c2f468)
- 新版 [`00c2f6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6b8) · [`00c2f6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6d0) · [`00c2f6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6ec)

~~~diff
- 00c2f434 ["INT_ADD", "register:40f0:8", ["const:c2f434:8", "const:4:8"]]
- 00c2f434 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f6b8 ["INT_ADD", "register:40f0:8", ["const:c2f6b8:8", "const:4:8"]]
+ 00c2f6b8 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f434 bytes afa60094
+ 00c2f6b8 bytes b2a60094
- 00c2f44c ["INT_ADD", "register:40f0:8", ["const:c2f44c:8", "const:4:8"]]
- 00c2f44c ["CALL", null, ["callee:00c2d3a8:8"]]
+ 00c2f6d0 ["INT_ADD", "register:40f0:8", ["const:c2f6d0:8", "const:4:8"]]
+ 00c2f6d0 ["CALL", null, ["callee:00c2d3a8:8"]]
- 00c2f44c bytes 36f7ff97
+ 00c2f6d0 bytes 36f7ff97
- 00c2f468 ["INT_ADD", "register:40f0:8", ["const:c2f468:8", "const:4:8"]]
- 00c2f468 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f6ec ["INT_ADD", "register:40f0:8", ["const:c2f6ec:8", "const:4:8"]]
+ 00c2f6ec ["CALL", null, ["callee:00c59160:8"]]
- 00c2f468 bytes 9aa60094
+ 00c2f6ec bytes 9da60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e5469dba0c3a016ea854db84cce17d9"></a>

### [`00c2f494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f494.md) → [`00c2f718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__cEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f74c",
      "incomplete_value": false,
      "site": "00c2f750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:298:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f4c8",
      "incomplete_value": false,
      "site": "00c2f4cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:18:8"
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
      "definition_site": "00c2f764",
      "incomplete_value": true,
      "site": "00c2f770",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f4e0",
      "incomplete_value": true,
      "site": "00c2f4ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c98:8"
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
      "definition_site": "00c2f760",
      "incomplete_value": false,
      "site": "00c2f770",
      "value": [
        "leaf",
        "const:ca5b70:8"
      ]
    },
    "old": {
      "definition_site": "00c2f4dc",
      "incomplete_value": false,
      "site": "00c2f4ec",
      "value": [
        "leaf",
        "const:ca58e0:8"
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
      "00c2f72c",
      "READ",
      [
        "storage",
        "01129018",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f738",
      "DATA",
      [
        "storage",
        "00ca58e0",
        null,
        "string"
      ]
    ],
    [
      "00c2f74c",
      "PARAM",
      [
        "storage",
        "01129018",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f72c",
      "READ",
      [
        "storage",
        "01129298",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f738",
      "DATA",
      [
        "storage",
        "00ca5b70",
        null,
        "string"
      ]
    ],
    [
      "00c2f74c",
      "PARAM",
      [
        "storage",
        "01129298",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f494.md#insn-00c2f4cc) · [`00c2f4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f494.md#insn-00c2f4ec) · [`00c2f4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f494.md#insn-00c2f4a4)
- 新版 [`00c2f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f750) · [`00c2f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f770) · [`00c2f728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f728)

~~~diff
- 00c2f4cc ["INT_ADD", "register:40f0:8", ["const:c2f4cc:8", "const:4:8"]]
- 00c2f4cc ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f750 ["INT_ADD", "register:40f0:8", ["const:c2f750:8", "const:4:8"]]
+ 00c2f750 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f4cc bytes 89a60094
+ 00c2f750 bytes 8ca60094
- 00c2f4ec ["INT_ADD", "register:40f0:8", ["const:c2f4ec:8", "const:4:8"]]
- 00c2f4ec ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f770 ["INT_ADD", "register:40f0:8", ["const:c2f770:8", "const:4:8"]]
+ 00c2f770 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f4ec bytes 79a60094
+ 00c2f770 bytes 7ca60094
- 00c2f4a4 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00c2f4a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c2f4a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c2f4a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2f728 ["COPY", "tmp:0:8", ["const:298:8"]]
+ 00c2f728 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2f728 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2f728 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c2f4a4 bytes 08610091
+ 00c2f728 bytes 08610a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-758121a5a9c0e2d2e2357446919d706a"></a>

### [`00c2f500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f500.md) → [`00c2f784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__cEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf3db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3db8.md) [`00c2d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d124.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 73.53% / 新版 73.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f7c0",
      "incomplete_value": false,
      "site": "00c2f7c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f53c",
      "incomplete_value": false,
      "site": "00c2f540",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:38:8"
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
      "definition_site": "00c2f7d0",
      "incomplete_value": false,
      "site": "00c2f7dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f54c",
      "incomplete_value": false,
      "site": "00c2f558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:20:8"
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
      "definition_site": "00c2f7ec",
      "incomplete_value": true,
      "site": "00c2f7f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f568",
      "incomplete_value": true,
      "site": "00c2f574",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b50:8"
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
      "00c2f79c",
      "READ",
      [
        "storage",
        "01129038",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f7a8",
      "DATA",
      [
        "storage",
        "01129020",
        null,
        null
      ]
    ],
    [
      "00c2f7c0",
      "PARAM",
      [
        "storage",
        "01129038",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f79c",
      "READ",
      [
        "storage",
        "011292b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f7a8",
      "DATA",
      [
        "storage",
        "011292a0",
        null,
        null
      ]
    ],
    [
      "00c2f7c0",
      "PARAM",
      [
        "storage",
        "011292b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f500.md#insn-00c2f540) · [`00c2f558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f500.md#insn-00c2f558) · [`00c2f574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f500.md#insn-00c2f574)
- 新版 [`00c2f7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7c4) · [`00c2f7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7dc) · [`00c2f7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7f8)

~~~diff
- 00c2f540 ["INT_ADD", "register:40f0:8", ["const:c2f540:8", "const:4:8"]]
- 00c2f540 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f7c4 ["INT_ADD", "register:40f0:8", ["const:c2f7c4:8", "const:4:8"]]
+ 00c2f7c4 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f540 bytes 6ca60094
+ 00c2f7c4 bytes 6fa60094
- 00c2f558 ["INT_ADD", "register:40f0:8", ["const:c2f558:8", "const:4:8"]]
- 00c2f558 ["CALL", null, ["callee:00c2d3a8:8"]]
+ 00c2f7dc ["INT_ADD", "register:40f0:8", ["const:c2f7dc:8", "const:4:8"]]
+ 00c2f7dc ["CALL", null, ["callee:00c2d3a8:8"]]
- 00c2f558 bytes f3f6ff97
+ 00c2f7dc bytes f3f6ff97
- 00c2f574 ["INT_ADD", "register:40f0:8", ["const:c2f574:8", "const:4:8"]]
- 00c2f574 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f7f8 ["INT_ADD", "register:40f0:8", ["const:c2f7f8:8", "const:4:8"]]
+ 00c2f7f8 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f574 bytes 57a60094
+ 00c2f7f8 bytes 5aa60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fced2ffdf55d8c91ff26f66f8297920"></a>

### [`00c2f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f5a0.md) → [`00c2f824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__rEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5880.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f858",
      "incomplete_value": false,
      "site": "00c2f85c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f5d4",
      "incomplete_value": false,
      "site": "00c2f5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:40:8"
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
      "definition_site": "00c2f870",
      "incomplete_value": true,
      "site": "00c2f87c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f5ec",
      "incomplete_value": true,
      "site": "00c2f5f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c98:8"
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
      "definition_site": "00c2f86c",
      "incomplete_value": false,
      "site": "00c2f87c",
      "value": [
        "leaf",
        "const:ca5b88:8"
      ]
    },
    "old": {
      "definition_site": "00c2f5e8",
      "incomplete_value": false,
      "site": "00c2f5f8",
      "value": [
        "leaf",
        "const:ca58f8:8"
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
      "00c2f838",
      "READ",
      [
        "storage",
        "01129040",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f844",
      "DATA",
      [
        "storage",
        "00ca58f8",
        null,
        null
      ]
    ],
    [
      "00c2f858",
      "PARAM",
      [
        "storage",
        "01129040",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f838",
      "READ",
      [
        "storage",
        "011292c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f844",
      "DATA",
      [
        "storage",
        "00ca5b88",
        null,
        null
      ]
    ],
    [
      "00c2f858",
      "PARAM",
      [
        "storage",
        "011292c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f5a0.md#insn-00c2f5d8) · [`00c2f5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f5a0.md#insn-00c2f5f8) · [`00c2f604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f5a0.md#insn-00c2f604)
- 新版 [`00c2f85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f85c) · [`00c2f87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f87c) · [`00c2f888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f888)

~~~diff
- 00c2f5d8 ["INT_ADD", "register:40f0:8", ["const:c2f5d8:8", "const:4:8"]]
- 00c2f5d8 ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f85c ["INT_ADD", "register:40f0:8", ["const:c2f85c:8", "const:4:8"]]
+ 00c2f85c ["CALL", null, ["callee:00c59180:8"]]
- 00c2f5d8 bytes 46a60094
+ 00c2f85c bytes 49a60094
- 00c2f5f8 ["INT_ADD", "register:40f0:8", ["const:c2f5f8:8", "const:4:8"]]
- 00c2f5f8 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f87c ["INT_ADD", "register:40f0:8", ["const:c2f87c:8", "const:4:8"]]
+ 00c2f87c ["CALL", null, ["callee:00c59160:8"]]
- 00c2f5f8 bytes 36a60094
+ 00c2f87c bytes 39a60094
- 00c2f604 ["INT_ADD", "register:40f0:8", ["const:c2f604:8", "const:4:8"]]
- 00c2f604 ["CALL", null, ["callee:00c591a0:8"]]
+ 00c2f888 ["INT_ADD", "register:40f0:8", ["const:c2f888:8", "const:4:8"]]
+ 00c2f888 ["CALL", null, ["callee:00c591a0:8"]]
- 00c2f604 bytes 43a60094
+ 00c2f888 bytes 46a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-431731fcdfc43ea7e46ae3584eb255a9"></a>

### [`00c2f60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f60c.md) → [`00c2f890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__rEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf3db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3db8.md) [`00c2d124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d124.md) [`00c58ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ed0.md) [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 73.53% / 新版 73.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f8cc",
      "incomplete_value": false,
      "site": "00c2f8d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f648",
      "incomplete_value": false,
      "site": "00c2f64c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:60:8"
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
      "definition_site": "00c2f8dc",
      "incomplete_value": false,
      "site": "00c2f8e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f658",
      "incomplete_value": false,
      "site": "00c2f664",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:48:8"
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
      "definition_site": "00c2f8f8",
      "incomplete_value": true,
      "site": "00c2f904",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:de0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f674",
      "incomplete_value": true,
      "site": "00c2f680",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b50:8"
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
      "00c2f8a8",
      "READ",
      [
        "storage",
        "01129060",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f8b4",
      "DATA",
      [
        "storage",
        "01129048",
        null,
        null
      ]
    ],
    [
      "00c2f8cc",
      "PARAM",
      [
        "storage",
        "01129060",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2f8a8",
      "READ",
      [
        "storage",
        "011292e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2f8b4",
      "DATA",
      [
        "storage",
        "011292c8",
        null,
        null
      ]
    ],
    [
      "00c2f8cc",
      "PARAM",
      [
        "storage",
        "011292e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f60c.md#insn-00c2f64c) · [`00c2f664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f60c.md#insn-00c2f664) · [`00c2f680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f60c.md#insn-00c2f680)
- 新版 [`00c2f8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f8d0) · [`00c2f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f8e8) · [`00c2f904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f904)

~~~diff
- 00c2f64c ["INT_ADD", "register:40f0:8", ["const:c2f64c:8", "const:4:8"]]
- 00c2f64c ["CALL", null, ["callee:00c59180:8"]]
+ 00c2f8d0 ["INT_ADD", "register:40f0:8", ["const:c2f8d0:8", "const:4:8"]]
+ 00c2f8d0 ["CALL", null, ["callee:00c59180:8"]]
- 00c2f64c bytes 29a60094
+ 00c2f8d0 bytes 2ca60094
- 00c2f664 ["INT_ADD", "register:40f0:8", ["const:c2f664:8", "const:4:8"]]
- 00c2f664 ["CALL", null, ["callee:00c2d3a8:8"]]
+ 00c2f8e8 ["INT_ADD", "register:40f0:8", ["const:c2f8e8:8", "const:4:8"]]
+ 00c2f8e8 ["CALL", null, ["callee:00c2d3a8:8"]]
- 00c2f664 bytes b0f6ff97
+ 00c2f8e8 bytes b0f6ff97
- 00c2f680 ["INT_ADD", "register:40f0:8", ["const:c2f680:8", "const:4:8"]]
- 00c2f680 ["CALL", null, ["callee:00c59160:8"]]
+ 00c2f904 ["INT_ADD", "register:40f0:8", ["const:c2f904:8", "const:4:8"]]
+ 00c2f904 ["CALL", null, ["callee:00c59160:8"]]
- 00c2f680 bytes 14a60094
+ 00c2f904 bytes 17a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e6cf689b484f0d60405652d9a46dad5"></a>

### [`00c2f6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f6ac.md) → [`00c2f930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md) _ZNSt6__ndk110__time_getC1EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fd40.md) · 呼出先 6件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c5ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffd0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2f984",
      "incomplete_value": false,
      "site": "00c2f994",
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
            "const:fc2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f700",
      "incomplete_value": false,
      "site": "00c2f710",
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
            "const:e1:8"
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
      "00c2f984",
      "PARAM",
      [
        "storage",
        "002b70e1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2f984",
      "PARAM",
      [
        "storage",
        "002b6fc2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f6ac.md#insn-00c2f710) · [`00c2f6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f6ac.md#insn-00c2f6d0) · [`00c2f6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f6ac.md#insn-00c2f6f8)
- 新版 [`00c2f994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f994) · [`00c2f954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f954) · [`00c2f97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f97c)

~~~diff
- 00c2f710 ["INT_ADD", "register:40f0:8", ["const:c2f710:8", "const:4:8"]]
- 00c2f710 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c2f994 ["INT_ADD", "register:40f0:8", ["const:c2f994:8", "const:4:8"]]
+ 00c2f994 ["CALL", null, ["callee:00c26c48:8"]]
- 00c2f710 bytes addcff97
+ 00c2f994 bytes addcff97
- 00c2f6d0 ["INT_ADD", "register:40f0:8", ["const:c2f6d0:8", "const:4:8"]]
- 00c2f6d0 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c2f954 ["INT_ADD", "register:40f0:8", ["const:c2f954:8", "const:4:8"]]
+ 00c2f954 ["CALL", null, ["callee:00c5e550:8"]]
- 00c2f6d0 bytes fcba0094
+ 00c2f954 bytes ffba0094
- 00c2f6f8 ["INT_ADD", "register:40f0:8", ["const:c2f6f8:8", "const:4:8"]]
- 00c2f6f8 ["CALL", null, ["callee:0043e148:8"]]
+ 00c2f97c ["INT_ADD", "register:40f0:8", ["const:c2f97c:8", "const:4:8"]]
+ 00c2f97c ["CALL", null, ["callee:0043e148:8"]]
- 00c2f6f8 bytes 903ae097
+ 00c2f97c bytes f339e097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b204c00a3f3af40d7a360d2a5cda341"></a>

### [`00c2f774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f774.md) → [`00c2f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md) _ZNSt6__ndk110__time_getC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fd50.md) · 呼出先 5件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md)
- 新版 呼出元 1件 [`00c5ffe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffe0.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.44% / 新版 97.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2fa50",
      "incomplete_value": false,
      "site": "00c2fa60",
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
            "const:fc2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f7cc",
      "incomplete_value": false,
      "site": "00c2f7dc",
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
            "const:e1:8"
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
      "00c2fa50",
      "PARAM",
      [
        "storage",
        "002b70e1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2fa50",
      "PARAM",
      [
        "storage",
        "002b6fc2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f7dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f774.md#insn-00c2f7dc) · [`00c2f7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f774.md#insn-00c2f7a8) · [`00c2f7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2f/00c2f774.md#insn-00c2f7c8)
- 新版 [`00c2fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa60) · [`00c2fa2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa2c) · [`00c2fa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa4c)

~~~diff
- 00c2f7dc ["INT_ADD", "register:40f0:8", ["const:c2f7dc:8", "const:4:8"]]
- 00c2f7dc ["CALL", null, ["callee:00c593e0:8"]]
+ 00c2fa60 ["INT_ADD", "register:40f0:8", ["const:c2fa60:8", "const:4:8"]]
+ 00c2fa60 ["CALL", null, ["callee:00c593e0:8"]]
- 00c2f7dc bytes 5da60094
+ 00c2fa60 bytes 60a60094
- 00c2f7a8 ["INT_ADD", "register:40f0:8", ["const:c2f7a8:8", "const:4:8"]]
- 00c2f7a8 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c2fa2c ["INT_ADD", "register:40f0:8", ["const:c2fa2c:8", "const:4:8"]]
+ 00c2fa2c ["CALL", null, ["callee:00c5e550:8"]]
- 00c2f7a8 bytes c6ba0094
+ 00c2fa2c bytes c9ba0094
- 00c2f7c8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00c2fa4c ["COPY", "register:4000:8", ["const:2b6000:8"]]
- 00c2f7c8 bytes 40b4ff90
+ 00c2fa4c bytes 20b4fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff943247eab51e2afa5ad8f17cea052e"></a>

### [`00c31d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c31/00c31d78.md) → [`00c31ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md) _ZNSt6__ndk118__time_get_storageIwE4initERKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fda0.md) · 呼出先 8件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b940.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md) [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md)
- 新版 呼出元 1件 [`00c60030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60030.md) · 呼出先 8件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbd0.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md) [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.08% / 新版 99.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32084",
      "incomplete_value": false,
      "site": "00c3208c",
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
            "const:7f1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c31e00",
      "incomplete_value": false,
      "site": "00c31e08",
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
            "const:87c:8"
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
      "definition_site": "00c321e4",
      "incomplete_value": false,
      "site": "00c321e8",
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
      "definition_site": "00c31f60",
      "incomplete_value": false,
      "site": "00c31f64",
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
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c324cc",
      "incomplete_value": false,
      "site": "00c324d0",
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
            "const:e0d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32248",
      "incomplete_value": false,
      "site": "00c3224c",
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
            "const:e98:8"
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
      "00c32084",
      "PARAM",
      [
        "storage",
        "002b287c",
        null,
        null
      ]
    ],
    [
      "00c321e4",
      "PARAM",
      [
        "storage",
        "002ac58e",
        null,
        null
      ]
    ],
    [
      "00c3236c",
      "PARAM",
      [
        "storage",
        "002af7c2",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c32084",
      "PARAM",
      [
        "storage",
        "002b27f1",
        null,
        null
      ]
    ],
    [
      "00c321e4",
      "PARAM",
      [
        "storage",
        "002ac503",
        null,
        null
      ]
    ],
    [
      "00c3236c",
      "PARAM",
      [
        "storage",
        "002af737",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c31e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c31/00c31d78.md#insn-00c31e08) · [`00c31f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c31/00c31d78.md#insn-00c31f64) · [`00c3224c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c31/00c31d78.md#insn-00c3224c)
- 新版 [`00c3208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c3208c) · [`00c321e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c321e8) · [`00c324d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c31/00c31ffc.md#insn-00c324d0)

~~~diff
- 00c31e08 ["INT_ADD", "register:40f0:8", ["const:c31e08:8", "const:4:8"]]
- 00c31e08 ["CALL", null, ["callee:00c5f990:8"]]
+ 00c3208c ["INT_ADD", "register:40f0:8", ["const:c3208c:8", "const:4:8"]]
+ 00c3208c ["CALL", null, ["callee:00c5f990:8"]]
- 00c31e08 bytes 3eb60094
+ 00c3208c bytes 41b60094
- 00c31f64 ["INT_ADD", "register:40f0:8", ["const:c31f64:8", "const:4:8"]]
- 00c31f64 ["CALL", null, ["callee:00c5f990:8"]]
+ 00c321e8 ["INT_ADD", "register:40f0:8", ["const:c321e8:8", "const:4:8"]]
+ 00c321e8 ["CALL", null, ["callee:00c5f990:8"]]
- 00c31f64 bytes e7b50094
+ 00c321e8 bytes eab50094
- 00c3224c ["INT_ADD", "register:40f0:8", ["const:c3224c:8", "const:4:8"]]
- 00c3224c ["CALL", null, ["callee:00c5f990:8"]]
+ 00c324d0 ["INT_ADD", "register:40f0:8", ["const:c324d0:8", "const:4:8"]]
+ 00c324d0 ["CALL", null, ["callee:00c5f990:8"]]
- 00c3224c bytes 2db50094
+ 00c324d0 bytes 30b50094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0b51f78ec7d4853541344351c5a2d80"></a>

### [`00c327f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c327f0.md) → [`00c32a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md) _ZNSt6__ndk118__time_get_storageIcEC1EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5fa60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa60.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c32abc",
      "incomplete_value": false,
      "site": "00c32ac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32838",
      "incomplete_value": false,
      "site": "00c3283c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:d40:8"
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
      "definition_site": "00c32adc",
      "incomplete_value": true,
      "site": "00c32ae0",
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
      "definition_site": "00c32858",
      "incomplete_value": true,
      "site": "00c3285c",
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
      "definition_site": "00c32af4",
      "incomplete_value": true,
      "site": "00c32af8",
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
      "definition_site": "00c32870",
      "incomplete_value": true,
      "site": "00c32874",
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
      "00c32ac0",
      "DATA",
      [
        "storage",
        "00c96d40",
        null,
        "undefined *"
      ]
    ],
    [
      "00c32ad4",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c32ae0",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c32ac0",
      "DATA",
      [
        "storage",
        "00c96fd0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c32ad4",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c32ae0",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c327f0.md#insn-00c32810) · [`00c32820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c327f0.md#insn-00c32820) · [`00c32830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c327f0.md#insn-00c32830)
- 新版 [`00c32a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32a94) · [`00c32aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32aa4) · [`00c32ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32a74.md#insn-00c32ab4)

~~~diff
- 00c32810 ["INT_ADD", "register:40f0:8", ["const:c32810:8", "const:4:8"]]
- 00c32810 ["CALL", null, ["callee:00c5ffd0:8"]]
+ 00c32a94 ["INT_ADD", "register:40f0:8", ["const:c32a94:8", "const:4:8"]]
+ 00c32a94 ["CALL", null, ["callee:00c5ffd0:8"]]
- 00c32810 bytes 4cb50094
+ 00c32a94 bytes 4fb50094
- 00c32820 ["INT_ADD", "register:40f0:8", ["const:c32820:8", "const:4:8"]]
- 00c32820 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c32aa4 ["INT_ADD", "register:40f0:8", ["const:c32aa4:8", "const:4:8"]]
+ 00c32aa4 ["CALL", null, ["callee:00c593c0:8"]]
- 00c32820 bytes 449a0094
+ 00c32aa4 bytes 479a0094
- 00c32830 ["INT_ADD", "register:40f0:8", ["const:c32830:8", "const:4:8"]]
- 00c32830 ["CALL", null, ["callee:00c5fcf0:8"]]
+ 00c32ab4 ["INT_ADD", "register:40f0:8", ["const:c32ab4:8", "const:4:8"]]
+ 00c32ab4 ["CALL", null, ["callee:00c5fcf0:8"]]
- 00c32830 bytes 8cb40094
+ 00c32ab4 bytes 8fb40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ed6dd03bb95fe311bb992cd0c9195b3"></a>

### [`00c32ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32ad0.md) → [`00c32d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md) _ZNSt6__ndk112ctype_bynameIcED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5fa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa80.md) [`00c5fdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fdb0.md) · 呼出先 3件 [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md)
- 新版 呼出元 2件 [`00c5fd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd10.md) [`00c60040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60040.md) · 呼出先 3件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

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
      "definition_site": "00c32d74",
      "incomplete_value": true,
      "site": "00c32d78",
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
      "definition_site": "00c32af0",
      "incomplete_value": true,
      "site": "00c32af4",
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
      "definition_site": "00c32d8c",
      "incomplete_value": true,
      "site": "00c32d90",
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
      "definition_site": "00c32b08",
      "incomplete_value": true,
      "site": "00c32b0c",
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
      "00c32d6c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c32d78",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c32d84",
      "READ",
      [
        "storage",
        "00c9ce68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c32d6c",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c32d78",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c32d84",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32ad0.md#insn-00c32ae0) · [`00c32ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32ad0.md#insn-00c32ae8) · [`00c32af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32ad0.md#insn-00c32af8)
- 新版 [`00c32d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d64) · [`00c32d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d6c) · [`00c32d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32d54.md#insn-00c32d7c)

~~~diff
- 00c32ae0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c32d64 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c32ae0 bytes 480300d0
+ 00c32d64 bytes 480300f0
- 00c32ae8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
- 00c32ae8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c32d6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
+ 00c32d6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c32ae8 bytes 083947f9
+ 00c32d6c bytes 088140f9
- 00c32af8 ["INT_ADD", "register:40f0:8", ["const:c32af8:8", "const:4:8"]]
- 00c32af8 ["CALL", null, ["callee:00c5e500:8"]]
+ 00c32d7c ["INT_ADD", "register:40f0:8", ["const:c32d7c:8", "const:4:8"]]
+ 00c32d7c ["CALL", null, ["callee:00c5e500:8"]]
- 00c32af8 bytes dead0094
+ 00c32d7c bytes e1ad0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6034866e238548f9fbb583f9b84d7adf"></a>

### [`00c32b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32b38.md) → [`00c32dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md) _ZNSt6__ndk118__time_get_storageIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f930.md) · 呼出先 7件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5fa70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa70.md)
- 新版 呼出元 1件 [`00c5fbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbc0.md) · 呼出先 7件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c32e04",
      "incomplete_value": false,
      "site": "00c32e08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32b80",
      "incomplete_value": false,
      "site": "00c32b84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:d40:8"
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
      "definition_site": "00c32e24",
      "incomplete_value": true,
      "site": "00c32e28",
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
      "definition_site": "00c32ba0",
      "incomplete_value": true,
      "site": "00c32ba4",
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
      "definition_site": "00c32e3c",
      "incomplete_value": true,
      "site": "00c32e40",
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
      "definition_site": "00c32bb8",
      "incomplete_value": true,
      "site": "00c32bbc",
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
      "00c32e08",
      "DATA",
      [
        "storage",
        "00c96d40",
        null,
        "undefined *"
      ]
    ],
    [
      "00c32e1c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c32e28",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c32e08",
      "DATA",
      [
        "storage",
        "00c96fd0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c32e1c",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c32e28",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32b38.md#insn-00c32b58) · [`00c32b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32b38.md#insn-00c32b68) · [`00c32b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32b38.md#insn-00c32b78)
- 新版 [`00c32ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32ddc) · [`00c32dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32dec) · [`00c32dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c32/00c32dbc.md#insn-00c32dfc)

~~~diff
- 00c32b58 ["INT_ADD", "register:40f0:8", ["const:c32b58:8", "const:4:8"]]
- 00c32b58 ["CALL", null, ["callee:00c5ffe0:8"]]
+ 00c32ddc ["INT_ADD", "register:40f0:8", ["const:c32ddc:8", "const:4:8"]]
+ 00c32ddc ["CALL", null, ["callee:00c5ffe0:8"]]
- 00c32b58 bytes 7eb40094
+ 00c32ddc bytes 81b40094
- 00c32b68 ["INT_ADD", "register:40f0:8", ["const:c32b68:8", "const:4:8"]]
- 00c32b68 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c32dec ["INT_ADD", "register:40f0:8", ["const:c32dec:8", "const:4:8"]]
+ 00c32dec ["CALL", null, ["callee:00c593c0:8"]]
- 00c32b68 bytes 72990094
+ 00c32dec bytes 75990094
- 00c32b78 ["INT_ADD", "register:40f0:8", ["const:c32b78:8", "const:4:8"]]
- 00c32b78 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00c32dfc ["INT_ADD", "register:40f0:8", ["const:c32dfc:8", "const:4:8"]]
+ 00c32dfc ["CALL", null, ["callee:00c5fd00:8"]]
- 00c32b78 bytes beb30094
+ 00c32dfc bytes c1b30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a332ded19ec2f0bd6db46a5c569eaa38"></a>

### [`00c32e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32e18.md) → [`00c3309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md) _ZNSt6__ndk118__time_get_storageIwEC1EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5fa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa90.md) [`00c5faa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faa0.md) [`00c5fd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fd40.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd20.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md) [`00c5ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffd0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c330e4",
      "incomplete_value": false,
      "site": "00c330e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c97000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c32e60",
      "incomplete_value": false,
      "site": "00c32e64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "definition_site": "00c33104",
      "incomplete_value": true,
      "site": "00c33108",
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
      "definition_site": "00c32e80",
      "incomplete_value": true,
      "site": "00c32e84",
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
      "00c330e8",
      "DATA",
      [
        "storage",
        "00c96dc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c330fc",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c33108",
      "DATA",
      [
        "storage",
        "00c948d8",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c330e8",
      "DATA",
      [
        "storage",
        "00c97050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c330fc",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c33108",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c32e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32e18.md#insn-00c32e38) · [`00c32e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32e18.md#insn-00c32e48) · [`00c32e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c32/00c32e18.md#insn-00c32e58)
- 新版 [`00c330bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330bc) · [`00c330cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330cc) · [`00c330dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3309c.md#insn-00c330dc)

~~~diff
- 00c32e38 ["INT_ADD", "register:40f0:8", ["const:c32e38:8", "const:4:8"]]
- 00c32e38 ["CALL", null, ["callee:00c5ffd0:8"]]
+ 00c330bc ["INT_ADD", "register:40f0:8", ["const:c330bc:8", "const:4:8"]]
+ 00c330bc ["CALL", null, ["callee:00c5ffd0:8"]]
- 00c32e38 bytes c2b30094
+ 00c330bc bytes c5b30094
- 00c32e48 ["INT_ADD", "register:40f0:8", ["const:c32e48:8", "const:4:8"]]
- 00c32e48 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c330cc ["INT_ADD", "register:40f0:8", ["const:c330cc:8", "const:4:8"]]
+ 00c330cc ["CALL", null, ["callee:00c593c0:8"]]
- 00c32e48 bytes ba980094
+ 00c330cc bytes bd980094
- 00c32e58 ["INT_ADD", "register:40f0:8", ["const:c32e58:8", "const:4:8"]]
- 00c32e58 ["CALL", null, ["callee:00c5fd20:8"]]
+ 00c330dc ["INT_ADD", "register:40f0:8", ["const:c330dc:8", "const:4:8"]]
+ 00c330dc ["CALL", null, ["callee:00c5fd20:8"]]
- 00c32e58 bytes 0eb30094
+ 00c330dc bytes 11b30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7fc87d3645c8975dd9bc9075d9de806"></a>

### [`00c33118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33118.md) → [`00c3339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md) _ZNSt6__ndk118__time_get_storageIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f940.md) · 呼出先 6件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5faa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faa0.md) [`00c5fab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fab0.md) [`00c5fd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fd50.md)
- 新版 呼出元 1件 [`00c5fbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbd0.md) · 呼出先 6件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md) [`00c5fd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd40.md) [`00c5ffe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffe0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c333e4",
      "incomplete_value": false,
      "site": "00c333e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c97000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33160",
      "incomplete_value": false,
      "site": "00c33164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c96000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "definition_site": "00c33404",
      "incomplete_value": true,
      "site": "00c33408",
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
      "definition_site": "00c33180",
      "incomplete_value": true,
      "site": "00c33184",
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
      "00c333e8",
      "DATA",
      [
        "storage",
        "00c96dc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c333fc",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c33408",
      "DATA",
      [
        "storage",
        "00c948d8",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c333e8",
      "DATA",
      [
        "storage",
        "00c97050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c333fc",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c33408",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33118.md#insn-00c33138) · [`00c33148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33118.md#insn-00c33148) · [`00c33158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33118.md#insn-00c33158)
- 新版 [`00c333bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333bc) · [`00c333cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333cc) · [`00c333dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c3339c.md#insn-00c333dc)

~~~diff
- 00c33138 ["INT_ADD", "register:40f0:8", ["const:c33138:8", "const:4:8"]]
- 00c33138 ["CALL", null, ["callee:00c5ffe0:8"]]
+ 00c333bc ["INT_ADD", "register:40f0:8", ["const:c333bc:8", "const:4:8"]]
+ 00c333bc ["CALL", null, ["callee:00c5ffe0:8"]]
- 00c33138 bytes 06b30094
+ 00c333bc bytes 09b30094
- 00c33148 ["INT_ADD", "register:40f0:8", ["const:c33148:8", "const:4:8"]]
- 00c33148 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c333cc ["INT_ADD", "register:40f0:8", ["const:c333cc:8", "const:4:8"]]
+ 00c333cc ["CALL", null, ["callee:00c593c0:8"]]
- 00c33148 bytes fa970094
+ 00c333cc bytes fd970094
- 00c33158 ["INT_ADD", "register:40f0:8", ["const:c33158:8", "const:4:8"]]
- 00c33158 ["CALL", null, ["callee:00c5fd40:8"]]
+ 00c333dc ["INT_ADD", "register:40f0:8", ["const:c333dc:8", "const:4:8"]]
+ 00c333dc ["CALL", null, ["callee:00c5fd40:8"]]
- 00c33158 bytes 56b20094
+ 00c333dc bytes 59b20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a356001496f62945f23bfc51dd3157d1"></a>

### [`00c339cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c339cc.md) → [`00c33c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md) _ZNSt6__ndk110__time_putC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f950.md) · 呼出先 5件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md)
- 新版 呼出元 1件 [`00c5fbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbe0.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.44% / 新版 97.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33ca8",
      "incomplete_value": false,
      "site": "00c33cb8",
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
            "const:7f4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33a24",
      "incomplete_value": false,
      "site": "00c33a34",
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
            "const:87f:8"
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
      "00c33ca8",
      "PARAM",
      [
        "storage",
        "002b287f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c33ca8",
      "PARAM",
      [
        "storage",
        "002b27f4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c339cc.md#insn-00c33a34) · [`00c33a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c339cc.md#insn-00c33a00) · [`00c33a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c339cc.md#insn-00c33a24)
- 新版 [`00c33cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33cb8) · [`00c33c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33c84) · [`00c33ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33c50.md#insn-00c33ca8)

~~~diff
- 00c33a34 ["INT_ADD", "register:40f0:8", ["const:c33a34:8", "const:4:8"]]
- 00c33a34 ["CALL", null, ["callee:00c593e0:8"]]
+ 00c33cb8 ["INT_ADD", "register:40f0:8", ["const:c33cb8:8", "const:4:8"]]
+ 00c33cb8 ["CALL", null, ["callee:00c593e0:8"]]
- 00c33a34 bytes c7950094
+ 00c33cb8 bytes ca950094
- 00c33a00 ["INT_ADD", "register:40f0:8", ["const:c33a00:8", "const:4:8"]]
- 00c33a00 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c33c84 ["INT_ADD", "register:40f0:8", ["const:c33c84:8", "const:4:8"]]
+ 00c33c84 ["CALL", null, ["callee:00c5e550:8"]]
- 00c33a00 bytes 30aa0094
+ 00c33c84 bytes 33aa0094
- 00c33a24 ["COPY", "tmp:0:8", ["const:87f:8"]]
- 00c33a24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c33a24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c33a24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c33ca8 ["COPY", "tmp:0:8", ["const:7f4:8"]]
+ 00c33ca8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c33ca8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c33ca8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c33a24 bytes 00fc2191
+ 00c33ca8 bytes 00d01f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41bdd456d1e10381ad4af3a237e8b1cf"></a>

### [`00c33a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33a68.md) → [`00c33cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md) _ZNSt6__ndk110__time_putD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fdf0.md) · 呼出先 4件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 1件 [`00c60080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60080.md) · 呼出先 4件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c33d68",
      "incomplete_value": true,
      "site": "00c33d68",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33ae4",
      "incomplete_value": true,
      "site": "00c33ae4",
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
            "const:d58:8"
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
      "definition_site": "00c33d20",
      "incomplete_value": true,
      "site": "00c33d24",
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
                "register:40a0:8"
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
      "definition_site": "00c33a9c",
      "incomplete_value": true,
      "site": "00c33aa0",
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
                "register:40a0:8"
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33d48",
      "incomplete_value": false,
      "site": "00c33d4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33ac4",
      "incomplete_value": false,
      "site": "00c33ac8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c33d0c",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33d1c",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c33d48",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c33d0c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33d1c",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c33d48",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33a68.md#insn-00c33ac8) · [`00c33ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33a68.md#insn-00c33ae0) · [`00c33ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33a68.md#insn-00c33ae4)
- 新版 [`00c33d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d4c) · [`00c33d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d64) · [`00c33d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33cec.md#insn-00c33d68)

~~~diff
- 00c33ac8 ["INT_ADD", "register:40f0:8", ["const:c33ac8:8", "const:4:8"]]
- 00c33ac8 ["CALL", null, ["callee:00c59180:8"]]
+ 00c33d4c ["INT_ADD", "register:40f0:8", ["const:c33d4c:8", "const:4:8"]]
+ 00c33d4c ["CALL", null, ["callee:00c59180:8"]]
- 00c33ac8 bytes 0a950094
+ 00c33d4c bytes 0d950094
- 00c33ae0 ["INT_ADD", "register:40f0:8", ["const:c33ae0:8", "const:4:8"]]
- 00c33ae0 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c33d64 ["INT_ADD", "register:40f0:8", ["const:c33d64:8", "const:4:8"]]
+ 00c33d64 ["CALL", null, ["callee:00c5e550:8"]]
- 00c33ae0 bytes f8a90094
+ 00c33d64 bytes fba90094
- 00c33ae4 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d58:8"]]
- 00c33ae4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c33d68 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd8:8"]]
+ 00c33d68 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c33ae4 bytes a0ae06f9
+ 00c33d68 bytes a0ee07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0309d93b185e910aa8b1ad31bfc1d382"></a>

### [`00c33b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33b14.md) → [`00c33d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md) _ZNSt6__ndk117moneypunct_bynameIcLb0EE4initEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f970.md) · 呼出先 15件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md)
- 新版 呼出元 1件 [`00c5fc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc00.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.53% / 新版 99.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c340c0",
      "incomplete_value": false,
      "site": "00c340d0",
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
            "const:7e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c33e3c",
      "incomplete_value": false,
      "site": "00c33e4c",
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
            "const:874:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c340c0",
      "PARAM",
      [
        "storage",
        "002b1874",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c340c0",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c33e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33b14.md#insn-00c33e4c) · [`00c33b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33b14.md#insn-00c33b40) · [`00c33b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c33/00c33b14.md#insn-00c33b50)
- 新版 [`00c340d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c340d0) · [`00c33dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c33dc4) · [`00c33dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c33/00c33d98.md#insn-00c33dd4)

~~~diff
- 00c33e4c ["INT_ADD", "register:40f0:8", ["const:c33e4c:8", "const:4:8"]]
- 00c33e4c ["CALL", null, ["callee:00c26c48:8"]]
+ 00c340d0 ["INT_ADD", "register:40f0:8", ["const:c340d0:8", "const:4:8"]]
+ 00c340d0 ["CALL", null, ["callee:00c26c48:8"]]
- 00c33e4c bytes decaff97
+ 00c340d0 bytes decaff97
- 00c33b40 ["INT_ADD", "register:40f0:8", ["const:c33b40:8", "const:4:8"]]
- 00c33b40 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c33dc4 ["INT_ADD", "register:40f0:8", ["const:c33dc4:8", "const:4:8"]]
+ 00c33dc4 ["CALL", null, ["callee:00c5e550:8"]]
- 00c33b40 bytes e0a90094
+ 00c33dc4 bytes e3a90094
- 00c33b50 ["INT_ADD", "register:40f0:8", ["const:c33b50:8", "const:4:8"]]
- 00c33b50 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c33dd4 ["INT_ADD", "register:40f0:8", ["const:c33dd4:8", "const:4:8"]]
+ 00c33dd4 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c33b50 bytes b0ae0094
+ 00c33dd4 bytes b3ae0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd42a55163b3da805fc6e2512e1c9722"></a>

### [`00c34810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c34/00c34810.md) → [`00c34a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md) _ZNSt6__ndk117moneypunct_bynameIwLb0EE4initEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f990.md) · 呼出先 17件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`006d7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c2d628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d628.md)
- 新版 呼出元 1件 [`00c5fc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc20.md) · 呼出先 17件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`006d7af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.78% / 新版 99.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c35164",
      "incomplete_value": true,
      "site": "00c35174",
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
            "const:7e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c34ee0",
      "incomplete_value": true,
      "site": "00c34ef0",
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
            "const:874:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c35164",
      "PARAM",
      [
        "storage",
        "002b1874",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c35164",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c34ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c34/00c34810.md#insn-00c34ef0) · [`00c34840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c34/00c34810.md#insn-00c34840) · [`00c34850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c34/00c34810.md#insn-00c34850)
- 新版 [`00c35174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c35174) · [`00c34ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c34ac4) · [`00c34ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c34/00c34a94.md#insn-00c34ad4)

~~~diff
- 00c34ef0 ["INT_ADD", "register:40f0:8", ["const:c34ef0:8", "const:4:8"]]
- 00c34ef0 ["CALL", null, ["callee:00c26c48:8"]]
+ 00c35174 ["INT_ADD", "register:40f0:8", ["const:c35174:8", "const:4:8"]]
+ 00c35174 ["CALL", null, ["callee:00c26c48:8"]]
- 00c34ef0 bytes b5c6ff97
+ 00c35174 bytes b5c6ff97
- 00c34840 ["INT_ADD", "register:40f0:8", ["const:c34840:8", "const:4:8"]]
- 00c34840 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c34ac4 ["INT_ADD", "register:40f0:8", ["const:c34ac4:8", "const:4:8"]]
+ 00c34ac4 ["CALL", null, ["callee:00c5e550:8"]]
- 00c34840 bytes a0a60094
+ 00c34ac4 bytes a3a60094
- 00c34850 ["INT_ADD", "register:40f0:8", ["const:c34850:8", "const:4:8"]]
- 00c34850 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c34ad4 ["INT_ADD", "register:40f0:8", ["const:c34ad4:8", "const:4:8"]]
+ 00c34ad4 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c34850 bytes 70ab0094
+ 00c34ad4 bytes 73ab0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecaecd45e3af1fd0b7122939c3f1a3f3"></a>

### [`00c3550c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c3550c.md) → [`00c35790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md) _ZNSt6__ndk117moneypunct_bynameIwLb1EE4initEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9a0.md) · 呼出先 17件 [`0043e138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043e138.md) [`006d7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aec.md) [`00bf3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3028.md) [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) [`00c2d628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2d/00c2d628.md)
- 新版 呼出元 1件 [`00c5fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc30.md) · 呼出先 17件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`006d7af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7af8.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.78% / 新版 99.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c35e60",
      "incomplete_value": false,
      "site": "00c35e70",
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
            "const:7e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35bdc",
      "incomplete_value": false,
      "site": "00c35bec",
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
            "const:874:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c35e60",
      "PARAM",
      [
        "storage",
        "002b1874",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c35e60",
      "PARAM",
      [
        "storage",
        "002b17e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c35bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c3550c.md#insn-00c35bec) · [`00c3553c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c3550c.md#insn-00c3553c) · [`00c3554c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c3550c.md#insn-00c3554c)
- 新版 [`00c35e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c35e70) · [`00c357c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c357c0) · [`00c357d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c35/00c35790.md#insn-00c357d0)

~~~diff
- 00c35bec ["INT_ADD", "register:40f0:8", ["const:c35bec:8", "const:4:8"]]
- 00c35bec ["CALL", null, ["callee:00c26c48:8"]]
+ 00c35e70 ["INT_ADD", "register:40f0:8", ["const:c35e70:8", "const:4:8"]]
+ 00c35e70 ["CALL", null, ["callee:00c26c48:8"]]
- 00c35bec bytes 76c3ff97
+ 00c35e70 bytes 76c3ff97
- 00c3553c ["INT_ADD", "register:40f0:8", ["const:c3553c:8", "const:4:8"]]
- 00c3553c ["CALL", null, ["callee:00c5e550:8"]]
+ 00c357c0 ["INT_ADD", "register:40f0:8", ["const:c357c0:8", "const:4:8"]]
+ 00c357c0 ["CALL", null, ["callee:00c5e550:8"]]
- 00c3553c bytes 61a30094
+ 00c357c0 bytes 64a30094
- 00c3554c ["INT_ADD", "register:40f0:8", ["const:c3554c:8", "const:4:8"]]
- 00c3554c ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c357d0 ["INT_ADD", "register:40f0:8", ["const:c357d0:8", "const:4:8"]]
+ 00c357d0 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c3554c bytes 31a80094
+ 00c357d0 bytes 34a80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cabbb8446dc8dbe7090b9f6905938a38"></a>

### [`00c35e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c35e4c.md) → [`00c360d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md) _ZNSt6__ndk17codecvtIwc9mbstate_tED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c5b920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b920.md) [`00c5fbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbb0.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c5bbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbb0.md) [`00c5fe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe40.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 68.29% / 新版 68.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c360f8",
      "incomplete_value": true,
      "site": "00c360fc",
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
      "definition_site": "00c35e74",
      "incomplete_value": true,
      "site": "00c35e78",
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
    "kind": "store_destination",
    "new": {
      "definition_site": "00c36160",
      "incomplete_value": true,
      "site": "00c36160",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c35edc",
      "incomplete_value": true,
      "site": "00c35edc",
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
            "const:d58:8"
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
      "definition_site": "00c36114",
      "incomplete_value": true,
      "site": "00c36118",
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
                "register:40a0:8"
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
      "definition_site": "00c35e90",
      "incomplete_value": true,
      "site": "00c35e94",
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
                "register:40a0:8"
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
      "00c360f0",
      "READ",
      [
        "storage",
        "00c9ce80",
        null,
        "pointer"
      ]
    ],
    [
      "00c360fc",
      "DATA",
      [
        "storage",
        "00c94960",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c36108",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c360f0",
      "READ",
      [
        "storage",
        "00c9d110",
        null,
        "pointer"
      ]
    ],
    [
      "00c360fc",
      "DATA",
      [
        "storage",
        "00c94bf0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c36108",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c35ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c35e4c.md#insn-00c35ec0) · [`00c35ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c35e4c.md#insn-00c35ed8) · [`00c35edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c35/00c35e4c.md#insn-00c35edc)
- 新版 [`00c36144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c36144) · [`00c3615c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c3615c) · [`00c36160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c360d0.md#insn-00c36160)

~~~diff
- 00c35ec0 ["INT_ADD", "register:40f0:8", ["const:c35ec0:8", "const:4:8"]]
- 00c35ec0 ["CALL", null, ["callee:00c59180:8"]]
+ 00c36144 ["INT_ADD", "register:40f0:8", ["const:c36144:8", "const:4:8"]]
+ 00c36144 ["CALL", null, ["callee:00c59180:8"]]
- 00c35ec0 bytes 0c8c0094
+ 00c36144 bytes 0f8c0094
- 00c35ed8 ["INT_ADD", "register:40f0:8", ["const:c35ed8:8", "const:4:8"]]
- 00c35ed8 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c3615c ["INT_ADD", "register:40f0:8", ["const:c3615c:8", "const:4:8"]]
+ 00c3615c ["CALL", null, ["callee:00c5e550:8"]]
- 00c35ed8 bytes faa00094
+ 00c3615c bytes fda00094
- 00c35edc ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:d58:8"]]
- 00c35edc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c36160 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:fd8:8"]]
+ 00c36160 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c35edc bytes a0ae06f9
+ 00c36160 bytes a0ee07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bac25a85e043ee04059eb7000808713"></a>

### [`00c364d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c364d0.md) → [`00c36754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md) FUN_00c36754

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c36564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36564.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 1件 [`00c367e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c367e8.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36774",
      "incomplete_value": true,
      "site": "00c36778",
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
      "definition_site": "00c364f0",
      "incomplete_value": true,
      "site": "00c364f4",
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
      "00c3676c",
      "READ",
      [
        "storage",
        "00c9ce38",
        null,
        "pointer"
      ]
    ],
    [
      "00c36778",
      "DATA",
      [
        "storage",
        "00c964a0",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c3676c",
      "READ",
      [
        "storage",
        "00c9d0c8",
        null,
        "pointer"
      ]
    ],
    [
      "00c36778",
      "DATA",
      [
        "storage",
        "00c96730",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c364e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c364d0.md#insn-00c364e0) · [`00c364e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c364d0.md#insn-00c364e8) · [`00c36518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c364d0.md#insn-00c36518)
- 新版 [`00c36764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c36764) · [`00c3676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c3676c) · [`00c3679c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36754.md#insn-00c3679c)

~~~diff
- 00c364e0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c36764 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c364e0 bytes 280300d0
+ 00c36764 bytes 280300f0
- 00c364e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e38:8"]]
- 00c364e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3676c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c8:8"]]
+ 00c3676c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c364e8 bytes 081d47f9
+ 00c3676c bytes 086540f9
- 00c36518 ["INT_ADD", "register:40f0:8", ["const:c36518:8", "const:4:8"]]
- 00c36518 ["CALL", null, ["callee:00c591e0:8"]]
+ 00c3679c ["INT_ADD", "register:40f0:8", ["const:c3679c:8", "const:4:8"]]
+ 00c3679c ["CALL", null, ["callee:00c591e0:8"]]
- 00c36518 bytes 8e8a0094
+ 00c3679c bytes 918a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae8e3aee11ddf9862b515162114679fe"></a>

### [`00c36590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36590.md) → [`00c36814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md) FUN_00c36814

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c36624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36624.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 1件 [`00c368a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368a8.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c36834",
      "incomplete_value": true,
      "site": "00c36838",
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
      "definition_site": "00c365b0",
      "incomplete_value": true,
      "site": "00c365b4",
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
      "00c3682c",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c36838",
      "DATA",
      [
        "storage",
        "00c96528",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c3682c",
      "READ",
      [
        "storage",
        "00c9d0d0",
        null,
        "pointer"
      ]
    ],
    [
      "00c36838",
      "DATA",
      [
        "storage",
        "00c967b8",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c365a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36590.md#insn-00c365a0) · [`00c365a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36590.md#insn-00c365a8) · [`00c365d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36590.md#insn-00c365d8)
- 新版 [`00c36824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c36824) · [`00c3682c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c3682c) · [`00c3685c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36814.md#insn-00c3685c)

~~~diff
- 00c365a0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c36824 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c365a0 bytes 280300d0
+ 00c36824 bytes 280300f0
- 00c365a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e40:8"]]
- 00c365a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3682c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d0:8"]]
+ 00c3682c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c365a8 bytes 082147f9
+ 00c3682c bytes 086940f9
- 00c365d8 ["INT_ADD", "register:40f0:8", ["const:c365d8:8", "const:4:8"]]
- 00c365d8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00c3685c ["INT_ADD", "register:40f0:8", ["const:c3685c:8", "const:4:8"]]
+ 00c3685c ["CALL", null, ["callee:00c591e0:8"]]
- 00c365d8 bytes 5e8a0094
+ 00c3685c bytes 618a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1909c3871ba2f1ff54a88018e6031bbe"></a>

### [`00c36650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36650.md) → [`00c368d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md) FUN_00c368d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c366e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c366e4.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md)
- 新版 呼出元 1件 [`00c36968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36968.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c368f4",
      "incomplete_value": true,
      "site": "00c368f8",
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
      "definition_site": "00c36670",
      "incomplete_value": true,
      "site": "00c36674",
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
      "00c368ec",
      "READ",
      [
        "storage",
        "00c9ce48",
        null,
        "pointer"
      ]
    ],
    [
      "00c368f8",
      "DATA",
      [
        "storage",
        "00c965b0",
        null,
        "undefined1[112]"
      ]
    ]
  ],
  "added": [
    [
      "00c368ec",
      "READ",
      [
        "storage",
        "00c9d0d8",
        null,
        "pointer"
      ]
    ],
    [
      "00c368f8",
      "DATA",
      [
        "storage",
        "00c96840",
        null,
        "undefined1[112]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c36660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36650.md#insn-00c36660) · [`00c36668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36650.md#insn-00c36668) · [`00c36698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36650.md#insn-00c36698)
- 新版 [`00c368e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c368e4) · [`00c368ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c368ec) · [`00c3691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c368d4.md#insn-00c3691c)

~~~diff
- 00c36660 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c368e4 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c36660 bytes 280300d0
+ 00c368e4 bytes 280300f0
- 00c36668 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
- 00c36668 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c368ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d8:8"]]
+ 00c368ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c36668 bytes 082547f9
+ 00c368ec bytes 086d40f9
- 00c36698 ["INT_ADD", "register:40f0:8", ["const:c36698:8", "const:4:8"]]
- 00c36698 ["CALL", null, ["callee:00c591e0:8"]]
+ 00c3691c ["INT_ADD", "register:40f0:8", ["const:c3691c:8", "const:4:8"]]
+ 00c3691c ["CALL", null, ["callee:00c591e0:8"]]
- 00c36698 bytes 2e8a0094
+ 00c3691c bytes 318a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23c7ec81d4015943112d4b857f1be1be"></a>

### [`00c36960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36960.md) → [`00c36be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md) FUN_00c36be4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c25964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c25/00c25964.md) [`00c36978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36978.md) [`00c36ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36ad4.md) · 呼出先 1件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md)
- 新版 呼出元 3件 [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) [`00c36bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c36bf4",
      "incomplete_value": false,
      "site": "00c36bf8",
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
      "definition_site": "00c36970",
      "incomplete_value": false,
      "site": "00c36974",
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
      "00c36bf4",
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
      "00c36bf4",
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

- 旧版 [`00c36974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36960.md#insn-00c36974) · [`00c3696c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36960.md#insn-00c3696c) · [`00c36970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c36/00c36960.md#insn-00c36970)
- 新版 [`00c36bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf8) · [`00c36bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf0) · [`00c36bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md#insn-00c36bf4)

~~~diff
- 00c36974 ["INT_ADD", "register:40f0:8", ["const:c36974:8", "const:4:8"]]
- 00c36974 ["CALL", null, ["callee:0043bae8:8"]]
+ 00c36bf8 ["INT_ADD", "register:40f0:8", ["const:c36bf8:8", "const:4:8"]]
+ 00c36bf8 ["CALL", null, ["callee:0043bae8:8"]]
- 00c36974 bytes 5914e097
+ 00c36bf8 bytes bc13e097
- 00c3696c ["COPY", "register:4000:8", ["const:2b8000:8"]]
+ 00c36bf0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00c3696c bytes 00b4ffd0
+ 00c36bf0 bytes 00b4ffb0
- 00c36970 ["COPY", "tmp:0:8", ["const:5b:8"]]
- 00c36970 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c36970 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c36970 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c36bf4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
+ 00c36bf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c36bf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c36bf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c36970 bytes 006c0191
+ 00c36bf4 bytes 001c3f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff2933b1d6cdc9c258c48feb162272a2"></a>

### [`00c37048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37048.md) → [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) FUN_00c372cc

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 96件 [`00c0891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c0891c.md) [`00c0b5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b5c4.md) [`00c0bdf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bdf4.md) [`00c0ea38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0ea38.md) [`00c0f11c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0f/00c0f11c.md) · 呼出先 1件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md)
- 新版 呼出元 96件 [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) [`00c0c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md) [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) [`00c0f3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md) · 呼出先 1件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c372f0",
      "incomplete_value": true,
      "site": "00c372f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:138:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3706c",
      "incomplete_value": true,
      "site": "00c37070",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ea8:8"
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
      "00c372f0",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c372f0",
      "PARAM",
      [
        "storage",
        "01128ec0",
        "_ZNSt6__ndk16locale2id9__next_idE",
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00c372f0",
      "READ",
      [
        "storage",
        "00c9d138",
        null,
        "pointer"
      ]
    ],
    [
      "00c372f0",
      "PARAM",
      [
        "storage",
        "01129140",
        "_ZNSt6__ndk16locale2id9__next_idE",
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37048.md#insn-00c37070) · [`00c3705c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37048.md#insn-00c3705c) · [`00c3706c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37048.md#insn-00c3706c)
- 新版 [`00c372f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372f4) · [`00c372e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372e0) · [`00c372f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md#insn-00c372f0)

~~~diff
- 00c37070 ["INT_ADD", "register:40f0:8", ["const:c37070:8", "const:4:8"]]
- 00c37070 ["CALL", null, ["callee:00c54fc0:8"]]
+ 00c372f4 ["INT_ADD", "register:40f0:8", ["const:c372f4:8", "const:4:8"]]
+ 00c372f4 ["CALL", null, ["callee:00c54fc0:8"]]
- 00c37070 bytes 30770094
+ 00c372f4 bytes 33770094
- 00c3705c ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c372e0 ["COPY", "register:4008:8", ["const:c9d000:8"]]
- 00c3705c bytes 210300b0
+ 00c372e0 bytes 210300d0
- 00c3706c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:ea8:8"]]
- 00c3706c ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c372f0 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:138:8"]]
+ 00c372f0 ["LOAD", "register:4008:8", ["const:1b1:8", "tmp:0:8"]]
- 00c3706c bytes 215447f9
+ 00c372f0 bytes 219c40f9
~~~


<a id="compare-8ab2ae6e98bb0e417b6ae9ee3e3969a8"></a>

### [`00c3708c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3708c.md) → [`00c37310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md) FUN_00c37310

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c593a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c593a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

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
      "definition_site": "00c37330",
      "incomplete_value": true,
      "site": "00c37334",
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
      "definition_site": "00c370ac",
      "incomplete_value": true,
      "site": "00c370b0",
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
      "definition_site": "00c37348",
      "incomplete_value": true,
      "site": "00c3734c",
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
      "definition_site": "00c370c4",
      "incomplete_value": true,
      "site": "00c370c8",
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
      "00c37328",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c37334",
      "DATA",
      [
        "storage",
        "00c94870",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c37340",
      "READ",
      [
        "storage",
        "00c9ce68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c37328",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c37334",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c37340",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3709c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3708c.md#insn-00c3709c) · [`00c370a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3708c.md#insn-00c370a4) · [`00c370b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3708c.md#insn-00c370b4)
- 新版 [`00c37320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37320) · [`00c37328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37328) · [`00c37338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37310.md#insn-00c37338)

~~~diff
- 00c3709c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c37320 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c3709c bytes 280300b0
+ 00c37320 bytes 280300d0
- 00c370a4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
- 00c370a4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c37328 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
+ 00c37328 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c370a4 bytes 083947f9
+ 00c37328 bytes 088140f9
- 00c370b4 ["INT_ADD", "register:40f0:8", ["const:c370b4:8", "const:4:8"]]
- 00c370b4 ["CALL", null, ["callee:00c5e500:8"]]
+ 00c37338 ["INT_ADD", "register:40f0:8", ["const:c37338:8", "const:4:8"]]
+ 00c37338 ["CALL", null, ["callee:00c5e500:8"]]
- 00c370b4 bytes 6f9c0094
+ 00c37338 bytes 729c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55ef9fec8f2445656e29df758025c6cc"></a>

### [`00c370fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c370fc.md) → [`00c37380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md) FUN_00c37380

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e270.md) [`00c5faa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faa0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md) [`00c5fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd30.md)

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
      "definition_site": "00c373a0",
      "incomplete_value": true,
      "site": "00c373a4",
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
      "definition_site": "00c3711c",
      "incomplete_value": true,
      "site": "00c37120",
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
      "00c37398",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c373a4",
      "DATA",
      [
        "storage",
        "00c948d8",
        null,
        "undefined1[136]"
      ]
    ]
  ],
  "added": [
    [
      "00c37398",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c373a4",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3710c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c370fc.md#insn-00c3710c) · [`00c37114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c370fc.md#insn-00c37114) · [`00c37124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c370fc.md#insn-00c37124)
- 新版 [`00c37390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c37390) · [`00c37398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c37398) · [`00c373a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37380.md#insn-00c373a8)

~~~diff
- 00c3710c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c37390 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c3710c bytes 280300b0
+ 00c37390 bytes 280300d0
- 00c37114 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e78:8"]]
- 00c37114 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c37398 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
+ 00c37398 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c37114 bytes 083d47f9
+ 00c37398 bytes 088540f9
- 00c37124 ["INT_ADD", "register:40f0:8", ["const:c37124:8", "const:4:8"]]
- 00c37124 ["CALL", null, ["callee:00c5e500:8"]]
+ 00c373a8 ["INT_ADD", "register:40f0:8", ["const:c373a8:8", "const:4:8"]]
+ 00c373a8 ["CALL", null, ["callee:00c5e500:8"]]
- 00c37124 bytes 539c0094
+ 00c373a8 bytes 569c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e0fcfb373b2dbf7cc6105ebfd660662"></a>

### [`00c371fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md) → [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) FUN_00c37480

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0901c.md) [`00c0c4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4fc.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1f0.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c092a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md) [`00c0c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e480.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 86.76% / 新版 86.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3757c",
      "incomplete_value": true,
      "site": "00c3757c",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c372f8",
      "incomplete_value": true,
      "site": "00c372f8",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c374d8",
      "incomplete_value": true,
      "site": "00c374e8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37254",
      "incomplete_value": true,
      "site": "00c37264",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3755c",
      "incomplete_value": false,
      "site": "00c37560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c372d8",
      "incomplete_value": false,
      "site": "00c372dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c374d0",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c374d8",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3755c",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c374d0",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c374d8",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3755c",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md#insn-00c37264) · [`00c372dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md#insn-00c372dc) · [`00c372f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md#insn-00c372f4)
- 新版 [`00c374e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c374e8) · [`00c37560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c37560) · [`00c37578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md#insn-00c37578)

~~~diff
- 00c37264 ["INT_ADD", "register:40f0:8", ["const:c37264:8", "const:4:8"]]
- 00c37264 ["CALL", null, ["callee:00c5e480:8"]]
+ 00c374e8 ["INT_ADD", "register:40f0:8", ["const:c374e8:8", "const:4:8"]]
+ 00c374e8 ["CALL", null, ["callee:00c5e480:8"]]
- 00c37264 bytes e39b0094
+ 00c374e8 bytes e69b0094
- 00c372dc ["INT_ADD", "register:40f0:8", ["const:c372dc:8", "const:4:8"]]
- 00c372dc ["CALL", null, ["callee:00c59180:8"]]
+ 00c37560 ["INT_ADD", "register:40f0:8", ["const:c37560:8", "const:4:8"]]
+ 00c37560 ["CALL", null, ["callee:00c59180:8"]]
- 00c372dc bytes 05870094
+ 00c37560 bytes 08870094
- 00c372f4 ["INT_ADD", "register:40f0:8", ["const:c372f4:8", "const:4:8"]]
- 00c372f4 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37578 ["INT_ADD", "register:40f0:8", ["const:c37578:8", "const:4:8"]]
+ 00c37578 ["CALL", null, ["callee:00c5e550:8"]]
- 00c372f4 bytes f39b0094
+ 00c37578 bytes f69b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9194325f8c4ac04860119bc60c17996c"></a>

### [`00c37324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md) → [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) FUN_00c375a8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c09458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09458.md) [`00c0c92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c92c.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1f0.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c096dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md) [`00c0cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e480.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c376a4",
      "incomplete_value": true,
      "site": "00c376a4",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37420",
      "incomplete_value": true,
      "site": "00c37420",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37600",
      "incomplete_value": true,
      "site": "00c37610",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3737c",
      "incomplete_value": true,
      "site": "00c3738c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37684",
      "incomplete_value": false,
      "site": "00c37688",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37400",
      "incomplete_value": false,
      "site": "00c37404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c375f8",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37600",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37684",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c375f8",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37600",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37684",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3738c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md#insn-00c3738c) · [`00c37404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md#insn-00c37404) · [`00c3741c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md#insn-00c3741c)
- 新版 [`00c37610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c37610) · [`00c37688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c37688) · [`00c376a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md#insn-00c376a0)

~~~diff
- 00c3738c ["INT_ADD", "register:40f0:8", ["const:c3738c:8", "const:4:8"]]
- 00c3738c ["CALL", null, ["callee:00c5e480:8"]]
+ 00c37610 ["INT_ADD", "register:40f0:8", ["const:c37610:8", "const:4:8"]]
+ 00c37610 ["CALL", null, ["callee:00c5e480:8"]]
- 00c3738c bytes 999b0094
+ 00c37610 bytes 9c9b0094
- 00c37404 ["INT_ADD", "register:40f0:8", ["const:c37404:8", "const:4:8"]]
- 00c37404 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37688 ["INT_ADD", "register:40f0:8", ["const:c37688:8", "const:4:8"]]
+ 00c37688 ["CALL", null, ["callee:00c59180:8"]]
- 00c37404 bytes bb860094
+ 00c37688 bytes be860094
- 00c3741c ["INT_ADD", "register:40f0:8", ["const:c3741c:8", "const:4:8"]]
- 00c3741c ["CALL", null, ["callee:00c5e550:8"]]
+ 00c376a0 ["INT_ADD", "register:40f0:8", ["const:c376a0:8", "const:4:8"]]
+ 00c376a0 ["CALL", null, ["callee:00c5e550:8"]]
- 00c3741c bytes a99b0094
+ 00c376a0 bytes ac9b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdc9d7377f59b7eefe350b8838858907"></a>

### [`00c3744c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md) → [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) FUN_00c376d0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c09894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09894.md) [`00c0cd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd5c.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e200.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c09b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md) [`00c0cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c377fc",
      "incomplete_value": true,
      "site": "00c377fc",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37578",
      "incomplete_value": true,
      "site": "00c37578",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37744",
      "incomplete_value": true,
      "site": "00c37754",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c374c0",
      "incomplete_value": true,
      "site": "00c374d0",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c377dc",
      "incomplete_value": false,
      "site": "00c377e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37558",
      "incomplete_value": false,
      "site": "00c3755c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c3773c",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37744",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c377dc",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c3773c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37744",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c377dc",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c374d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md#insn-00c374d0) · [`00c3755c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md#insn-00c3755c) · [`00c37574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md#insn-00c37574)
- 新版 [`00c37754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c37754) · [`00c377e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c377e0) · [`00c377f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md#insn-00c377f8)

~~~diff
- 00c374d0 ["INT_ADD", "register:40f0:8", ["const:c374d0:8", "const:4:8"]]
- 00c374d0 ["CALL", null, ["callee:00c5e490:8"]]
+ 00c37754 ["INT_ADD", "register:40f0:8", ["const:c37754:8", "const:4:8"]]
+ 00c37754 ["CALL", null, ["callee:00c5e490:8"]]
- 00c374d0 bytes 4c9b0094
+ 00c37754 bytes 4f9b0094
- 00c3755c ["INT_ADD", "register:40f0:8", ["const:c3755c:8", "const:4:8"]]
- 00c3755c ["CALL", null, ["callee:00c59180:8"]]
+ 00c377e0 ["INT_ADD", "register:40f0:8", ["const:c377e0:8", "const:4:8"]]
+ 00c377e0 ["CALL", null, ["callee:00c59180:8"]]
- 00c3755c bytes 65860094
+ 00c377e0 bytes 68860094
- 00c37574 ["INT_ADD", "register:40f0:8", ["const:c37574:8", "const:4:8"]]
- 00c37574 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c377f8 ["INT_ADD", "register:40f0:8", ["const:c377f8:8", "const:4:8"]]
+ 00c377f8 ["CALL", null, ["callee:00c5e550:8"]]
- 00c37574 bytes 539b0094
+ 00c377f8 bytes 569b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95f7a6abdd18a165d701f0f37a94ac82"></a>

### [`00c375a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md) → [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) FUN_00c37828

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c09cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cd0.md) [`00c0d18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d18c.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e200.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c09f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md) [`00c0d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.87% / 新版 89.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37950",
      "incomplete_value": true,
      "site": "00c37950",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c376cc",
      "incomplete_value": true,
      "site": "00c376cc",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3789c",
      "incomplete_value": true,
      "site": "00c378ac",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37618",
      "incomplete_value": true,
      "site": "00c37628",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37930",
      "incomplete_value": false,
      "site": "00c37934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c376ac",
      "incomplete_value": false,
      "site": "00c376b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c37894",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3789c",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37930",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c37894",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3789c",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37930",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md#insn-00c37628) · [`00c376b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md#insn-00c376b0) · [`00c376c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md#insn-00c376c8)
- 新版 [`00c378ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c378ac) · [`00c37934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c37934) · [`00c3794c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md#insn-00c3794c)

~~~diff
- 00c37628 ["INT_ADD", "register:40f0:8", ["const:c37628:8", "const:4:8"]]
- 00c37628 ["CALL", null, ["callee:00c5e490:8"]]
+ 00c378ac ["INT_ADD", "register:40f0:8", ["const:c378ac:8", "const:4:8"]]
+ 00c378ac ["CALL", null, ["callee:00c5e490:8"]]
- 00c37628 bytes f69a0094
+ 00c378ac bytes f99a0094
- 00c376b0 ["INT_ADD", "register:40f0:8", ["const:c376b0:8", "const:4:8"]]
- 00c376b0 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37934 ["INT_ADD", "register:40f0:8", ["const:c37934:8", "const:4:8"]]
+ 00c37934 ["CALL", null, ["callee:00c59180:8"]]
- 00c376b0 bytes 10860094
+ 00c37934 bytes 13860094
- 00c376c8 ["INT_ADD", "register:40f0:8", ["const:c376c8:8", "const:4:8"]]
- 00c376c8 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c3794c ["INT_ADD", "register:40f0:8", ["const:c3794c:8", "const:4:8"]]
+ 00c3794c ["CALL", null, ["callee:00c5e550:8"]]
- 00c376c8 bytes fe9a0094
+ 00c3794c bytes 019b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c0448937427b5f93ca4486e094824ba"></a>

### [`00c376f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md) → [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) FUN_00c3797c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0a10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a10c.md) [`00c0d5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5bc.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e200.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c0a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md) [`00c0d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37a98",
      "incomplete_value": true,
      "site": "00c37a98",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37814",
      "incomplete_value": true,
      "site": "00c37814",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c379f0",
      "incomplete_value": true,
      "site": "00c37a00",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3776c",
      "incomplete_value": true,
      "site": "00c3777c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37a78",
      "incomplete_value": false,
      "site": "00c37a7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c377f4",
      "incomplete_value": false,
      "site": "00c377f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c379e8",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c379f0",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37a78",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c379e8",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c379f0",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37a78",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3777c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md#insn-00c3777c) · [`00c377f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md#insn-00c377f8) · [`00c37810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md#insn-00c37810)
- 新版 [`00c37a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a00) · [`00c37a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a7c) · [`00c37a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md#insn-00c37a94)

~~~diff
- 00c3777c ["INT_ADD", "register:40f0:8", ["const:c3777c:8", "const:4:8"]]
- 00c3777c ["CALL", null, ["callee:00c5e490:8"]]
+ 00c37a00 ["INT_ADD", "register:40f0:8", ["const:c37a00:8", "const:4:8"]]
+ 00c37a00 ["CALL", null, ["callee:00c5e490:8"]]
- 00c3777c bytes a19a0094
+ 00c37a00 bytes a49a0094
- 00c377f8 ["INT_ADD", "register:40f0:8", ["const:c377f8:8", "const:4:8"]]
- 00c377f8 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37a7c ["INT_ADD", "register:40f0:8", ["const:c37a7c:8", "const:4:8"]]
+ 00c37a7c ["CALL", null, ["callee:00c59180:8"]]
- 00c377f8 bytes be850094
+ 00c37a7c bytes c1850094
- 00c37810 ["INT_ADD", "register:40f0:8", ["const:c37810:8", "const:4:8"]]
- 00c37810 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37a94 ["INT_ADD", "register:40f0:8", ["const:c37a94:8", "const:4:8"]]
+ 00c37a94 ["CALL", null, ["callee:00c5e550:8"]]
- 00c37810 bytes ac9a0094
+ 00c37a94 bytes af9a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce3d97f6ed0702f6e13cec89be0be9c1"></a>

### [`00c37840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md) → [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) FUN_00c37ac4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0a548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a548.md) [`00c0d9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9ec.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e200.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c0a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md) [`00c0dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e490.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37be0",
      "incomplete_value": true,
      "site": "00c37be0",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3795c",
      "incomplete_value": true,
      "site": "00c3795c",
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
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37b38",
      "incomplete_value": true,
      "site": "00c37b48",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c378b4",
      "incomplete_value": true,
      "site": "00c378c4",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:d58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37bc0",
      "incomplete_value": false,
      "site": "00c37bc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3793c",
      "incomplete_value": false,
      "site": "00c37940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "00c37b30",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37b38",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37bc0",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c37b30",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37b38",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37bc0",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c378c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md#insn-00c378c4) · [`00c37940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md#insn-00c37940) · [`00c37958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md#insn-00c37958)
- 新版 [`00c37b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37b48) · [`00c37bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37bc4) · [`00c37bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md#insn-00c37bdc)

~~~diff
- 00c378c4 ["INT_ADD", "register:40f0:8", ["const:c378c4:8", "const:4:8"]]
- 00c378c4 ["CALL", null, ["callee:00c5e490:8"]]
+ 00c37b48 ["INT_ADD", "register:40f0:8", ["const:c37b48:8", "const:4:8"]]
+ 00c37b48 ["CALL", null, ["callee:00c5e490:8"]]
- 00c378c4 bytes 4f9a0094
+ 00c37b48 bytes 529a0094
- 00c37940 ["INT_ADD", "register:40f0:8", ["const:c37940:8", "const:4:8"]]
- 00c37940 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37bc4 ["INT_ADD", "register:40f0:8", ["const:c37bc4:8", "const:4:8"]]
+ 00c37bc4 ["CALL", null, ["callee:00c59180:8"]]
- 00c37940 bytes 6c850094
+ 00c37bc4 bytes 6f850094
- 00c37958 ["INT_ADD", "register:40f0:8", ["const:c37958:8", "const:4:8"]]
- 00c37958 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37bdc ["INT_ADD", "register:40f0:8", ["const:c37bdc:8", "const:4:8"]]
+ 00c37bdc ["CALL", null, ["callee:00c5e550:8"]]
- 00c37958 bytes 5a9a0094
+ 00c37bdc bytes 5d9a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb5bdebdd71776bc71eae5b8e107dc7d"></a>

### [`00c37988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md) → [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) FUN_00c37c0c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c0a984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a984.md) [`00c0de1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de1c.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59650.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c0ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md) [`00c0e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.19% / 新版 92.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37cf8",
      "incomplete_value": false,
      "site": "00c37cf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37a74",
      "incomplete_value": false,
      "site": "00c37a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37cd4",
      "incomplete_value": false,
      "site": "00c37cd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37a50",
      "incomplete_value": false,
      "site": "00c37a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c37ce4",
      "incomplete_value": false,
      "site": "00c37cf0",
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
      "definition_site": "00c37a60",
      "incomplete_value": false,
      "site": "00c37a6c",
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
      "00c37c50",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37cd4",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37ce4",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c37c50",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37cd4",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37ce4",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md#insn-00c37a54) · [`00c37a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md#insn-00c37a6c) · [`00c37a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md#insn-00c37a74)
- 新版 [`00c37cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cd8) · [`00c37cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cf0) · [`00c37cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md#insn-00c37cf8)

~~~diff
- 00c37a54 ["INT_ADD", "register:40f0:8", ["const:c37a54:8", "const:4:8"]]
- 00c37a54 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37cd8 ["INT_ADD", "register:40f0:8", ["const:c37cd8:8", "const:4:8"]]
+ 00c37cd8 ["CALL", null, ["callee:00c59180:8"]]
- 00c37a54 bytes 27850094
+ 00c37cd8 bytes 2a850094
- 00c37a6c ["INT_ADD", "register:40f0:8", ["const:c37a6c:8", "const:4:8"]]
- 00c37a6c ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37cf0 ["INT_ADD", "register:40f0:8", ["const:c37cf0:8", "const:4:8"]]
+ 00c37cf0 ["CALL", null, ["callee:00c5e550:8"]]
- 00c37a6c bytes 159a0094
+ 00c37cf0 bytes 189a0094
- 00c37a74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d58:8"]]
- 00c37a74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c37cf8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
+ 00c37cf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37a74 bytes 00ad06f9
+ 00c37cf8 bytes 00ed07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdc8a9501131a8c256688051c25b2737"></a>

### [`00c37aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md) → [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) FUN_00c37d24

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0ad9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad9c.md) [`00c0e228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e228.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c59660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59660.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md)
- 新版 呼出元 2件 [`00c0b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md) [`00c0e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c598f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598f0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37e10",
      "incomplete_value": false,
      "site": "00c37e10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37b8c",
      "incomplete_value": false,
      "site": "00c37b8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d58:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c37dec",
      "incomplete_value": false,
      "site": "00c37df0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37b68",
      "incomplete_value": false,
      "site": "00c37b6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c37dfc",
      "incomplete_value": false,
      "site": "00c37e08",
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
      "definition_site": "00c37b78",
      "incomplete_value": false,
      "site": "00c37b84",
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
      "00c37d68",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37dec",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37dfc",
      "PARAM",
      [
        "storage",
        "002b628b",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c37d68",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37dec",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37dfc",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md#insn-00c37b6c) · [`00c37b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md#insn-00c37b84) · [`00c37b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md#insn-00c37b8c)
- 新版 [`00c37df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37df0) · [`00c37e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37e08) · [`00c37e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md#insn-00c37e10)

~~~diff
- 00c37b6c ["INT_ADD", "register:40f0:8", ["const:c37b6c:8", "const:4:8"]]
- 00c37b6c ["CALL", null, ["callee:00c59180:8"]]
+ 00c37df0 ["INT_ADD", "register:40f0:8", ["const:c37df0:8", "const:4:8"]]
+ 00c37df0 ["CALL", null, ["callee:00c59180:8"]]
- 00c37b6c bytes e1840094
+ 00c37df0 bytes e4840094
- 00c37b84 ["INT_ADD", "register:40f0:8", ["const:c37b84:8", "const:4:8"]]
- 00c37b84 ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37e08 ["INT_ADD", "register:40f0:8", ["const:c37e08:8", "const:4:8"]]
+ 00c37e08 ["CALL", null, ["callee:00c5e550:8"]]
- 00c37b84 bytes cf990094
+ 00c37e08 bytes d2990094
- 00c37b8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d58:8"]]
- 00c37b8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c37e10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
+ 00c37e10 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37b8c bytes 00ad06f9
+ 00c37e10 bytes 00ed07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af0bc0bc2469190ed9d84e234bd57b6d"></a>

### [`00c37bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md) → [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) FUN_00c37e3c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c0b1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1b4.md) [`00c0e634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e634.md) · 呼出先 5件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5e2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2c0.md) [`00c5fe00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe00.md)
- 新版 呼出元 2件 [`00c0b438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md) [`00c0e8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md) · 呼出先 5件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c60090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60090.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 86.57% / 新版 86.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c37f34",
      "incomplete_value": true,
      "site": "00c37f34",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37cb0",
      "incomplete_value": true,
      "site": "00c37cb0",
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
            "const:d58:8"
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
      "definition_site": "00c37f14",
      "incomplete_value": false,
      "site": "00c37f18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c37c90",
      "incomplete_value": false,
      "site": "00c37c94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:d60:8"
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
      "definition_site": "00c37f24",
      "incomplete_value": false,
      "site": "00c37f30",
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
      "definition_site": "00c37ca0",
      "incomplete_value": false,
      "site": "00c37cac",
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
      "00c37e88",
      "READ",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37e90",
      "READ",
      [
        "storage",
        "01128d58",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37f14",
      "PARAM",
      [
        "storage",
        "01128d60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c37e88",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c37e90",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c37f14",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c37c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md#insn-00c37c94) · [`00c37cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md#insn-00c37cac) · [`00c37cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md#insn-00c37cb0)
- 新版 [`00c37f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f18) · [`00c37f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f30) · [`00c37f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md#insn-00c37f34)

~~~diff
- 00c37c94 ["INT_ADD", "register:40f0:8", ["const:c37c94:8", "const:4:8"]]
- 00c37c94 ["CALL", null, ["callee:00c59180:8"]]
+ 00c37f18 ["INT_ADD", "register:40f0:8", ["const:c37f18:8", "const:4:8"]]
+ 00c37f18 ["CALL", null, ["callee:00c59180:8"]]
- 00c37c94 bytes 97840094
+ 00c37f18 bytes 9a840094
- 00c37cac ["INT_ADD", "register:40f0:8", ["const:c37cac:8", "const:4:8"]]
- 00c37cac ["CALL", null, ["callee:00c5e550:8"]]
+ 00c37f30 ["INT_ADD", "register:40f0:8", ["const:c37f30:8", "const:4:8"]]
+ 00c37f30 ["CALL", null, ["callee:00c5e550:8"]]
- 00c37cac bytes 85990094
+ 00c37f30 bytes 88990094
- 00c37cb0 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:d58:8"]]
- 00c37cb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c37f34 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:fd8:8"]]
+ 00c37f34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c37cb0 bytes 00af06f9
+ 00c37f34 bytes 00ef07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e0a463919f813d52636663bbb1ec4be"></a>

### [`00c3813c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3813c.md) → [`00c383c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md) _ZNSt6__ndk111__call_onceERVmPvPFvS2_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ef80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef80.md) · 呼出先 4件 [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f260.md) [`00c5f270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f270.md)
- 新版 呼出元 1件 [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md) · 呼出先 4件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md) [`00c5f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f500.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 84.38% / 新版 84.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c383e4",
      "incomplete_value": false,
      "site": "00c383f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38160",
      "incomplete_value": false,
      "site": "00c3816c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "definition_site": "00c38468",
      "incomplete_value": false,
      "site": "00c3846c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c381e4",
      "incomplete_value": false,
      "site": "00c381e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "definition_site": "00c3847c",
      "incomplete_value": false,
      "site": "00c38480",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c381f8",
      "incomplete_value": false,
      "site": "00c381fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "00c383e4",
      "PARAM",
      [
        "storage",
        "01129a70",
        null,
        null
      ]
    ],
    [
      "00c38410",
      "PARAM",
      [
        "storage",
        "01129a98",
        null,
        null
      ]
    ],
    [
      "00c38414",
      "PARAM",
      [
        "storage",
        "01129a70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c383e4",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c38410",
      "PARAM",
      [
        "storage",
        "01129d18",
        null,
        null
      ]
    ],
    [
      "00c38414",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3816c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3813c.md#insn-00c3816c) · [`00c381e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3813c.md#insn-00c381e8) · [`00c381fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3813c.md#insn-00c381fc)
- 新版 [`00c383f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c383f0) · [`00c3846c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c3846c) · [`00c38480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c383c0.md#insn-00c38480)

~~~diff
- 00c3816c ["INT_ADD", "register:40f0:8", ["const:c3816c:8", "const:4:8"]]
- 00c3816c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c383f0 ["INT_ADD", "register:40f0:8", ["const:c383f0:8", "const:4:8"]]
+ 00c383f0 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c3816c bytes 75910094
+ 00c383f0 bytes 78910094
- 00c381e8 ["INT_ADD", "register:40f0:8", ["const:c381e8:8", "const:4:8"]]
- 00c381e8 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c3846c ["INT_ADD", "register:40f0:8", ["const:c3846c:8", "const:4:8"]]
+ 00c3846c ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c381e8 bytes 5a910094
+ 00c3846c bytes 5d910094
- 00c381fc ["INT_ADD", "register:40f0:8", ["const:c381fc:8", "const:4:8"]]
- 00c381fc ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c38480 ["INT_ADD", "register:40f0:8", ["const:c38480:8", "const:4:8"]]
+ 00c38480 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c381fc bytes 51910094
+ 00c38480 bytes 54910094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a0514690ede96926cc32a62f1bbad9b"></a>

### [`00c38250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38250.md) → [`00c384d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md) FUN_00c384d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f260.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c384f4",
      "incomplete_value": false,
      "site": "00c384f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38270",
      "incomplete_value": false,
      "site": "00c38274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "definition_site": "00c38508",
      "incomplete_value": false,
      "site": "00c3850c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38284",
      "incomplete_value": false,
      "site": "00c38288",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "definition_site": "00c38514",
      "incomplete_value": false,
      "site": "00c38518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38290",
      "incomplete_value": false,
      "site": "00c38294",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a98:8"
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
      "00c384f4",
      "PARAM",
      [
        "storage",
        "01129a70",
        null,
        null
      ]
    ],
    [
      "00c38508",
      "PARAM",
      [
        "storage",
        "01129a70",
        null,
        null
      ]
    ],
    [
      "00c38514",
      "PARAM",
      [
        "storage",
        "01129a98",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c384f4",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c38508",
      "PARAM",
      [
        "storage",
        "01129cf0",
        null,
        null
      ]
    ],
    [
      "00c38514",
      "PARAM",
      [
        "storage",
        "01129d18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38250.md#insn-00c38274) · [`00c38288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38250.md#insn-00c38288) · [`00c38294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38250.md#insn-00c38294)
- 新版 [`00c384f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c384f8) · [`00c3850c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c3850c) · [`00c38518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c384d4.md#insn-00c38518)

~~~diff
- 00c38274 ["INT_ADD", "register:40f0:8", ["const:c38274:8", "const:4:8"]]
- 00c38274 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c384f8 ["INT_ADD", "register:40f0:8", ["const:c384f8:8", "const:4:8"]]
+ 00c384f8 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c38274 bytes 33910094
+ 00c384f8 bytes 36910094
- 00c38288 ["INT_ADD", "register:40f0:8", ["const:c38288:8", "const:4:8"]]
- 00c38288 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c3850c ["INT_ADD", "register:40f0:8", ["const:c3850c:8", "const:4:8"]]
+ 00c3850c ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c38288 bytes 32910094
+ 00c3850c bytes 35910094
- 00c38294 ["INT_ADD", "register:40f0:8", ["const:c38294:8", "const:4:8"]]
- 00c38294 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00c38518 ["INT_ADD", "register:40f0:8", ["const:c38518:8", "const:4:8"]]
+ 00c38518 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00c38294 bytes f39b0094
+ 00c38518 bytes f69b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc896295a345956362fac73176b765a7"></a>

### [`00c3834c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3834c.md) → [`00c385d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md) _ZNSt6__ndk120__get_collation_nameEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8a0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5bb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb30.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c38634",
      "incomplete_value": true,
      "site": "00c3863c",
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
              "INT_ADD"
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
      "definition_site": "00c383b0",
      "incomplete_value": true,
      "site": "00c383b8",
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
              "INT_ADD"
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
      "00c38608",
      "READ",
      [
        "storage",
        "00c971e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c38608",
      "PARAM",
      [
        "storage",
        "002b711c",
        null,
        "string"
      ]
    ],
    [
      "00c38608",
      "READ",
      [
        "storage",
        "00c97028",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c38608",
      "READ",
      [
        "storage",
        "00c97478",
        null,
        "pointer"
      ]
    ],
    [
      "00c38608",
      "PARAM",
      [
        "storage",
        "002b6ffd",
        null,
        "string"
      ]
    ],
    [
      "00c38608",
      "READ",
      [
        "storage",
        "00c972b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3834c.md#insn-00c38374) · [`00c38388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3834c.md#insn-00c38388) · [`00c383a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3834c.md#insn-00c383a8)
- 新版 [`00c385f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c385f8) · [`00c3860c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c3860c) · [`00c3862c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c385d0.md#insn-00c3862c)

~~~diff
- 00c38374 ["COPY", "register:40a8:8", ["const:c96e78:8"]]
+ 00c385f8 ["COPY", "register:40a8:8", ["const:c97108:8"]]
- 00c38374 bytes 35582f10
+ 00c385f8 bytes 95582f10
- 00c38388 ["INT_ADD", "register:40f0:8", ["const:c38388:8", "const:4:8"]]
- 00c38388 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3860c ["INT_ADD", "register:40f0:8", ["const:c3860c:8", "const:4:8"]]
+ 00c3860c ["CALL", null, ["callee:00c5cb80:8"]]
- 00c38388 bytes 5a910094
+ 00c3860c bytes 5d910094
- 00c383a8 ["COPY", "tmp:0:8", ["const:568:8"]]
- 00c383a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c383a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c383a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c3862c ["COPY", "tmp:0:8", ["const:7f8:8"]]
+ 00c3862c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3862c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c3862c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c383a8 bytes 08a11591
+ 00c3862c bytes 08e11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7557f4903ad1d11d025a302fdae76068"></a>

### [`00c383f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c383f4.md) → [`00c38678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md) _ZNSt6__ndk115__get_classnameEPKcb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8b0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb40.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c386d8",
      "incomplete_value": true,
      "site": "00c386dc",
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
              "INT_ADD"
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
      "definition_site": "00c38454",
      "incomplete_value": true,
      "site": "00c38458",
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
              "INT_ADD"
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
      "00c386b0",
      "READ",
      [
        "storage",
        "00c975d8",
        null,
        "pointer"
      ]
    ],
    [
      "00c386b0",
      "PARAM",
      [
        "storage",
        "002b387a",
        null,
        "string"
      ]
    ],
    [
      "00c386b0",
      "READ",
      [
        "storage",
        "00c97598",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c386b0",
      "READ",
      [
        "storage",
        "00c97868",
        null,
        "pointer"
      ]
    ],
    [
      "00c386b0",
      "PARAM",
      [
        "storage",
        "002b37ef",
        null,
        "string"
      ]
    ],
    [
      "00c386b0",
      "READ",
      [
        "storage",
        "00c97828",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3841c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c383f4.md#insn-00c3841c) · [`00c38430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c383f4.md#insn-00c38430) · [`00c38450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c383f4.md#insn-00c38450)
- 新版 [`00c386a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386a0) · [`00c386b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386b4) · [`00c386d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38678.md#insn-00c386d4)

~~~diff
- 00c3841c ["COPY", "register:40a8:8", ["const:c97568:8"]]
+ 00c386a0 ["COPY", "register:40a8:8", ["const:c977f8:8"]]
- 00c3841c bytes 758a2f10
+ 00c386a0 bytes d58a2f10
- 00c38430 ["INT_ADD", "register:40f0:8", ["const:c38430:8", "const:4:8"]]
- 00c38430 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c386b4 ["INT_ADD", "register:40f0:8", ["const:c386b4:8", "const:4:8"]]
+ 00c386b4 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c38430 bytes 30910094
+ 00c386b4 bytes 33910094
- 00c38450 ["COPY", "tmp:0:8", ["const:658:8"]]
- 00c38450 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c38450 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c38450 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c386d4 ["COPY", "tmp:0:8", ["const:8e8:8"]]
+ 00c386d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c386d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c386d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c38450 bytes 08611991
+ 00c386d4 bytes 08a12391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89e08b7cc5e1bf0a2ef8ae667ab48f5d"></a>

### [`00c38558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38558.md) → [`00c387dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md) __cxa_bad_cast

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ad80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ad80.md) · 呼出先 4件 [`00c38ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38ffc.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5f520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f520.md)
- 新版 呼出元 1件 [`00c5b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b010.md) · 呼出先 4件 [`00c39280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39280.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38808",
      "incomplete_value": true,
      "site": "00c38810",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38584",
      "incomplete_value": true,
      "site": "00c3858c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c00:8"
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
      "definition_site": "00c3880c",
      "incomplete_value": true,
      "site": "00c38810",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38588",
      "incomplete_value": true,
      "site": "00c3858c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c08:8"
              ]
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
      "00c38808",
      "READ",
      [
        "storage",
        "00c9cc00",
        null,
        "pointer"
      ]
    ],
    [
      "00c38808",
      "PARAM",
      [
        "storage",
        "00c97a28",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3880c",
      "READ",
      [
        "storage",
        "00c9cc08",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c38808",
      "READ",
      [
        "storage",
        "00c9ce90",
        null,
        "pointer"
      ]
    ],
    [
      "00c38808",
      "PARAM",
      [
        "storage",
        "00c97cb8",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3880c",
      "READ",
      [
        "storage",
        "00c9ce98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3858c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38558.md#insn-00c3858c) · [`00c3856c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38558.md#insn-00c3856c) · [`00c38574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38558.md#insn-00c38574)
- 新版 [`00c38810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c38810) · [`00c387f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c387f0) · [`00c387f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c387dc.md#insn-00c387f8)

~~~diff
- 00c3858c ["INT_ADD", "register:40f0:8", ["const:c3858c:8", "const:4:8"]]
- 00c3858c ["CALL", null, ["callee:00c59240:8"]]
+ 00c38810 ["INT_ADD", "register:40f0:8", ["const:c38810:8", "const:4:8"]]
+ 00c38810 ["CALL", null, ["callee:00c59240:8"]]
- 00c3858c bytes 89820094
+ 00c38810 bytes 8c820094
- 00c3856c ["INT_ADD", "register:40f0:8", ["const:c3856c:8", "const:4:8"]]
- 00c3856c ["CALL", null, ["callee:00c59220:8"]]
+ 00c387f0 ["INT_ADD", "register:40f0:8", ["const:c387f0:8", "const:4:8"]]
+ 00c387f0 ["CALL", null, ["callee:00c59220:8"]]
- 00c3856c bytes 89820094
+ 00c387f0 bytes 8c820094
- 00c38574 ["INT_ADD", "register:40f0:8", ["const:c38574:8", "const:4:8"]]
- 00c38574 ["CALL", null, ["callee:00c5f7b0:8"]]
+ 00c387f8 ["INT_ADD", "register:40f0:8", ["const:c387f8:8", "const:4:8"]]
+ 00c387f8 ["CALL", null, ["callee:00c5f7b0:8"]]
- 00c38574 bytes eb9b0094
+ 00c387f8 bytes ee9b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d3477470ef2de100971093562a14d97"></a>

### [`00c38590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38590.md) → [`00c38814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md) __cxa_bad_typeid

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c39058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39058.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c5fe10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe10.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c392dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c392dc.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c600a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38840",
      "incomplete_value": true,
      "site": "00c38848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:148:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c385bc",
      "incomplete_value": true,
      "site": "00c385c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eb8:8"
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
      "definition_site": "00c38844",
      "incomplete_value": true,
      "site": "00c38848",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:150:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c385c0",
      "incomplete_value": true,
      "site": "00c385c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ec0:8"
              ]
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
      "00c38840",
      "READ",
      [
        "storage",
        "00c9ceb8",
        null,
        "pointer"
      ]
    ],
    [
      "00c38840",
      "PARAM",
      [
        "storage",
        "00c97a40",
        "_ZTISt10bad_typeid",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c38844",
      "READ",
      [
        "storage",
        "00c9cec0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c38840",
      "READ",
      [
        "storage",
        "00c9d148",
        null,
        "pointer"
      ]
    ],
    [
      "00c38840",
      "PARAM",
      [
        "storage",
        "00c97cd0",
        "_ZTISt10bad_typeid",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c38844",
      "READ",
      [
        "storage",
        "00c9d150",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c385c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38590.md#insn-00c385c4) · [`00c385a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38590.md#insn-00c385a4) · [`00c385ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38590.md#insn-00c385ac)
- 新版 [`00c38848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38848) · [`00c38828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38828) · [`00c38830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38814.md#insn-00c38830)

~~~diff
- 00c385c4 ["INT_ADD", "register:40f0:8", ["const:c385c4:8", "const:4:8"]]
- 00c385c4 ["CALL", null, ["callee:00c59240:8"]]
+ 00c38848 ["INT_ADD", "register:40f0:8", ["const:c38848:8", "const:4:8"]]
+ 00c38848 ["CALL", null, ["callee:00c59240:8"]]
- 00c385c4 bytes 7b820094
+ 00c38848 bytes 7e820094
- 00c385a4 ["INT_ADD", "register:40f0:8", ["const:c385a4:8", "const:4:8"]]
- 00c385a4 ["CALL", null, ["callee:00c59220:8"]]
+ 00c38828 ["INT_ADD", "register:40f0:8", ["const:c38828:8", "const:4:8"]]
+ 00c38828 ["CALL", null, ["callee:00c59220:8"]]
- 00c385a4 bytes 7b820094
+ 00c38828 bytes 7e820094
- 00c385ac ["INT_ADD", "register:40f0:8", ["const:c385ac:8", "const:4:8"]]
- 00c385ac ["CALL", null, ["callee:00c600a0:8"]]
+ 00c38830 ["INT_ADD", "register:40f0:8", ["const:c38830:8", "const:4:8"]]
+ 00c38830 ["CALL", null, ["callee:00c600a0:8"]]
- 00c385ac bytes 199e0094
+ 00c38830 bytes 1c9e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95557d8df32fa8819ab9aafc6a43dd60"></a>

### [`00c385c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c385c8.md) → [`00c3884c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md) __cxa_throw_bad_array_new_length

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c38c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c34.md) [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) [`00c58fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fb0.md) [`00c590d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590d0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59360.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38878",
      "incomplete_value": true,
      "site": "00c38880",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f00:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c385f4",
      "incomplete_value": true,
      "site": "00c385fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c70:8"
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
      "definition_site": "00c3887c",
      "incomplete_value": true,
      "site": "00c38880",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c385f8",
      "incomplete_value": true,
      "site": "00c385fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c78:8"
              ]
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
      "00c38878",
      "READ",
      [
        "storage",
        "00c9bc70",
        null,
        "pointer"
      ]
    ],
    [
      "00c38878",
      "PARAM",
      [
        "storage",
        "00c97750",
        "_ZTISt20bad_array_new_length",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3887c",
      "READ",
      [
        "storage",
        "00c9bc78",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c38878",
      "READ",
      [
        "storage",
        "00c9bf00",
        null,
        "pointer"
      ]
    ],
    [
      "00c38878",
      "PARAM",
      [
        "storage",
        "00c979e0",
        "_ZTISt20bad_array_new_length",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c3887c",
      "READ",
      [
        "storage",
        "00c9bf08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c385fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c385c8.md#insn-00c385fc) · [`00c385dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c385c8.md#insn-00c385dc) · [`00c385e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c385c8.md#insn-00c385e4)
- 新版 [`00c38880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38880) · [`00c38860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38860) · [`00c38868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c3884c.md#insn-00c38868)

~~~diff
- 00c385fc ["INT_ADD", "register:40f0:8", ["const:c385fc:8", "const:4:8"]]
- 00c385fc ["CALL", null, ["callee:00c59240:8"]]
+ 00c38880 ["INT_ADD", "register:40f0:8", ["const:c38880:8", "const:4:8"]]
+ 00c38880 ["CALL", null, ["callee:00c59240:8"]]
- 00c385fc bytes 6d820094
+ 00c38880 bytes 70820094
- 00c385dc ["INT_ADD", "register:40f0:8", ["const:c385dc:8", "const:4:8"]]
- 00c385dc ["CALL", null, ["callee:00c59220:8"]]
+ 00c38860 ["INT_ADD", "register:40f0:8", ["const:c38860:8", "const:4:8"]]
+ 00c38860 ["CALL", null, ["callee:00c59220:8"]]
- 00c385dc bytes 6d820094
+ 00c38860 bytes 70820094
- 00c385e4 ["INT_ADD", "register:40f0:8", ["const:c385e4:8", "const:4:8"]]
- 00c385e4 ["CALL", null, ["callee:00c59360:8"]]
+ 00c38868 ["INT_ADD", "register:40f0:8", ["const:c38868:8", "const:4:8"]]
+ 00c38868 ["CALL", null, ["callee:00c59360:8"]]
- 00c385e4 bytes bb820094
+ 00c38868 bytes be820094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cd6153e34b72dcbb54fb88aa1d10115"></a>

### [`00c38600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38600.md) → [`00c38884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md) __cxa_guard_acquire

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c58ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58ef0.md) · 呼出先 5件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f270.md) [`00c5fe50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe50.md)
- 新版 呼出元 1件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) · 呼出先 5件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f500.md) [`00c600e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.14% / 新版 85.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c388b8",
      "incomplete_value": false,
      "site": "00c388c4",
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
            "const:ef1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38634",
      "incomplete_value": false,
      "site": "00c38640",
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
            "const:f85:8"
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
      "definition_site": "00c388c0",
      "incomplete_value": false,
      "site": "00c388c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3863c",
      "incomplete_value": false,
      "site": "00c38644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "definition_site": "00c38948",
      "incomplete_value": false,
      "site": "00c3894c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c386c4",
      "incomplete_value": false,
      "site": "00c386c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00c388c0",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ],
    [
      "00c388c4",
      "DATA",
      [
        "storage",
        "002b7f85",
        null,
        "string"
      ]
    ],
    [
      "00c38910",
      "PARAM",
      [
        "storage",
        "01129af0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c388c0",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c388c4",
      "DATA",
      [
        "storage",
        "002b7ef1",
        null,
        "string"
      ]
    ],
    [
      "00c38910",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38600.md#insn-00c38644) · [`00c386c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38600.md#insn-00c386c8) · [`00c38718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38600.md#insn-00c38718)
- 新版 [`00c388c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c388c8) · [`00c3894c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c3894c) · [`00c3899c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md#insn-00c3899c)

~~~diff
- 00c38644 ["INT_ADD", "register:40f0:8", ["const:c38644:8", "const:4:8"]]
- 00c38644 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c388c8 ["INT_ADD", "register:40f0:8", ["const:c388c8:8", "const:4:8"]]
+ 00c388c8 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c38644 bytes 3f900094
+ 00c388c8 bytes 42900094
- 00c386c8 ["INT_ADD", "register:40f0:8", ["const:c386c8:8", "const:4:8"]]
- 00c386c8 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c3894c ["INT_ADD", "register:40f0:8", ["const:c3894c:8", "const:4:8"]]
+ 00c3894c ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c386c8 bytes 22900094
+ 00c3894c bytes 25900094
- 00c38718 ["INT_ADD", "register:40f0:8", ["const:c38718:8", "const:4:8"]]
- 00c38718 ["CALL", null, ["callee:00c39320:8"]]
+ 00c3899c ["INT_ADD", "register:40f0:8", ["const:c3899c:8", "const:4:8"]]
+ 00c3899c ["CALL", null, ["callee:00c39320:8"]]
- 00c38718 bytes 61020094
+ 00c3899c bytes 61020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e40bbc963108aa2d6c9dddd85f72f639"></a>

### [`00c38744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38744.md) → [`00c389c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md) __cxa_guard_release

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c58f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f10.md) · 呼出先 4件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f260.md)
- 新版 呼出元 1件 [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.37% / 新版 85.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c389ec",
      "incomplete_value": false,
      "site": "00c389f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38768",
      "incomplete_value": false,
      "site": "00c3876c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "definition_site": "00c38a04",
      "incomplete_value": false,
      "site": "00c38a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38780",
      "incomplete_value": false,
      "site": "00c38784",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "definition_site": "00c38a18",
      "incomplete_value": false,
      "site": "00c38a1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38794",
      "incomplete_value": false,
      "site": "00c38798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:af0:8"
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
      "00c389ec",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ],
    [
      "00c38a04",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ],
    [
      "00c38a18",
      "PARAM",
      [
        "storage",
        "01129af0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c389ec",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c38a04",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c38a18",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3876c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38744.md#insn-00c3876c) · [`00c38784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38744.md#insn-00c38784) · [`00c38798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38744.md#insn-00c38798)
- 新版 [`00c389f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c389f0) · [`00c38a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c38a08) · [`00c38a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md#insn-00c38a1c)

~~~diff
- 00c3876c ["INT_ADD", "register:40f0:8", ["const:c3876c:8", "const:4:8"]]
- 00c3876c ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c389f0 ["INT_ADD", "register:40f0:8", ["const:c389f0:8", "const:4:8"]]
+ 00c389f0 ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c3876c bytes f58f0094
+ 00c389f0 bytes f88f0094
- 00c38784 ["INT_ADD", "register:40f0:8", ["const:c38784:8", "const:4:8"]]
- 00c38784 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c38a08 ["INT_ADD", "register:40f0:8", ["const:c38a08:8", "const:4:8"]]
+ 00c38a08 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c38784 bytes f38f0094
+ 00c38a08 bytes f68f0094
- 00c38798 ["INT_ADD", "register:40f0:8", ["const:c38798:8", "const:4:8"]]
- 00c38798 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00c38a1c ["INT_ADD", "register:40f0:8", ["const:c38a1c:8", "const:4:8"]]
+ 00c38a1c ["CALL", null, ["callee:00c5f4f0:8"]]
- 00c38798 bytes b29a0094
+ 00c38a1c bytes b59a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5aaa81d4d0bb88f13496824b10fa6e3b"></a>

### [`00c387ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c387ec.md) → [`00c38a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md) __cxa_guard_abort

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59030.md) · 呼出先 4件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5c740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c740.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f260.md)
- 新版 呼出元 1件 [`00c592c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592c0.md) · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38a88",
      "incomplete_value": false,
      "site": "00c38a8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38804",
      "incomplete_value": false,
      "site": "00c38808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "definition_site": "00c38aa4",
      "incomplete_value": false,
      "site": "00c38aa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38820",
      "incomplete_value": false,
      "site": "00c38824",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "definition_site": "00c38ab8",
      "incomplete_value": false,
      "site": "00c38abc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38834",
      "incomplete_value": false,
      "site": "00c38838",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:af0:8"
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
      "00c38a88",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ],
    [
      "00c38aa4",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ],
    [
      "00c38ab8",
      "PARAM",
      [
        "storage",
        "01129af0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c38a88",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c38aa4",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ],
    [
      "00c38ab8",
      "PARAM",
      [
        "storage",
        "01129d70",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c387ec.md#insn-00c38808) · [`00c38824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c387ec.md#insn-00c38824) · [`00c38838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c387ec.md#insn-00c38838)
- 新版 [`00c38a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38a8c) · [`00c38aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38aa8) · [`00c38abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md#insn-00c38abc)

~~~diff
- 00c38808 ["INT_ADD", "register:40f0:8", ["const:c38808:8", "const:4:8"]]
- 00c38808 ["CALL", null, ["callee:00c5c9d0:8"]]
+ 00c38a8c ["INT_ADD", "register:40f0:8", ["const:c38a8c:8", "const:4:8"]]
+ 00c38a8c ["CALL", null, ["callee:00c5c9d0:8"]]
- 00c38808 bytes ce8f0094
+ 00c38a8c bytes d18f0094
- 00c38824 ["INT_ADD", "register:40f0:8", ["const:c38824:8", "const:4:8"]]
- 00c38824 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c38aa8 ["INT_ADD", "register:40f0:8", ["const:c38aa8:8", "const:4:8"]]
+ 00c38aa8 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c38824 bytes cb8f0094
+ 00c38aa8 bytes ce8f0094
- 00c38838 ["INT_ADD", "register:40f0:8", ["const:c38838:8", "const:4:8"]]
- 00c38838 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00c38abc ["INT_ADD", "register:40f0:8", ["const:c38abc:8", "const:4:8"]]
+ 00c38abc ["CALL", null, ["callee:00c5f4f0:8"]]
- 00c38838 bytes 8a9a0094
+ 00c38abc bytes 8d9a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7fc85e2ffb7878bcf3d3194511895ee"></a>

### [`00c38888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38888.md) → [`00c38b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md) FUN_00c38b0c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38b24",
      "incomplete_value": false,
      "site": "00c38b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c388a0",
      "incomplete_value": false,
      "site": "00c388a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00c38b24",
      "PARAM",
      [
        "storage",
        "01129ac8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c38b24",
      "PARAM",
      [
        "storage",
        "01129d48",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c388a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38888.md#insn-00c388a4) · [`00c388a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38888.md#insn-00c388a0) · [`00c388c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38888.md#insn-00c388c8)
- 新版 [`00c38b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b28) · [`00c38b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b24) · [`00c38b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md#insn-00c38b4c)

~~~diff
- 00c388a4 ["INT_ADD", "register:40f0:8", ["const:c388a4:8", "const:4:8"]]
- 00c388a4 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00c38b28 ["INT_ADD", "register:40f0:8", ["const:c38b28:8", "const:4:8"]]
+ 00c38b28 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00c388a4 bytes ab8f0094
+ 00c38b28 bytes ae8f0094
- 00c388a0 ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00c388a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c388a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c388a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38b24 ["COPY", "tmp:0:8", ["const:d48:8"]]
+ 00c38b24 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38b24 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38b24 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c388a0 bytes 00202b91
+ 00c38b24 bytes 00203591
- 00c388c8 ["INT_ADD", "register:40f0:8", ["const:c388c8:8", "const:4:8"]]
- 00c388c8 ["CALL", null, ["callee:00c39320:8"]]
+ 00c38b4c ["INT_ADD", "register:40f0:8", ["const:c38b4c:8", "const:4:8"]]
+ 00c38b4c ["CALL", null, ["callee:00c39320:8"]]
- 00c388c8 bytes f5010094
+ 00c38b4c bytes f5010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba6ccd5d035d7bd30221c377d25cea79"></a>

### [`00c38924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md) → [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) FUN_00c38ba8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c38940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38940.md) [`00c53f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53f74.md) · 呼出先 1件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md)
- 新版 呼出元 2件 [`00c38bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bc4.md) [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38bbc",
      "incomplete_value": true,
      "site": "00c38bc0",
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
            "const:eba:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38938",
      "incomplete_value": true,
      "site": "00c3893c",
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
            "const:f45:8"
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
      "00c38bbc",
      "PARAM",
      [
        "storage",
        "002a2f45",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38bbc",
      "PARAM",
      [
        "storage",
        "002a2eba",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c3893c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md#insn-00c3893c) · [`00c38930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md#insn-00c38930) · [`00c38938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md#insn-00c38938)
- 新版 [`00c38bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bc0) · [`00c38bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bb4) · [`00c38bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md#insn-00c38bbc)

~~~diff
- 00c3893c ["INT_ADD", "register:40f0:8", ["const:c3893c:8", "const:4:8"]]
- 00c3893c ["CALL", null, ["callee:00c39320:8"]]
+ 00c38bc0 ["INT_ADD", "register:40f0:8", ["const:c38bc0:8", "const:4:8"]]
+ 00c38bc0 ["CALL", null, ["callee:00c39320:8"]]
- 00c3893c bytes d8010094
+ 00c38bc0 bytes d8010094
- 00c38930 ["COPY", "register:0:8", ["register:4000:8"]]
- 00c38930 ["INT_ADD", "register:40f0:8", ["const:c38930:8", "const:4:8"]]
- 00c38930 ["CALLIND", null, ["register:0:8"]]
+ 00c38bb4 ["COPY", "register:0:8", ["register:4000:8"]]
+ 00c38bb4 ["INT_ADD", "register:40f0:8", ["const:c38bb4:8", "const:4:8"]]
+ 00c38bb4 ["CALLIND", null, ["register:0:8"]]
- 00c38930 bytes 00003fd6
+ 00c38bb4 bytes 00003fd6
- 00c38938 ["COPY", "tmp:0:8", ["const:f45:8"]]
- 00c38938 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38938 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38938 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38bbc ["COPY", "tmp:0:8", ["const:eba:8"]]
+ 00c38bbc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38bbc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38bbc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38938 bytes 00143d91
+ 00c38bbc bytes 00e83a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-371068e707130c176a866e8acff693eb"></a>

### [`00c38970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md) → [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) FUN_00c38bf4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`00c388e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c388e4.md) [`00c53088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53088.md) [`00c53190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53190.md) [`00c53358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53358.md) [`00c53608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c53608.md) · 呼出先 1件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md)
- 新版 呼出元 8件 [`00c38b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b68.md) [`00c5330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md) [`00c53414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53414.md) [`00c535dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c535dc.md) [`00c5388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md) · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38c08",
      "incomplete_value": false,
      "site": "00c38c0c",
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
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38984",
      "incomplete_value": false,
      "site": "00c38988",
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
            "const:a4b:8"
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
      "00c38c08",
      "PARAM",
      [
        "storage",
        "002a8a4b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38c08",
      "PARAM",
      [
        "storage",
        "002a89c0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md#insn-00c38988) · [`00c3897c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md#insn-00c3897c) · [`00c38984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38970.md#insn-00c38984)
- 新版 [`00c38c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c0c) · [`00c38c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c00) · [`00c38c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md#insn-00c38c08)

~~~diff
- 00c38988 ["INT_ADD", "register:40f0:8", ["const:c38988:8", "const:4:8"]]
- 00c38988 ["CALL", null, ["callee:00c39320:8"]]
+ 00c38c0c ["INT_ADD", "register:40f0:8", ["const:c38c0c:8", "const:4:8"]]
+ 00c38c0c ["CALL", null, ["callee:00c39320:8"]]
- 00c38988 bytes c5010094
+ 00c38c0c bytes c5010094
- 00c3897c ["COPY", "register:0:8", ["register:4000:8"]]
- 00c3897c ["INT_ADD", "register:40f0:8", ["const:c3897c:8", "const:4:8"]]
- 00c3897c ["CALLIND", null, ["register:0:8"]]
+ 00c38c00 ["COPY", "register:0:8", ["register:4000:8"]]
+ 00c38c00 ["INT_ADD", "register:40f0:8", ["const:c38c00:8", "const:4:8"]]
+ 00c38c00 ["CALLIND", null, ["register:0:8"]]
- 00c3897c bytes 00003fd6
+ 00c38c00 bytes 00003fd6
- 00c38984 ["COPY", "tmp:0:8", ["const:a4b:8"]]
- 00c38984 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38984 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38984 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38c08 ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 00c38c08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38c08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38c08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38984 bytes 002c2991
+ 00c38c08 bytes 00002791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2962ab50580719467409ff3b82dcbbdd"></a>

### [`00c389b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c389b4.md) → [`00c38c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md) FUN_00c38c38

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00c388e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c388e4.md) [`00c3895c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c3895c.md) [`00c38b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b54.md) · 呼出先 6件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c393c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c393c0.md) [`00c52ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ed8.md) [`00c52ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52ee4.md) [`00c5fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fe40.md)
- 新版 呼出元 3件 [`00c38b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b68.md) [`00c38be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38be0.md) [`00c38dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38dd8.md) · 呼出先 6件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c39644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c53168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53168.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.15% / 新版 93.15%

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
      "definition_site": "00c38ca4",
      "incomplete_value": false,
      "site": "00c38cac",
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
            "const:8ad:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38a20",
      "incomplete_value": false,
      "site": "00c38a28",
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
            "const:938:8"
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
      "definition_site": "00c38ca8",
      "incomplete_value": true,
      "site": "00c38cac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:bb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38a24",
      "incomplete_value": true,
      "site": "00c38a28",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:920:8"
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
      "definition_site": "00c38d34",
      "incomplete_value": false,
      "site": "00c38d40",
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
            "const:e06:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38ab0",
      "incomplete_value": false,
      "site": "00c38abc",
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
            "const:ea9:8"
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
      "00c38ca4",
      "PARAM",
      [
        "storage",
        "002b0938",
        null,
        "string"
      ]
    ],
    [
      "00c38ca8",
      "READ",
      [
        "storage",
        "00ca5920",
        null,
        "pointer"
      ]
    ],
    [
      "00c38ca8",
      "PARAM",
      [
        "storage",
        "002a9a9f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38ca4",
      "PARAM",
      [
        "storage",
        "002b08ad",
        null,
        "string"
      ]
    ],
    [
      "00c38ca8",
      "READ",
      [
        "storage",
        "00ca5bb0",
        null,
        "pointer"
      ]
    ],
    [
      "00c38ca8",
      "PARAM",
      [
        "storage",
        "002a9a14",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c389b4.md#insn-00c38a28) · [`00c38abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c389b4.md#insn-00c38abc) · [`00c38ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c389b4.md#insn-00c38ad4)
- 新版 [`00c38cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38cac) · [`00c38d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38d40) · [`00c38d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md#insn-00c38d58)

~~~diff
- 00c38a28 ["INT_ADD", "register:40f0:8", ["const:c38a28:8", "const:4:8"]]
- 00c38a28 ["CALL", null, ["callee:00c39320:8"]]
+ 00c38cac ["INT_ADD", "register:40f0:8", ["const:c38cac:8", "const:4:8"]]
+ 00c38cac ["CALL", null, ["callee:00c39320:8"]]
- 00c38a28 bytes 9d010094
+ 00c38cac bytes 9d010094
- 00c38abc ["INT_ADD", "register:40f0:8", ["const:c38abc:8", "const:4:8"]]
- 00c38abc ["CALL", null, ["callee:00c39320:8"]]
+ 00c38d40 ["INT_ADD", "register:40f0:8", ["const:c38d40:8", "const:4:8"]]
+ 00c38d40 ["CALL", null, ["callee:00c39320:8"]]
- 00c38abc bytes 78010094
+ 00c38d40 bytes 78010094
- 00c38ad4 ["INT_ADD", "register:40f0:8", ["const:c38ad4:8", "const:4:8"]]
- 00c38ad4 ["CALL", null, ["callee:00c39320:8"]]
+ 00c38d58 ["INT_ADD", "register:40f0:8", ["const:c38d58:8", "const:4:8"]]
+ 00c38d58 ["CALL", null, ["callee:00c39320:8"]]
- 00c38ad4 bytes 72010094
+ 00c38d58 bytes 72010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1af9fcbb59a1e2b4e79a757c9898288"></a>

### [`00c38b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b00.md) → [`00c38d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md) FUN_00c38d84

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 3件 [`00c388d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c388d0.md) [`00c38940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38940.md) [`00c38b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b20.md) · 呼出先 1件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 3件 [`00c38b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b54.md) [`00c38bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bc4.md) [`00c38da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38da4.md) · 呼出先 1件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c38d9c",
      "incomplete_value": false,
      "site": "00c38d9c",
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
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38b18",
      "incomplete_value": false,
      "site": "00c38b18",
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
            "const:920:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c38d98",
      "incomplete_value": false,
      "site": "00c38d9c",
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
            "const:8b6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38b14",
      "incomplete_value": false,
      "site": "00c38b18",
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
            "const:941:8"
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
      "00c38d9c",
      "WRITE",
      [
        "storage",
        "00ca5920",
        null,
        "pointer"
      ]
    ],
    [
      "00c38d9c",
      "DATA",
      [
        "storage",
        "002b1941",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38d9c",
      "WRITE",
      [
        "storage",
        "00ca5bb0",
        null,
        "pointer"
      ]
    ],
    [
      "00c38d9c",
      "DATA",
      [
        "storage",
        "002b18b6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b00.md#insn-00c38b18) · [`00c38b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b00.md#insn-00c38b14) · [`00c38b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38b00.md#insn-00c38b1c)
- 新版 [`00c38d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38d9c) · [`00c38d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38d98) · [`00c38da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38d84.md#insn-00c38da0)

~~~diff
- 00c38b18 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:920:8"]]
- 00c38b18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c38d9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:bb0:8"]]
+ 00c38d9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c38b18 bytes 099104f9
+ 00c38d9c bytes 09d905f9
- 00c38b14 ["COPY", "tmp:0:8", ["const:941:8"]]
- 00c38b14 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c38b14 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c38b14 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c38d98 ["COPY", "tmp:0:8", ["const:8b6:8"]]
+ 00c38d98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c38d98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c38d98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c38b14 bytes 29052591
+ 00c38d98 bytes 29d92291
- 00c38b1c ["INT_ADD", "register:40f0:8", ["const:c38b1c:8", "const:4:8"]]
- 00c38b1c ["CALL", null, ["callee:00c59350:8"]]
+ 00c38da0 ["INT_ADD", "register:40f0:8", ["const:c38da0:8", "const:4:8"]]
+ 00c38da0 ["CALL", null, ["callee:00c59350:8"]]
- 00c38b1c bytes 69810094
+ 00c38da0 bytes 6c810094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc520ffdd6797a158e08241c3db0a310"></a>

### [`00c38c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c1c.md) → [`00c38ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md) __cxa_deleted_virtual

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c38eb0",
      "incomplete_value": false,
      "site": "00c38eb4",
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
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38c2c",
      "incomplete_value": false,
      "site": "00c38c30",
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
            "const:eb7:8"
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
      "00c38eb0",
      "PARAM",
      [
        "storage",
        "002b5eb7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38eb0",
      "PARAM",
      [
        "storage",
        "002b5d98",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c1c.md#insn-00c38c30) · [`00c38c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c1c.md#insn-00c38c2c)
- 新版 [`00c38eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md#insn-00c38eb4) · [`00c38eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ea0.md#insn-00c38eb0)

~~~diff
- 00c38c30 ["INT_ADD", "register:40f0:8", ["const:c38c30:8", "const:4:8"]]
- 00c38c30 ["CALL", null, ["callee:00c39320:8"]]
+ 00c38eb4 ["INT_ADD", "register:40f0:8", ["const:c38eb4:8", "const:4:8"]]
+ 00c38eb4 ["CALL", null, ["callee:00c39320:8"]]
- 00c38c30 bytes 1b010094
+ 00c38eb4 bytes 1b010094
- 00c38c2c ["COPY", "tmp:0:8", ["const:eb7:8"]]
- 00c38c2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38c2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38c2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38eb0 ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 00c38eb0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38eb0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38eb0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38c2c bytes 00dc3a91
+ 00c38eb0 bytes 00603691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-484b08645f568b62d6170c4227fb0ae5"></a>

### [`00c38c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c68.md) → [`00c38eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eec.md) _ZNKSt9exception4whatEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c38ef4",
      "incomplete_value": false,
      "site": "00c38ef8",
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
            "const:e3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38c70",
      "incomplete_value": false,
      "site": "00c38c74",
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
            "const:eca:8"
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
      "00c38ef4",
      "DATA",
      [
        "storage",
        "002a3eca",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38ef4",
      "DATA",
      [
        "storage",
        "002a3e3f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38c68.md#insn-00c38c70)
- 新版 [`00c38ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eec.md#insn-00c38ef4)

~~~diff
- 00c38c70 ["COPY", "tmp:0:8", ["const:eca:8"]]
- 00c38c70 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38c70 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38c70 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38ef4 ["COPY", "tmp:0:8", ["const:e3f:8"]]
+ 00c38ef4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38ef4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38ef4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38c70 bytes 00283b91
+ 00c38ef4 bytes 00fc3891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07847bdf95c56b06d35c1e5efb3e7fe1"></a>

### [`00c38ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38ca4.md) → [`00c38f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f28.md) _ZNKSt13bad_exception4whatEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c38f30",
      "incomplete_value": false,
      "site": "00c38f34",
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
            "const:55f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38cac",
      "incomplete_value": false,
      "site": "00c38cb0",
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
            "const:5ea:8"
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
      "00c38f30",
      "DATA",
      [
        "storage",
        "002ae5ea",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38f30",
      "DATA",
      [
        "storage",
        "002ae55f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38ca4.md#insn-00c38cac)
- 新版 [`00c38f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f28.md#insn-00c38f30)

~~~diff
- 00c38cac ["COPY", "tmp:0:8", ["const:5ea:8"]]
- 00c38cac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38cac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38cac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38f30 ["COPY", "tmp:0:8", ["const:55f:8"]]
+ 00c38f30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38f30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38f30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38cac bytes 00a81791
+ 00c38f30 bytes 007c1591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8937bc8bc91df27093692068129b455f"></a>

### [`00c38cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38cf8.md) → [`00c38f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f7c.md) _ZNKSt9bad_alloc4whatEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c38f84",
      "incomplete_value": false,
      "site": "00c38f88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:b46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38d00",
      "incomplete_value": false,
      "site": "00c38d04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:bd1:8"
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
      "00c38f84",
      "DATA",
      [
        "storage",
        "002aabd1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38f84",
      "DATA",
      [
        "storage",
        "002aab46",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38cf8.md#insn-00c38d00)
- 新版 [`00c38f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38f7c.md#insn-00c38f84)

~~~diff
- 00c38d00 ["COPY", "tmp:0:8", ["const:bd1:8"]]
- 00c38d00 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38d00 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38d00 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38f84 ["COPY", "tmp:0:8", ["const:b46:8"]]
+ 00c38f84 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38f84 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38f84 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38d00 bytes 00442f91
+ 00c38f84 bytes 00182d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dc29a66b8320fce4d4ea07c908753aa"></a>

### [`00c38d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d4c.md) → [`00c38fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fd0.md) _ZNKSt20bad_array_new_length4whatEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c38fd8",
      "incomplete_value": false,
      "site": "00c38fdc",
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
            "const:1ff:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c38d54",
      "incomplete_value": false,
      "site": "00c38d58",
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
            "const:28a:8"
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
      "00c38fd8",
      "DATA",
      [
        "storage",
        "002a528a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c38fd8",
      "DATA",
      [
        "storage",
        "002a51ff",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d4c.md#insn-00c38d54)
- 新版 [`00c38fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fd0.md#insn-00c38fd8)

~~~diff
- 00c38d54 ["COPY", "tmp:0:8", ["const:28a:8"]]
- 00c38d54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c38d54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c38d54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c38fd8 ["COPY", "tmp:0:8", ["const:1ff:8"]]
+ 00c38fd8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38fd8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c38fd8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c38d54 bytes 00280a91
+ 00c38fd8 bytes 00fc0791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccf0e960a3d0f3e1e4ddfb8faa65ee30"></a>

### [`00c38d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d5c.md) → [`00c38fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md) _ZNSt12out_of_rangeD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 10件 [`0043bad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bad8.md) [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00b41350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b41350.md) [`00bf925c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf925c.md) [`00c58fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fa0.md) · 呼出先 3件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59380.md)
- 新版 呼出元 10件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00b415d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b415d4.md) [`00bf94e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf94e0.md) [`00c59230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59230.md) · 呼出先 3件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c39000",
      "incomplete_value": true,
      "site": "00c39008",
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
      "definition_site": "00c38d7c",
      "incomplete_value": true,
      "site": "00c38d84",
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
      "00c38ff8",
      "READ",
      [
        "storage",
        "00c9cb30",
        null,
        "pointer"
      ]
    ],
    [
      "00c39008",
      "DATA",
      [
        "storage",
        "00c97778",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00c38ff8",
      "READ",
      [
        "storage",
        "00c9cdc0",
        null,
        "pointer"
      ]
    ],
    [
      "00c39008",
      "DATA",
      [
        "storage",
        "00c97a08",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d5c.md#insn-00c38d74) · [`00c38d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d5c.md#insn-00c38d8c) · [`00c38d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38d5c.md#insn-00c38d9c)
- 新版 [`00c38ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c38ff8) · [`00c39010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c39010) · [`00c39020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38fe0.md#insn-00c39020)

~~~diff
- 00c38d74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b30:8"]]
- 00c38d74 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c38ff8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc0:8"]]
+ 00c38ff8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c38d74 bytes 089945f9
+ 00c38ff8 bytes 08e146f9
- 00c38d8c ["INT_ADD", "register:40f0:8", ["const:c38d8c:8", "const:4:8"]]
- 00c38d8c ["CALL", null, ["callee:00c54fc0:8"]]
+ 00c39010 ["INT_ADD", "register:40f0:8", ["const:c39010:8", "const:4:8"]]
+ 00c39010 ["CALL", null, ["callee:00c54fc0:8"]]
- 00c38d8c bytes e96f0094
+ 00c39010 bytes ec6f0094
- 00c38d9c ["INT_ADD", "register:40f0:8", ["const:c38d9c:8", "const:4:8"]]
- 00c38d9c ["CALL", null, ["callee:00c591e0:8"]]
+ 00c39020 ["INT_ADD", "register:40f0:8", ["const:c39020:8", "const:4:8"]]
+ 00c39020 ["CALL", null, ["callee:00c591e0:8"]]
- 00c38d9c bytes 6d800094
+ 00c39020 bytes 70800094
~~~


<a id="compare-c8d07fb780a953b1a444bad58fa14edb"></a>

### [`00c38dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md) → [`00c39070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md) _ZNSt13runtime_errorD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`006d7a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7a58.md) [`00bf13d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf13d8.md) [`00bf1b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1b40.md) [`00c5b960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b960.md) [`00c5f010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f010.md) · 呼出先 3件 [`00c54d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59380.md)
- 新版 呼出元 8件 [`006d7a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7a64.md) [`00bf165c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf165c.md) [`00bf1dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1dc4.md) [`00c5bbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bbf0.md) [`00c5f2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2a0.md) · 呼出先 3件 [`00c54fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54fc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59610.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c39090",
      "incomplete_value": true,
      "site": "00c39098",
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
      "definition_site": "00c38e0c",
      "incomplete_value": true,
      "site": "00c38e14",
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
      "00c39088",
      "READ",
      [
        "storage",
        "00c9cb38",
        null,
        "pointer"
      ]
    ],
    [
      "00c39098",
      "DATA",
      [
        "storage",
        "00c977a0",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "00c39088",
      "READ",
      [
        "storage",
        "00c9cdc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39098",
      "DATA",
      [
        "storage",
        "00c97a30",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c38e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md#insn-00c38e04) · [`00c38e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md#insn-00c38e1c) · [`00c38e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38dec.md#insn-00c38e2c)
- 新版 [`00c39088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c39088) · [`00c390a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c390a0) · [`00c390b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39070.md#insn-00c390b0)

~~~diff
- 00c38e04 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b38:8"]]
- 00c38e04 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c39088 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dc8:8"]]
+ 00c39088 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c38e04 bytes 089d45f9
+ 00c39088 bytes 08e546f9
- 00c38e1c ["INT_ADD", "register:40f0:8", ["const:c38e1c:8", "const:4:8"]]
- 00c38e1c ["CALL", null, ["callee:00c54fc0:8"]]
+ 00c390a0 ["INT_ADD", "register:40f0:8", ["const:c390a0:8", "const:4:8"]]
+ 00c390a0 ["CALL", null, ["callee:00c54fc0:8"]]
- 00c38e1c bytes c56f0094
+ 00c390a0 bytes c86f0094
- 00c38e2c ["INT_ADD", "register:40f0:8", ["const:c38e2c:8", "const:4:8"]]
- 00c38e2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00c390b0 ["INT_ADD", "register:40f0:8", ["const:c390b0:8", "const:4:8"]]
+ 00c390b0 ["CALL", null, ["callee:00c591e0:8"]]
- 00c38e2c bytes 49800094
+ 00c390b0 bytes 4c800094
~~~


<a id="compare-4d988ef77a27af852b07df5408c8c9f5"></a>

### [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) → [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) FUN_00c39320

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 22件 [`00c38600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38600.md) [`00c38744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38744.md) [`00c387ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c387ec.md) [`00c38888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38888.md) [`00c38924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c38924.md) · 呼出先 10件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md) [`00c5b320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b320.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5f7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f7a0.md) [`00c5ff10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ff10.md)
- 新版 呼出元 22件 [`00c38884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38884.md) [`00c389c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c389c8.md) [`00c38a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38a70.md) [`00c38b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38b0c.md) [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) · 呼出先 10件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md) [`00c5b5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5b0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5fa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa30.md) [`00c601a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.38% / 新版 95.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3937c",
      "incomplete_value": true,
      "site": "00c39380",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c390f8",
      "incomplete_value": true,
      "site": "00c390fc",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39410",
      "incomplete_value": false,
      "site": "00c39418",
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
            "const:d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c3918c",
      "incomplete_value": false,
      "site": "00c39194",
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
            "const:163:8"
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
      "00c39378",
      "READ",
      [
        "storage",
        "00c9cc18",
        null,
        "pointer"
      ]
    ],
    [
      "00c39410",
      "PARAM",
      [
        "storage",
        "002ae163",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c39378",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39410",
      "PARAM",
      [
        "storage",
        "002ae0d8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c390fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md#insn-00c390fc) · [`00c39194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md#insn-00c39194) · [`00c390f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md#insn-00c390f4)
- 新版 [`00c39380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39380) · [`00c39418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39418) · [`00c39378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md#insn-00c39378)

~~~diff
- 00c390fc ["INT_ADD", "register:40f0:8", ["const:c390fc:8", "const:4:8"]]
- 00c390fc ["CALL", null, ["callee:00c5b550:8"]]
+ 00c39380 ["INT_ADD", "register:40f0:8", ["const:c39380:8", "const:4:8"]]
+ 00c39380 ["CALL", null, ["callee:00c5b550:8"]]
- 00c390fc bytes 71880094
+ 00c39380 bytes 74880094
- 00c39194 ["INT_ADD", "register:40f0:8", ["const:c39194:8", "const:4:8"]]
- 00c39194 ["CALL", null, ["callee:00c601d0:8"]]
+ 00c39418 ["INT_ADD", "register:40f0:8", ["const:c39418:8", "const:4:8"]]
+ 00c39418 ["CALL", null, ["callee:00c601d0:8"]]
- 00c39194 bytes 6b9b0094
+ 00c39418 bytes 6e9b0094
- 00c390f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
- 00c390f4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c39378 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ea8:8"]]
+ 00c39378 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c390f4 bytes 940e46f9
+ 00c39378 bytes 945647f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7971ac671ce19836ccd1e9032cdf3f61"></a>

### [`00c393c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c393c0.md) → [`00c39644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md) FUN_00c39644

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c389b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c38/00c389b4.md) · 呼出先 2件 [`00c3909c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3909c.md) [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`00c38c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38c38.md) · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.53% / 新版 91.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39688",
      "incomplete_value": true,
      "site": "00c3968c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c39404",
      "incomplete_value": true,
      "site": "00c39408",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c39678",
      "incomplete_value": true,
      "site": "00c3968c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c393f4",
      "incomplete_value": true,
      "site": "00c39408",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f20:8"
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
      "00c39674",
      "READ",
      [
        "storage",
        "00c9cf18",
        null,
        "pointer"
      ]
    ],
    [
      "00c39678",
      "READ",
      [
        "storage",
        "00c9cf20",
        null,
        "pointer"
      ]
    ],
    [
      "00c39678",
      "PARAM",
      [
        "storage",
        "00c97a70",
        "_ZTIN10__cxxabiv117__class_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00c39674",
      "READ",
      [
        "storage",
        "00c9d1a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c39678",
      "READ",
      [
        "storage",
        "00c9d1b0",
        null,
        "pointer"
      ]
    ],
    [
      "00c39678",
      "PARAM",
      [
        "storage",
        "00c97d00",
        "_ZTIN10__cxxabiv117__class_type_infoE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c39408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c393c0.md#insn-00c39408) · [`00c393e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c393c0.md#insn-00c393e4) · [`00c393ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c393c0.md#insn-00c393ec)
- 新版 [`00c3968c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c3968c) · [`00c39668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c39668) · [`00c39670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39644.md#insn-00c39670)

~~~diff
- 00c39408 ["INT_ADD", "register:40f0:8", ["const:c39408:8", "const:4:8"]]
- 00c39408 ["CALL", null, ["callee:00c59940:8"]]
+ 00c3968c ["INT_ADD", "register:40f0:8", ["const:c3968c:8", "const:4:8"]]
+ 00c3968c ["CALL", null, ["callee:00c59940:8"]]
- 00c39408 bytes aa800094
+ 00c3968c bytes ad800094
- 00c393e4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c39668 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c393e4 bytes 080300f0
+ 00c39668 bytes 28030090
- 00c393ec ["COPY", "register:4010:8", ["const:c9c000:8"]]
+ 00c39670 ["COPY", "register:4010:8", ["const:c9d000:8"]]
- 00c393ec bytes 020300f0
+ 00c39670 bytes 22030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

